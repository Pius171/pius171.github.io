/**
 * ============================================================================
 * LOCAL PORTFOLIO PROJECT MANAGER SERVER (portfolio-admin/server.js)
 * ============================================================================
 * Runs locally on your PC (http://127.0.0.1:4000) to manage `public/projects-data.js`
 * and image files in `public/assets/projects/`.
 * Not deployed to Firebase Hosting (lives outside `public/`).
 */

const http = require("http");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { exec } = require("child_process");

const PORT = process.env.PORT || 4000;
const ROOT_DIR = path.resolve(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT_DIR, "public");
const ASSETS_DIR = path.join(PUBLIC_DIR, "assets", "projects");
const DATA_FILE = path.join(PUBLIC_DIR, "projects-data.js");
const ADMIN_DIR = __dirname;

// Ensure assets directory exists
fs.mkdirSync(ASSETS_DIR, { recursive: true });

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

function readProjectsData() {
  if (!fs.existsSync(DATA_FILE)) {
    return [];
  }
  const code = fs.readFileSync(DATA_FILE, "utf8");
  const sandbox = { window: {}, encodeURIComponent };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);
  return Array.isArray(sandbox.window.PROJECTS_DATA) ? sandbox.window.PROJECTS_DATA : [];
}

function writeProjectsData(projectsArray) {
  const output = `/**
 * ============================================================================
 * PORTFOLIO PROJECTS DATA STORE (public/projects-data.js)
 * ============================================================================
 * Managed by the local Portfolio Admin Tool (portfolio-admin/).
 * Used by:
 *   - projects.html (vertical project cards feed with auto-scrolling carousels)
 *   - project.html?id=<project.id> (detailed single-page recruiter view)
 */

window.PROJECTS_DATA = ${JSON.stringify(projectsArray, null, 2)};\n`;

  fs.writeFileSync(DATA_FILE, output, "utf8");
}

function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 35 * 1024 * 1024) {
        reject(new Error("Payload too large"));
      }
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function serveStaticFile(res, filePath) {
  const normalized = path.normalize(filePath);
  if (!fs.existsSync(normalized) || fs.statSync(normalized).isDirectory()) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("404 Not Found");
    return;
  }
  const ext = path.extname(normalized).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";
  res.writeHead(200, {
    "Content-Type": contentType,
    "Cache-Control": "no-store"
  });
  fs.createReadStream(normalized).pipe(res);
}

const server = http.createServer(async (req, res) => {
  try {
    const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
    const pathname = decodeURIComponent(parsedUrl.pathname);

    // API: Get all projects
    if (req.method === "GET" && pathname === "/api/projects") {
      const projects = readProjectsData();
      return sendJson(res, 200, { ok: true, projects });
    }

    // API: Save all projects
    if (req.method === "POST" && pathname === "/api/projects") {
      const body = await parseJsonBody(req);
      if (!Array.isArray(body.projects)) {
        return sendJson(res, 400, { ok: false, error: "`projects` must be an array." });
      }
      writeProjectsData(body.projects);
      return sendJson(res, 200, {
        ok: true,
        message: `Saved ${body.projects.length} projects to public/projects-data.js`
      });
    }

    // API: List image files in public/assets/projects
    if (req.method === "GET" && pathname === "/api/assets") {
      const files = fs.existsSync(ASSETS_DIR)
        ? fs
            .readdirSync(ASSETS_DIR)
            .filter((f) => /\.(png|jpe?g|gif|webp|svg)$/i.test(f))
            .map((f) => `assets/projects/${f}`)
        : [];
      return sendJson(res, 200, { ok: true, files });
    }

    // API: Upload an image file to public/assets/projects/
    if (req.method === "POST" && pathname === "/api/upload-image") {
      const body = await parseJsonBody(req);
      const { filename, dataUrl } = body;
      if (!filename || !dataUrl) {
        return sendJson(res, 400, { ok: false, error: "Missing filename or dataUrl." });
      }
      const matches = /^data:([^;]+);base64,(.+)$/.exec(dataUrl);
      if (!matches) {
        return sendJson(res, 400, { ok: false, error: "Invalid base64 dataUrl format." });
      }
      const buffer = Buffer.from(matches[2], "base64");
      const safeName = filename
        .replace(/[^a-zA-Z0-9._-]/g, "-")
        .replace(/-+/g, "-")
        .toLowerCase();
      const finalName = `${Date.now()}-${safeName}`;
      const targetPath = path.join(ASSETS_DIR, finalName);
      fs.writeFileSync(targetPath, buffer);
      return sendJson(res, 200, {
        ok: true,
        path: `assets/projects/${finalName}`,
        filename: finalName
      });
    }

    // API: Commit & push `public/` changes to GitHub (triggers Firebase auto-deploy)
    if (req.method === "POST" && pathname === "/api/publish") {
      const body = await parseJsonBody(req);
      const commitMsg = (body.message || "Update portfolio projects via Portfolio Manager").replace(
        /"/g,
        '\\"'
      );
      exec(
        `git add public/ && git commit -m "${commitMsg}" && git push origin main`,
        { cwd: ROOT_DIR },
        (err, stdout, stderr) => {
          if (err) {
            const combined = `${stdout}\n${stderr}`.trim();
            if (combined.includes("nothing to commit")) {
              return sendJson(res, 200, {
                ok: true,
                message: "No new changes in public/ to commit — already up to date on GitHub!"
              });
            }
            return sendJson(res, 500, { ok: false, error: combined || err.message });
          }
          return sendJson(res, 200, {
            ok: true,
            message: "Committed and pushed to GitHub! Firebase Hosting auto-deploy triggered.",
            output: stdout.trim()
          });
        }
      );
      return;
    }

    // Serve live portfolio site preview under `/site/...`
    if (pathname.startsWith("/site/")) {
      const relPath = pathname.slice("/site/".length) || "index.html";
      const safeTarget = path.resolve(PUBLIC_DIR, relPath);
      if (!safeTarget.startsWith(PUBLIC_DIR)) {
        res.writeHead(403);
        return res.end("Forbidden");
      }
      return serveStaticFile(res, safeTarget);
    }

    // Serve `assets/...` from `public/assets/...` so image previews work seamlessly
    if (pathname.startsWith("/assets/")) {
      const relPath = pathname.slice(1);
      const safeTarget = path.resolve(PUBLIC_DIR, relPath);
      if (!safeTarget.startsWith(PUBLIC_DIR)) {
        res.writeHead(403);
        return res.end("Forbidden");
      }
      return serveStaticFile(res, safeTarget);
    }

    // Serve Admin UI static files from `portfolio-admin/`
    const adminFile = pathname === "/" ? "index.html" : pathname.slice(1);
    const safeAdminTarget = path.resolve(ADMIN_DIR, adminFile);
    if (!safeAdminTarget.startsWith(ADMIN_DIR)) {
      res.writeHead(403);
      return res.end("Forbidden");
    }
    return serveStaticFile(res, safeAdminTarget);
  } catch (err) {
    console.error("Server error:", err);
    return sendJson(res, 500, { ok: false, error: err.message || "Internal server error" });
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log("============================================================");
  console.log(` Portfolio Admin Tool running at: http://127.0.0.1:${PORT}`);
  console.log(` Live Site Preview available at:  http://127.0.0.1:${PORT}/site/index.html`);
  console.log("============================================================");
});

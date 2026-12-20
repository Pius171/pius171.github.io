/**
 * ============================================================================
 * LOCAL PORTFOLIO ADMIN STUDIO CONTROLLER (portfolio-admin/app.js)
 * ============================================================================
 */

const CORE_SKILL_SUGGESTIONS = [
  "C / C++",
  "ESP-IDF Framework",
  "STM32Cube",
  "FreeRTOS",
  "Arduino Core",
  "Raspberry Pi & Rockchip SBCs",
  "MicroPython",
  "Python",
  "Cellular",
  "Wi-Fi",
  "BLE / Bluetooth",
  "LoRa",
  "ESP-NOW",
  "MQTT",
  "HTTP(S)",
  "UART",
  "I2C",
  "SPI",
  "CAN",
  "RS-485",
  "Modbus RTU",
  "VS Code",
  "Arduino IDE",
  "Edge Impulse (Embedded ML)",
  "ThingsBoard",
  "Docker",
  "AWS (EC2)",
  "EasyEDA",
  "JLCPCB",
  "JLC3DP",
  "LCSC"
];

let projects = [];
let selectedIndex = 0;
let hasUnsavedChanges = false;
let searchFilter = "";

const statusIndicator = document.getElementById("status-indicator");
const projectCountEl = document.getElementById("project-count");
const sidebarListEl = document.getElementById("sidebar-project-list");
const searchInputEl = document.getElementById("search-projects-input");

const editorHeadingEl = document.getElementById("editor-heading");
const previewDetailLinkEl = document.getElementById("preview-detail-link");

const fieldTitle = document.getElementById("field-title");
const fieldId = document.getElementById("field-id");
const fieldCategory = document.getElementById("field-category");
const fieldRepo = document.getElementById("field-repo");
const fieldDemoVideo = document.getElementById("field-demo-video");
const fieldDescription = document.getElementById("field-description");

const imagesCountLabel = document.getElementById("images-count-label");
const imagesEditorGrid = document.getElementById("images-editor-grid");
const uploadImageInput = document.getElementById("upload-image-input");
const addEmptyImageBtn = document.getElementById("add-empty-image-btn");
const liveCollagePreview = document.getElementById("live-collage-preview");
const collagePreviewMode = document.getElementById("collage-preview-mode");

const paragraphsListEl = document.getElementById("paragraphs-list");
const highlightsListEl = document.getElementById("highlights-list");

const activeSkillsContainer = document.getElementById("active-skills-container");
const newSkillInput = document.getElementById("new-skill-input");
const quickSkillsList = document.getElementById("quick-skills-list");

const toastEl = document.getElementById("toast");
let toastTimer = null;

function showToast(msg, isError = false) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.style.background = isError ? "#7f1d1d" : "#064e3b";
  toastEl.style.borderColor = isError ? "#ef4444" : "#10b981";
  toastEl.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 3400);
}

function markUnsaved() {
  hasUnsavedChanges = true;
  statusIndicator.textContent = "Unsaved changes • Press Ctrl+S or click Save";
  statusIndicator.classList.add("unsaved");
}

function markSaved() {
  hasUnsavedChanges = false;
  statusIndicator.textContent = "All changes saved to public/projects-data.js";
  statusIndicator.classList.remove("unsaved");
}

function slugify(str) {
  return String(str || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function resolvePreviewImageUrl(src) {
  if (!src) return "";
  if (src.startsWith("data:") || src.startsWith("http://") || src.startsWith("https://")) {
    return src;
  }
  return `/${src.replace(/^\/+/, "")}`;
}

async function loadProjects() {
  const res = await fetch("/api/projects");
  const data = await res.json();
  projects = Array.isArray(data.projects) ? data.projects : [];
  if (selectedIndex >= projects.length) {
    selectedIndex = Math.max(0, projects.length - 1);
  }
  renderSidebar();
  renderEditor();
  markSaved();
}

function renderSidebar() {
  projectCountEl.textContent = String(projects.length);
  sidebarListEl.innerHTML = "";

  const query = searchFilter.toLowerCase().trim();

  projects.forEach((proj, idx) => {
    if (
      query &&
      !proj.title.toLowerCase().includes(query) &&
      !(proj.category || "").toLowerCase().includes(query) &&
      !(proj.id || "").toLowerCase().includes(query)
    ) {
      return;
    }

    const li = document.createElement("li");
    li.className = `sidebar-item${idx === selectedIndex ? " active" : ""}`;

    const info = document.createElement("div");
    info.className = "sidebar-item-info";

    const title = document.createElement("div");
    title.className = "sidebar-item-title";
    title.textContent = proj.title || "(Untitled Project)";

    const meta = document.createElement("div");
    meta.className = "sidebar-item-meta";
    const imgCount = (proj.images || []).length;
    meta.innerHTML = `<span>#${idx + 1}</span><span>&bull;</span><span>${imgCount} img${imgCount === 1 ? "" : "s"}</span><span>&bull;</span><span>${(proj.skills || []).length} skills</span>`;

    info.appendChild(title);
    info.appendChild(meta);

    const reorder = document.createElement("div");
    reorder.className = "sidebar-reorder-btns";

    const upBtn = document.createElement("button");
    upBtn.type = "button";
    upBtn.className = "reorder-btn";
    upBtn.textContent = "▲";
    upBtn.title = "Move project up";
    upBtn.disabled = idx === 0;
    upBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      moveProject(idx, idx - 1);
    });

    const downBtn = document.createElement("button");
    downBtn.type = "button";
    downBtn.className = "reorder-btn";
    downBtn.textContent = "▼";
    downBtn.title = "Move project down";
    downBtn.disabled = idx === projects.length - 1;
    downBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      moveProject(idx, idx + 1);
    });

    reorder.appendChild(upBtn);
    reorder.appendChild(downBtn);

    li.appendChild(info);
    li.appendChild(reorder);

    li.addEventListener("click", () => {
      selectedIndex = idx;
      renderSidebar();
      renderEditor();
    });

    sidebarListEl.appendChild(li);
  });
}

function moveProject(fromIdx, toIdx) {
  if (toIdx < 0 || toIdx >= projects.length) return;
  const [moved] = projects.splice(fromIdx, 1);
  projects.splice(toIdx, 0, moved);
  selectedIndex = toIdx;
  markUnsaved();
  renderSidebar();
  renderEditor();
}

function getCurrentProject() {
  return projects[selectedIndex] || null;
}

function renderEditor() {
  const proj = getCurrentProject();
  if (!proj) {
    editorHeadingEl.textContent = "No project selected";
    return;
  }

  editorHeadingEl.textContent = proj.title || "(Untitled Project)";
  previewDetailLinkEl.href = `/site/project.html?id=${encodeURIComponent(proj.id || "")}`;

  fieldTitle.value = proj.title || "";
  fieldId.value = proj.id || "";
  fieldCategory.value = proj.category || "";
  fieldRepo.value = proj.repoUrl || "";
  fieldDemoVideo.value = proj.demoVideoUrl || "";
  fieldDescription.value = proj.description || "";

  renderImagesSection(proj);
  renderParagraphsSection(proj);
  renderHighlightsSection(proj);
  renderSkillsSection(proj);
}

/* ============================================================================
 * 2. IMAGES & ADAPTIVE COLLAGE SECTION (Max 4 Images)
 * ============================================================================ */
function renderImagesSection(proj) {
  if (!Array.isArray(proj.images)) {
    proj.images = [];
  }
  if (proj.images.length > 4) {
    proj.images = proj.images.slice(0, 4);
  }

  const count = proj.images.length;
  imagesCountLabel.textContent = `${count} / 4`;
  addEmptyImageBtn.disabled = count >= 4;

  imagesEditorGrid.innerHTML = "";

  proj.images.forEach((imgObj, idx) => {
    const slot = document.createElement("div");
    slot.className = "image-slot-card";

    // Top row: Slot number + move/remove buttons
    const top = document.createElement("div");
    top.className = "image-slot-top";
    top.innerHTML = `<span>IMAGE 0${idx + 1}</span>`;

    const controls = document.createElement("div");
    controls.className = "slot-controls";

    const leftBtn = document.createElement("button");
    leftBtn.type = "button";
    leftBtn.className = "slot-btn";
    leftBtn.textContent = "←";
    leftBtn.title = "Move left";
    leftBtn.disabled = idx === 0;
    leftBtn.addEventListener("click", () => {
      const [item] = proj.images.splice(idx, 1);
      proj.images.splice(idx - 1, 0, item);
      relabelImageStages(proj);
      markUnsaved();
      renderImagesSection(proj);
      renderSidebar();
    });

    const rightBtn = document.createElement("button");
    rightBtn.type = "button";
    rightBtn.className = "slot-btn";
    rightBtn.textContent = "→";
    rightBtn.title = "Move right";
    rightBtn.disabled = idx === proj.images.length - 1;
    rightBtn.addEventListener("click", () => {
      const [item] = proj.images.splice(idx, 1);
      proj.images.splice(idx + 1, 0, item);
      relabelImageStages(proj);
      markUnsaved();
      renderImagesSection(proj);
      renderSidebar();
    });

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "slot-btn remove";
    removeBtn.textContent = "✕";
    removeBtn.title = "Remove image";
    removeBtn.addEventListener("click", () => {
      proj.images.splice(idx, 1);
      relabelImageStages(proj);
      markUnsaved();
      renderImagesSection(proj);
      renderSidebar();
    });

    controls.appendChild(leftBtn);
    controls.appendChild(rightBtn);
    controls.appendChild(removeBtn);
    top.appendChild(controls);

    // Thumbnail preview + Replace file button
    const thumb = document.createElement("div");
    thumb.className = "image-slot-thumb";
    const imgEl = document.createElement("img");
    imgEl.src = resolvePreviewImageUrl(imgObj.src);
    imgEl.alt = imgObj.caption || `Slide ${idx + 1}`;
    thumb.appendChild(imgEl);

    const replaceLabel = document.createElement("label");
    replaceLabel.className = "replace-file-label";
    replaceLabel.textContent = "Replace File";
    const replaceInput = document.createElement("input");
    replaceInput.type = "file";
    replaceInput.accept = "image/*";
    replaceInput.hidden = true;
    replaceInput.addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const uploadedPath = await uploadSingleFile(file);
      if (uploadedPath) {
        imgObj.src = uploadedPath;
        markUnsaved();
        renderImagesSection(proj);
      }
    });
    replaceLabel.appendChild(replaceInput);
    thumb.appendChild(replaceLabel);

    // Inputs for src, label, and caption
    const srcInput = document.createElement("input");
    srcInput.type = "text";
    srcInput.className = "form-input mono-input";
    srcInput.placeholder = "Image path (assets/projects/...) or URL";
    srcInput.value = imgObj.src || "";
    srcInput.addEventListener("input", () => {
      imgObj.src = srcInput.value.trim();
      imgEl.src = resolvePreviewImageUrl(imgObj.src);
      markUnsaved();
      renderLiveCollagePreview(proj);
    });

    const labelInput = document.createElement("input");
    labelInput.type = "text";
    labelInput.className = "form-input mono-input";
    labelInput.placeholder = `e.g. ${idx + 1}/${proj.images.length} • Schematic`;
    labelInput.value = imgObj.label || "";
    labelInput.addEventListener("input", () => {
      imgObj.label = labelInput.value;
      markUnsaved();
      renderLiveCollagePreview(proj);
    });

    const captionInput = document.createElement("input");
    captionInput.type = "text";
    captionInput.className = "form-input";
    captionInput.placeholder = "Detailed caption shown on project page...";
    captionInput.value = imgObj.caption || "";
    captionInput.addEventListener("input", () => {
      imgObj.caption = captionInput.value;
      markUnsaved();
      renderLiveCollagePreview(proj);
    });

    slot.appendChild(top);
    slot.appendChild(thumb);
    slot.appendChild(srcInput);
    slot.appendChild(labelInput);
    slot.appendChild(captionInput);

    imagesEditorGrid.appendChild(slot);
  });

  renderLiveCollagePreview(proj);
}

function relabelImageStages(proj) {
  const total = (proj.images || []).length;
  (proj.images || []).forEach((img, idx) => {
    if (img.label && /^\d+\/\d+\s*•/.test(img.label)) {
      img.label = img.label.replace(/^\d+\/\d+/, `${idx + 1}/${total}`);
    }
  });
}

function renderLiveCollagePreview(proj) {
  const imgs = (proj.images || []).slice(0, 4);
  const count = Math.max(1, imgs.length);
  liveCollagePreview.className = `live-collage-preview count-${count}`;
  collagePreviewMode.textContent = `${imgs.length}-Image Adaptive Layout`;
  liveCollagePreview.innerHTML = "";

  if (!imgs.length) {
    liveCollagePreview.innerHTML = `<div class="preview-tile"><span style="position:static;display:block;padding:1rem;">No images added yet (upload 1 to 4 pictures above)</span></div>`;
    return;
  }

  imgs.forEach((imgObj, idx) => {
    const tile = document.createElement("div");
    tile.className = "preview-tile";
    const img = document.createElement("img");
    img.src = resolvePreviewImageUrl(imgObj.src);
    img.alt = imgObj.caption || `Preview ${idx + 1}`;
    const badge = document.createElement("span");
    badge.textContent = imgObj.label || `${idx + 1}/${imgs.length}`;
    tile.appendChild(img);
    tile.appendChild(badge);
    liveCollagePreview.appendChild(tile);
  });
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function uploadSingleFile(file) {
  try {
    const dataUrl = await fileToDataUrl(file);
    const res = await fetch("/api/upload-image", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ filename: file.name, dataUrl })
    });
    const data = await res.json();
    if (!data.ok) {
      showToast(data.error || "Failed to upload image", true);
      return null;
    }
    showToast(`Uploaded ${data.filename} to public/assets/projects/`);
    return data.path;
  } catch (err) {
    showToast(`Upload error: ${err.message}`, true);
    return null;
  }
}

/* ============================================================================
 * 3. DETAILED DESCRIPTION PARAGRAPHS & HIGHLIGHTS
 * ============================================================================ */
function renderParagraphsSection(proj) {
  if (!Array.isArray(proj.detailedDescription)) {
    proj.detailedDescription = proj.description ? [proj.description] : [""];
  }
  paragraphsListEl.innerHTML = "";

  proj.detailedDescription.forEach((text, idx) => {
    const row = document.createElement("div");
    row.className = "stack-row";

    const textarea = document.createElement("textarea");
    textarea.className = "form-textarea";
    textarea.rows = 3;
    textarea.value = text;
    textarea.placeholder = `Paragraph ${idx + 1}...`;
    textarea.addEventListener("input", () => {
      proj.detailedDescription[idx] = textarea.value;
      markUnsaved();
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn btn-xs btn-danger";
    delBtn.textContent = "✕";
    delBtn.title = "Remove paragraph";
    delBtn.addEventListener("click", () => {
      proj.detailedDescription.splice(idx, 1);
      markUnsaved();
      renderParagraphsSection(proj);
    });

    row.appendChild(textarea);
    row.appendChild(delBtn);
    paragraphsListEl.appendChild(row);
  });
}

function renderHighlightsSection(proj) {
  if (!Array.isArray(proj.highlights)) {
    proj.highlights = [];
  }
  highlightsListEl.innerHTML = "";

  proj.highlights.forEach((item, idx) => {
    const row = document.createElement("div");
    row.className = "stack-row";

    const input = document.createElement("input");
    input.type = "text";
    input.className = "form-input";
    input.value = item;
    input.placeholder = `Engineering highlight #${idx + 1}...`;
    input.addEventListener("input", () => {
      proj.highlights[idx] = input.value;
      markUnsaved();
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn btn-xs btn-danger";
    delBtn.textContent = "✕";
    delBtn.title = "Remove highlight";
    delBtn.addEventListener("click", () => {
      proj.highlights.splice(idx, 1);
      markUnsaved();
      renderHighlightsSection(proj);
    });

    row.appendChild(input);
    row.appendChild(delBtn);
    highlightsListEl.appendChild(row);
  });
}

/* ============================================================================
 * 4. SKILLS & TOOLS USED
 * ============================================================================ */
function renderSkillsSection(proj) {
  if (!Array.isArray(proj.skills)) {
    proj.skills = [];
  }

  activeSkillsContainer.innerHTML = "";
  proj.skills.forEach((skill, idx) => {
    const pill = document.createElement("span");
    pill.className = "editable-skill-pill";
    pill.innerHTML = `<span>${skill}</span>`;

    const rmBtn = document.createElement("button");
    rmBtn.type = "button";
    rmBtn.className = "remove-skill-btn";
    rmBtn.innerHTML = "&times;";
    rmBtn.title = `Remove ${skill}`;
    rmBtn.addEventListener("click", () => {
      proj.skills.splice(idx, 1);
      markUnsaved();
      renderSkillsSection(proj);
      renderSidebar();
    });

    pill.appendChild(rmBtn);
    activeSkillsContainer.appendChild(pill);
  });

  quickSkillsList.innerHTML = "";
  CORE_SKILL_SUGGESTIONS.forEach((suggestion) => {
    const alreadyAdded = proj.skills.includes(suggestion);
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `quick-skill-chip${alreadyAdded ? " selected" : ""}`;
    chip.textContent = alreadyAdded ? `✓ ${suggestion}` : `+ ${suggestion}`;
    chip.disabled = alreadyAdded;
    chip.addEventListener("click", () => {
      if (!proj.skills.includes(suggestion)) {
        proj.skills.push(suggestion);
        markUnsaved();
        renderSkillsSection(proj);
        renderSidebar();
      }
    });
    quickSkillsList.appendChild(chip);
  });
}

function addSkillFromInput() {
  const proj = getCurrentProject();
  if (!proj) return;
  const raw = newSkillInput.value.trim();
  if (!raw) return;

  raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .forEach((skill) => {
      if (!proj.skills.includes(skill)) {
        proj.skills.push(skill);
      }
    });

  newSkillInput.value = "";
  markUnsaved();
  renderSkillsSection(proj);
  renderSidebar();
}

/* ============================================================================
 * EVENT LISTENERS & SAVE/PUBLISH HANDLERS
 * ============================================================================ */
fieldTitle.addEventListener("input", () => {
  const proj = getCurrentProject();
  if (!proj) return;
  proj.title = fieldTitle.value;
  editorHeadingEl.textContent = proj.title || "(Untitled Project)";
  if (proj._autoSlug) {
    proj.id = slugify(proj.title);
    fieldId.value = proj.id;
    previewDetailLinkEl.href = `/site/project.html?id=${encodeURIComponent(proj.id)}`;
  }
  markUnsaved();
  renderSidebar();
});

fieldId.addEventListener("input", () => {
  const proj = getCurrentProject();
  if (!proj) return;
  proj._autoSlug = false;
  proj.id = slugify(fieldId.value);
  previewDetailLinkEl.href = `/site/project.html?id=${encodeURIComponent(proj.id)}`;
  markUnsaved();
});

fieldCategory.addEventListener("input", () => {
  const proj = getCurrentProject();
  if (!proj) return;
  proj.category = fieldCategory.value;
  markUnsaved();
});

fieldRepo.addEventListener("input", () => {
  const proj = getCurrentProject();
  if (!proj) return;
  proj.repoUrl = fieldRepo.value.trim();
  markUnsaved();
});

fieldDemoVideo.addEventListener("input", () => {
  const proj = getCurrentProject();
  if (!proj) return;
  const val = fieldDemoVideo.value.trim();
  if (val) {
    proj.demoVideoUrl = val;
  } else {
    delete proj.demoVideoUrl;
  }
  markUnsaved();
});

fieldDescription.addEventListener("input", () => {
  const proj = getCurrentProject();
  if (!proj) return;
  proj.description = fieldDescription.value;
  markUnsaved();
});

searchInputEl.addEventListener("input", () => {
  searchFilter = searchInputEl.value;
  renderSidebar();
});

// Upload new image(s) from PC
uploadImageInput.addEventListener("change", async (e) => {
  const proj = getCurrentProject();
  if (!proj) return;
  const files = Array.from(e.target.files || []);
  for (const file of files) {
    if (proj.images.length >= 4) {
      showToast("Maximum of 4 images reached for this project", true);
      break;
    }
    const uploadedPath = await uploadSingleFile(file);
    if (uploadedPath) {
      const stageNum = proj.images.length + 1;
      proj.images.push({
        src: uploadedPath,
        label: `${stageNum}/${stageNum} • Visual ${stageNum}`,
        caption: `${proj.title} — Image ${stageNum}`
      });
      relabelImageStages(proj);
    }
  }
  uploadImageInput.value = "";
  markUnsaved();
  renderImagesSection(proj);
  renderSidebar();
});

addEmptyImageBtn.addEventListener("click", () => {
  const proj = getCurrentProject();
  if (!proj || proj.images.length >= 4) return;
  const n = proj.images.length + 1;
  proj.images.push({
    src: "assets/projects/fingerprint-schematic.png",
    label: `${n}/${n} • View ${n}`,
    caption: `${proj.title} — Visual ${n}`
  });
  relabelImageStages(proj);
  markUnsaved();
  renderImagesSection(proj);
  renderSidebar();
});

document.getElementById("add-paragraph-btn").addEventListener("click", () => {
  const proj = getCurrentProject();
  if (!proj) return;
  proj.detailedDescription.push("");
  markUnsaved();
  renderParagraphsSection(proj);
});

document.getElementById("add-highlight-btn").addEventListener("click", () => {
  const proj = getCurrentProject();
  if (!proj) return;
  proj.highlights.push("");
  markUnsaved();
  renderHighlightsSection(proj);
});

document.getElementById("add-skill-btn").addEventListener("click", addSkillFromInput);
newSkillInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    addSkillFromInput();
  }
});

// Add New Project
document.getElementById("add-project-btn").addEventListener("click", () => {
  const newProj = {
    id: `new-project-${projects.length + 1}`,
    _autoSlug: true,
    title: "New Embedded Engineering Project",
    category: "Embedded Systems & IoT",
    description: "Brief 2-line summary of what this project does and the problem it solves.",
    detailedDescription: [
      "Detailed overview of the hardware architecture, microcontroller firmware, and system design.",
      "Explanation of communication protocols, sensor interfacing, and real-world performance."
    ],
    highlights: [
      "Key engineering achievement or hardware specification",
      "Firmware architecture and protocol implementation"
    ],
    repoUrl: "https://github.com/Pius171",
    demoVideoUrl: "",
    images: [],
    skills: ["C / C++", "ESP-IDF Framework"]
  };
  projects.unshift(newProj);
  selectedIndex = 0;
  markUnsaved();
  renderSidebar();
  renderEditor();
  fieldTitle.focus();
  fieldTitle.select();
  showToast("Created new project — edit details and click Save!");
});

// Duplicate Current Project
document.getElementById("duplicate-project-btn").addEventListener("click", () => {
  const proj = getCurrentProject();
  if (!proj) return;
  const copy = JSON.parse(JSON.stringify(proj));
  copy.title = `${proj.title} (Copy)`;
  copy.id = `${proj.id}-copy`;
  projects.splice(selectedIndex + 1, 0, copy);
  selectedIndex += 1;
  markUnsaved();
  renderSidebar();
  renderEditor();
  showToast("Duplicated project");
});

// Delete Current Project
document.getElementById("delete-project-btn").addEventListener("click", () => {
  const proj = getCurrentProject();
  if (!proj) return;
  const confirmed = window.confirm(`Remove "${proj.title}" from your portfolio?`);
  if (!confirmed) return;
  projects.splice(selectedIndex, 1);
  if (selectedIndex >= projects.length) {
    selectedIndex = Math.max(0, projects.length - 1);
  }
  markUnsaved();
  renderSidebar();
  renderEditor();
  showToast(`Removed "${proj.title}" — click Save to persist`);
});

// Save All Projects to public/projects-data.js
async function saveAllProjects() {
  const cleanProjects = projects.map((p) => {
    const copy = { ...p };
    delete copy._autoSlug;
    return copy;
  });

  const res = await fetch("/api/projects", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ projects: cleanProjects })
  });
  const data = await res.json();
  if (data.ok) {
    markSaved();
    showToast(data.message);
  } else {
    showToast(data.error || "Failed to save projects", true);
  }
}

document.getElementById("save-all-btn").addEventListener("click", saveAllProjects);

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
    e.preventDefault();
    saveAllProjects();
  }
});

// Push & Deploy to Firebase via GitHub Actions
document.getElementById("publish-btn").addEventListener("click", async () => {
  const btn = document.getElementById("publish-btn");
  btn.disabled = true;
  btn.textContent = "Saving & Pushing...";
  try {
    await saveAllProjects();
    const res = await fetch("/api/publish", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: "Update portfolio projects via Portfolio Admin Tool" })
    });
    const data = await res.json();
    if (data.ok) {
      showToast(data.message);
    } else {
      showToast(data.error || "Publish failed", true);
    }
  } catch (err) {
    showToast(`Publish error: ${err.message}`, true);
  } finally {
    btn.disabled = false;
    btn.textContent = "Push & Deploy to Firebase";
  }
});

document.addEventListener("DOMContentLoaded", loadProjects);

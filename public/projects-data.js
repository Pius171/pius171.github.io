/**
 * ============================================================================
 * PORTFOLIO PROJECTS DATA STORE (public/projects-data.js)
 * ============================================================================
 * Contains all 10 repositories tagged with `portfolio` on GitHub (Pius171).
 * Used by:
 *   - `projects.html` (vertical project cards feed with auto-scrolling carousels)
 *   - `project.html?id=<project.id>` (detailed single-page recruiter view)
 */

function createArchitectureSlide(code, stageLabel, title, subtitle, metrics, accentHex, secondaryHex) {
  const m1 = metrics[0] || "";
  const m2 = metrics[1] || "";
  const m3 = metrics[2] || "";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 380" width="640" height="380">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0b1120"/>
        <stop offset="100%" stop-color="#111827"/>
      </linearGradient>
      <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="${accentHex}" stop-opacity="0.9"/>
        <stop offset="100%" stop-color="${secondaryHex}" stop-opacity="0.9"/>
      </linearGradient>
      <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
        <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(148,163,184,0.08)" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="640" height="380" fill="url(#bg)"/>
    <rect width="640" height="380" fill="url(#grid)"/>
    <circle cx="540" cy="75" r="130" fill="${accentHex}" fill-opacity="0.09"/>
    <circle cx="100" cy="310" r="115" fill="${secondaryHex}" fill-opacity="0.09"/>
    <!-- Decorative circuit traces -->
    <path d="M 40 245 L 170 245 L 200 215 L 390 215 L 420 245 L 600 245" fill="none" stroke="${accentHex}" stroke-opacity="0.4" stroke-width="2"/>
    <circle cx="170" cy="245" r="4.5" fill="${accentHex}"/>
    <circle cx="390" cy="215" r="4.5" fill="${secondaryHex}"/>
    <!-- Stage pill -->
    <rect x="40" y="34" width="165" height="28" rx="14" fill="rgba(15,23,42,0.92)" stroke="${accentHex}" stroke-opacity="0.55"/>
    <text x="122" y="52" fill="${accentHex}" font-family="monospace" font-size="12" font-weight="bold" text-anchor="middle">${code} • ${stageLabel}</text>
    <!-- Main stage title -->
    <text x="40" y="118" fill="#f8fafc" font-family="sans-serif" font-size="23" font-weight="700">${title}</text>
    <text x="40" y="150" fill="#94a3b8" font-family="monospace" font-size="13">${subtitle}</text>
    <!-- Spec blocks -->
    <rect x="40" y="272" width="175" height="58" rx="8" fill="rgba(15,23,42,0.88)" stroke="rgba(148,163,184,0.2)"/>
    <text x="54" y="305" fill="#e2e8f0" font-family="monospace" font-size="11.5" font-weight="600">${m1}</text>
    <rect x="232" y="272" width="175" height="58" rx="8" fill="rgba(15,23,42,0.88)" stroke="rgba(148,163,184,0.2)"/>
    <text x="246" y="305" fill="#e2e8f0" font-family="monospace" font-size="11.5" font-weight="600">${m2}</text>
    <rect x="424" y="272" width="175" height="58" rx="8" fill="rgba(15,23,42,0.88)" stroke="rgba(148,163,184,0.2)"/>
    <text x="438" y="305" fill="#e2e8f0" font-family="monospace" font-size="11.5" font-weight="600">${m3}</text>
    <rect x="40" y="348" width="560" height="5" rx="2.5" fill="url(#accent)"/>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

window.PROJECTS_DATA = [
  {
    id: "fingerprint-access-control",
    title: "STM32 Biometric Fingerprint Access Control System",
    category: "Biometric Security & STM32 Firmware",
    description:
      "Standalone STM32 optical fingerprint door controller capable of enrolling up to 300 users with hardware RTC timekeeping, O(1) flash EEPROM circular audit logging, Master role guard, and dry-contact relay actuation.",
    detailedDescription: [
      "The STM32 Fingerprint Access Control System delivers high-reliability standalone physical security management using optical fingerprint verification. Engineered for resource-constrained real-time embedded environments, the system manages biometric DSP matching, local flash EEPROM persistence, non-blocking acoustic alerts, hardware RTC timekeeping, and power-managed relay driving without requiring a companion app or external clock IC.",
      "It operates an AS608 optical fingerprint DSP over hardware USART1 at 57,600 baud, executing two-pass image capture, feature vector extraction, fused template generation, and onboard flash storage for up to 300 fingerprints. User records are serialized into internal Flash EEPROM using a 0xA5 magic validation byte for O(1) constant-time direct address lookup.",
      "Sensitive administrative modes (Enrollment, User Deletion, Audit Log Viewing, and RTC Time Setting) are protected by a Master Fingerprint Authorization Gate and Sole Master Protection logic that prevents accidental deletion of the system's final administrator. A 20-record circular buffer in EEPROM logs timestamped building entry events backed by a CR2032 VBAT coin cell."
    ],
    highlights: [
      "Enrolls up to 300 fingerprints on-device with Master/Standard role assignment and Sole Master deletion guard",
      "O(1) direct-offset Flash EEPROM storage engine + 20-record circular timestamped audit log buffer",
      "Internal STM32 hardware RTC driven by 32.768 kHz LSE crystal with CR2032 VBAT battery backup retention",
      "Transistor-driven SRD 5V SPDT dry-contact relay output with flyback diode protection, SSD1306 I2C OLED UI, and 2.7 kHz piezo acoustic feedback"
    ],
    repoUrl: "https://github.com/Pius171/FingerPrint-Access-Control",
    images: [
      {
        src: "assets/projects/fingerprint-schematic.png",
        label: "1/4 • Full Schematic",
        caption: "Complete STM32, AS608 Optical Sensor, Relay Driver, VBAT RTC, and SSD1306 OLED Schematic"
      },
      {
        src: createArchitectureSlide(
          "STM32-BIO",
          "INTERCONNECT",
          "Hardware Interconnect Architecture",
          "STM32F411/F103 • AS608 USART1 • SSD1306 I2C1 • Relay K1",
          ["USART1: 57,600 Baud", "I2C1: 400kHz OLED", "GPIO PA4: Relay Q1"],
          "#10b981",
          "#06b6d4"
        ),
        label: "2/4 • Interconnect",
        caption: "Pin mapping across USART1 (PA2/PA3), I2C1 (PB6/PB7), 4-Button Keypad (PB12-PB15), and Relay Driver (PA4)"
      },
      {
        src: createArchitectureSlide(
          "STM32-BIO",
          "MEMORY MAP",
          "O(1) Flash EEPROM & Circular Audit Log",
          "Direct-Offset UserRecord (0x0000) & LogRecord Ring Buffer (0x0BB8)",
          ["300 User Slots", "Magic Byte: 0xA5", "20 Rolling Audit Logs"],
          "#06b6d4",
          "#3b82f6"
        ),
        label: "3/4 • EEPROM Map",
        caption: "Direct-offset EEPROM layout storing 300 10-byte UserRecords and 20 24-byte timestamped LogRecords"
      },
      {
        src: createArchitectureSlide(
          "STM32-BIO",
          "STATE MACHINE",
          "Multi-Mode On-Device OLED UI & Privilege Gate",
          "Access • Enroll • Delete (Scroll/Name) • Audit Logs • RTC Editor",
          ["Master Auth Gate", "Sole Master Guard", "Tri-Tone Audio Chimes"],
          "#8b5cf6",
          "#10b981"
        ),
        label: "4/4 • UI & Security",
        caption: "Finite State Machine governing Access verification, Master-gated enrollment/deletion, and 4-button OLED text entry"
      }
    ],
    skills: [
      "STM32",
      "C / C++",
      "AS608 Optical DSP",
      "UART",
      "I2C (SSD1306 OLED)",
      "Hardware RTC",
      "Flash EEPROM",
      "Schematic & PCB Design"
    ]
  },
  {
    id: "iot-energy-meter",
    title: "Industrial Cellular & RS-485 Modbus RTU IoT Energy Meter",
    category: "Industrial IoT & Metering",
    description:
      "ESP32-C3 (ESP-IDF & FreeRTOS) industrial smart energy gateway polling Modbus RTU power analyzers over RS-485 and streaming telemetry via Cellular PPPoS & MQTT to ThingsBoard.",
    detailedDescription: [
      "Engineered an industrial-grade IoT energy metering and telemetry firmware stack on the ESP32-C3 SoC using the native ESP-IDF framework and FreeRTOS. The system interfaces with commercial RS-485 Modbus RTU power meters (including Circuitor Cirwatt B series analyzers) to continuously extract voltage, current, active power, power factor, frequency, and cumulative energy.",
      "A dedicated core-pinned FreeRTOS task (`modbus_polling_task`) manages deterministic RS-485 framing, CRC validation, and exception decoding (-1 CRC mismatch, -2 slave timeout, -3 Modbus exception) so communication faults are isolated and never corrupt historical telemetry logs.",
      "Cellular backhaul is established using a custom PPPoS (Point-to-Point Protocol over Serial) modem driver (`myPPP`), streaming JSON telemetry and diagnostic error states over MQTT (with offline outbox buffering) to ThingsBoard. Includes a LittleFS-backed local captive web server (`config_server`) for uploading meter register maps and provisioning credentials."
    ],
    highlights: [
      "Dedicated FreeRTOS task architecture separating RS-485 Modbus RTU polling from PPPoS cellular networking",
      "Custom PPPoS cellular modem integration with MQTT outbox persistence for zero data loss during connectivity drops",
      "Dynamic JSON register-map parser supporting multiple commercial industrial sub-meters via LittleFS storage",
      "Built-in local HTTP configuration portal for field provisioning and diagnostic status monitoring"
    ],
    repoUrl: "https://github.com/Pius171/IoT-Energy-Meter",
    images: [
      {
        src: createArchitectureSlide(
          "ESP-IDF",
          "ARCHITECTURE",
          "ESP32-C3 Industrial Metering Pipeline",
          "RS-485 Modbus RTU Slave Polling -> FreeRTOS Queue -> Cellular PPPoS",
          ["MCU: ESP32-C3FH4", "UART2: RS-485 Modbus", "UART1: Cellular PPPoS"],
          "#10b981",
          "#06b6d4"
        ),
        label: "1/4 • Architecture",
        caption: "End-to-end data flow from industrial RS-485 power analyzers to ThingsBoard Cloud via ESP32-C3"
      },
      {
        src: createArchitectureSlide(
          "MODBUS-RTU",
          "PARSER ENGINE",
          "Deterministic Modbus RTU Parser & Error Filter",
          "CRC-16 Validation • Exception Code Isolation • JSON Profile Loader",
          ["Voltage / Current", "Power Factor / Freq", "Fault Code Filtering"],
          "#06b6d4",
          "#3b82f6"
        ),
        label: "2/4 • Modbus Engine",
        caption: "Custom C++ Modbus RTU frame parser isolating CRC/timeout errors from valid energy telemetry"
      },
      {
        src: createArchitectureSlide(
          "CELLULAR-PPP",
          "TELEMETRY",
          "PPPoS Cellular Stack & MQTT Outbox Buffering",
          "Resilient Cloud Synchronization & Device Provisioning for ThingsBoard",
          ["PPPoS Data Mode", "MQTT Offline Outbox", "ThingsBoard Telemetry"],
          "#8b5cf6",
          "#10b981"
        ),
        label: "3/4 • Cellular MQTT",
        caption: "PPPoS cellular modem state machine and MQTT client with automatic reconnection"
      },
      {
        src: createArchitectureSlide(
          "LITTLEFS",
          "WEB PORTAL",
          "Embedded LittleFS Configuration Web Server",
          "On-Device JSON Meter Profile Upload & Field Commissioning UI",
          ["LittleFS Partition", "HTTP Config Server", "Dynamic JSON Profiles"],
          "#f59e0b",
          "#10b981"
        ),
        label: "4/4 • Config Server",
        caption: "Embedded HTTP server serving flash_data/index.html for field meter configuration"
      }
    ],
    skills: [
      "ESP-IDF Framework",
      "FreeRTOS",
      "C / C++",
      "ESP32-C3",
      "Modbus RTU",
      "RS-485",
      "Cellular (PPPoS)",
      "MQTT",
      "ThingsBoard",
      "LittleFS"
    ]
  },
  {
    id: "ad4112-stm32-hal-library",
    title: "AD4112 24-Bit Sigma-Delta ADC STM32 HAL Driver Library",
    category: "Custom Peripheral Drivers",
    description:
      "Comprehensive STM32 HAL C driver for the Analog Devices AD4112/AD717x 24-bit Sigma-Delta ADC supporting 16 channels, 8 setup profiles, differential/single-ended sensing, and system calibration.",
    detailedDescription: [
      "Adapted and engineered an STM32 HAL-compatible C driver library for the Analog Devices AD4112 (and AD717x family) 24-bit Sigma-Delta Analog-to-Digital Converter, enabling high-precision industrial voltage and 4–20 mA current loop measurements over full-duplex SPI.",
      "The library exposes clean APIs for configuring all 16 programmable channels, mapping differential or single-ended analog input pairs (`VIN0_VIN1` through `VIN7_VINCOM` and current inputs `IIN0P_IIN0M`), and binding channels to 8 independent Setup configurations (`SETUPCON0`–`SETUPCON7`) with selectable reference sources (Internal 2.5V, External `REFIN+/-`, or `AVDD-AVSS`), input/reference buffers, and bipolar/unipolar coding.",
      "Includes a unified calibration engine (`calibrate()`) supporting all four hardware calibration modes—Internal Offset, Internal Gain, System Offset, and System Gain—alongside comprehensive register-level documentation for `IFMODE`, `FILTCON`, `OFFSET`, and `GAIN` registers."
    ],
    highlights: [
      "Full STM32 HAL SPI integration (`CPOL=HIGH`, `CPHA=2 Edge`) with hardware Chip Select (CS) management",
      "Supports 16 channels and 8 independent setup profiles for mixed sensor types (differential voltage & current loops)",
      "Built-in 4-mode calibration helper (Internal & System Gain/Offset calibration) with 24-bit register persistence",
      "Compatible across Analog Devices AD4111, AD4112, AD4114, AD4115, AD4116, and AD717x ADC families"
    ],
    repoUrl: "https://github.com/Pius171/AD4112-STM32-HAL-LIBRARY",
    images: [
      {
        src: "assets/projects/ad4112-channels.png",
        label: "1/4 • Channel Mapping",
        caption: "AD4112 16-Channel to 8-Setup Architecture & Analog Input Matrix"
      },
      {
        src: "assets/projects/ad4112-setup.png",
        label: "2/4 • Setup Config",
        caption: "Setup Configuration Registers (Reference Selection, Input Buffers, Polarity, Filter & Gain/Offset)"
      },
      {
        src: "assets/projects/ad4112-spi-mode.png",
        label: "3/4 • CubeMX SPI Mode",
        caption: "STM32CubeMX Full-Duplex Master SPI Peripheral Configuration"
      },
      {
        src: "assets/projects/ad4112-spi-params.png",
        label: "4/4 • SPI Timing",
        caption: "SPI Clock Polarity (CPOL=High) and Phase (CPHA=2 Edge) Configuration for AD4112 Timing"
      }
    ],
    skills: [
      "C",
      "STM32Cube",
      "STM32 HAL",
      "SPI",
      "24-Bit Sigma-Delta ADC",
      "Custom Driver Development",
      "Analog Calibration"
    ]
  },
  {
    id: "esp8266-wifi-extender",
    title: "ESP8266 NAPT Wi-Fi Range Extender with Captive Web Portal",
    category: "Wireless Networking & Embedded Web",
    description:
      "ESP8266 Wi-Fi NAT range extender featuring an asynchronous web portal for live network scanning, AP credential provisioning, multi-rate LED diagnostic feedback, and factory reset.",
    detailedDescription: [
      "Designed and built a standalone Wi-Fi range extender powered by the ESP8266 using Network Address and Port Translation (NAPT) to bridge dead-zone rooms to an upstream home or office router without requiring serial console configuration.",
      "To solve the usability limitations of existing bare-bones firmware repeaters, this project integrates an asynchronous embedded web server (`ESPAsyncWebServer` & `ESPAsyncTCP`) at `192.168.4.1` that scans nearby Wi-Fi networks, lets users select an upstream SSID, enter credentials, and customize the repeater's broadcast AP name directly from any phone or laptop browser.",
      "Implements distinct blink-rate state diagnostics on the onboard status LED (1000 ms blink when unconfigured in captive portal mode, solid ON while negotiating upstream association, and 200 ms fast blink when NAPT routing is active) plus a hardware factory-reset trigger."
    ],
    highlights: [
      "Full NAPT packet forwarding on ESP8266 with daisy-chain support for multi-hop coverage expansion",
      "Embedded asynchronous web management UI (`WM.cpp` / `WM.h`) with live Wi-Fi network scanning",
      "Deterministic 4-state LED blink-rate diagnostic engine for headless troubleshooting",
      "Pre-compiled NodeMCU binary (`esptool.py` ready) and full Arduino C++ source code"
    ],
    repoUrl: "https://github.com/Pius171/esp8266-wifi-extender",
    images: [
      {
        src: "assets/projects/wifi-extender-ui.png",
        label: "1/3 • Web Config UI",
        caption: "Embedded Captive Portal UI at 192.168.4.1 for scanning Wi-Fi networks and setting AP name"
      },
      {
        src: "assets/projects/wifi-extender-speed1.png",
        label: "2/3 • Upstream Benchmark",
        caption: "Baseline router throughput test prior to NAPT repeater hop"
      },
      {
        src: "assets/projects/wifi-extender-speed2.png",
        label: "3/3 • Extender Benchmark",
        caption: "Repeater NAPT throughput verification across extended coverage zone"
      }
    ],
    skills: [
      "C / C++",
      "ESP8266",
      "Arduino Core",
      "Wi-Fi (NAPT Routing)",
      "ESPAsyncWebServer",
      "HTML / CSS",
      "esptool"
    ]
  },
  {
    id: "blues-energy-monitor",
    title: "Cellular IoT Power Consumption Monitor & Remote Load Cut-Off",
    category: "Cellular IoT & Smart Energy",
    description:
      "ESP32 and PZEM-004Tv30 energy monitor paired with a Blues Wireless Cellular Notecard to track real-time power usage, send threshold push notifications, and actuate remote load cut-off.",
    detailedDescription: [
      "Developed a connected AC power monitoring and load-control unit combining an ESP32 microcontroller, a PZEM-004Tv30 power sensor over hardware UART (`Serial2`), and a Blues Wireless Cellular Notecard over I2C (`SDA=19`, `SCL=21`).",
      "The system continuously measures connected load consumption, reports telemetry packets to Notehub/cloud dashboards, and dispatches instant push notifications when user-defined energy or power thresholds are crossed.",
      "Equipped with a hardware interrupt attention pin (`ATTN_PIN`) and non-volatile EEPROM state persistence (`EEPROM.read(0)`), the controller can remotely cut off power to high-draw appliances via a switching relay and automatically restore the last valid load state following a mains brownout or power cycle."
    ],
    highlights: [
      "Real-time AC voltage, current, power, and cumulative kWh sensing via PZEM-004Tv30 over UART",
      "Global cellular telemetry and inbound command syncing via Blues Wireless Notecard (eSIM & external SIM support)",
      "Automated threshold alert notifications and remote relay load disconnection",
      "EEPROM-backed relay state persistence across mains power outages"
    ],
    repoUrl: "https://github.com/Pius171/Blues-Energy-Monitor",
    images: [
      {
        src: createArchitectureSlide(
          "BLUES-IOT",
          "SYSTEM DESIGN",
          "Cellular Energy Monitor & Relay Controller",
          "ESP32 • PZEM-004Tv30 (UART2) • Blues Notecard (I2C) • Cut-Off Relay",
          ["Sensor: PZEM-004Tv30", "I2C: Blues Notecard", "EEPROM State Recovery"],
          "#10b981",
          "#06b6d4"
        ),
        label: "1/2 • System Architecture",
        caption: "Hardware interconnect between ESP32, PZEM-004Tv30 energy module, Blues Cellular Notecard, and load relay"
      },
      {
        src: createArchitectureSlide(
          "BLUES-IOT",
          "CLOUD CONTROL",
          "Threshold Push Alerts & Remote Load Cut-Off",
          "Bi-Directional Notehub JSON Sync & ATTN Interrupt Handling",
          ["3000ms Poll Interval", "Instant Push Alerts", "Remote Relay Cut-Off"],
          "#06b6d4",
          "#3b82f6"
        ),
        label: "2/2 • Telemetry & Control",
        caption: "Cloud telemetry reporting and remote relay actuation workflow"
      }
    ],
    skills: [
      "C / C++",
      "ESP32",
      "Arduino Core",
      "Cellular (Blues Notecard)",
      "PZEM-004Tv30",
      "UART",
      "I2C",
      "EEPROM"
    ]
  },
  {
    id: "esp32-mesh-temperature-monitoring",
    title: "ESP32 Self-Healing Mesh Network for Remote Temperature Monitoring",
    category: "Wireless Sensor Mesh & Cellular Backhaul",
    description:
      "Array of ESP32 nodes with DS18B20 temperature sensors connected in a self-healing Wi-Fi mesh network where a border-router node aggregates and pushes readings to the cloud via Cellular Notecard.",
    detailedDescription: [
      "Architected a multi-node wireless temperature monitoring network designed for large facilities and cold-chain environments where individual sensor nodes sit far beyond the reach of a single Wi-Fi access point.",
      "Non-router sensor nodes interface with digital DS18B20 temperature probes and form an autonomous, self-healing multi-hop topology using the `painlessMesh` protocol on port 5555, dynamically routing sensor payloads across peer ESP32 nodes.",
      "A designated border-router ESP32 node receives broadcasted and routed mesh packets (`receivedCallback`), packages the sender node ID and temperature payload into JSON objects, and syncs them to the cloud over I2C using a Blues Wireless Cellular Notecard."
    ],
    highlights: [
      "Self-organizing, self-healing ESP32 Wi-Fi mesh topology using `painlessMesh` and cooperative task scheduling",
      "Dedicated border-router gateway bridging local mesh traffic to cellular cloud backhaul via Blues Notecard",
      "Hardware override/reset button allowing field sensor nodes to re-bind to a new router dynamically",
      "Built and structured for multi-target deployment using PlatformIO and Arduino frameworks"
    ],
    repoUrl: "https://github.com/Pius171/ESP32-Mesh-Remote-Temperature-Monitoring",
    images: [
      {
        src: createArchitectureSlide(
          "ESP-MESH",
          "TOPOLOGY",
          "Multi-Hop DS18B20 Sensor Mesh Network",
          "Distributed ESP32 Sensor Nodes -> painlessMesh (Port 5555) -> Router Node",
          ["Sensor: DS18B20 1-Wire", "Mesh: painlessMesh", "Auto Time-Sync"],
          "#06b6d4",
          "#10b981"
        ),
        label: "1/2 • Mesh Topology",
        caption: "Distributed ESP32 + DS18B20 non-router nodes relaying temperature frames across a self-healing mesh"
      },
      {
        src: createArchitectureSlide(
          "ESP-MESH",
          "CLOUD ROUTER",
          "Cellular Border-Router Gateway Node",
          "Mesh Packet Aggregation -> I2C Blues Notecard -> Cloud Sync",
          ["I2C Pins: GPIO 16/17", "JSON Note Packaging", "Router Re-Bind Button"],
          "#8b5cf6",
          "#06b6d4"
        ),
        label: "2/2 • Border Router",
        caption: "Border-router firmware translating incoming mesh broadcasts into cellular `note.add` cloud transactions"
      }
    ],
    skills: [
      "C / C++",
      "ESP32",
      "Wi-Fi Mesh (painlessMesh)",
      "Cellular (Blues Notecard)",
      "DS18B20 (1-Wire)",
      "I2C",
      "PlatformIO"
    ]
  },
  {
    id: "arduino-water-system-monitor",
    title: "Industrial High-Voltage Pump & Reservoir Water Monitoring System",
    category: "Industrial Automation & Cloud Telemetry",
    description:
      "ESP32 industrial water plant monitor measuring reservoir volume via ultrasonic sensing, tracking dual high-voltage pump contactors and thermal overload trip states, logging to SD card, and syncing to Arduino Cloud.",
    detailedDescription: [
      "Designed and deployed an ESP32-based industrial water plant monitoring system engineered to supervise a 20m × 20m reservoir and two high-voltage three-phase water pumps.",
      "The controller continuously computes water volume using an ultrasonic depth sensor (`PIN_TRIG=16`, `PIN_ECHO=17`) while monitoring four isolated auxiliary contact inputs (`GPIO 26, 27, 32, 33`) wired to the Normally Open (NO) contacts of the main pump contactors (`K7`, `K8`) and the fault contacts of the thermal overload relays (`K5`, `K7`).",
      "Every state transition—whether a pump starts running, stops, or trips due to a thermal overload fault—is timestamped and logged locally to an SPI SD card and synchronized in real time to the Arduino IoT Cloud dashboard, with `WiFiManager` providing captive-portal Wi-Fi provisioning."
    ],
    highlights: [
      "Interfaces safely with high-voltage motor control panels via contactor NO auxiliary contacts and thermal overload trip relays",
      "Real-time reservoir volume calculation via ultrasonic level sensing",
      "Dual-redundant persistence: local SPI SD card data logging + live Arduino IoT Cloud telemetry",
      "Zero-hardcoding network setup using `WiFiManager` password-protected captive portal"
    ],
    repoUrl: "https://github.com/Pius171/Arduino-Water-System-Monitor",
    images: [
      {
        src: "assets/projects/water-monitor-schematic.png",
        label: "1/2 • Control Schematic",
        caption: "High-voltage pump contactor (K7/K8) and thermal overload relay (K5/K7) monitoring schematic"
      },
      {
        src: createArchitectureSlide(
          "WATER-IOT",
          "TELEMETRY",
          "Reservoir Ultrasonic & Pump Fault Telemetry",
          "ESP32 • Ultrasonic Level • Dual Pump State • SD Logger • Arduino Cloud",
          ["Pump 1/2 Run & Trip", "SPI SD Card Logger", "Arduino IoT Cloud"],
          "#10b981",
          "#06b6d4"
        ),
        label: "2/2 • System Pipeline",
        caption: "ESP32 firmware pipeline combining ultrasonic volume calculation, contactor fault detection, SD logging, and cloud sync"
      }
    ],
    skills: [
      "C / C++",
      "ESP32",
      "Arduino Core",
      "Industrial Motor & Contactor Sensing",
      "Ultrasonic Sensor",
      "SPI (SD Card)",
      "Wi-Fi (WiFiManager)",
      "Arduino IoT Cloud"
    ]
  },
  {
    id: "blind-assist",
    title: "Blind-Assist: Wearable BLE Proximity & Obstacle Alert System",
    category: "Assistive Hardware & BLE Systems",
    description:
      "ESP32 assistive BLE system helping visually impaired users navigate indoor spaces using a wearable BLE advertising Beacon and distributed obstacle Nodes that trigger acoustic proximity alerts.",
    detailedDescription: [
      "Blind-Assist is an assistive hardware ecosystem designed to help individuals who recently experienced vision loss safely navigate their home environment without bumping into furniture and obstacles while adapting to their surroundings.",
      "The architecture consists of two custom ESP32 devices: a wearable **Beacon** worn by the user that continuously broadcasts a custom BLE Service and Characteristic UUID, and stationary **Nodes** mounted on household hazards that scan for the Beacon's RSSI proximity and emit directional acoustic alerts when the user approaches.",
      "To prevent the CD42 lithium-ion battery power-bank module on the low-current wearable Beacon from auto-shutting down, a dedicated single-core FreeRTOS periodic software timer (`xTimerCreate`) pulses the CD42 `KEY_PIN` every 20 seconds to maintain continuous operation. The repository also includes the custom `smart-eyes` PCB Gerber fabrication files and an Android companion app (`BlindAssit.apk`)."
    ],
    highlights: [
      "Dual-node BLE proximity architecture (Wearable Advertising Beacon + Stationary RSSI Scanning Obstacle Nodes)",
      "Single-core FreeRTOS configuration with periodic software timer pulse keeping the CD42 Li-Ion charger active",
      "Custom PCB layout (`smart-eyes` Gerber package) and Android mobile companion application (`.apk` / `.aia`)",
      "Published full hardware & firmware engineering walkthrough on Hackster.io"
    ],
    repoUrl: "https://github.com/Pius171/Blind-Assist",
    images: [
      {
        src: "assets/projects/blind-assist-libs.png",
        label: "1/3 • BLE Beacon Stack",
        caption: "ESP32 BLE Server, Advertising UUID, and CD42 Charger Keep-Alive Configuration"
      },
      {
        src: "assets/projects/blind-assist-rtos.png",
        label: "2/3 • FreeRTOS Core Config",
        caption: "Single-core FreeRTOS configuration and software timer setup for low-power wearable operation"
      },
      {
        src: createArchitectureSlide(
          "BLIND-ASSIST",
          "SYSTEM & PCB",
          "Wearable BLE Beacon + Obstacle Node & Custom PCB",
          "Custom 'smart-eyes' PCB Gerber Package • BLE Proximity RSSI • Android App",
          ["BLE Service UUID", "CD42 Keep-Alive Timer", "Custom Gerber PCB"],
          "#10b981",
          "#8b5cf6"
        ),
        label: "3/3 • Hardware Architecture",
        caption: "End-to-end proximity detection workflow between the wearable Beacon, room Nodes, and companion app"
      }
    ],
    skills: [
      "C / C++",
      "ESP32",
      "FreeRTOS",
      "BLE / Bluetooth",
      "EasyEDA (PCB Gerber)",
      "Battery Management",
      "Arduino Core"
    ]
  },
  {
    id: "micropython-onesignal-library",
    title: "MicroPython & Python OneSignal Messaging SDK Library",
    category: "Open-Source Embedded Python SDK",
    description:
      "Lightweight MicroPython and Python library for ESP32 and ESP8266 enabling microcontrollers to dispatch OneSignal push notifications, Twilio SMS messages, and HTML emails over HTTPS.",
    detailedDescription: [
      "Created an open-source, memory-efficient client library (`Onesignal.py`) compatible with both MicroPython (on resource-constrained ESP32 and ESP8266 microcontrollers) and standard CPython.",
      "The library abstracts OneSignal's REST API into three intuitive classes: `Notifier` (for broadcasting push notifications to user segments or targeting individual devices via unique `player_id`), `SMS_Messenger` (for dispatching transactional SMS text messages via Twilio integration), and `Mailer` (for sending rich HTML emails to segments or specific email addresses).",
      "Designed for smart-home and IoT edge devices—such as doorbell cameras, security sensors, and industrial alarms—allowing microcontrollers to trigger multi-channel human alerts in just three lines of Python code."
    ],
    highlights: [
      "Cross-compatible with MicroPython (ESP32 / ESP8266) and standard Python 3 environments",
      "Three modular messaging classes: `Notifier` (Push), `SMS_Messenger` (Twilio SMS), and `Mailer` (HTML Email)",
      "Supports both segment-wide broadcasts (`notify_segment`) and targeted single-user alerts (`notify_user`)",
      "Includes complete example scripts (`send_notification.py`, `send_SMS.py`, `send_mail.py`) and Thonny IDE deployment guide"
    ],
    repoUrl: "https://github.com/Pius171/Micropython-Onesignal-library-",
    images: [
      {
        src: "assets/projects/onesignal-thonny.png",
        label: "1/3 • Thonny IDE Setup",
        caption: "Deploying Onesignal.py directly to an ESP32/ESP8266 MicroPython filesystem via Thonny IDE"
      },
      {
        src: "assets/projects/onesignal-save.png",
        label: "2/3 • Device Filesystem",
        caption: "Saving the library onto the microcontroller's onboard flash storage"
      },
      {
        src: "assets/projects/onesignal-keys.png",
        label: "3/3 • API Integration",
        caption: "Configuring OneSignal App ID and REST API Keys for push, SMS, and email dispatch"
      }
    ],
    skills: [
      "MicroPython",
      "Python",
      "ESP32 & ESP8266",
      "HTTP(S) REST APIs",
      "Wi-Fi",
      "Open-Source Library Design"
    ]
  },
  {
    id: "ventilator",
    title: "Automated Resuscitation Bag Emergency Ventilator Controller",
    category: "Medical & Mechatronic Control",
    description:
      "Microcontroller-based ventilator controller driving a variable-speed servo actuator to compress a resuscitation bag with configurable stroke angle, speed, and EEPROM-persisted settings via a 16×2 LCD UI.",
    detailedDescription: [
      "Developed the embedded control firmware and hardware interface for a low-cost mechanical ventilator operating a variable-speed servo actuator (`VarSpeedServo`) that rhythmically compresses a manual resuscitation bag (Ambu bag).",
      "The user interface features a 16×2 Hitachi HD44780 character LCD and a 4-button tactile keypad (`MENU`, `INCREMENT`, `DECREMENT`, and `SAVE`) allowing clinicians or operators to adjust compression angle (tidal volume) and actuator speed (respiration rate) on the fly.",
      "Operating parameters are persisted in non-volatile EEPROM memory so the ventilator immediately resumes its calibrated stroke and speed settings following any power interruption."
    ],
    highlights: [
      "Variable-speed servo motion control (`VarSpeedServo`) governing compression stroke angle and respiration cadence",
      "Interactive 16×2 LCD menu system with 4-button tactile keypad (`SAVE`, `INCREMENT`, `DECREMENT`, `MENU`)",
      "Non-volatile EEPROM storage preserving tidal angle and speed parameters across power cycles",
      "Complete hardware wiring schematic and public-domain embedded C++ source code"
    ],
    repoUrl: "https://github.com/Pius171/Ventilator",
    images: [
      {
        src: "assets/projects/ventilator-schematic.png",
        label: "1/1 • Hardware Schematic",
        caption: "Complete circuit schematic showing MCU, 16x2 LCD interface, 4-button control keypad, and servo actuator connections"
      }
    ],
    skills: [
      "C / C++",
      "Arduino Core",
      "Servo Actuator Control",
      "16x2 Character LCD",
      "EEPROM",
      "Embedded UI & Control"
    ]
  }
];

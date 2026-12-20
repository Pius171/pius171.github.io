/**
 * ============================================================================
 * PORTFOLIO PROJECTS DATA STORE (public/projects-data.js)
 * ============================================================================
 * Managed by the local Portfolio Admin Tool (portfolio-admin/).
 * Used by:
 *   - projects.html (vertical project cards feed with auto-scrolling carousels)
 *   - project.html?id=<project.id> (detailed single-page recruiter view)
 */

window.PROJECTS_DATA = [
  {
    "id": "fingerprint-access-control",
    "title": "STM32 Biometric Fingerprint Access Control System",
    "category": "Biometric Security & STM32 Firmware",
    "description": "Standalone STM32 optical fingerprint door controller capable of enrolling up to 300 users with hardware RTC timekeeping, O(1) flash EEPROM circular audit logging, Master role guard, and dry-contact relay actuation.",
    "detailedDescription": [
      "The STM32 Fingerprint Access Control System delivers high-reliability standalone physical security management using optical fingerprint verification. Engineered for resource-constrained real-time embedded environments, the system manages biometric DSP matching, local flash EEPROM persistence, non-blocking acoustic alerts, hardware RTC timekeeping, and power-managed relay driving without requiring a companion app or external clock IC.",
      "It operates an AS608 optical fingerprint DSP over hardware USART1 at 57,600 baud, executing two-pass image capture, feature vector extraction, fused template generation, and onboard flash storage for up to 300 fingerprints. User records are serialized into internal Flash EEPROM using a 0xA5 magic validation byte for O(1) constant-time direct address lookup.",
      "Sensitive administrative modes (Enrollment, User Deletion, Audit Log Viewing, and RTC Time Setting) are protected by a Master Fingerprint Authorization Gate and Sole Master Protection logic that prevents accidental deletion of the system's final administrator. A 20-record circular buffer in EEPROM logs timestamped building entry events backed by a CR2032 VBAT coin cell."
    ],
    "highlights": [
      "Enrolls up to 300 fingerprints on-device with Master/Standard role assignment and Sole Master deletion guard",
      "O(1) direct-offset Flash EEPROM storage engine + 20-record circular timestamped audit log buffer",
      "Internal STM32 hardware RTC driven by 32.768 kHz LSE crystal with CR2032 VBAT battery backup retention",
      "Transistor-driven SRD 5V SPDT dry-contact relay output with flyback diode protection, SSD1306 I2C OLED UI, and 2.7 kHz piezo acoustic feedback"
    ],
    "repoUrl": "https://github.com/Pius171/FingerPrint-Access-Control",
    "images": [
      {
        "src": "assets/projects/1797759706837-enhanced.jpg",
        "label": "1/3 • Project Image",
        "caption": ""
      },
      {
        "src": "assets/projects/fingerprint-schematic.png",
        "label": "2/3 • Full Schematic",
        "caption": "Complete STM32, AS608 Optical Sensor, Relay Driver, VBAT RTC, and SSD1306 OLED Schematic"
      },
      {
        "src": "assets/projects/1797760128219-image3.jpeg",
        "label": "3/4 Printed Circuit Board (PCB)",
        "caption": ""
      }
    ],
    "skills": [
      "STM32",
      "C / C++",
      "UART",
      "I2C (SSD1306 OLED)",
      "Hardware RTC",
      "Flash EEPROM",
      "Schematic & PCB Design"
    ],
    "demoVideoUrl": "https://youtu.be/TMTetNd9Kzo"
  },
  {
    "id": "iot-energy-meter",
    "title": "Industrial Cellular & RS-485 Modbus RTU IoT Energy Meter",
    "category": "Industrial IoT & Metering",
    "description": "ESP32 (ESP-IDF & FreeRTOS) industrial smart energy gateway polling Modbus RTU power analyzers over RS-485 and streaming telemetry via Cellular PPPoS & MQTT to ThingsBoard.",
    "detailedDescription": [
      "Engineered an industrial-grade IoT energy metering and telemetry firmware stack on the ESP32 SoC using the native ESP-IDF framework and FreeRTOS. The system interfaces with commercial RS-485 Modbus RTU power meters (including Circuitor Cirwatt B series Meters) to continuously extract voltage, current, active power, power factor, frequency, and cumulative energy.",
      "A dedicated core-pinned FreeRTOS task (`modbus_polling_task`) manages deterministic RS-485 framing, CRC validation, and exception decoding (-1 CRC mismatch, -2 slave timeout, -3 Modbus exception) so communication faults are isolated and never corrupt historical telemetry logs.",
      "Cellular backhaul is established using a custom PPPoS (Point-to-Point Protocol over Serial) modem driver (`myPPP`), streaming JSON telemetry and diagnostic error states over MQTT (with offline outbox buffering) to ThingsBoard. Includes a LittleFS-backed local captive web server (`config_server`) for uploading meter register maps and provisioning credentials."
    ],
    "highlights": [
      "Dedicated FreeRTOS task architecture separating RS-485 Modbus RTU polling from PPPoS cellular networking",
      "Custom PPPoS cellular modem integration with MQTT outbox persistence for zero data loss during connectivity drops",
      "Dynamic JSON register-map parser supporting multiple commercial industrial sub-meters via LittleFS storage",
      "Built-in local HTTP configuration portal for field provisioning"
    ],
    "repoUrl": "https://github.com/Pius171/My-IoT-Energy-Meter",
    "images": [
      {
        "src": "assets/projects/1797761426451-board-v1.jpeg",
        "label": "1/4 • Circuit Board V1",
        "caption": ""
      },
      {
        "src": "assets/projects/1797761451821-board-v2.jpeg",
        "label": "2/4 •Circuit Board V2",
        "caption": ""
      },
      {
        "src": "assets/projects/1797761983886-meter.jpeg",
        "label": "3/4 The Meter",
        "caption": ""
      },
      {
        "src": "assets/projects/1797762303881-dashboard.jpeg",
        "label": "4/4 • Thingsboard Dashboard",
        "caption": ""
      }
    ],
    "skills": [
      "ESP-IDF Framework",
      "FreeRTOS",
      "C / C++",
      "Modbus RTU",
      "RS-485",
      "Cellular (PPPoS)",
      "MQTT",
      "ThingsBoard",
      "LittleFS",
      "ESP32"
    ],
    "demoVideoUrl": "https://youtu.be/DFfmJgfR-Qw"
  },
  {
    "id": "blues-energy-monitor",
    "title": "Cellular IoT Power Consumption Monitor & Remote Load Cut-Off",
    "category": "Cellular IoT & Smart Energy",
    "description": "ESP32 and PZEM-004Tv30 energy monitor paired with a Blues Wireless Cellular Notecard to track real-time power usage, send threshold push notifications, and actuate remote load cut-off.",
    "detailedDescription": [
      "Developed a connected AC power monitoring and load-control unit combining an ESP32 microcontroller, a PZEM-004Tv30 power sensor over hardware UART (`Serial2`), and a Blues Wireless Cellular Notecard over I2C (`SDA=19`, `SCL=21`).",
      "The system continuously measures connected load consumption, reports telemetry packets to Notehub/cloud dashboards, and dispatches instant push notifications when user-defined energy or power thresholds are crossed.",
      "Equipped with a hardware interrupt attention pin (`ATTN_PIN`) and non-volatile EEPROM state persistence (`EEPROM.read(0)`), the controller can remotely cut off power to high-draw appliances via a switching relay and automatically restore the last valid load state following a mains brownout or power cycle."
    ],
    "highlights": [
      "Real-time AC voltage, current, power, and cumulative kWh sensing via PZEM-004Tv30 over UART",
      "Global cellular telemetry and inbound command syncing via Blues Wireless Notecard",
      "Automated threshold alert notifications and remote relay load disconnection",
      "EEPROM-backed relay state persistence across mains power outages"
    ],
    "repoUrl": "https://www.hackster.io/pius4109/energy-monitor-with-blues-notecard-a0599f",
    "images": [
      {
        "src": "assets/projects/1797763587267-energy-montior-image.png",
        "label": "1/3 • The Hardware",
        "caption": "Hardware interconnect between ESP32, PZEM-004Tv30 energy module, Blues Cellular Notecard, and load relay"
      },
      {
        "src": "assets/projects/1797763603923-schematic_blues-energy-monitoring_2024-12-28_rtfyxhpph1.png",
        "label": "2/3 • Schematic Diagram",
        "caption": ""
      },
      {
        "src": "assets/projects/1797763759122-energy-monitor-blynk.avif",
        "label": "3/3 • Dashboard on Blynk",
        "caption": ""
      }
    ],
    "skills": [
      "C / C++",
      "ESP32",
      "Arduino Core",
      "Cellular (Blues Notecard)",
      "PZEM-004Tv30",
      "UART",
      "I2C",
      "EEPROM"
    ],
    "demoVideoUrl": "https://youtu.be/1m90fkixAHI?si=DltaJerlOkexQKKC"
  },
  {
    "id": "ad4112-stm32-hal-library",
    "title": "AD4112 24-Bit Sigma-Delta ADC STM32 HAL Driver Library",
    "category": "Custom Peripheral Drivers",
    "description": "Comprehensive STM32 HAL C driver for the Analog Devices AD4112/AD717x 24-bit Sigma-Delta ADC supporting 16 channels, 8 setup profiles, differential/single-ended sensing, and system calibration.",
    "detailedDescription": [
      "Adapted and engineered an STM32 HAL-compatible C driver library for the Analog Devices AD4112 (and AD717x family) 24-bit Sigma-Delta Analog-to-Digital Converter, enabling high-precision industrial voltage and 4–20 mA current loop measurements over full-duplex SPI.",
      "The library exposes clean APIs for configuring all 16 programmable channels, mapping differential or single-ended analog input pairs (`VIN0_VIN1` through `VIN7_VINCOM` and current inputs `IIN0P_IIN0M`), and binding channels to 8 independent Setup configurations (`SETUPCON0`–`SETUPCON7`) with selectable reference sources (Internal 2.5V, External `REFIN+/-`, or `AVDD-AVSS`), input/reference buffers, and bipolar/unipolar coding.",
      "Includes a unified calibration engine (`calibrate()`) supporting all four hardware calibration modes—Internal Offset, Internal Gain, System Offset, and System Gain—alongside comprehensive register-level documentation for `IFMODE`, `FILTCON`, `OFFSET`, and `GAIN` registers."
    ],
    "highlights": [
      "Full STM32 HAL SPI integration (`CPOL=HIGH`, `CPHA=2 Edge`) with hardware Chip Select (CS) management",
      "Supports 16 channels and 8 independent setup profiles for mixed sensor types (differential voltage & current loops)",
      "Built-in 4-mode calibration helper (Internal & System Gain/Offset calibration) with 24-bit register persistence",
      "Compatible across Analog Devices AD4111, AD4112, AD4114, AD4115, AD4116, and AD717x ADC families"
    ],
    "repoUrl": "https://github.com/Pius171/AD4112-STM32-HAL-LIBRARY",
    "images": [
      {
        "src": "assets/projects/ad4112-channels.png",
        "label": "1/4 • Channel Mapping",
        "caption": "AD4112 16-Channel to 8-Setup Architecture & Analog Input Matrix"
      },
      {
        "src": "assets/projects/ad4112-setup.png",
        "label": "2/4 • Setup Config",
        "caption": "Setup Configuration Registers (Reference Selection, Input Buffers, Polarity, Filter & Gain/Offset)"
      },
      {
        "src": "assets/projects/ad4112-spi-mode.png",
        "label": "3/4 • CubeMX SPI Mode",
        "caption": "STM32CubeMX Full-Duplex Master SPI Peripheral Configuration"
      },
      {
        "src": "assets/projects/ad4112-spi-params.png",
        "label": "4/4 • SPI Timing",
        "caption": "SPI Clock Polarity (CPOL=High) and Phase (CPHA=2 Edge) Configuration for AD4112 Timing"
      }
    ],
    "skills": [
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
    "id": "blind-assist",
    "title": "Blind-Assist: Wearable BLE Proximity & Obstacle Alert System",
    "category": "Assistive Hardware & BLE Systems",
    "description": "ESP32 assistive BLE system helping visually impaired users navigate indoor spaces using a wearable BLE advertising Beacon and distributed obstacle Nodes that trigger acoustic proximity alerts.",
    "detailedDescription": [
      "Blind-Assist is an assistive hardware ecosystem designed to help individuals who recently experienced vision loss safely navigate their home environment without bumping into furniture and obstacles while adapting to their surroundings.",
      "The architecture consists of two custom ESP32 devices: a wearable **Beacon** worn by the user that continuously broadcasts a custom BLE Service and Characteristic UUID, and stationary **Nodes** mounted on household hazards that scan for the Beacon's RSSI proximity and emit directional acoustic alerts when the user approaches.",
      "To prevent the CD42 lithium-ion battery power-bank module on the low-current wearable Beacon from auto-shutting down, a dedicated single-core FreeRTOS periodic software timer (`xTimerCreate`) pulses the CD42 `KEY_PIN` every 20 seconds to maintain continuous operation. The repository also includes the custom `smart-eyes` PCB Gerber fabrication files and an Android companion app (`BlindAssit.apk`)."
    ],
    "highlights": [
      "Dual-node BLE proximity architecture (Wearable Advertising Beacon + Stationary RSSI Scanning Obstacle Nodes)",
      "Single-core FreeRTOS configuration with periodic software timer pulse keeping the CD42 Li-Ion charger active",
      "Custom PCB layout (`smart-eyes` Gerber package) and Android mobile companion application (`.apk` / `.aia`)",
      "Published full hardware & firmware engineering walkthrough on Hackster.io"
    ],
    "demoVideoUrl": "https://youtu.be/sop1mlLl-eI",
    "repoUrl": "https://github.com/Pius171/Blind-Assist",
    "images": [
      {
        "src": "assets/projects/1797763997934-blind-assite-thumbnail.avif",
        "label": "1/3 • Blind Assist",
        "caption": ""
      },
      {
        "src": "assets/projects/1797764312193-alert-node.avif",
        "label": "2/3 • Alert Node Wiring",
        "caption": ""
      },
      {
        "src": "assets/projects/1797764331385-beacon.avif",
        "label": "3/3 • Beacon Node Wiring",
        "caption": ""
      }
    ],
    "skills": [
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
    "id": "esp32-mesh-temperature-monitoring",
    "title": "ESP32 Self-Healing Mesh Network for Remote Temperature Monitoring",
    "category": "Wireless Sensor Mesh & Cellular Backhaul",
    "description": "Array of ESP32 nodes with DS18B20 temperature sensors connected in a self-healing Wi-Fi mesh network where a border-router node aggregates and pushes readings to the cloud via Cellular Notecard.",
    "detailedDescription": [
      "Architected a multi-node wireless temperature monitoring network designed for large facilities and cold-chain environments where individual sensor nodes sit far beyond the reach of a single Wi-Fi access point.",
      "Non-router sensor nodes interface with digital DS18B20 temperature probes and form an autonomous, self-healing multi-hop topology using the `painlessMesh` protocol on port 5555, dynamically routing sensor payloads across peer ESP32 nodes.",
      "A designated border-router ESP32 node receives broadcasted and routed mesh packets (`receivedCallback`), packages the sender node ID and temperature payload into JSON objects, and syncs them to the cloud over I2C using a Blues Wireless Cellular Notecard."
    ],
    "highlights": [
      "Self-organizing, self-healing ESP32 Wi-Fi mesh topology using `painlessMesh` and cooperative task scheduling",
      "Dedicated border-router gateway bridging local mesh traffic to cellular cloud backhaul via Blues Notecard",
      "Hardware override/reset button allowing field sensor nodes to re-bind to a new router dynamically",
      "Built and structured for multi-target deployment using PlatformIO and Arduino frameworks"
    ],
    "repoUrl": "https://www.hackster.io/pius4109/blues-remote-temperature-monitoring-system-using-blynk-iot-9abb14",
    "images": [
      {
        "src": "assets/projects/1797769524601-flat-mesh.png",
        "label": "1/2 • Mesh Topology",
        "caption": "Distributed ESP32 + DS18B20 non-router nodes relaying temperature frames across a self-healing mesh"
      },
      {
        "src": "assets/projects/1797769539526-mesh-room.avif",
        "label": "2/2 • Router",
        "caption": "Border-router firmware translating incoming mesh broadcasts into cellular `note.add` cloud transactions"
      }
    ],
    "skills": [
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
    "id": "esp8266-wifi-extender",
    "title": "ESP8266 NAPT Wi-Fi Range Extender with Captive Web Portal",
    "category": "Wireless Networking & Embedded Web",
    "description": "ESP8266 Wi-Fi NAT range extender featuring an asynchronous web portal for live network scanning, AP credential provisioning, multi-rate LED diagnostic feedback, and factory reset.",
    "detailedDescription": [
      "Designed and built a standalone Wi-Fi range extender powered by the ESP8266 using Network Address and Port Translation (NAPT) to bridge dead-zone rooms to an upstream home or office router without requiring serial console configuration.",
      "To solve the usability limitations of existing bare-bones firmware repeaters, this project integrates an asynchronous embedded web server (`ESPAsyncWebServer` & `ESPAsyncTCP`) at `192.168.4.1` that scans nearby Wi-Fi networks, lets users select an upstream SSID, enter credentials, and customize the repeater's broadcast AP name directly from any phone or laptop browser.",
      "Implements distinct blink-rate state diagnostics on the onboard status LED (1000 ms blink when unconfigured in captive portal mode, solid ON while negotiating upstream association, and 200 ms fast blink when NAPT routing is active) plus a hardware factory-reset trigger."
    ],
    "highlights": [
      "Full NAPT packet forwarding on ESP8266 with daisy-chain support for multi-hop coverage expansion",
      "Embedded asynchronous web management UI (`WM.cpp` / `WM.h`) with live Wi-Fi network scanning",
      "Deterministic 4-state LED blink-rate diagnostic engine for headless troubleshooting",
      "Pre-compiled NodeMCU binary (`esptool.py` ready) and full Arduino C++ source code"
    ],
    "repoUrl": "https://github.com/Pius171/esp8266-wifi-extender",
    "images": [
      {
        "src": "assets/projects/1797770512313-extender-thumbnail.png",
        "label": "1/3 • ESP8266 Wifi extender",
        "caption": "Embedded Captive Portal UI at 192.168.4.1 for scanning Wi-Fi networks and setting AP name"
      },
      {
        "src": "assets/projects/wifi-extender-speed1.png",
        "label": "2/3 • Router Speed",
        "caption": "Baseline router throughput test prior to NAPT repeater hop"
      },
      {
        "src": "assets/projects/wifi-extender-speed2.png",
        "label": "3/3 • Extender Speed",
        "caption": "Repeater NAPT throughput verification across extended coverage zone"
      }
    ],
    "skills": [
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
    "id": "micropython-onesignal-library",
    "title": "MicroPython & Python OneSignal Messaging SDK Library",
    "category": "Open-Source Embedded Python SDK",
    "description": "Lightweight MicroPython and Python library for ESP32 and ESP8266 enabling microcontrollers to dispatch OneSignal push notifications, Twilio SMS messages, and emails.",
    "detailedDescription": [
      "Created an open-source, memory-efficient client library (`Onesignal.py`) compatible with both MicroPython (on resource-constrained ESP32 and ESP8266 microcontrollers) and standard CPython.",
      "The library abstracts OneSignal's REST API into three intuitive classes: `Notifier` (for broadcasting push notifications to user segments or targeting individual devices via unique `player_id`), `SMS_Messenger` (for dispatching transactional SMS text messages via Twilio integration), and `Mailer` (for sending rich HTML emails to segments or specific email addresses).",
      "Designed for smart-home and IoT edge devices—such as doorbell cameras, security sensors, and industrial alarms—allowing microcontrollers to trigger multi-channel human alerts in just three lines of Python code."
    ],
    "highlights": [
      "Cross-compatible with MicroPython (ESP32 / ESP8266) and standard Python 3 environments",
      "Three modular messaging classes: `Notifier` (Push), `SMS_Messenger` (Twilio SMS), and `Mailer` (HTML Email)",
      "Supports both segment-wide broadcasts (`notify_segment`) and targeted single-user alerts (`notify_user`)",
      "Includes complete example scripts (`send_notification.py`, `send_SMS.py`, `send_mail.py`) and Thonny IDE deployment guide"
    ],
    "repoUrl": "https://github.com/Pius171/Micropython-Onesignal-library-",
    "images": [
      {
        "src": "assets/projects/onesignal-thonny.png",
        "label": "1/4 • Thonny IDE Setup",
        "caption": "Deploying Onesignal.py directly to an ESP32/ESP8266 MicroPython filesystem via Thonny IDE"
      },
      {
        "src": "assets/projects/1797770862256-send-text.png",
        "label": "2/4 • Sending an SMS message",
        "caption": ""
      },
      {
        "src": "assets/projects/1797771455220-send-email.png",
        "label": "3/4 • Sending Emails",
        "caption": ""
      },
      {
        "src": "assets/projects/1797771455239-send-text.png",
        "label": "4/4 • Sending Push notifications",
        "caption": ""
      }
    ],
    "skills": [
      "MicroPython",
      "Python",
      "ESP32 & ESP8266",
      "HTTP(S) REST APIs",
      "Wi-Fi"
    ]
  },
  {
    "id": "ltc2959-library",
    "title": "LTC2959 Ultra-Low Power Battery Gas Gauge Arduino Library",
    "category": "Custom Peripheral Drivers",
    "description": "Published Arduino C++ I2C driver library for the Analog Devices LTC2959 battery gas gauge and Coulomb counter IC, supporting up to 62.6 V monitoring, current sensing, mAh charge accumulation, and min/max peak tracking.",
    "detailedDescription": [
      "Developed and published a lightweight, user-friendly C++ Arduino library for interfacing with the Analog Devices LTC2959 ultra-low-power battery gas gauge and Coulomb counter over I2C, available directly through the official Arduino Library Manager.",
      "The library abstracts low-level 16-bit and 32-bit I2C register transactions, scaling formulas, and two's complement math into a clean API for measuring battery voltage (up to 62.6 V), instantaneous current across an external sense resistor (default 0.250 Ω), internal die temperature, accumulated charge in mAh, and hardware-tracked voltage/current min-max extremes.",
      "Includes programmable Coulomb counter deadband modes (`NO_DEADBAND`, `LOW_DEADBAND` 20 µV, `MEDIUM_DEADBAND` 40 µV, and `HIGH_DEADBAND` 80 µV) to filter noise in low-current sleep profiles, plus manual charge accumulator reset and cross-platform examples for ESP32, STM32, and AVR boards."
    ],
    "highlights": [
      "Published on the official Arduino Library Manager with cross-platform support (ESP32, STM32, Uno, Mega)",
      "Measures supply/battery voltage up to 62.6 V, instantaneous current, internal temperature, and accumulated mAh charge",
      "Configurable Coulomb counter deadband thresholds (0 µV, 20 µV, 40 µV, 80 µV) and manual ACR reset",
      "Abstracts raw I2C register access, two's complement math, and hardware Min/Max peak tracking"
    ],
    "repoUrl": "https://github.com/Pius171/LTC2959-library",
    "images": [
      {
        "src": "assets/projects/ltc2959-library-slide-1.svg",
        "label": "1/2 • Driver Overview",
        "caption": "LTC2959 I2C battery gas gauge driver supporting up to 62.6 V, current sensing, and mAh Coulomb counting"
      },
      {
        "src": "assets/projects/ltc2959-library-slide-2.svg",
        "label": "2/2 • API & Deadband",
        "caption": "Public C++ API reference and configurable Coulomb counter deadband thresholds (0–80 µV)"
      }
    ],
    "skills": [
      "C / C++",
      "Arduino Core",
      "I2C",
      "LTC2959 Gas Gauge",
      "Battery Management",
      "Custom Driver Development",
      "ESP32 & STM32"
    ]
  },
  {
    "id": "smart-door-lock-esp32-blues",
    "title": "Smart Door Lock with ESP32, BLE Proximity & Blues Notecard",
    "category": "Connected Hardware & Access Control",
    "description": "Dual-mode IoT smart door lock combining hands-free local BLE proximity unlocking, global cellular/Wi-Fi remote unlocking via Blues Notecard, LittleFS JSON user management, and a Flutter companion app.",
    "detailedDescription": [
      "Built an IoT smart door lock powered by an ESP32 and a Blues Wireless Notecard that seamlessly bridges local convenience with global remote access control, documented in full on Hackster.io alongside its open-source firmware and Flutter mobile app.",
      "For local entry, the ESP32 continuously runs BLE proximity scanning (`BLEScan`) to detect authorized smartphones or wearables broadcasting registered Service UUIDs, automatically actuating the lock output (`GPIO 13`) without needing physical keys. For remote entry, the Blues Notecard communicates over I2C (`SDA=5`, `SCL=4`) with an `ATTN` interrupt pin (`GPIO 23`), allowing owners to unlock the door from anywhere in the world over cellular or Wi-Fi without changing core firmware.",
      "Authorized device UUIDs are provisioned dynamically over a BLE GATT characteristic, validated via `ArduinoJson`, and persisted in onboard LittleFS flash (`/UUIDS.txt`) so new users can be added or updated from the companion Flutter mobile application without reflashing."
    ],
    "highlights": [
      "Dual unlocking mechanisms: hands-free local BLE proximity detection + global remote unlock via Blues Notecard",
      "Seamless cellular/Wi-Fi connectivity switching on the Blues Notecard with zero core codebase changes",
      "Dynamic BLE GATT user provisioning with `ArduinoJson` validation and LittleFS (`/UUIDS.txt`) flash persistence",
      "Published complete build guide on Hackster.io with companion Flutter mobile application"
    ],
    "repoUrl": "https://www.hackster.io/pius4109/smart-door-lock-with-esp32-and-blues-notecard-398d9b",
    "images": [
      {
        "src": "assets/projects/smart-door-lock-blues-slide-1.svg",
        "label": "1/2 • Dual-Mode Access",
        "caption": "ESP32 dual-mode smart door lock combining BLE proximity scanning and Blues Notecard remote control"
      },
      {
        "src": "assets/projects/smart-door-lock-blues-slide-2.svg",
        "label": "2/2 • App & Storage",
        "caption": "BLE GATT user enrollment persisted in LittleFS JSON storage paired with a Flutter companion app"
      }
    ],
    "skills": [
      "C / C++",
      "ESP32",
      "Arduino Core",
      "BLE / Bluetooth",
      "Cellular (Blues Notecard)",
      "I2C",
      "LittleFS",
      "Flutter"
    ]
  }
];

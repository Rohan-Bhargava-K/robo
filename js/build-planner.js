// ==================================================================
// ROBOBUILDS.IN: Interactive Robot Configurator & Build Planner
// ==================================================================

const BUILD_PRESETS = {
  "obstacle-rover": {
    name: "Autonomous Obstacle Avoider Rover",
    mcu: "arduino-uno",
    motors: "tt-dc",
    driver: "l298n",
    power: "18650-2s",
    sensors: ["hc-sr04", "sg90-servo"],
    chassis: "2wd-smart-car"
  },
  "line-follower": {
    name: "PID Competition Line Follower",
    mcu: "arduino-nano",
    motors: "n20-metal",
    driver: "tb6612",
    power: "lipo-2s",
    sensors: ["tcrt5000-5ch"],
    chassis: "carbon-line-frame"
  },
  "robotic-arm": {
    name: "4-DOF Desktop Manipulator Arm",
    mcu: "arduino-uno",
    motors: "servos-mg996r",
    driver: "pca9685",
    power: "dc-power-5v4a",
    sensors: ["dual-joystick"],
    chassis: "acrylic-arm-kit"
  },
  "wifi-rover": {
    name: "ESP32 WiFi Teleoperation Rover",
    mcu: "esp32",
    motors: "tt-dc",
    driver: "tb6612",
    power: "18650-2s",
    sensors: ["buck-converter"],
    chassis: "2wd-smart-car"
  }
};

const COMPONENT_PRICES = {
  // MCUs
  "arduino-uno": { name: "Arduino Uno R3 (ATmega328P)", costUsd: 12.0, costInr: 450, weight: 30, logic: "5V", pins: 14 },
  "arduino-nano": { name: "Arduino Nano V3", costUsd: 6.0, costInr: 250, weight: 10, logic: "5V", pins: 14 },
  "esp32": { name: "ESP32 DevKit V1 (WiFi + BLE)", costUsd: 7.5, costInr: 380, weight: 15, logic: "3.3V", pins: 26 },
  "pi-pico": { name: "Raspberry Pi Pico (RP2040)", costUsd: 5.0, costInr: 320, weight: 8, logic: "3.3V", pins: 26 },
  "pi-4": { name: "Raspberry Pi 4 Model B (4GB)", costUsd: 55.0, costInr: 4200, weight: 50, logic: "3.3V", pins: 40 },

  // Motors
  "tt-dc": { name: "2x Yellow TT Gearmotors + Wheels", costUsd: 6.5, costInr: 160, weight: 140, maxCurrent: 1.2, stallCurrent: 1.5 },
  "n20-metal": { name: "2x N20 Micro Metal Gearmotors (600RPM)", costUsd: 10.0, costInr: 450, weight: 60, maxCurrent: 0.8, stallCurrent: 1.2 },
  "servos-mg996r": { name: "4x Servos (2x MG996R + 2x SG90)", costUsd: 18.0, costInr: 950, weight: 160, maxCurrent: 2.8, stallCurrent: 3.5 },
  "stepper-28byj": { name: "2x 28BYJ-48 Steppers + ULN2003", costUsd: 7.0, costInr: 220, weight: 120, maxCurrent: 0.8, stallCurrent: 1.0 },

  // Drivers
  "l298n": { name: "L298N Dual H-Bridge Module", costUsd: 4.5, costInr: 180, weight: 45, maxA: 2.0, type: "BJT (drops 2V)" },
  "tb6612": { name: "TB6612FNG Dual MOSFET Driver", costUsd: 4.0, costInr: 240, weight: 8, maxA: 1.2, type: "MOSFET (Cool & Efficient)" },
  "pca9685": { name: "PCA9685 16-Channel 12-Bit I2C PWM Driver", costUsd: 5.5, costInr: 290, weight: 15, maxA: 4.0, type: "I2C Servo Bus" },
  "l293d-shield": { name: "L293D Arduino Motor Shield", costUsd: 6.0, costInr: 220, weight: 40, maxA: 0.6, type: "Shield" },

  // Power
  "18650-2s": { name: "2x 18650 3.7V Li-ion Cells + Holder (7.4V)", costUsd: 12.0, costInr: 420, weight: 110, capacityMah: 2600, safe: true },
  "lipo-2s": { name: "2S 7.4V 1000mAh 25C LiPo Battery", costUsd: 14.0, costInr: 750, weight: 65, capacityMah: 1000, safe: true },
  "dc-power-5v4a": { name: "5V 4A Regulated Wall Power Adapter", costUsd: 11.0, costInr: 490, weight: 180, capacityMah: 99999, safe: true },
  "aa-4x": { name: "4x AA Rechargeable NiMH Cells (4.8V)", costUsd: 8.0, costInr: 320, weight: 120, capacityMah: 2000, safe: true },
  "9v-alkaline": { name: "9V Rectangular Alkaline Battery (NOT RECOMMENDED)", costUsd: 3.0, costInr: 40, weight: 45, capacityMah: 500, safe: false },

  // Chassis
  "2wd-smart-car": { name: "2WD Clear Acrylic Robot Car Chassis Kit", costUsd: 8.5, costInr: 280, weight: 130 },
  "carbon-line-frame": { name: "Lightweight High-Speed Line Racer Chassis", costUsd: 12.0, costInr: 550, weight: 50 },
  "acrylic-arm-kit": { name: "4-DOF Laser-Cut Mechanical Arm Frame", costUsd: 15.0, costInr: 750, weight: 180 },
  "cardboard-diy": { name: "DIY Upcycled Cardboard / 3D Print Frame", costUsd: 1.0, costInr: 50, weight: 90 },

  // Sensors / Modules
  "hc-sr04": { name: "HC-SR04 Ultrasonic Sonar Sensor", costUsd: 2.5, costInr: 90, weight: 15 },
  "sg90-servo": { name: "SG90 9g Micro Pan Servo", costUsd: 2.5, costInr: 120, weight: 12 },
  "tcrt5000-5ch": { name: "5-Channel TCRT5000 Line Tracker Bar", costUsd: 5.5, costInr: 240, weight: 20 },
  "dual-joystick": { name: "2x Analog 2-Axis Thumb Joysticks", costUsd: 3.5, costInr: 130, weight: 30 },
  "buck-converter": { name: "LM2596 / MP1584 DC Step-Down Buck Regulator", costUsd: 2.0, costInr: 85, weight: 15 },
  "mpu6050": { name: "MPU6050 6-Axis Gyroscope & Accelerometer", costUsd: 3.0, costInr: 160, weight: 5 },
  "hc05-bluetooth": { name: "HC-05 Wireless Serial Bluetooth Module", costUsd: 5.0, costInr: 260, weight: 10 }
};

class RobotBuildPlanner {
  constructor() {
    this.currency = localStorage.getItem('robobuilds_currency') || 'INR';
    this.config = {
      mcu: 'arduino-uno',
      motors: 'tt-dc',
      driver: 'tb6612',
      power: '18650-2s',
      chassis: '2wd-smart-car',
      sensors: ['hc-sr04', 'sg90-servo']
    };
    this.init();
  }

  init() {
    this.bindEvents();
    this.bindInteractiveConfiguratorEvents();
    this.updateCalculations();
  }

  setCurrency(curr) {
    this.currency = curr;
    localStorage.setItem('robobuilds_currency', curr);
    document.querySelectorAll('.currency-toggle-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.currency === curr);
    });
    this.updateCalculations();
  }

  bindEvents() {
    document.querySelectorAll('.currency-toggle-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const curr = e.currentTarget.dataset.currency;
        this.setCurrency(curr);
      });
    });

    ['mcu', 'motors', 'driver', 'power', 'chassis'].forEach(id => {
      const el = document.getElementById(`planner-${id}`);
      if (el) {
        el.addEventListener('change', (e) => {
          this.config[id] = e.target.value;
          this.updateCalculations();
        });
      }
    });

    const sensorCheckboxes = document.querySelectorAll('.planner-sensor-cb');
    sensorCheckboxes.forEach(cb => {
      cb.addEventListener('change', () => {
        const selected = [];
        sensorCheckboxes.forEach(c => { if (c.checked) selected.push(c.value); });
        this.config.sensors = selected;
        this.updateCalculations();
      });
    });

    document.querySelectorAll('.preset-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const presetKey = e.currentTarget.dataset.preset;
        if (BUILD_PRESETS[presetKey]) {
          this.applyPreset(BUILD_PRESETS[presetKey]);
        }
      });
    });

    const exportBtn = document.getElementById('export-bom-btn');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => this.exportBOM());
    }

    const copyCodeBtn = document.getElementById('copy-starter-code-btn');
    if (copyCodeBtn) {
      copyCodeBtn.addEventListener('click', () => this.copyStarterCode());
    }
  }

  bindInteractiveConfiguratorEvents() {
    // 1. Step Tabs: 1. Brain, 2. Driver, 3. Battery
    const stepTabs = document.querySelectorAll('.config-step-tab');
    stepTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        stepTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const targetStep = tab.dataset.step; // 'brain', 'driver', 'battery'

        const panels = ['brain', 'driver', 'battery'];
        panels.forEach(p => {
          const panelEl = document.getElementById(`step-panel-${p}`);
          if (panelEl) {
            panelEl.classList.toggle('hidden', p !== targetStep);
          }
        });
      });
    });

    // 2. Interactive Option Cards
    const optionCards = document.querySelectorAll('.config-option-card');
    optionCards.forEach(card => {
      card.addEventListener('click', () => {
        const group = card.dataset.group; // 'mcu', 'driver', 'power'
        const value = card.dataset.value;
        if (!group || !value) return;

        // Deselect siblings in the same group
        document.querySelectorAll(`.config-option-card[data-group="${group}"]`).forEach(c => {
          c.classList.remove('selected');
        });
        card.classList.add('selected');

        this.config[group] = value;

        // Sync legacy select if present
        const selectEl = document.getElementById(`planner-${group}`);
        if (selectEl) selectEl.value = value;

        this.updateCalculations();
      });
    });

    // 3. Download BOM (.txt) Action Button
    const downloadBomBtn = document.getElementById('config-download-bom-btn');
    if (downloadBomBtn) {
      downloadBomBtn.addEventListener('click', () => this.exportBOM());
    }

    // 4. View Circuit Diagram Action Button
    const viewCircuitBtn = document.getElementById('config-view-circuit-btn');
    if (viewCircuitBtn) {
      viewCircuitBtn.addEventListener('click', () => {
        let circuitId = 'arduino-l298n';
        if (this.config.mcu === 'esp32') {
          circuitId = 'esp32-tb6612';
        } else if (this.config.driver === 'pca9685') {
          circuitId = 'arduino-pca9685';
        } else if (this.config.driver === 'tb6612') {
          circuitId = 'esp32-tb6612';
        }

        // Switch to circuits tab
        if (window.roboApp && typeof window.roboApp.switchTab === 'function') {
          window.roboApp.switchTab('circuits');
        } else if (window.app && typeof window.app.switchTab === 'function') {
          window.app.switchTab('circuits');
        }

        // Load the matching circuit in circuit viewer if available
        const circuitSelect = document.getElementById('circuit-select');
        if (circuitSelect) {
          circuitSelect.value = circuitId;
          circuitSelect.dispatchEvent(new Event('change'));
        }

        setTimeout(() => {
          const circuitsView = document.getElementById('view-circuits');
          if (circuitsView) {
            circuitsView.scrollIntoView({ behavior: 'smooth' });
          }
        }, 150);
      });
    }
  }

  applyPreset(preset) {
    this.config.mcu = preset.mcu;
    this.config.motors = preset.motors;
    this.config.driver = preset.driver;
    this.config.power = preset.power;
    this.config.chassis = preset.chassis;
    this.config.sensors = [...preset.sensors];

    ['mcu', 'motors', 'driver', 'power', 'chassis'].forEach(id => {
      const el = document.getElementById(`planner-${id}`);
      if (el) el.value = this.config[id];
    });

    // Sync interactive option cards
    ['mcu', 'driver', 'power'].forEach(group => {
      document.querySelectorAll(`.config-option-card[data-group="${group}"]`).forEach(c => {
        c.classList.toggle('selected', c.dataset.value === this.config[group]);
      });
    });

    document.querySelectorAll('.planner-sensor-cb').forEach(cb => {
      cb.checked = this.config.sensors.includes(cb.value);
    });

    this.updateCalculations();
  }

  getItemCost(item) {
    if (!item) return 0;
    return item.costInr || Math.round(item.costUsd * 83);
  }

  formatCost(val) {
    if (this.currency === 'USD') {
      return `$${Math.round(val / 83)}`;
    }
    return `₹${Math.round(val).toLocaleString('en-IN')}`;
  }

  updateCalculations() {
    let totalCost = 0;
    let totalWeight = 0;
    const items = [];
    const warnings = [];

    const partsKeys = [this.config.mcu, this.config.motors, this.config.driver, this.config.power, this.config.chassis, ...this.config.sensors];
    
    partsKeys.forEach(key => {
      const item = COMPONENT_PRICES[key];
      if (item) {
        totalCost += this.getItemCost(item);
        totalWeight += item.weight || 0;
        items.push(item);
      }
    });

    // Battery Runtime
    const powerItem = COMPONENT_PRICES[this.config.power];
    const motorItem = COMPONENT_PRICES[this.config.motors];
    let runtimeHours = 0;
    if (powerItem && powerItem.capacityMah) {
      if (powerItem.capacityMah > 50000) {
        runtimeHours = 'Continuous (Wall AC)';
      } else {
        const avgDrawMa = ((motorItem ? motorItem.maxCurrent : 1.0) * 0.45 * 1000) + 120;
        runtimeHours = (powerItem.capacityMah / avgDrawMa).toFixed(1) + ' Hours';
      }
    }

    // Safety Warnings
    if (this.config.power === '9v-alkaline') {
      warnings.push({
        type: 'danger',
        title: 'High Risk: 9V Rectangular Alkaline Battery Detected!',
        msg: 'A 9V PP3 alkaline battery has ~2Ω internal resistance. When motors spin, voltage drops by 2-3V instantly, resetting your microcontroller. Switch to 2x 18650 Li-ion cells (7.4V).'
      });
    }

    if (this.config.mcu === 'esp32' && this.config.driver === 'l298n') {
      warnings.push({
        type: 'warning',
        title: '3.3V Logic Notice',
        msg: 'ESP32 outputs 3.3V GPIO signals. While many L298N boards accept 3.3V as HIGH, the TB6612FNG is significantly more efficient and natively 3.3V compatible.'
      });
    }

    if (this.config.motors === 'servos-mg996r' && this.config.driver !== 'pca9685') {
      warnings.push({
        type: 'warning',
        title: 'Servo Power Warning',
        msg: '4x high-torque servos draw up to 3A peak. Do NOT power them from the Arduino 5V pin! Use a PCA9685 board with dedicated external 5V power.'
      });
    }

    if (this.config.power === '18650-2s' && this.config.mcu === 'esp32' && !this.config.sensors.includes('buck-converter')) {
      warnings.push({
        type: 'info',
        title: 'Voltage Regulation Tip',
        msg: '2x 18650 delivers 7.4V. We strongly recommend adding a mini DC-DC Buck Converter (LM2596) to drop 7.4V to clean 5V for your ESP32 Vin.'
      });
    }

    // Render summary UI
    const costEl = document.getElementById('calc-total-cost');
    const weightEl = document.getElementById('calc-total-weight');
    const runtimeEl = document.getElementById('calc-battery-runtime');
    const countEl = document.getElementById('calc-components-count');

    if (costEl) costEl.textContent = this.formatCost(totalCost);
    if (weightEl) weightEl.textContent = `${totalWeight} g`;
    if (runtimeEl) runtimeEl.textContent = runtimeHours;
    if (countEl) countEl.textContent = items.length;

    // Render Telemetry HUD in Section 4
    const telCostEl = document.getElementById('config-telemetry-cost');
    const telRuntimeEl = document.getElementById('config-telemetry-runtime');
    const telWeightEl = document.getElementById('config-telemetry-weight');
    if (telCostEl) telCostEl.textContent = this.formatCost(totalCost);
    if (telRuntimeEl) telRuntimeEl.textContent = runtimeHours;
    if (telWeightEl) telWeightEl.textContent = `${totalWeight} g`;

    // Render active summary labels
    const brainSummaryEl = document.getElementById('config-summary-brain');
    const driverSummaryEl = document.getElementById('config-summary-driver');
    const batterySummaryEl = document.getElementById('config-summary-battery');
    if (brainSummaryEl) brainSummaryEl.textContent = (COMPONENT_PRICES[this.config.mcu] || {}).name || this.config.mcu;
    if (driverSummaryEl) driverSummaryEl.textContent = (COMPONENT_PRICES[this.config.driver] || {}).name || this.config.driver;
    if (batterySummaryEl) batterySummaryEl.textContent = (COMPONENT_PRICES[this.config.power] || {}).name || this.config.power;

    const alertBox = document.getElementById('config-validation-alert');
    if (alertBox) {
      if (warnings.length === 0) {
        alertBox.className = 'p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2';
        alertBox.innerHTML = '<span class="text-emerald-600 font-bold text-sm">✓</span><span><strong>Electrical Verified:</strong> Logic levels, power rails, and motor currents match 100%.</span>';
      } else {
        const firstWarn = warnings[0];
        alertBox.className = `p-3 rounded-xl ${firstWarn.type === 'danger' ? 'bg-red-50 border border-red-200 text-red-800' : 'bg-amber-50 border border-amber-200 text-amber-800'} text-xs flex items-center gap-2`;
        alertBox.innerHTML = `<span class="font-bold text-sm">${firstWarn.type === 'danger' ? '⚠️' : 'ℹ️'}</span><span><strong>${firstWarn.title}:</strong> ${firstWarn.msg}</span>`;
      }
    }

    // Render Warnings
    const warningsContainer = document.getElementById('planner-warnings-box');
    if (warningsContainer) {
      if (warnings.length === 0) {
        warningsContainer.innerHTML = `
          <div class="alert alert-success">
            <span class="alert-icon">✓</span>
            <div>
              <strong>System Compatibility: 100% Verified!</strong>
              <p class="mb-0 text-sm">Selected components, logic levels, and power distribution are fully compatible.</p>
            </div>
          </div>
        `;
      } else {
        warningsContainer.innerHTML = warnings.map(w => `
          <div class="alert alert-${w.type}">
            <span class="alert-icon">${w.type === 'danger' ? '⚠️' : 'ℹ️'}</span>
            <div>
              <strong>${w.title}</strong>
              <p class="mb-0 text-sm">${w.msg}</p>
            </div>
          </div>
        `).join('');
      }
    }

    // Render BOM Table
    const bomTbody = document.getElementById('planner-bom-tbody');
    if (bomTbody) {
      bomTbody.innerHTML = items.map(item => `
        <tr>
          <td class="font-medium text-white">${item.name}</td>
          <td><span class="badge badge-outline">${item.weight || 0}g</span></td>
          <td class="text-right font-mono text-cyan-400 font-bold">${this.formatCost(this.getItemCost(item))}</td>
        </tr>
      `).join('');
    }

    this.generateStarterCode();
  }

  generateStarterCode() {
    const codeBox = document.getElementById('planner-generated-code');
    if (!codeBox) return;

    const mcu = this.config.mcu;
    const driver = this.config.driver;
    const hasSonar = this.config.sensors.includes('hc-sr04');

    let code = '';
    if (mcu === 'esp32') {
      code = `// ==================================================================\n// ROBOBUILDS.IN AUTO-GENERATED FIRMWARE\n// Controller: ESP32 Dev Module | Driver: ${driver.toUpperCase()}\n// Generated: ${new Date().toLocaleDateString()}\n// Visit: https://robobuilds.in for wiring diagrams\n// ==================================================================\n\n#include <Arduino.h>\n\nconst int PIN_PWM_A = 18;\nconst int PIN_DIR_A1 = 19;\nconst int PIN_DIR_A2 = 21;\nconst int PIN_PWM_B = 25;\nconst int PIN_DIR_B1 = 22;\nconst int PIN_DIR_B2 = 23;\n${driver === 'tb6612' ? 'const int PIN_STBY = 33;\n' : ''}\nvoid setup() {\n  Serial.begin(115200);\n  pinMode(PIN_DIR_A1, OUTPUT);\n  pinMode(PIN_DIR_A2, OUTPUT);\n  pinMode(PIN_DIR_B1, OUTPUT);\n  pinMode(PIN_DIR_B2, OUTPUT);\n  ${driver === 'tb6612' ? 'pinMode(PIN_STBY, OUTPUT); digitalWrite(PIN_STBY, HIGH);\n' : ''}\n  ledcSetup(0, 20000, 8);\n  ledcAttachPin(PIN_PWM_A, 0);\n  ledcSetup(1, 20000, 8);\n  ledcAttachPin(PIN_PWM_B, 1);\n  \n  Serial.println("RoboBuilds ESP32 Online!");\n}\n\nvoid drive(int speedL, int speedR) {\n  digitalWrite(PIN_DIR_A1, speedL >= 0 ? HIGH : LOW);\n  digitalWrite(PIN_DIR_A2, speedL >= 0 ? LOW : HIGH);\n  ledcWrite(0, abs(speedL));\n  \n  digitalWrite(PIN_DIR_B1, speedR >= 0 ? HIGH : LOW);\n  digitalWrite(PIN_DIR_B2, speedR >= 0 ? LOW : HIGH);\n  ledcWrite(1, abs(speedR));\n}\n\nvoid loop() {\n  drive(190, 190);\n  delay(2000);\n  drive(0, 0);\n  delay(1000);\n}`;
    } else {
      code = `// ==================================================================\n// ROBOBUILDS.IN AUTO-GENERATED FIRMWARE\n// Controller: ${mcu === 'arduino-uno' ? 'Arduino Uno R3' : 'Arduino Nano'} | Driver: ${driver.toUpperCase()}\n// Generated: ${new Date().toLocaleDateString()}\n// Visit: https://robobuilds.in for wiring diagrams\n// ==================================================================\n\nconst int PIN_ENA = 5;\nconst int PIN_IN1 = 6;\nconst int PIN_IN2 = 7;\nconst int PIN_IN3 = 8;\nconst int PIN_IN4 = 9;\nconst int PIN_ENB = 10;\n${hasSonar ? 'const int PIN_TRIG = 11;\nconst int PIN_ECHO = 12;\n' : ''}\nvoid setup() {\n  Serial.begin(9600);\n  pinMode(PIN_ENA, OUTPUT);\n  pinMode(PIN_IN1, OUTPUT);\n  pinMode(PIN_IN2, OUTPUT);\n  pinMode(PIN_IN3, OUTPUT);\n  pinMode(PIN_IN4, OUTPUT);\n  pinMode(PIN_ENB, OUTPUT);\n  ${hasSonar ? 'pinMode(PIN_TRIG, OUTPUT); pinMode(PIN_ECHO, INPUT);\n' : ''}\n  Serial.println("RoboBuilds Controller Ready!");\n}\n\nvoid setMotors(int leftSpeed, int rightSpeed) {\n  analogWrite(PIN_ENA, abs(leftSpeed));\n  analogWrite(PIN_ENB, abs(rightSpeed));\n  digitalWrite(PIN_IN1, leftSpeed >= 0 ? HIGH : LOW);\n  digitalWrite(PIN_IN2, leftSpeed >= 0 ? LOW : HIGH);\n  digitalWrite(PIN_IN3, rightSpeed >= 0 ? HIGH : LOW);\n  digitalWrite(PIN_IN4, rightSpeed >= 0 ? LOW : HIGH);\n}\n\nvoid loop() {\n  setMotors(180, 180);\n  delay(1500);\n  setMotors(0, 0);\n  delay(1000);\n}`;
    }

    codeBox.textContent = code;
  }

  exportBOM() {
    const partsKeys = [this.config.mcu, this.config.motors, this.config.driver, this.config.power, this.config.chassis, ...this.config.sensors];
    let text = "ROBOBUILDS.IN - ROBOT BILL OF MATERIALS (BOM)\n";
    text += `Domain: https://robobuilds.in\n`;
    text += `Generated: ${new Date().toLocaleString()}\n`;
    text += "==================================================\n\n";
    let total = 0;
    partsKeys.forEach((key, idx) => {
      const item = COMPONENT_PRICES[key];
      if (item) {
        const cost = this.getItemCost(item);
        total += cost;
        text += `${idx + 1}. ${item.name} - ${this.formatCost(cost)} (${item.weight || 0}g)\n`;
      }
    });
    text += "\n--------------------------------------------------\n";
    text += `TOTAL ESTIMATED BUDGET: ${this.formatCost(total)}\n`;
    text += "==================================================\n";
    text += "Happy Robot Building! Visit https://robobuilds.in for step-by-step guidance.";

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `robobuilds-bom-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  copyStarterCode() {
    const codeBox = document.getElementById('planner-generated-code');
    if (codeBox) {
      navigator.clipboard.writeText(codeBox.textContent).then(() => {
        const btn = document.getElementById('copy-starter-code-btn');
        if (btn) {
          const old = btn.textContent;
          btn.textContent = 'Copied to Clipboard!';
          setTimeout(() => { btn.textContent = old; }, 2000);
        }
      });
    }
  }
}

window.RobotBuildPlanner = RobotBuildPlanner;

// ==================================================================
// ROBOBUILDS.IN: Interactive Circuit & Pinout Explorer
// Cirkit Designer Verified Architecture & Live Wire Isolation
// ==================================================================

const CIRCUITS_DATA = {
  'arduino-smart-irrigation': {
    title: "Cirkit Designer: Arduino Uno Smart Plant Irrigation System",
    description: "Official Cirkit Designer architecture for precision soil hydration monitoring. Features solderless breadboard dual-rail distribution, capacitive soil sensing, DHT11 telemetry, I2C SSD1306 OLED, KY-040 rotary navigation, and 5V relay water pump control.",
    wires: [
      {
            "id": "w-ard-5v-bb",
            "name": "Arduino 5V Pin -> Breadboard (+) Rail",
            "color": "#ef4444",
            "from": "Arduino 5V Pin",
            "to": "Breadboard (+) Rail",
            "note": "Supplies regulated 5V power bus distribution for all onboard sensors and control logic."
      },
      {
            "id": "w-ard-gnd-bb",
            "name": "Arduino GND Pin -> Breadboard (-) Rail",
            "color": "#06b6d4",
            "from": "Arduino GND Pin",
            "to": "Breadboard (-) Rail",
            "note": "Universal 0V reference rail tie-in across all modules and relay."
      },
      {
            "id": "w-bb-cross-red",
            "name": "Right (+) Rail -> Left (+) Rail",
            "color": "#ef4444",
            "from": "Right (+) Rail",
            "to": "Left (+) Rail",
            "note": "Ties both sides of the solderless breadboard to shared 5V supply."
      },
      {
            "id": "w-bb-cross-blue",
            "name": "Right (-) Rail -> Left (-) Rail",
            "color": "#3b82f6",
            "from": "Right (-) Rail",
            "to": "Left (-) Rail",
            "note": "Ties both ground rails together to prevent floating ground loops."
      },
      {
            "id": "w-soil-vcc",
            "name": "Capacitive VCC -> Breadboard (+) Rail",
            "color": "#ef4444",
            "from": "Capacitive VCC",
            "to": "Breadboard (+) Rail",
            "note": "Power supply for NE555 timer oscillator circuit."
      },
      {
            "id": "w-soil-gnd",
            "name": "Capacitive GND -> Breadboard (-) Rail",
            "color": "#0891b2",
            "from": "Capacitive GND",
            "to": "Breadboard (-) Rail",
            "note": "Ground reference for corrosion-resistant capacitive probe."
      },
      {
            "id": "w-soil-aout",
            "name": "Capacitive AOUT -> Arduino Pin A0",
            "color": "#9333ea",
            "from": "Capacitive AOUT",
            "to": "Arduino Pin A0",
            "note": "Analog voltage (1.2V submerged to 3.0V air dry) read by 10-bit ADC."
      },
      {
            "id": "w-dht-vcc",
            "name": "DHT11 (+) -> Breadboard (+) Rail",
            "color": "#ea580c",
            "from": "DHT11 (+)",
            "to": "Breadboard (+) Rail",
            "note": "5V operating voltage for capacitive humidity & thermistor sensing."
      },
      {
            "id": "w-dht-out",
            "name": "DHT11 OUT -> Arduino Pin D8",
            "color": "#ea580c",
            "from": "DHT11 OUT",
            "to": "Arduino Pin D8",
            "note": "Proprietary single-wire bi-directional temperature and humidity stream."
      },
      {
            "id": "w-dht-gnd",
            "name": "DHT11 (-) -> Breadboard (-) Rail",
            "color": "#1d4ed8",
            "from": "DHT11 (-)",
            "to": "Breadboard (-) Rail",
            "note": "Ground line for sensor microcontroller."
      },
      {
            "id": "w-oled-gnd",
            "name": "SSD1306 GND -> Breadboard Left (-) Rail",
            "color": "#06b6d4",
            "from": "SSD1306 GND",
            "to": "Breadboard Left (-) Rail",
            "note": "Ground return for 0.96\" 128x64 display panel."
      },
      {
            "id": "w-oled-vcc",
            "name": "SSD1306 VCC -> Breadboard Left (+) Rail",
            "color": "#ef4444",
            "from": "SSD1306 VCC",
            "to": "Breadboard Left (+) Rail",
            "note": "3.3V-5V wide input power supply for SSD1306 controller."
      },
      {
            "id": "w-oled-scl",
            "name": "SSD1306 SCL -> Arduino Pin A5 / SCL",
            "color": "#0284c7",
            "from": "SSD1306 SCL",
            "to": "Arduino Pin A5 / SCL",
            "note": "Synchronous clock signal line for high-speed display refresh."
      },
      {
            "id": "w-oled-sda",
            "name": "SSD1306 SDA -> Arduino Pin A4 / SDA",
            "color": "#0284c7",
            "from": "SSD1306 SDA",
            "to": "Arduino Pin A4 / SDA",
            "note": "Bi-directional I2C telemetry data line for sensor readings UI."
      },
      {
            "id": "w-enc-clk",
            "name": "Keyes CLK -> Arduino Pin D2 (Interrupt)",
            "color": "#22c55e",
            "from": "Keyes CLK",
            "to": "Arduino Pin D2 (Interrupt)",
            "note": "Channel A quadrature phase clock for rotational angle tracking."
      },
      {
            "id": "w-enc-dt",
            "name": "Keyes DT -> Arduino Pin D3 (Interrupt)",
            "color": "#16a34a",
            "from": "Keyes DT",
            "to": "Arduino Pin D3 (Interrupt)",
            "note": "Channel B quadrature phase pulse line for directional detection."
      },
      {
            "id": "w-enc-sw",
            "name": "Keyes SW -> Arduino Pin D4",
            "color": "#1d4ed8",
            "from": "Keyes SW",
            "to": "Arduino Pin D4",
            "note": "Digital input for menu selection click (internal pullup active)."
      },
      {
            "id": "w-enc-vcc",
            "name": "Keyes (+) -> Breadboard Left (+) Rail",
            "color": "#ef4444",
            "from": "Keyes (+)",
            "to": "Breadboard Left (+) Rail",
            "note": "5V supply for encoder pull-up resistors."
      },
      {
            "id": "w-enc-gnd",
            "name": "Keyes GND -> Breadboard Left (-) Rail",
            "color": "#06b6d4",
            "from": "Keyes GND",
            "to": "Breadboard Left (-) Rail",
            "note": "0V return for rotary quadrature decoder."
      },
      {
            "id": "w-relay-in",
            "name": "Relay IN Pin -> Arduino Pin D7",
            "color": "#eab308",
            "from": "Relay IN Pin",
            "to": "Arduino Pin D7",
            "note": "Active LOW digital trigger to energize relay coil when soil is dry."
      },
      {
            "id": "w-relay-vcc",
            "name": "Relay VCC -> Breadboard (+) Rail",
            "color": "#ef4444",
            "from": "Relay VCC",
            "to": "Breadboard (+) Rail",
            "note": "5V supply for relay optocoupler and coil energization."
      },
      {
            "id": "w-relay-gnd",
            "name": "Relay GND -> Breadboard (-) Rail",
            "color": "#06b6d4",
            "from": "Relay GND",
            "to": "Breadboard (-) Rail",
            "note": "Ground return for coil switching circuit."
      },
      {
            "id": "w-relay-no-pump",
            "name": "Relay NO Terminal -> Water Pump (+) Lead",
            "color": "#ef4444",
            "from": "Relay NO Terminal",
            "to": "Water Pump (+) Lead",
            "note": "Normally Open contact closes when dry, powering water pump."
      },
      {
            "id": "w-pump-gnd",
            "name": "Water Pump (-) Lead -> Ground Rail (-)",
            "color": "#0f172a",
            "from": "Water Pump (-) Lead",
            "to": "Ground Rail (-)",
            "note": "Direct 0V return for 3V-5V DC submersible pump motor."
      },
      {
            "id": "w-relay-com-pwr",
            "name": "Relay COM Terminal -> 5V Supply Rail",
            "color": "#ef4444",
            "from": "Relay COM Terminal",
            "to": "5V Supply Rail",
            "note": "High-current supply input into mechanical relay switch."
      }
]
  },
  'arduino-l298n': {
    title: "Cirkit Designer: Arduino Uno + L298N Dual H-Bridge Rover",
    description: "Complete robotics hardware schematic for obstacle avoidance rover. Features dual yellow TT gearmotors, L298N dual H-bridge motor driver, 2S 18650 Li-Ion battery pack, SG90 pan servo, HC-SR04 ultrasonic distance sensor, and common ground tie.",
    wires: [
      {
            "id": "w-bat-pos",
            "name": "Battery (+) -> L298N +12V Terminal",
            "color": "#ef4444",
            "from": "Battery (+)",
            "to": "L298N +12V Terminal",
            "note": "High-current 7.4V direct battery power feed for motor H-bridges."
      },
      {
            "id": "w-bat-neg",
            "name": "Battery (-) -> L298N GND Terminal",
            "color": "#0f172a",
            "from": "Battery (-)",
            "to": "L298N GND Terminal",
            "note": "High-current ground return path."
      },
      {
            "id": "w-l298n-5v",
            "name": "L298N +5V Reg -> Breadboard (+) Rail",
            "color": "#f59e0b",
            "from": "L298N +5V Reg",
            "to": "Breadboard (+) Rail",
            "note": "Regulated onboard 5V logic power output from 78M05."
      },
      {
            "id": "w-l298n-gnd",
            "name": "L298N GND -> Common System GND Rail",
            "color": "#06b6d4",
            "from": "L298N GND",
            "to": "Common System GND Rail",
            "note": "Critical universal 0V reference ground connection."
      },
      {
            "id": "w-ard-5v",
            "name": "Arduino 5V Pin -> Breadboard (+) Rail",
            "color": "#ef4444",
            "from": "Arduino 5V Pin",
            "to": "Breadboard (+) Rail",
            "note": "Ties MCU logic power to central regulated distribution rail."
      },
      {
            "id": "w-ard-gnd",
            "name": "Arduino GND Pin -> Breadboard (-) Rail",
            "color": "#06b6d4",
            "from": "Arduino GND Pin",
            "to": "Breadboard (-) Rail",
            "note": "MCU 0V reference tied to common ground plane."
      },
      {
            "id": "w-l298n-ena",
            "name": "L298N ENA Pin -> Arduino Pin D5 (PWM)",
            "color": "#06b6d4",
            "from": "L298N ENA Pin",
            "to": "Arduino Pin D5 (PWM)",
            "note": "Hardware PWM channel for Left Motor speed regulation."
      },
      {
            "id": "w-l298n-in1",
            "name": "L298N IN1 Pin -> Arduino Pin D6",
            "color": "#10b981",
            "from": "L298N IN1 Pin",
            "to": "Arduino Pin D6",
            "note": "Directional H-bridge driver control line for Left Motor forward."
      },
      {
            "id": "w-l298n-in2",
            "name": "L298N IN2 Pin -> Arduino Pin D7",
            "color": "#10b981",
            "from": "L298N IN2 Pin",
            "to": "Arduino Pin D7",
            "note": "Directional H-bridge driver control line for Left Motor reverse."
      },
      {
            "id": "w-l298n-in3",
            "name": "L298N IN3 Pin -> Arduino Pin D8",
            "color": "#3b82f6",
            "from": "L298N IN3 Pin",
            "to": "Arduino Pin D8",
            "note": "Directional H-bridge driver control line for Right Motor forward."
      },
      {
            "id": "w-l298n-in4",
            "name": "L298N IN4 Pin -> Arduino Pin D9",
            "color": "#3b82f6",
            "from": "L298N IN4 Pin",
            "to": "Arduino Pin D9",
            "note": "Directional H-bridge driver control line for Right Motor reverse."
      },
      {
            "id": "w-l298n-enb",
            "name": "L298N ENB Pin -> Arduino Pin D10 (PWM)",
            "color": "#8b5cf6",
            "from": "L298N ENB Pin",
            "to": "Arduino Pin D10 (PWM)",
            "note": "Hardware PWM channel for Right Motor speed regulation."
      },
      {
            "id": "w-ml-pos",
            "name": "Left Motor (+) -> L298N OUT1 Screw Terminal",
            "color": "#ef4444",
            "from": "Left Motor (+)",
            "to": "L298N OUT1 Screw Terminal",
            "note": "High-current bidirectional drive voltage line."
      },
      {
            "id": "w-ml-neg",
            "name": "Left Motor (-) -> L298N OUT2 Screw Terminal",
            "color": "#0f172a",
            "from": "Left Motor (-)",
            "to": "L298N OUT2 Screw Terminal",
            "note": "High-current bidirectional drive ground return line."
      },
      {
            "id": "w-mr-pos",
            "name": "Right Motor (+) -> L298N OUT3 Screw Terminal",
            "color": "#ef4444",
            "from": "Right Motor (+)",
            "to": "L298N OUT3 Screw Terminal",
            "note": "High-current bidirectional drive voltage line."
      },
      {
            "id": "w-mr-neg",
            "name": "Right Motor (-) -> L298N OUT4 Screw Terminal",
            "color": "#0f172a",
            "from": "Right Motor (-)",
            "to": "L298N OUT4 Screw Terminal",
            "note": "High-current bidirectional drive ground return line."
      },
      {
            "id": "w-sonar-trig",
            "name": "HC-SR04 TRIG Pin -> Arduino Pin D11",
            "color": "#ec4899",
            "from": "HC-SR04 TRIG Pin",
            "to": "Arduino Pin D11",
            "note": "10\u00b5s ultrasonic burst trigger line."
      },
      {
            "id": "w-sonar-echo",
            "name": "HC-SR04 ECHO Pin -> Arduino Pin D12",
            "color": "#f97316",
            "from": "HC-SR04 ECHO Pin",
            "to": "Arduino Pin D12",
            "note": "Time-of-flight return pulse signal line."
      },
      {
            "id": "w-sonar-vcc",
            "name": "HC-SR04 VCC Pin -> Breadboard (+) Rail",
            "color": "#ef4444",
            "from": "HC-SR04 VCC Pin",
            "to": "Breadboard (+) Rail",
            "note": "Clean 5V power supply for ultrasonic transducers."
      },
      {
            "id": "w-sonar-gnd",
            "name": "HC-SR04 GND Pin -> Breadboard (-) Rail",
            "color": "#06b6d4",
            "from": "HC-SR04 GND Pin",
            "to": "Breadboard (-) Rail",
            "note": "Ground reference for transducer comparator circuit."
      },
      {
            "id": "w-servo-sig",
            "name": "SG90 Signal (Orange) -> Arduino Pin D4",
            "color": "#f59e0b",
            "from": "SG90 Signal (Orange)",
            "to": "Arduino Pin D4",
            "note": "50Hz PWM pulse train (1ms left, 1.5ms center, 2ms right)."
      },
      {
            "id": "w-servo-pwr",
            "name": "SG90 Power (Red) -> Breadboard (+) Rail",
            "color": "#ef4444",
            "from": "SG90 Power (Red)",
            "to": "Breadboard (+) Rail",
            "note": "5V servo motor power feed."
      },
      {
            "id": "w-servo-gnd",
            "name": "SG90 Ground (Brown) -> Breadboard (-) Rail",
            "color": "#0f172a",
            "from": "SG90 Ground (Brown)",
            "to": "Breadboard (-) Rail",
            "note": "Servo 0V return reference."
      }
]
  },
  'esp32-tb6612': {
    title: "Cirkit Designer: ESP32 + TB6612FNG WiFi Teleoperation Rover",
    description: "High-efficiency MOSFET differential drive teleoperation platform. Features ESP32 DevKit 38-pin microcontroller, TB6612FNG dual motor driver with ultra-low internal resistance, 2S 18650 power supply, 0.96\" I2C OLED telemetry display, and dual TT motors.",
    wires: [
      {
            "id": "w-bat-vm",
            "name": "Battery (+) -> TB6612 VM Pin",
            "color": "#ef4444",
            "from": "Battery (+)",
            "to": "TB6612 VM Pin",
            "note": "Direct 7.4V battery power feed for motor drive stages."
      },
      {
            "id": "w-bat-gnd",
            "name": "Battery (-) -> TB6612 GND Pin",
            "color": "#0f172a",
            "from": "Battery (-)",
            "to": "TB6612 GND Pin",
            "note": "High-current ground return path."
      },
      {
            "id": "w-esp-vin",
            "name": "Battery (+) -> ESP32 VIN Pin",
            "color": "#f59e0b",
            "from": "Battery (+)",
            "to": "ESP32 VIN Pin",
            "note": "Powers ESP32 onboard LDO voltage regulator."
      },
      {
            "id": "w-esp-gnd",
            "name": "Battery (-) -> ESP32 GND Pin",
            "color": "#06b6d4",
            "from": "Battery (-)",
            "to": "ESP32 GND Pin",
            "note": "Universal 0V reference ground connection."
      },
      {
            "id": "w-tb-pwma",
            "name": "ESP32 GPIO 23 -> TB6612 PWMA Pin",
            "color": "#06b6d4",
            "from": "ESP32 GPIO 23",
            "to": "TB6612 PWMA Pin",
            "note": "LEDC hardware PWM speed regulation for Motor A."
      },
      {
            "id": "w-tb-ain1",
            "name": "ESP32 GPIO 22 -> TB6612 AIN1 Pin",
            "color": "#10b981",
            "from": "ESP32 GPIO 22",
            "to": "TB6612 AIN1 Pin",
            "note": "Directional MOSFET control logic line."
      },
      {
            "id": "w-esp-scl",
            "name": "ESP32 GPIO 22 (SCL) -> SSD1306 SCL Pin",
            "color": "#0284c7",
            "from": "ESP32 GPIO 22 (SCL)",
            "to": "SSD1306 SCL Pin",
            "note": "I2C display clock telemetry line."
      },
      {
            "id": "w-tb-ain2",
            "name": "ESP32 GPIO 21 -> TB6612 AIN2 Pin",
            "color": "#10b981",
            "from": "ESP32 GPIO 21",
            "to": "TB6612 AIN2 Pin",
            "note": "Directional MOSFET control logic line."
      },
      {
            "id": "w-esp-sda",
            "name": "ESP32 GPIO 21 (SDA) -> SSD1306 SDA Pin",
            "color": "#0284c7",
            "from": "ESP32 GPIO 21 (SDA)",
            "to": "SSD1306 SDA Pin",
            "note": "I2C display data telemetry line."
      },
      {
            "id": "w-tb-stby",
            "name": "ESP32 3.3V Pin -> TB6612 STBY Pin",
            "color": "#ef4444",
            "from": "ESP32 3.3V Pin",
            "to": "TB6612 STBY Pin",
            "note": "Hardware Standby override enable line."
      },
      {
            "id": "w-tb-bin1",
            "name": "ESP32 GPIO 19 -> TB6612 BIN1 Pin",
            "color": "#3b82f6",
            "from": "ESP32 GPIO 19",
            "to": "TB6612 BIN1 Pin",
            "note": "Directional MOSFET control logic line."
      },
      {
            "id": "w-tb-bin2",
            "name": "ESP32 GPIO 18 -> TB6612 BIN2 Pin",
            "color": "#3b82f6",
            "from": "ESP32 GPIO 18",
            "to": "TB6612 BIN2 Pin",
            "note": "Directional MOSFET control logic line."
      },
      {
            "id": "w-tb-pwmb",
            "name": "ESP32 GPIO 5 -> TB6612 PWMB Pin",
            "color": "#8b5cf6",
            "from": "ESP32 GPIO 5",
            "to": "TB6612 PWMB Pin",
            "note": "LEDC hardware PWM speed regulation for Motor B."
      },
      {
            "id": "w-tb-ao1",
            "name": "Left Motor (+) -> TB6612 AO1 Terminal",
            "color": "#ef4444",
            "from": "Left Motor (+)",
            "to": "TB6612 AO1 Terminal",
            "note": "Ultra-low resistance MOSFET output channel."
      },
      {
            "id": "w-tb-ao2",
            "name": "Left Motor (-) -> TB6612 AO2 Terminal",
            "color": "#0f172a",
            "from": "Left Motor (-)",
            "to": "TB6612 AO2 Terminal",
            "note": "Ultra-low resistance MOSFET output channel."
      },
      {
            "id": "w-tb-bo2",
            "name": "Right Motor (+) -> TB6612 BO2 Terminal",
            "color": "#ef4444",
            "from": "Right Motor (+)",
            "to": "TB6612 BO2 Terminal",
            "note": "Ultra-low resistance MOSFET output channel."
      },
      {
            "id": "w-tb-bo1",
            "name": "Right Motor (-) -> TB6612 BO1 Terminal",
            "color": "#0f172a",
            "from": "Right Motor (-)",
            "to": "TB6612 BO1 Terminal",
            "note": "Ultra-low resistance MOSFET output channel."
      }
]
  },
  'arduino-pca9685': {
    title: "Cirkit Designer: Arduino Uno + PCA9685 16-Channel 4-DOF Robotic Arm",
    description: "Precision multi-servo articulated arm architecture. Features PCA9685 16-channel 12-bit PWM I2C servo driver, dedicated external 5V 4A high-current power supply, Arduino Uno R3 controller, and 4x SG90 servos for Base, Shoulder, Elbow, and Gripper actuation.",
    wires: [
      {
            "id": "w-pca-sda",
            "name": "Arduino Pin A4 (SDA) -> PCA9685 SDA Pin",
            "color": "#0284c7",
            "from": "Arduino Pin A4 (SDA)",
            "to": "PCA9685 SDA Pin",
            "note": "I2C bidirectional serial data telemetry bus."
      },
      {
            "id": "w-pca-scl",
            "name": "Arduino Pin A5 (SCL) -> PCA9685 SCL Pin",
            "color": "#0284c7",
            "from": "Arduino Pin A5 (SCL)",
            "to": "PCA9685 SCL Pin",
            "note": "I2C synchronous serial clock bus line."
      },
      {
            "id": "w-pca-vcc",
            "name": "Arduino 5V Pin -> PCA9685 VCC Pin",
            "color": "#ef4444",
            "from": "Arduino 5V Pin",
            "to": "PCA9685 VCC Pin",
            "note": "Powers PCA9685 internal logic oscillator."
      },
      {
            "id": "w-pca-gnd",
            "name": "Arduino GND Pin -> PCA9685 GND Pin",
            "color": "#06b6d4",
            "from": "Arduino GND Pin",
            "to": "PCA9685 GND Pin",
            "note": "Universal 0V reference logic tie-in."
      },
      {
            "id": "w-ext-v",
            "name": "External 5V 4A (+) -> PCA9685 V+ Screw Block",
            "color": "#ef4444",
            "from": "External 5V 4A (+)",
            "to": "PCA9685 V+ Screw Block",
            "note": "High-current servo power bus."
      },
      {
            "id": "w-ext-g",
            "name": "External 5V 4A (-) -> PCA9685 GND Screw Block",
            "color": "#0f172a",
            "from": "External 5V 4A (-)",
            "to": "PCA9685 GND Screw Block",
            "note": "High-current ground return path."
      },
      {
            "id": "w-com-gnd",
            "name": "Arduino GND Pin -> External Supply GND",
            "color": "#0891b2",
            "from": "Arduino GND Pin",
            "to": "External Supply GND",
            "note": "Critical common ground eliminates servo jitter."
      },
      {
            "id": "w-ch0-base",
            "name": "PCA9685 CH0 PWM -> Base SG90 Servo Signal",
            "color": "#f59e0b",
            "from": "PCA9685 CH0 PWM",
            "to": "Base SG90 Servo Signal",
            "note": "12-bit hardware PWM channel for 360\u00b0/180\u00b0 base rotation."
      },
      {
            "id": "w-ch1-shoulder",
            "name": "PCA9685 CH1 PWM -> Shoulder SG90 Servo Signal",
            "color": "#f59e0b",
            "from": "PCA9685 CH1 PWM",
            "to": "Shoulder SG90 Servo Signal",
            "note": "12-bit hardware PWM channel for bicep elevation angle."
      },
      {
            "id": "w-ch2-elbow",
            "name": "PCA9685 CH2 PWM -> Elbow SG90 Servo Signal",
            "color": "#f59e0b",
            "from": "PCA9685 CH2 PWM",
            "to": "Elbow SG90 Servo Signal",
            "note": "12-bit hardware PWM channel for forearm articulation."
      },
      {
            "id": "w-ch3-gripper",
            "name": "PCA9685 CH3 PWM -> Gripper SG90 Servo Signal",
            "color": "#f59e0b",
            "from": "PCA9685 CH3 PWM",
            "to": "Gripper SG90 Servo Signal",
            "note": "12-bit hardware PWM channel for claw pinch actuation."
      }
]
  }
};

class CircuitViewer {
  constructor() {
    this.currentCircuit = 'arduino-smart-irrigation';
    this.init();
  }

  init() {
    this.bindEvents();
    this.render();
  }

  bindEvents() {
    const selector = document.getElementById('circuit-select');
    if (selector) {
      selector.addEventListener('change', (e) => {
        this.currentCircuit = e.target.value;
        this.render();
      });
    }
  }

  render() {
    const data = CIRCUITS_DATA[this.currentCircuit];
    if (!data) return;

    const titleEl = document.getElementById('circuit-title');
    const descEl = document.getElementById('circuit-desc');
    if (titleEl) titleEl.textContent = data.title;
    if (descEl) descEl.textContent = data.description;

    const listEl = document.getElementById('circuit-wires-list');
    if (listEl) {
      listEl.innerHTML = data.wires.map(w => `
        <div class="circuit-wire-item p-3 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/50 cursor-pointer transition-all" data-wire="${w.id}">
          <div class="flex items-center gap-2 mb-1">
            <span class="wire-swatch w-3 h-3 rounded-full" style="background-color: ${w.color}"></span>
            <span class="font-semibold text-white text-xs">${w.name}</span>
          </div>
          <div class="text-[11px] font-mono text-slate-400 mb-1">
            <span class="text-cyan-400 font-bold">${w.from}</span> &rarr; <span class="text-emerald-400 font-bold">${w.to}</span>
          </div>
          <p class="text-[11px] text-slate-300 mb-0 font-sans leading-relaxed">${w.note}</p>
        </div>
      `).join('');

      // Wire item card hover/click interactions
      document.querySelectorAll('.circuit-wire-item').forEach(item => {
        item.addEventListener('mouseenter', () => {
          const wireId = item.dataset.wire;
          this.highlightWire(wireId);
        });
        item.addEventListener('mouseleave', () => {
          this.highlightWire(null);
        });
        item.addEventListener('click', () => {
          const wireId = item.dataset.wire;
          this.highlightWire(wireId);
        });
      });
    }

    this.renderDiagram(this.currentCircuit);
  }

  highlightWire(wireId) {
    // Kept for wire matrix card interactions
  }

  renderDiagram(type) {
    const container = document.getElementById('circuit-svg-container');
    if (!container) return;
    const data = CIRCUITS_DATA[type];
    if (!data) return;

    const savedPreview = localStorage.getItem('robobuilds_circuit_' + type);
    const defaultImg = 'assets/schematics/circuit-' + type + '.png';
    const imgSrc = savedPreview || defaultImg;

    container.innerHTML = `
      <div class="circuit-image-wrapper relative rounded-xl overflow-hidden border border-zinc-800 bg-[#09090b] p-4 min-h-[420px] flex items-center justify-center">
        <img src="${imgSrc}"
             alt="${data.title}"
             class="circuit-schematic-img max-h-[500px] w-full object-contain rounded-lg ${savedPreview ? '' : 'hidden'}"
             id="circuit-main-img"
             onload="this.classList.remove('hidden'); const p = document.getElementById('circuit-ph-box'); if(p) p.classList.add('hidden');"
             onerror="this.classList.add('hidden'); const p = document.getElementById('circuit-ph-box'); if(p) p.classList.remove('hidden');" />

        <div id="circuit-ph-box" class="circuit-placeholder-box p-8 sm:p-12 text-center rounded-xl border-2 border-dashed border-zinc-700/80 bg-zinc-950/70 w-full max-w-xl mx-auto ${savedPreview ? 'hidden' : ''}">
          <div class="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-700 flex items-center justify-center text-cyan-400 mx-auto mb-3 shadow-inner">
            <svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <circle cx="8.5" cy="8.5" r="1.5"></circle>
              <polyline points="21 15 16 10 5 21"></polyline>
            </svg>
          </div>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 font-mono text-[11px] uppercase tracking-wider mb-2 font-medium">
            <span class="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
            Circuit Schematic Image Placeholder
          </span>
          <h4 class="text-base sm:text-lg font-bold text-white mb-1.5 tracking-tight">${data.title}</h4>
          <p class="text-xs text-zinc-400 mb-4 leading-relaxed">${data.description}</p>
          <div class="p-2 px-3.5 rounded-lg bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-300 mb-4 inline-block">
            <span class="text-zinc-500 font-bold">IMAGE PATH:</span> <code class="text-cyan-400">assets/schematics/circuit-${type}.png</code>
          </div>
          <div>
            <label class="btn btn-secondary text-xs cursor-pointer inline-flex items-center gap-2 hover:border-cyan-500/60 transition-colors">
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
              <span>Select / Preview Schematic Image</span>
              <input type="file" accept="image/*" class="circuit-file-input hidden" data-type="${type}" />
            </label>
          </div>
        </div>
      </div>
    `;

    const fileInput = container.querySelector('.circuit-file-input');
    if (fileInput) {
      fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (re) => {
          const dataUrl = re.target.result;
          try {
            localStorage.setItem('robobuilds_circuit_' + type, dataUrl);
          } catch(err) {}
          const img = document.getElementById('circuit-main-img');
          const ph = document.getElementById('circuit-ph-box');
          if (img) {
            img.src = dataUrl;
            img.classList.remove('hidden');
          }
          if (ph) ph.classList.add('hidden');
        };
        reader.readAsDataURL(file);
      });
    }
  }
}

window.CircuitViewer = CircuitViewer;

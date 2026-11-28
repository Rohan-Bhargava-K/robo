// ==================================================================
// ROBOBUILDS.IN - Master Step Schematics & Image Directory
// 194-Step Hardware Blueprint Directory & Connection References
// Schematics are image-based; images located in assets/schematics/
// Standard: Pure ₹ INR Currency, Modular Image Placeholders
// ==================================================================

const STEP_SCHEMATICS_DATABASE = {
  "robotics-electronics-power-101-1": {
    "title": "Step 1: Why You Must NEVER Use a 9V Block Battery for Motors",
    "description": "Schematic illustrating why 9V PP3 alkaline batteries fail under motor load: 35\\u03a9 internal resistance causes voltage to plunge to 3.8V.",
    "connections": [
      {
        "from": "9V PP3 Alkaline Block",
        "to": "High Internal Resistance (35\u03a9)",
        "color": "#ef4444",
        "note": "Voltage collapses from 9V to 3.8V under 1A load (MCU reboots!)"
      },
      {
        "from": "2x 18650 Li-Ion Cells",
        "to": "Ultra-Low Resistance (< 0.05\u03a9)",
        "color": "#10b981",
        "note": "Delivers stable 7.4V at 20 Amps continuous"
      }
    ],
    "image": "assets/schematics/robotics-electronics-power-101-step-1.png"
  },
  "robotics-electronics-power-101-2": {
    "title": "Step 2: Motor Drivers: L298N vs TB6612FNG vs DRV8833",
    "description": "Silicon architecture comparison: L298N BJT Darlington pair with 2.5V drop vs TB6612FNG MOSFETs with ultra-low Rds(on).",
    "connections": [
      {
        "from": "L298N (BJT)",
        "to": "2.5V-3.2V Saturation Loss",
        "color": "#ef4444",
        "note": "Dissipates heat, needs large heatsink"
      },
      {
        "from": "TB6612FNG (MOSFET)",
        "to": "0.5\u03a9 Rds(on) Ultra-Low Loss",
        "color": "#10b981",
        "note": "Stays ice-cold at 1.2A continuous"
      }
    ],
    "image": "assets/schematics/robotics-electronics-power-101-step-2.png"
  },
  "robotics-electronics-power-101-3": {
    "title": "Step 3: The Sacred Law of Common Ground (GND)",
    "description": "Unified 0V electrical reference: Battery GND, Motor Driver GND, and Microcontroller GND must be tied to a single common point.",
    "connections": [
      {
        "from": "Battery Negative (-)",
        "to": "Central Star Ground Junction",
        "color": "#0f172a",
        "note": "Main high-current return path"
      },
      {
        "from": "Motor Driver GND",
        "to": "Central Star Ground Junction",
        "color": "#64748b",
        "note": "Eliminates motor switching ground bounce"
      },
      {
        "from": "MCU GND Pin",
        "to": "Central Star Ground Junction",
        "color": "#38bdf8",
        "note": "Provides identical 0V reference for logic signals"
      }
    ],
    "image": "assets/schematics/robotics-electronics-power-101-step-3.png"
  },
  "robotics-electronics-power-101-4": {
    "title": "Step 4: Flyback Diodes & Electrical Noise Suppression",
    "description": "Inductive kickback spike clamp with Schottky diodes and 0.1\\u00b5F (104) ceramic capacitor soldered directly across motor terminals.",
    "connections": [
      {
        "from": "1N5819 Schottky Diode",
        "to": "Motor Terminal Clamp",
        "color": "#ef4444",
        "note": "Dissipates 50V+ counter-EMF spike"
      },
      {
        "from": "100nF Ceramic Capacitor",
        "to": "Across Motor (+) and (-)",
        "color": "#06b6d4",
        "note": "Shorts out high-frequency brush commutator RF sparking"
      }
    ],
    "image": "assets/schematics/robotics-electronics-power-101-step-4.png"
  },
  "robotics-electronics-power-101-5": {
    "title": "Step 5: Voltage Regulators: Buck Converters vs Linear 7805",
    "description": "Efficiency math: 7805 dissipates (12V - 5V) * 1A = 7 Watts of pure heat, whereas LM2596 buck converter switches at 150kHz with 92% efficiency.",
    "connections": [
      {
        "from": "Unregulated Battery (7.4V - 14.8V)",
        "to": "Buck Converter IN+ / IN-",
        "color": "#ef4444",
        "note": "Raw battery voltage"
      },
      {
        "from": "Regulated 5.0V Output",
        "to": "Microcontroller 5V & Sensors",
        "color": "#06b6d4",
        "note": "Clean, ripple-free 5V at up to 3 Amps"
      }
    ],
    "image": "assets/schematics/robotics-electronics-power-101-step-5.png"
  },
  "robotics-electronics-power-101-6": {
    "title": "Step 6: Battery Voltage Health Monitor Sketch",
    "description": "Resistor divider (R1=10k\\u03a9, R2=10k\\u03a9) stepping 8.4V battery down to 4.2V safe for Arduino ADC pin A0 with low-voltage alert.",
    "connections": [
      {
        "from": "Battery (+) 7.4V - 8.4V",
        "to": "Resistor R1 (10k\u03a9 1%)",
        "color": "#ef4444",
        "note": "High-side voltage divider leg"
      },
      {
        "from": "R1 / R2 Midpoint",
        "to": "Arduino Analog Pin A0",
        "color": "#06b6d4",
        "note": "Safe 0-5V input: V_out = V_bat * (10k / 20k)"
      },
      {
        "from": "Resistor R2 (10k\u03a9 1%)",
        "to": "Common Ground (GND)",
        "color": "#64748b",
        "note": "Low-side voltage divider leg"
      }
    ],
    "image": "assets/schematics/robotics-electronics-power-101-step-6.png"
  },
  "arduino-smart-plant-irrigation-1": {
    "title": "Step 1: Solderless Breadboard Power Rails & Arduino 5V/GND Distribution",
    "description": "Establish the central dual power rail system by jumpering 5V and GND from the Arduino Uno to the breadboard, linking both sides via bottom cross-jumpers.",
    "connections": [
      {
        "from": "Arduino 5V Header Pin",
        "to": "Breadboard Right (+) Rail",
        "color": "#ef4444",
        "note": "Primary 5V DC regulated power feed"
      },
      {
        "from": "Arduino GND Header Pin",
        "to": "Breadboard Right (-) Rail",
        "color": "#06b6d4",
        "note": "Primary 0V common system ground reference"
      },
      {
        "from": "Right (+) Rail (Row 30)",
        "to": "Left (+) Rail (Row 30)",
        "color": "#ef4444",
        "note": "Red cross-jumper powering left positive rail"
      },
      {
        "from": "Right (-) Rail (Row 29)",
        "to": "Left (-) Rail (Row 29)",
        "color": "#3b82f6",
        "note": "Blue cross-jumper linking left ground rail"
      }
    ],
    "image": "assets/schematics/arduino-smart-plant-irrigation-step-1.png"
  },
  "arduino-smart-plant-irrigation-2": {
    "title": "Step 2: Capacitive Soil Moisture Sensor v2.0 Setup & Calibration",
    "description": "Connect the corrosion-resistant capacitive soil probe to power rails and route the analog telemetry signal line into Arduino Analog Pin A0.",
    "connections": [
      {
        "from": "Soil Sensor VCC",
        "to": "Breadboard Right (+) Rail",
        "color": "#ef4444",
        "note": "Power input for onboard NE555 timer"
      },
      {
        "from": "Soil Sensor GND",
        "to": "Breadboard Right (-) Rail",
        "color": "#0891b2",
        "note": "0V reference ground"
      },
      {
        "from": "Soil Sensor AOUT",
        "to": "Arduino Pin A0",
        "color": "#9333ea",
        "note": "Analog moisture voltage signal (1.2V wet to 3.0V air dry)"
      }
    ],
    "image": "assets/schematics/arduino-smart-plant-irrigation-step-2.png"
  },
  "arduino-smart-plant-irrigation-3": {
    "title": "Step 3: DHT11 Ambient Temperature & Humidity Sensor Single-Bus Wiring",
    "description": "Mount the blue DHT11 sensor and wire its single-bus data lead to Arduino Digital Pin D8 to monitor ambient environmental climate conditions.",
    "connections": [
      {
        "from": "DHT11 Pin + (VCC)",
        "to": "Breadboard Right (+) Rail",
        "color": "#ea580c",
        "note": "5V sensor power input"
      },
      {
        "from": "DHT11 Pin OUT (Data)",
        "to": "Arduino Pin D8",
        "color": "#ea580c",
        "note": "Single-bus bi-directional temperature and humidity data"
      },
      {
        "from": "DHT11 Pin - (GND)",
        "to": "Breadboard Right (-) Rail",
        "color": "#1d4ed8",
        "note": "Ground return line"
      }
    ],
    "image": "assets/schematics/arduino-smart-plant-irrigation-step-3.png"
  },
  "arduino-smart-plant-irrigation-4": {
    "title": "Step 4: 0.96-Inch SSD1306 OLED Display I2C Telemetry Bus (SDA/SCL)",
    "description": "Interface the 128x64 graphical OLED display with the Arduino hardware I2C bus on pins A4 (SDA) and A5 (SCL) to show live soil moisture graphs.",
    "connections": [
      {
        "from": "OLED GND",
        "to": "Breadboard Left (-) Rail",
        "color": "#06b6d4",
        "note": "Display panel ground"
      },
      {
        "from": "OLED VCC",
        "to": "Breadboard Left (+) Rail",
        "color": "#ef4444",
        "note": "Display logic power"
      },
      {
        "from": "OLED SCL (Clock)",
        "to": "Arduino Pin A5 / SCL",
        "color": "#0284c7",
        "note": "Hardware I2C clock line"
      },
      {
        "from": "OLED SDA (Data)",
        "to": "Arduino Pin A4 / SDA",
        "color": "#0284c7",
        "note": "Hardware I2C data line"
      }
    ],
    "image": "assets/schematics/arduino-smart-plant-irrigation-step-4.png"
  },
  "arduino-smart-plant-irrigation-5": {
    "title": "Step 5: KY-040 Rotary Encoder Quadrature Dial & Push-Button Navigation",
    "description": "Connect the rotary encoder dial to Arduino interrupt pins D2 and D3 with push-button switch on D4 to allow live user calibration of soil moisture thresholds.",
    "connections": [
      {
        "from": "Keyes GND",
        "to": "Breadboard Left (-) Rail",
        "color": "#1d4ed8",
        "note": "Encoder module ground"
      },
      {
        "from": "Keyes + (VCC)",
        "to": "Breadboard Left (+) Rail",
        "color": "#ef4444",
        "note": "Encoder pull-up power"
      },
      {
        "from": "Keyes SW (Pushbutton)",
        "to": "Arduino Pin D4",
        "color": "#1d4ed8",
        "note": "Menu select toggle button"
      },
      {
        "from": "Keyes DT (Data B)",
        "to": "Arduino Pin D3",
        "color": "#16a34a",
        "note": "Hardware interrupt INT1 for rotation sensing"
      },
      {
        "from": "Keyes CLK (Data A)",
        "to": "Arduino Pin D2",
        "color": "#22c55e",
        "note": "Hardware interrupt INT0 for direction tracking"
      }
    ],
    "image": "assets/schematics/arduino-smart-plant-irrigation-step-5.png"
  },
  "arduino-smart-plant-irrigation-6": {
    "title": "Step 6: Complete Cirkit Designer Master Smart Irrigation & Pump System",
    "description": "Connect the 5V isolated relay module to digital trigger pin D7 and wire the 5V DC submersible water pump through the Normally Open (NO) screw terminals.",
    "connections": [
      {
        "from": "Relay VCC",
        "to": "Breadboard Right (+) Rail",
        "color": "#ef4444",
        "note": "Relay optocoupler & coil power"
      },
      {
        "from": "Relay GND",
        "to": "Breadboard Right (-) Rail",
        "color": "#06b6d4",
        "note": "Coil ground return"
      },
      {
        "from": "Relay IN Pin",
        "to": "Arduino Pin D7",
        "color": "#eab308",
        "note": "Active-LOW digital pump trigger bit"
      },
      {
        "from": "Relay COM Terminal",
        "to": "Breadboard (+) 5V Rail",
        "color": "#ef4444",
        "note": "High-current supply contact"
      },
      {
        "from": "Relay NO Terminal",
        "to": "Water Pump Red (+) Lead",
        "color": "#ef4444",
        "note": "Switched positive power into pump motor"
      },
      {
        "from": "Water Pump Black (-) Lead",
        "to": "Breadboard (-) Ground Rail",
        "color": "#0f172a",
        "note": "Return ground for submersible pump"
      }
    ],
    "image": "assets/schematics/arduino-smart-plant-irrigation-step-6.png"
  },
  "obstacle-avoiding-robot-1": {
    "title": "Step 1: Chassis & Mechanical Assembly",
    "description": "Peel the protective kraft paper film off your acrylic chassis. Secure the two yellow TT gear motors to the chassis brackets using the long M3 screws. Press-fit the rubber wheels onto the flattened motor shafts. Next, install the front brass/nylon omnidirectional caster wheel with height standoffs so the robot sits level. Finally, screw down the battery holder towards the rear or center to balance the center of gravity.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/obstacle-avoiding-robot-step-1.png"
  },
  "obstacle-avoiding-robot-2": {
    "title": "Step 2: The Golden Rule of Power & Ground",
    "description": "Never use a single 9V rectangular alkaline battery for DC motors! 9V batteries have high internal resistance (~2\\u03a9) and cannot deliver the 1A+ surge current needed by motors, causing brownout reboots. Instead, use two 18650 Li-ion cells in series (7.4V nominal). Wire the positive 7.4V line to the L298N '+12V' terminal. Wire the negative line to the L298N 'GND' terminal. Crucially, run a jumper wire from the L298N 'GND' terminal to one of the Arduino 'GND' pins. Without this common ground, logic signals cannot be interpreted correctly.",
    "connections": [
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA (remove jumper)",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor direction pin 1"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor direction pin 2"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor direction pin 1"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor direction pin 2"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB (remove jumper)",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Arduino Pin D11",
        "to": "HC-SR04 Trig Pin",
        "color": "#10b981",
        "note": "Triggers 10\u00b5s ultrasonic burst"
      },
      {
        "from": "Arduino Pin D12",
        "to": "HC-SR04 Echo Pin",
        "color": "#06b6d4",
        "note": "Reads return pulse width"
      },
      {
        "from": "Arduino Pin D3 (PWM)",
        "to": "SG90 Servo Signal (Orange/Yellow)",
        "color": "#f59e0b",
        "note": "Controls sensor panning angle"
      },
      {
        "from": "Battery Holder (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "High-current motor power"
      },
      {
        "from": "Battery Holder (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Common ground connection"
      },
      {
        "from": "L298N GND Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "CRITICAL: Common ground reference!"
      },
      {
        "from": "L298N 5V Out Terminal",
        "to": "Arduino 5V or Vin Pin",
        "color": "#ef4444",
        "note": "Powers Arduino from onboard 7805 regulator"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/obstacle-avoiding-robot-step-2.png"
  },
  "obstacle-avoiding-robot-3": {
    "title": "Step 3: Wiring the L298N Motor Driver",
    "description": "Connect the left motor wires to OUT1 and OUT2 screw terminals. Connect the right motor wires to OUT3 and OUT4. Remove the black jumper caps on ENA and ENB so you have PWM speed control. Connect ENA to Arduino Pin 5, IN1 to Pin 6, IN2 to Pin 7, IN3 to Pin 8, IN4 to Pin 9, and ENB to Pin 10.",
    "connections": [
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA (remove jumper)",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor direction pin 1"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor direction pin 2"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor direction pin 1"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor direction pin 2"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB (remove jumper)",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Arduino Pin D11",
        "to": "HC-SR04 Trig Pin",
        "color": "#10b981",
        "note": "Triggers 10\u00b5s ultrasonic burst"
      },
      {
        "from": "Arduino Pin D12",
        "to": "HC-SR04 Echo Pin",
        "color": "#06b6d4",
        "note": "Reads return pulse width"
      },
      {
        "from": "Arduino Pin D3 (PWM)",
        "to": "SG90 Servo Signal (Orange/Yellow)",
        "color": "#f59e0b",
        "note": "Controls sensor panning angle"
      },
      {
        "from": "Battery Holder (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "High-current motor power"
      },
      {
        "from": "Battery Holder (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Common ground connection"
      },
      {
        "from": "L298N GND Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "CRITICAL: Common ground reference!"
      },
      {
        "from": "L298N 5V Out Terminal",
        "to": "Arduino 5V or Vin Pin",
        "color": "#ef4444",
        "note": "Powers Arduino from onboard 7805 regulator"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/obstacle-avoiding-robot-step-3.png"
  },
  "obstacle-avoiding-robot-4": {
    "title": "Step 4: Mounting the Ultrasonic Sensor & Servo",
    "description": "Attach the SG90 micro-servo near the front lip of the chassis facing directly forward. Center the servo at 90 degrees using a quick calibration sketch. Mount the HC-SR04 ultrasonic sensor holder onto the servo horn. Wire the sensor VCC to Arduino 5V, GND to Arduino GND, Trig to Pin 11, and Echo to Pin 12. Connect the servo signal line to Pin 3.",
    "connections": [
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA (remove jumper)",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor direction pin 1"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor direction pin 2"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor direction pin 1"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor direction pin 2"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB (remove jumper)",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Arduino Pin D11",
        "to": "HC-SR04 Trig Pin",
        "color": "#10b981",
        "note": "Triggers 10\u00b5s ultrasonic burst"
      },
      {
        "from": "Arduino Pin D12",
        "to": "HC-SR04 Echo Pin",
        "color": "#06b6d4",
        "note": "Reads return pulse width"
      },
      {
        "from": "Arduino Pin D3 (PWM)",
        "to": "SG90 Servo Signal (Orange/Yellow)",
        "color": "#f59e0b",
        "note": "Controls sensor panning angle"
      },
      {
        "from": "Battery Holder (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "High-current motor power"
      },
      {
        "from": "Battery Holder (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Common ground connection"
      },
      {
        "from": "L298N GND Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "CRITICAL: Common ground reference!"
      },
      {
        "from": "L298N 5V Out Terminal",
        "to": "Arduino 5V or Vin Pin",
        "color": "#ef4444",
        "note": "Powers Arduino from onboard 7805 regulator"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/obstacle-avoiding-robot-step-4.png"
  },
  "obstacle-avoiding-robot-5": {
    "title": "Step 5: Sonar Calibration & Echo Verification Test",
    "description": "Before running autonomous navigation, test the ultrasonic distance sensor in isolation. Upload a quick distance verification sketch. Open Serial Monitor at 9600 baud. Place your hand or a cardboard box at 10cm, 20cm, and 30cm in front of the sensor. Verify that the distance readings match a physical ruler within \\u00b11cm.",
    "connections": [
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA (remove jumper)",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor direction pin 1"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor direction pin 2"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor direction pin 1"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor direction pin 2"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB (remove jumper)",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Arduino Pin D11",
        "to": "HC-SR04 Trig Pin",
        "color": "#10b981",
        "note": "Triggers 10\u00b5s ultrasonic burst"
      },
      {
        "from": "Arduino Pin D12",
        "to": "HC-SR04 Echo Pin",
        "color": "#06b6d4",
        "note": "Reads return pulse width"
      },
      {
        "from": "Arduino Pin D3 (PWM)",
        "to": "SG90 Servo Signal (Orange/Yellow)",
        "color": "#f59e0b",
        "note": "Controls sensor panning angle"
      },
      {
        "from": "Battery Holder (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "High-current motor power"
      },
      {
        "from": "Battery Holder (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Common ground connection"
      },
      {
        "from": "L298N GND Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "CRITICAL: Common ground reference!"
      },
      {
        "from": "L298N 5V Out Terminal",
        "to": "Arduino 5V or Vin Pin",
        "color": "#ef4444",
        "note": "Powers Arduino from onboard 7805 regulator"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/obstacle-avoiding-robot-step-5.png"
  },
  "obstacle-avoiding-robot-6": {
    "title": "Step 6: Upload the Autonomous Navigation Code",
    "description": "Upload the complete firmware sketch below to your Arduino Uno using the Arduino IDE. The algorithm drives forward while continuously pinging the front. When an obstacle is detected within 25cm, it stops, looks left with the servo, looks right, determines which side has more clearance, turns toward the open path, and resumes forward motion.",
    "connections": [
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA (remove jumper)",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor direction pin 1"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor direction pin 2"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor direction pin 1"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor direction pin 2"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB (remove jumper)",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Arduino Pin D11",
        "to": "HC-SR04 Trig Pin",
        "color": "#10b981",
        "note": "Triggers 10\u00b5s ultrasonic burst"
      },
      {
        "from": "Arduino Pin D12",
        "to": "HC-SR04 Echo Pin",
        "color": "#06b6d4",
        "note": "Reads return pulse width"
      },
      {
        "from": "Arduino Pin D3 (PWM)",
        "to": "SG90 Servo Signal (Orange/Yellow)",
        "color": "#f59e0b",
        "note": "Controls sensor panning angle"
      },
      {
        "from": "Battery Holder (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "High-current motor power"
      },
      {
        "from": "Battery Holder (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Common ground connection"
      },
      {
        "from": "L298N GND Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "CRITICAL: Common ground reference!"
      },
      {
        "from": "L298N 5V Out Terminal",
        "to": "Arduino 5V or Vin Pin",
        "color": "#ef4444",
        "note": "Powers Arduino from onboard 7805 regulator"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/obstacle-avoiding-robot-step-6.png"
  },
  "obstacle-avoiding-robot-7": {
    "title": "Step 7: Testing, Tuning & Speed Calibration",
    "description": "Place the robot on a flat, smooth floor (avoid high-pile rugs). Turn on the power switch. Test whether both wheels rotate at similar speeds. If the robot drifts to one side when going straight, adjust the PWM values (`SPEED_LEFT` vs `SPEED_RIGHT`) in the code header to compensate for DC motor manufacturing variances.",
    "connections": [
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA (remove jumper)",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor direction pin 1"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor direction pin 2"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor direction pin 1"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor direction pin 2"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB (remove jumper)",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Arduino Pin D11",
        "to": "HC-SR04 Trig Pin",
        "color": "#10b981",
        "note": "Triggers 10\u00b5s ultrasonic burst"
      },
      {
        "from": "Arduino Pin D12",
        "to": "HC-SR04 Echo Pin",
        "color": "#06b6d4",
        "note": "Reads return pulse width"
      },
      {
        "from": "Arduino Pin D3 (PWM)",
        "to": "SG90 Servo Signal (Orange/Yellow)",
        "color": "#f59e0b",
        "note": "Controls sensor panning angle"
      },
      {
        "from": "Battery Holder (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "High-current motor power"
      },
      {
        "from": "Battery Holder (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Common ground connection"
      },
      {
        "from": "L298N GND Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "CRITICAL: Common ground reference!"
      },
      {
        "from": "L298N 5V Out Terminal",
        "to": "Arduino 5V or Vin Pin",
        "color": "#ef4444",
        "note": "Powers Arduino from onboard 7805 regulator"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/obstacle-avoiding-robot-step-7.png"
  },
  "line-following-robot-2-ir-1": {
    "title": "Step 1: Chassis Assembly & Caster Wheel Alignment",
    "description": "Chassis Assembly & Caster Wheel Alignment",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/line-following-robot-2-ir-step-1.png"
  },
  "line-following-robot-2-ir-2": {
    "title": "Step 2: Mounting the Dual TCRT5000 IR Sensor Array",
    "description": "Mounting the Dual TCRT5000 IR Sensor Array",
    "connections": [
      {
        "from": "Left TCRT5000 DO (Digital Out)",
        "to": "Arduino Pin D2",
        "color": "#8b5cf6",
        "note": "Reads digital reflection state of left sensor (HIGH on white, LOW on black)"
      },
      {
        "from": "Right TCRT5000 DO (Digital Out)",
        "to": "Arduino Pin D3",
        "color": "#8b5cf6",
        "note": "Reads digital reflection state of right sensor (HIGH on white, LOW on black)"
      },
      {
        "from": "TCRT5000 VCC (Both)",
        "to": "Arduino 5V Power Rail",
        "color": "#ef4444",
        "note": "Powers internal IR emitter LEDs and LM393 comparators"
      },
      {
        "from": "TCRT5000 GND (Both)",
        "to": "Arduino GND Rail",
        "color": "#0f172a",
        "note": "Common ground reference"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA (remove jumper)",
        "color": "#f59e0b",
        "note": "Left motor PWM speed control (0-255)"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic pin"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic pin"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic pin"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic pin"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB (remove jumper)",
        "color": "#f59e0b",
        "note": "Right motor PWM speed control (0-255)"
      },
      {
        "from": "Battery (+) [7.4V Li-ion]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "High-current power supply for motors"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Battery negative return rail"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "CRITICAL: Universal common ground between logic and motor stage"
      },
      {
        "from": "L298N 5V Screw Terminal",
        "to": "Arduino 5V or Vin Pin",
        "color": "#ef4444",
        "note": "Powers Arduino Uno from L298N onboard 7805 regulator"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/line-following-robot-2-ir-step-2.png"
  },
  "line-following-robot-2-ir-3": {
    "title": "Step 3: Wiring the L298N Dual H-Bridge & Establishing Common Ground",
    "description": "Wiring the L298N Dual H-Bridge & Establishing Common Ground",
    "connections": [
      {
        "from": "Left TCRT5000 DO (Digital Out)",
        "to": "Arduino Pin D2",
        "color": "#8b5cf6",
        "note": "Reads digital reflection state of left sensor (HIGH on white, LOW on black)"
      },
      {
        "from": "Right TCRT5000 DO (Digital Out)",
        "to": "Arduino Pin D3",
        "color": "#8b5cf6",
        "note": "Reads digital reflection state of right sensor (HIGH on white, LOW on black)"
      },
      {
        "from": "TCRT5000 VCC (Both)",
        "to": "Arduino 5V Power Rail",
        "color": "#ef4444",
        "note": "Powers internal IR emitter LEDs and LM393 comparators"
      },
      {
        "from": "TCRT5000 GND (Both)",
        "to": "Arduino GND Rail",
        "color": "#0f172a",
        "note": "Common ground reference"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA (remove jumper)",
        "color": "#f59e0b",
        "note": "Left motor PWM speed control (0-255)"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic pin"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic pin"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic pin"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic pin"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB (remove jumper)",
        "color": "#f59e0b",
        "note": "Right motor PWM speed control (0-255)"
      },
      {
        "from": "Battery (+) [7.4V Li-ion]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "High-current power supply for motors"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Battery negative return rail"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "CRITICAL: Universal common ground between logic and motor stage"
      },
      {
        "from": "L298N 5V Screw Terminal",
        "to": "Arduino 5V or Vin Pin",
        "color": "#ef4444",
        "note": "Powers Arduino Uno from L298N onboard 7805 regulator"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/line-following-robot-2-ir-step-3.png"
  },
  "line-following-robot-2-ir-4": {
    "title": "Step 4: Connecting Sensor Lines & PWM Control Pins to Arduino",
    "description": "Connecting Sensor Lines & PWM Control Pins to Arduino",
    "connections": [
      {
        "from": "Left TCRT5000 DO (Digital Out)",
        "to": "Arduino Pin D2",
        "color": "#8b5cf6",
        "note": "Reads digital reflection state of left sensor (HIGH on white, LOW on black)"
      },
      {
        "from": "Right TCRT5000 DO (Digital Out)",
        "to": "Arduino Pin D3",
        "color": "#8b5cf6",
        "note": "Reads digital reflection state of right sensor (HIGH on white, LOW on black)"
      },
      {
        "from": "TCRT5000 VCC (Both)",
        "to": "Arduino 5V Power Rail",
        "color": "#ef4444",
        "note": "Powers internal IR emitter LEDs and LM393 comparators"
      },
      {
        "from": "TCRT5000 GND (Both)",
        "to": "Arduino GND Rail",
        "color": "#0f172a",
        "note": "Common ground reference"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA (remove jumper)",
        "color": "#f59e0b",
        "note": "Left motor PWM speed control (0-255)"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic pin"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic pin"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic pin"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic pin"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB (remove jumper)",
        "color": "#f59e0b",
        "note": "Right motor PWM speed control (0-255)"
      },
      {
        "from": "Battery (+) [7.4V Li-ion]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "High-current power supply for motors"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Battery negative return rail"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "CRITICAL: Universal common ground between logic and motor stage"
      },
      {
        "from": "L298N 5V Screw Terminal",
        "to": "Arduino 5V or Vin Pin",
        "color": "#ef4444",
        "note": "Powers Arduino Uno from L298N onboard 7805 regulator"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/line-following-robot-2-ir-step-4.png"
  },
  "line-following-robot-2-ir-5": {
    "title": "Step 5: Sensor Calibration & Potentiometer Tuning",
    "description": "Sensor Calibration & Potentiometer Tuning",
    "connections": [
      {
        "from": "Left TCRT5000 DO (Digital Out)",
        "to": "Arduino Pin D2",
        "color": "#8b5cf6",
        "note": "Reads digital reflection state of left sensor (HIGH on white, LOW on black)"
      },
      {
        "from": "Right TCRT5000 DO (Digital Out)",
        "to": "Arduino Pin D3",
        "color": "#8b5cf6",
        "note": "Reads digital reflection state of right sensor (HIGH on white, LOW on black)"
      },
      {
        "from": "TCRT5000 VCC (Both)",
        "to": "Arduino 5V Power Rail",
        "color": "#ef4444",
        "note": "Powers internal IR emitter LEDs and LM393 comparators"
      },
      {
        "from": "TCRT5000 GND (Both)",
        "to": "Arduino GND Rail",
        "color": "#0f172a",
        "note": "Common ground reference"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA (remove jumper)",
        "color": "#f59e0b",
        "note": "Left motor PWM speed control (0-255)"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic pin"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic pin"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic pin"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic pin"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB (remove jumper)",
        "color": "#f59e0b",
        "note": "Right motor PWM speed control (0-255)"
      },
      {
        "from": "Battery (+) [7.4V Li-ion]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "High-current power supply for motors"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Battery negative return rail"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "CRITICAL: Universal common ground between logic and motor stage"
      },
      {
        "from": "L298N 5V Screw Terminal",
        "to": "Arduino 5V or Vin Pin",
        "color": "#ef4444",
        "note": "Powers Arduino Uno from L298N onboard 7805 regulator"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/line-following-robot-2-ir-step-5.png"
  },
  "line-following-robot-2-ir-6": {
    "title": "Step 6: Upload Line-Tracking Firmware",
    "description": "Upload Line-Tracking Firmware",
    "connections": [
      {
        "from": "Left TCRT5000 DO (Digital Out)",
        "to": "Arduino Pin D2",
        "color": "#8b5cf6",
        "note": "Reads digital reflection state of left sensor (HIGH on white, LOW on black)"
      },
      {
        "from": "Right TCRT5000 DO (Digital Out)",
        "to": "Arduino Pin D3",
        "color": "#8b5cf6",
        "note": "Reads digital reflection state of right sensor (HIGH on white, LOW on black)"
      },
      {
        "from": "TCRT5000 VCC (Both)",
        "to": "Arduino 5V Power Rail",
        "color": "#ef4444",
        "note": "Powers internal IR emitter LEDs and LM393 comparators"
      },
      {
        "from": "TCRT5000 GND (Both)",
        "to": "Arduino GND Rail",
        "color": "#0f172a",
        "note": "Common ground reference"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA (remove jumper)",
        "color": "#f59e0b",
        "note": "Left motor PWM speed control (0-255)"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic pin"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic pin"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic pin"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic pin"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB (remove jumper)",
        "color": "#f59e0b",
        "note": "Right motor PWM speed control (0-255)"
      },
      {
        "from": "Battery (+) [7.4V Li-ion]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "High-current power supply for motors"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Battery negative return rail"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "CRITICAL: Universal common ground between logic and motor stage"
      },
      {
        "from": "L298N 5V Screw Terminal",
        "to": "Arduino 5V or Vin Pin",
        "color": "#ef4444",
        "note": "Powers Arduino Uno from L298N onboard 7805 regulator"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/line-following-robot-2-ir-step-6.png"
  },
  "line-following-robot-2-ir-7": {
    "title": "Step 7: Track Testing & Speed Optimization",
    "description": "Track Testing & Speed Optimization",
    "connections": [
      {
        "from": "Left TCRT5000 DO (Digital Out)",
        "to": "Arduino Pin D2",
        "color": "#8b5cf6",
        "note": "Reads digital reflection state of left sensor (HIGH on white, LOW on black)"
      },
      {
        "from": "Right TCRT5000 DO (Digital Out)",
        "to": "Arduino Pin D3",
        "color": "#8b5cf6",
        "note": "Reads digital reflection state of right sensor (HIGH on white, LOW on black)"
      },
      {
        "from": "TCRT5000 VCC (Both)",
        "to": "Arduino 5V Power Rail",
        "color": "#ef4444",
        "note": "Powers internal IR emitter LEDs and LM393 comparators"
      },
      {
        "from": "TCRT5000 GND (Both)",
        "to": "Arduino GND Rail",
        "color": "#0f172a",
        "note": "Common ground reference"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA (remove jumper)",
        "color": "#f59e0b",
        "note": "Left motor PWM speed control (0-255)"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic pin"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic pin"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic pin"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic pin"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB (remove jumper)",
        "color": "#f59e0b",
        "note": "Right motor PWM speed control (0-255)"
      },
      {
        "from": "Battery (+) [7.4V Li-ion]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "High-current power supply for motors"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Battery negative return rail"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "CRITICAL: Universal common ground between logic and motor stage"
      },
      {
        "from": "L298N 5V Screw Terminal",
        "to": "Arduino 5V or Vin Pin",
        "color": "#ef4444",
        "note": "Powers Arduino Uno from L298N onboard 7805 regulator"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/line-following-robot-2-ir-step-7.png"
  },
  "bluetooth-controlled-car-hc05-1": {
    "title": "Step 1: Chassis Assembly & DC Gearmotor Wiring",
    "description": "Chassis Assembly & DC Gearmotor Wiring",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/bluetooth-controlled-car-hc05-step-1.png"
  },
  "bluetooth-controlled-car-hc05-2": {
    "title": "Step 2: L298N Driver Installation & Power Rail Isolation",
    "description": "L298N Driver Installation & Power Rail Isolation",
    "connections": [
      {
        "from": "HC-05 TXD",
        "to": "Arduino Pin D2 (Software RX)",
        "color": "#06b6d4",
        "note": "Sends incoming phone serial commands to Arduino"
      },
      {
        "from": "Arduino Pin D3 (Software TX)",
        "to": "1k\u03a9 Resistor -> HC-05 RXD",
        "color": "#06b6d4",
        "note": "Level-shifted transmission line (drops 5V to 3.3V safely with 2k\u03a9 to GND)"
      },
      {
        "from": "HC-05 VCC",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers the HC-05 module's onboard 3.3V LDO regulator"
      },
      {
        "from": "HC-05 GND",
        "to": "Arduino GND",
        "color": "#0f172a",
        "note": "Common ground reference"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle speed"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle speed"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "Primary motor power"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Primary ground return"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "Shared electrical 0V baseline"
      },
      {
        "from": "L298N 5V Terminal",
        "to": "Arduino 5V / Vin",
        "color": "#ef4444",
        "note": "Powers Arduino Uno from driver regulator"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/bluetooth-controlled-car-hc05-step-2.png"
  },
  "bluetooth-controlled-car-hc05-3": {
    "title": "Step 3: Wiring HC-05 with Voltage Divider Level Shifting",
    "description": "Wiring HC-05 with Voltage Divider Level Shifting",
    "connections": [
      {
        "from": "HC-05 TXD",
        "to": "Arduino Pin D2 (Software RX)",
        "color": "#06b6d4",
        "note": "Sends incoming phone serial commands to Arduino"
      },
      {
        "from": "Arduino Pin D3 (Software TX)",
        "to": "1k\u03a9 Resistor -> HC-05 RXD",
        "color": "#06b6d4",
        "note": "Level-shifted transmission line (drops 5V to 3.3V safely with 2k\u03a9 to GND)"
      },
      {
        "from": "HC-05 VCC",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers the HC-05 module's onboard 3.3V LDO regulator"
      },
      {
        "from": "HC-05 GND",
        "to": "Arduino GND",
        "color": "#0f172a",
        "note": "Common ground reference"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle speed"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle speed"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "Primary motor power"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Primary ground return"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "Shared electrical 0V baseline"
      },
      {
        "from": "L298N 5V Terminal",
        "to": "Arduino 5V / Vin",
        "color": "#ef4444",
        "note": "Powers Arduino Uno from driver regulator"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/bluetooth-controlled-car-hc05-step-3.png"
  },
  "bluetooth-controlled-car-hc05-4": {
    "title": "Step 4: Connecting Motor Control Lines to Arduino Uno",
    "description": "Connecting Motor Control Lines to Arduino Uno",
    "connections": [
      {
        "from": "HC-05 TXD",
        "to": "Arduino Pin D2 (Software RX)",
        "color": "#06b6d4",
        "note": "Sends incoming phone serial commands to Arduino"
      },
      {
        "from": "Arduino Pin D3 (Software TX)",
        "to": "1k\u03a9 Resistor -> HC-05 RXD",
        "color": "#06b6d4",
        "note": "Level-shifted transmission line (drops 5V to 3.3V safely with 2k\u03a9 to GND)"
      },
      {
        "from": "HC-05 VCC",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers the HC-05 module's onboard 3.3V LDO regulator"
      },
      {
        "from": "HC-05 GND",
        "to": "Arduino GND",
        "color": "#0f172a",
        "note": "Common ground reference"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle speed"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle speed"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "Primary motor power"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Primary ground return"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "Shared electrical 0V baseline"
      },
      {
        "from": "L298N 5V Terminal",
        "to": "Arduino 5V / Vin",
        "color": "#ef4444",
        "note": "Powers Arduino Uno from driver regulator"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/bluetooth-controlled-car-hc05-step-4.png"
  },
  "bluetooth-controlled-car-hc05-5": {
    "title": "Step 5: Upload Bluetooth Serial Parser Firmware",
    "description": "Upload Bluetooth Serial Parser Firmware",
    "connections": [
      {
        "from": "HC-05 TXD",
        "to": "Arduino Pin D2 (Software RX)",
        "color": "#06b6d4",
        "note": "Sends incoming phone serial commands to Arduino"
      },
      {
        "from": "Arduino Pin D3 (Software TX)",
        "to": "1k\u03a9 Resistor -> HC-05 RXD",
        "color": "#06b6d4",
        "note": "Level-shifted transmission line (drops 5V to 3.3V safely with 2k\u03a9 to GND)"
      },
      {
        "from": "HC-05 VCC",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers the HC-05 module's onboard 3.3V LDO regulator"
      },
      {
        "from": "HC-05 GND",
        "to": "Arduino GND",
        "color": "#0f172a",
        "note": "Common ground reference"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle speed"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle speed"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "Primary motor power"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Primary ground return"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "Shared electrical 0V baseline"
      },
      {
        "from": "L298N 5V Terminal",
        "to": "Arduino 5V / Vin",
        "color": "#ef4444",
        "note": "Powers Arduino Uno from driver regulator"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/bluetooth-controlled-car-hc05-step-5.png"
  },
  "bluetooth-controlled-car-hc05-6": {
    "title": "Step 6: Pairing Smartphone & Configuring Remote Controller App",
    "description": "Pairing Smartphone & Configuring Remote Controller App",
    "connections": [
      {
        "from": "HC-05 TXD",
        "to": "Arduino Pin D2 (Software RX)",
        "color": "#06b6d4",
        "note": "Sends incoming phone serial commands to Arduino"
      },
      {
        "from": "Arduino Pin D3 (Software TX)",
        "to": "1k\u03a9 Resistor -> HC-05 RXD",
        "color": "#06b6d4",
        "note": "Level-shifted transmission line (drops 5V to 3.3V safely with 2k\u03a9 to GND)"
      },
      {
        "from": "HC-05 VCC",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers the HC-05 module's onboard 3.3V LDO regulator"
      },
      {
        "from": "HC-05 GND",
        "to": "Arduino GND",
        "color": "#0f172a",
        "note": "Common ground reference"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle speed"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle speed"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "Primary motor power"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Primary ground return"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "Shared electrical 0V baseline"
      },
      {
        "from": "L298N 5V Terminal",
        "to": "Arduino 5V / Vin",
        "color": "#ef4444",
        "note": "Powers Arduino Uno from driver regulator"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/bluetooth-controlled-car-hc05-step-6.png"
  },
  "bluetooth-controlled-car-hc05-7": {
    "title": "Step 7: Road Testing, Speed Sliders & Safety Watchdogs",
    "description": "Road Testing, Speed Sliders & Safety Watchdogs",
    "connections": [
      {
        "from": "HC-05 TXD",
        "to": "Arduino Pin D2 (Software RX)",
        "color": "#06b6d4",
        "note": "Sends incoming phone serial commands to Arduino"
      },
      {
        "from": "Arduino Pin D3 (Software TX)",
        "to": "1k\u03a9 Resistor -> HC-05 RXD",
        "color": "#06b6d4",
        "note": "Level-shifted transmission line (drops 5V to 3.3V safely with 2k\u03a9 to GND)"
      },
      {
        "from": "HC-05 VCC",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers the HC-05 module's onboard 3.3V LDO regulator"
      },
      {
        "from": "HC-05 GND",
        "to": "Arduino GND",
        "color": "#0f172a",
        "note": "Common ground reference"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle speed"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle speed"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "Primary motor power"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Primary ground return"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "Shared electrical 0V baseline"
      },
      {
        "from": "L298N 5V Terminal",
        "to": "Arduino 5V / Vin",
        "color": "#ef4444",
        "note": "Powers Arduino Uno from driver regulator"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/bluetooth-controlled-car-hc05-step-7.png"
  },
  "light-following-robot-ldr-1": {
    "title": "Step 1: Chassis Assembly & Motor Mounting",
    "description": "Chassis Assembly & Motor Mounting",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/light-following-robot-ldr-step-1.png"
  },
  "light-following-robot-ldr-2": {
    "title": "Step 2: Assembling the LDR Voltage Divider Eyes",
    "description": "Assembling the LDR Voltage Divider Eyes",
    "connections": [
      {
        "from": "Left LDR Divider Midpoint",
        "to": "Arduino Pin A0 (Analog In)",
        "color": "#f59e0b",
        "note": "Measures left illumination voltage (0 - 5V / 0 - 1023 counts)"
      },
      {
        "from": "Right LDR Divider Midpoint",
        "to": "Arduino Pin A1 (Analog In)",
        "color": "#f59e0b",
        "note": "Measures right illumination voltage (0 - 5V / 0 - 1023 counts)"
      },
      {
        "from": "LDR Top Terminal (Both)",
        "to": "Arduino 5V Rail",
        "color": "#ef4444",
        "note": "High side of light sensor voltage divider"
      },
      {
        "from": "10k\u03a9 Bottom Terminal (Both)",
        "to": "Arduino GND Rail",
        "color": "#0f172a",
        "note": "Low side of light sensor voltage divider"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "Motor power rail"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Motor ground return"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "Mandatory common 0V ground tie"
      },
      {
        "from": "L298N 5V Screw Terminal",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers the Arduino Uno"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/light-following-robot-ldr-step-2.png"
  },
  "light-following-robot-ldr-3": {
    "title": "Step 3: Connecting the L298N Driver to DC Motors",
    "description": "Connecting the L298N Driver to DC Motors",
    "connections": [
      {
        "from": "Left LDR Divider Midpoint",
        "to": "Arduino Pin A0 (Analog In)",
        "color": "#f59e0b",
        "note": "Measures left illumination voltage (0 - 5V / 0 - 1023 counts)"
      },
      {
        "from": "Right LDR Divider Midpoint",
        "to": "Arduino Pin A1 (Analog In)",
        "color": "#f59e0b",
        "note": "Measures right illumination voltage (0 - 5V / 0 - 1023 counts)"
      },
      {
        "from": "LDR Top Terminal (Both)",
        "to": "Arduino 5V Rail",
        "color": "#ef4444",
        "note": "High side of light sensor voltage divider"
      },
      {
        "from": "10k\u03a9 Bottom Terminal (Both)",
        "to": "Arduino GND Rail",
        "color": "#0f172a",
        "note": "Low side of light sensor voltage divider"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "Motor power rail"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Motor ground return"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "Mandatory common 0V ground tie"
      },
      {
        "from": "L298N 5V Screw Terminal",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers the Arduino Uno"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/light-following-robot-ldr-step-3.png"
  },
  "light-following-robot-ldr-4": {
    "title": "Step 4: Ambient Light Telemetry & Baseline Calibration",
    "description": "Ambient Light Telemetry & Baseline Calibration",
    "connections": [
      {
        "from": "Left LDR Divider Midpoint",
        "to": "Arduino Pin A0 (Analog In)",
        "color": "#f59e0b",
        "note": "Measures left illumination voltage (0 - 5V / 0 - 1023 counts)"
      },
      {
        "from": "Right LDR Divider Midpoint",
        "to": "Arduino Pin A1 (Analog In)",
        "color": "#f59e0b",
        "note": "Measures right illumination voltage (0 - 5V / 0 - 1023 counts)"
      },
      {
        "from": "LDR Top Terminal (Both)",
        "to": "Arduino 5V Rail",
        "color": "#ef4444",
        "note": "High side of light sensor voltage divider"
      },
      {
        "from": "10k\u03a9 Bottom Terminal (Both)",
        "to": "Arduino GND Rail",
        "color": "#0f172a",
        "note": "Low side of light sensor voltage divider"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "Motor power rail"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Motor ground return"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "Mandatory common 0V ground tie"
      },
      {
        "from": "L298N 5V Screw Terminal",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers the Arduino Uno"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/light-following-robot-ldr-step-4.png"
  },
  "light-following-robot-ldr-5": {
    "title": "Step 5: Upload the Phototaxis Steering Firmware",
    "description": "Upload the Phototaxis Steering Firmware",
    "connections": [
      {
        "from": "Left LDR Divider Midpoint",
        "to": "Arduino Pin A0 (Analog In)",
        "color": "#f59e0b",
        "note": "Measures left illumination voltage (0 - 5V / 0 - 1023 counts)"
      },
      {
        "from": "Right LDR Divider Midpoint",
        "to": "Arduino Pin A1 (Analog In)",
        "color": "#f59e0b",
        "note": "Measures right illumination voltage (0 - 5V / 0 - 1023 counts)"
      },
      {
        "from": "LDR Top Terminal (Both)",
        "to": "Arduino 5V Rail",
        "color": "#ef4444",
        "note": "High side of light sensor voltage divider"
      },
      {
        "from": "10k\u03a9 Bottom Terminal (Both)",
        "to": "Arduino GND Rail",
        "color": "#0f172a",
        "note": "Low side of light sensor voltage divider"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "Motor power rail"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Motor ground return"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "Mandatory common 0V ground tie"
      },
      {
        "from": "L298N 5V Screw Terminal",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers the Arduino Uno"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/light-following-robot-ldr-step-5.png"
  },
  "light-following-robot-ldr-6": {
    "title": "Step 6: Dynamic Flashlight Chasing Trials & Deadband Tuning",
    "description": "Dynamic Flashlight Chasing Trials & Deadband Tuning",
    "connections": [
      {
        "from": "Left LDR Divider Midpoint",
        "to": "Arduino Pin A0 (Analog In)",
        "color": "#f59e0b",
        "note": "Measures left illumination voltage (0 - 5V / 0 - 1023 counts)"
      },
      {
        "from": "Right LDR Divider Midpoint",
        "to": "Arduino Pin A1 (Analog In)",
        "color": "#f59e0b",
        "note": "Measures right illumination voltage (0 - 5V / 0 - 1023 counts)"
      },
      {
        "from": "LDR Top Terminal (Both)",
        "to": "Arduino 5V Rail",
        "color": "#ef4444",
        "note": "High side of light sensor voltage divider"
      },
      {
        "from": "10k\u03a9 Bottom Terminal (Both)",
        "to": "Arduino GND Rail",
        "color": "#0f172a",
        "note": "Low side of light sensor voltage divider"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "Motor power rail"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Motor ground return"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "Mandatory common 0V ground tie"
      },
      {
        "from": "L298N 5V Screw Terminal",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers the Arduino Uno"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/light-following-robot-ldr-step-6.png"
  },
  "servo-ultrasonic-radar-scanner-1": {
    "title": "Step 1: Centering the SG90 Servo Horn",
    "description": "Centering the SG90 Servo Horn",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/servo-ultrasonic-radar-scanner-step-1.png"
  },
  "servo-ultrasonic-radar-scanner-2": {
    "title": "Step 2: Mounting the HC-SR04 Ultrasonic Eyes to the Pan Horn",
    "description": "Mounting the HC-SR04 Ultrasonic Eyes to the Pan Horn",
    "connections": [
      {
        "from": "SG90 Servo Signal (Orange)",
        "to": "Arduino Pin D9 (PWM)",
        "color": "#f59e0b",
        "note": "Delivers 50Hz PWM pulse train (1000\u00b5s - 2000\u00b5s) for angle position"
      },
      {
        "from": "SG90 Servo Power (Red)",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers internal servo motor and potentiometer circuit"
      },
      {
        "from": "SG90 Servo Ground (Brown)",
        "to": "Arduino GND Pin",
        "color": "#0f172a",
        "note": "Servo electrical ground"
      },
      {
        "from": "HC-SR04 Trig Pin",
        "to": "Arduino Pin D10",
        "color": "#10b981",
        "note": "Sends 10 microsecond trigger pulse to fire acoustic burst"
      },
      {
        "from": "HC-SR04 Echo Pin",
        "to": "Arduino Pin D11",
        "color": "#06b6d4",
        "note": "Returns HIGH pulse proportional to sound travel time"
      },
      {
        "from": "HC-SR04 VCC",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Transducer power supply"
      },
      {
        "from": "HC-SR04 GND",
        "to": "Arduino GND Pin",
        "color": "#0f172a",
        "note": "Transducer electrical ground"
      }
    ],
    "image": "assets/schematics/servo-ultrasonic-radar-scanner-step-2.png"
  },
  "servo-ultrasonic-radar-scanner-3": {
    "title": "Step 3: Breadboard Wiring & Decoupling",
    "description": "Breadboard Wiring & Decoupling",
    "connections": [
      {
        "from": "SG90 Servo Signal (Orange)",
        "to": "Arduino Pin D9 (PWM)",
        "color": "#f59e0b",
        "note": "Delivers 50Hz PWM pulse train (1000\u00b5s - 2000\u00b5s) for angle position"
      },
      {
        "from": "SG90 Servo Power (Red)",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers internal servo motor and potentiometer circuit"
      },
      {
        "from": "SG90 Servo Ground (Brown)",
        "to": "Arduino GND Pin",
        "color": "#0f172a",
        "note": "Servo electrical ground"
      },
      {
        "from": "HC-SR04 Trig Pin",
        "to": "Arduino Pin D10",
        "color": "#10b981",
        "note": "Sends 10 microsecond trigger pulse to fire acoustic burst"
      },
      {
        "from": "HC-SR04 Echo Pin",
        "to": "Arduino Pin D11",
        "color": "#06b6d4",
        "note": "Returns HIGH pulse proportional to sound travel time"
      },
      {
        "from": "HC-SR04 VCC",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Transducer power supply"
      },
      {
        "from": "HC-SR04 GND",
        "to": "Arduino GND Pin",
        "color": "#0f172a",
        "note": "Transducer electrical ground"
      }
    ],
    "image": "assets/schematics/servo-ultrasonic-radar-scanner-step-3.png"
  },
  "servo-ultrasonic-radar-scanner-4": {
    "title": "Step 4: Writing the Non-Blocking Sweeping Radar Firmware",
    "description": "Writing the Non-Blocking Sweeping Radar Firmware",
    "connections": [
      {
        "from": "SG90 Servo Signal (Orange)",
        "to": "Arduino Pin D9 (PWM)",
        "color": "#f59e0b",
        "note": "Delivers 50Hz PWM pulse train (1000\u00b5s - 2000\u00b5s) for angle position"
      },
      {
        "from": "SG90 Servo Power (Red)",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers internal servo motor and potentiometer circuit"
      },
      {
        "from": "SG90 Servo Ground (Brown)",
        "to": "Arduino GND Pin",
        "color": "#0f172a",
        "note": "Servo electrical ground"
      },
      {
        "from": "HC-SR04 Trig Pin",
        "to": "Arduino Pin D10",
        "color": "#10b981",
        "note": "Sends 10 microsecond trigger pulse to fire acoustic burst"
      },
      {
        "from": "HC-SR04 Echo Pin",
        "to": "Arduino Pin D11",
        "color": "#06b6d4",
        "note": "Returns HIGH pulse proportional to sound travel time"
      },
      {
        "from": "HC-SR04 VCC",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Transducer power supply"
      },
      {
        "from": "HC-SR04 GND",
        "to": "Arduino GND Pin",
        "color": "#0f172a",
        "note": "Transducer electrical ground"
      }
    ],
    "image": "assets/schematics/servo-ultrasonic-radar-scanner-step-4.png"
  },
  "servo-ultrasonic-radar-scanner-5": {
    "title": "Step 5: Telemetry Verification & Sector Obstacle Detection",
    "description": "Telemetry Verification & Sector Obstacle Detection",
    "connections": [
      {
        "from": "SG90 Servo Signal (Orange)",
        "to": "Arduino Pin D9 (PWM)",
        "color": "#f59e0b",
        "note": "Delivers 50Hz PWM pulse train (1000\u00b5s - 2000\u00b5s) for angle position"
      },
      {
        "from": "SG90 Servo Power (Red)",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers internal servo motor and potentiometer circuit"
      },
      {
        "from": "SG90 Servo Ground (Brown)",
        "to": "Arduino GND Pin",
        "color": "#0f172a",
        "note": "Servo electrical ground"
      },
      {
        "from": "HC-SR04 Trig Pin",
        "to": "Arduino Pin D10",
        "color": "#10b981",
        "note": "Sends 10 microsecond trigger pulse to fire acoustic burst"
      },
      {
        "from": "HC-SR04 Echo Pin",
        "to": "Arduino Pin D11",
        "color": "#06b6d4",
        "note": "Returns HIGH pulse proportional to sound travel time"
      },
      {
        "from": "HC-SR04 VCC",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Transducer power supply"
      },
      {
        "from": "HC-SR04 GND",
        "to": "Arduino GND Pin",
        "color": "#0f172a",
        "note": "Transducer electrical ground"
      }
    ],
    "image": "assets/schematics/servo-ultrasonic-radar-scanner-step-5.png"
  },
  "servo-ultrasonic-radar-scanner-6": {
    "title": "Step 6: Processing PC Radar GUI Visualization (Optional)",
    "description": "Processing PC Radar GUI Visualization (Optional)",
    "connections": [
      {
        "from": "SG90 Servo Signal (Orange)",
        "to": "Arduino Pin D9 (PWM)",
        "color": "#f59e0b",
        "note": "Delivers 50Hz PWM pulse train (1000\u00b5s - 2000\u00b5s) for angle position"
      },
      {
        "from": "SG90 Servo Power (Red)",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers internal servo motor and potentiometer circuit"
      },
      {
        "from": "SG90 Servo Ground (Brown)",
        "to": "Arduino GND Pin",
        "color": "#0f172a",
        "note": "Servo electrical ground"
      },
      {
        "from": "HC-SR04 Trig Pin",
        "to": "Arduino Pin D10",
        "color": "#10b981",
        "note": "Sends 10 microsecond trigger pulse to fire acoustic burst"
      },
      {
        "from": "HC-SR04 Echo Pin",
        "to": "Arduino Pin D11",
        "color": "#06b6d4",
        "note": "Returns HIGH pulse proportional to sound travel time"
      },
      {
        "from": "HC-SR04 VCC",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Transducer power supply"
      },
      {
        "from": "HC-SR04 GND",
        "to": "Arduino GND Pin",
        "color": "#0f172a",
        "note": "Transducer electrical ground"
      }
    ],
    "image": "assets/schematics/servo-ultrasonic-radar-scanner-step-6.png"
  },
  "wall-following-robot-ultrasonic-1": {
    "title": "Step 1: Chassis Assembly & Dual Sonar Orientation",
    "description": "Chassis Assembly & Dual Sonar Orientation",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/wall-following-robot-ultrasonic-step-1.png"
  },
  "wall-following-robot-ultrasonic-2": {
    "title": "Step 2: Power Stage & Motor Wiring",
    "description": "Power Stage & Motor Wiring",
    "connections": [
      {
        "from": "Front HC-SR04 Trig Pin",
        "to": "Arduino Pin A2",
        "color": "#10b981",
        "note": "Fires frontal ping for dead-end & corner detection"
      },
      {
        "from": "Front HC-SR04 Echo Pin",
        "to": "Arduino Pin A3",
        "color": "#06b6d4",
        "note": "Receives frontal echo return pulse"
      },
      {
        "from": "Side HC-SR04 Trig Pin",
        "to": "Arduino Pin D11",
        "color": "#10b981",
        "note": "Fires side wall distance ping"
      },
      {
        "from": "Side HC-SR04 Echo Pin",
        "to": "Arduino Pin D12",
        "color": "#06b6d4",
        "note": "Receives side wall echo return pulse"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "Motor power rail"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Common ground return"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "Universal 0V reference"
      },
      {
        "from": "L298N 5V Terminal",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers Arduino Uno"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/wall-following-robot-ultrasonic-step-2.png"
  },
  "wall-following-robot-ultrasonic-3": {
    "title": "Step 3: Wiring Dual HC-SR04 Ultrasonic Sensors",
    "description": "Wiring Dual HC-SR04 Ultrasonic Sensors",
    "connections": [
      {
        "from": "Front HC-SR04 Trig Pin",
        "to": "Arduino Pin A2",
        "color": "#10b981",
        "note": "Fires frontal ping for dead-end & corner detection"
      },
      {
        "from": "Front HC-SR04 Echo Pin",
        "to": "Arduino Pin A3",
        "color": "#06b6d4",
        "note": "Receives frontal echo return pulse"
      },
      {
        "from": "Side HC-SR04 Trig Pin",
        "to": "Arduino Pin D11",
        "color": "#10b981",
        "note": "Fires side wall distance ping"
      },
      {
        "from": "Side HC-SR04 Echo Pin",
        "to": "Arduino Pin D12",
        "color": "#06b6d4",
        "note": "Receives side wall echo return pulse"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "Motor power rail"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Common ground return"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "Universal 0V reference"
      },
      {
        "from": "L298N 5V Terminal",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers Arduino Uno"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/wall-following-robot-ultrasonic-step-3.png"
  },
  "wall-following-robot-ultrasonic-4": {
    "title": "Step 4: Mathematical Principle of Proportional Wall-Following",
    "description": "Mathematical Principle of Proportional Wall-Following",
    "connections": [
      {
        "from": "Front HC-SR04 Trig Pin",
        "to": "Arduino Pin A2",
        "color": "#10b981",
        "note": "Fires frontal ping for dead-end & corner detection"
      },
      {
        "from": "Front HC-SR04 Echo Pin",
        "to": "Arduino Pin A3",
        "color": "#06b6d4",
        "note": "Receives frontal echo return pulse"
      },
      {
        "from": "Side HC-SR04 Trig Pin",
        "to": "Arduino Pin D11",
        "color": "#10b981",
        "note": "Fires side wall distance ping"
      },
      {
        "from": "Side HC-SR04 Echo Pin",
        "to": "Arduino Pin D12",
        "color": "#06b6d4",
        "note": "Receives side wall echo return pulse"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "Motor power rail"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Common ground return"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "Universal 0V reference"
      },
      {
        "from": "L298N 5V Terminal",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers Arduino Uno"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/wall-following-robot-ultrasonic-step-4.png"
  },
  "wall-following-robot-ultrasonic-5": {
    "title": "Step 5: Upload Wall-Following Controller Sketch",
    "description": "Upload Wall-Following Controller Sketch",
    "connections": [
      {
        "from": "Front HC-SR04 Trig Pin",
        "to": "Arduino Pin A2",
        "color": "#10b981",
        "note": "Fires frontal ping for dead-end & corner detection"
      },
      {
        "from": "Front HC-SR04 Echo Pin",
        "to": "Arduino Pin A3",
        "color": "#06b6d4",
        "note": "Receives frontal echo return pulse"
      },
      {
        "from": "Side HC-SR04 Trig Pin",
        "to": "Arduino Pin D11",
        "color": "#10b981",
        "note": "Fires side wall distance ping"
      },
      {
        "from": "Side HC-SR04 Echo Pin",
        "to": "Arduino Pin D12",
        "color": "#06b6d4",
        "note": "Receives side wall echo return pulse"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "Motor power rail"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Common ground return"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "Universal 0V reference"
      },
      {
        "from": "L298N 5V Terminal",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers Arduino Uno"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/wall-following-robot-ultrasonic-step-5.png"
  },
  "wall-following-robot-ultrasonic-6": {
    "title": "Step 6: Corridor Testing & Corner Navigation",
    "description": "Corridor Testing & Corner Navigation",
    "connections": [
      {
        "from": "Front HC-SR04 Trig Pin",
        "to": "Arduino Pin A2",
        "color": "#10b981",
        "note": "Fires frontal ping for dead-end & corner detection"
      },
      {
        "from": "Front HC-SR04 Echo Pin",
        "to": "Arduino Pin A3",
        "color": "#06b6d4",
        "note": "Receives frontal echo return pulse"
      },
      {
        "from": "Side HC-SR04 Trig Pin",
        "to": "Arduino Pin D11",
        "color": "#10b981",
        "note": "Fires side wall distance ping"
      },
      {
        "from": "Side HC-SR04 Echo Pin",
        "to": "Arduino Pin D12",
        "color": "#06b6d4",
        "note": "Receives side wall echo return pulse"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "Motor power rail"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Common ground return"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "Universal 0V reference"
      },
      {
        "from": "L298N 5V Terminal",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers Arduino Uno"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/wall-following-robot-ultrasonic-step-6.png"
  },
  "bump-and-turn-robot-microswitch-1": {
    "title": "Step 1: Chassis Assembly & Motor Mounting",
    "description": "Chassis Assembly & Motor Mounting",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/bump-and-turn-robot-microswitch-step-1.png"
  },
  "bump-and-turn-robot-microswitch-2": {
    "title": "Step 2: Mounting the Front Collision Whisker Switches",
    "description": "Mounting the Front Collision Whisker Switches",
    "connections": [
      {
        "from": "Left Bumper Switch (COM tab)",
        "to": "Arduino Pin D2 (INPUT_PULLUP)",
        "color": "#06b6d4",
        "note": "Digital input with internal 20k\u03a9 pull-up resistor to 5V"
      },
      {
        "from": "Left Bumper Switch (NO tab)",
        "to": "Arduino GND Rail",
        "color": "#0f172a",
        "note": "Pulls Pin D2 LOW when left whisker is depressed"
      },
      {
        "from": "Right Bumper Switch (COM tab)",
        "to": "Arduino Pin D3 (INPUT_PULLUP)",
        "color": "#06b6d4",
        "note": "Digital input with internal 20k\u03a9 pull-up resistor to 5V"
      },
      {
        "from": "Right Bumper Switch (NO tab)",
        "to": "Arduino GND Rail",
        "color": "#0f172a",
        "note": "Pulls Pin D3 LOW when right whisker is depressed"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "Motor power rail"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Common ground rail"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "Universal shared ground"
      },
      {
        "from": "L298N 5V Terminal",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers Arduino Uno"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/bump-and-turn-robot-microswitch-step-2.png"
  },
  "bump-and-turn-robot-microswitch-3": {
    "title": "Step 3: Wiring Switches Using Arduino's Internal Pull-Up Resistors",
    "description": "Wiring Switches Using Arduino's Internal Pull-Up Resistors",
    "connections": [
      {
        "from": "Left Bumper Switch (COM tab)",
        "to": "Arduino Pin D2 (INPUT_PULLUP)",
        "color": "#06b6d4",
        "note": "Digital input with internal 20k\u03a9 pull-up resistor to 5V"
      },
      {
        "from": "Left Bumper Switch (NO tab)",
        "to": "Arduino GND Rail",
        "color": "#0f172a",
        "note": "Pulls Pin D2 LOW when left whisker is depressed"
      },
      {
        "from": "Right Bumper Switch (COM tab)",
        "to": "Arduino Pin D3 (INPUT_PULLUP)",
        "color": "#06b6d4",
        "note": "Digital input with internal 20k\u03a9 pull-up resistor to 5V"
      },
      {
        "from": "Right Bumper Switch (NO tab)",
        "to": "Arduino GND Rail",
        "color": "#0f172a",
        "note": "Pulls Pin D3 LOW when right whisker is depressed"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "Motor power rail"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Common ground rail"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "Universal shared ground"
      },
      {
        "from": "L298N 5V Terminal",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers Arduino Uno"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/bump-and-turn-robot-microswitch-step-3.png"
  },
  "bump-and-turn-robot-microswitch-4": {
    "title": "Step 4: Wiring the L298N Motor Driver Stage",
    "description": "Wiring the L298N Motor Driver Stage",
    "connections": [
      {
        "from": "Left Bumper Switch (COM tab)",
        "to": "Arduino Pin D2 (INPUT_PULLUP)",
        "color": "#06b6d4",
        "note": "Digital input with internal 20k\u03a9 pull-up resistor to 5V"
      },
      {
        "from": "Left Bumper Switch (NO tab)",
        "to": "Arduino GND Rail",
        "color": "#0f172a",
        "note": "Pulls Pin D2 LOW when left whisker is depressed"
      },
      {
        "from": "Right Bumper Switch (COM tab)",
        "to": "Arduino Pin D3 (INPUT_PULLUP)",
        "color": "#06b6d4",
        "note": "Digital input with internal 20k\u03a9 pull-up resistor to 5V"
      },
      {
        "from": "Right Bumper Switch (NO tab)",
        "to": "Arduino GND Rail",
        "color": "#0f172a",
        "note": "Pulls Pin D3 LOW when right whisker is depressed"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "Motor power rail"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Common ground rail"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "Universal shared ground"
      },
      {
        "from": "L298N 5V Terminal",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers Arduino Uno"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/bump-and-turn-robot-microswitch-step-4.png"
  },
  "bump-and-turn-robot-microswitch-5": {
    "title": "Step 5: Upload Reactive Collision State Machine",
    "description": "Upload Reactive Collision State Machine",
    "connections": [
      {
        "from": "Left Bumper Switch (COM tab)",
        "to": "Arduino Pin D2 (INPUT_PULLUP)",
        "color": "#06b6d4",
        "note": "Digital input with internal 20k\u03a9 pull-up resistor to 5V"
      },
      {
        "from": "Left Bumper Switch (NO tab)",
        "to": "Arduino GND Rail",
        "color": "#0f172a",
        "note": "Pulls Pin D2 LOW when left whisker is depressed"
      },
      {
        "from": "Right Bumper Switch (COM tab)",
        "to": "Arduino Pin D3 (INPUT_PULLUP)",
        "color": "#06b6d4",
        "note": "Digital input with internal 20k\u03a9 pull-up resistor to 5V"
      },
      {
        "from": "Right Bumper Switch (NO tab)",
        "to": "Arduino GND Rail",
        "color": "#0f172a",
        "note": "Pulls Pin D3 LOW when right whisker is depressed"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "Motor power rail"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Common ground rail"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "Universal shared ground"
      },
      {
        "from": "L298N 5V Terminal",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers Arduino Uno"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/bump-and-turn-robot-microswitch-step-5.png"
  },
  "bump-and-turn-robot-microswitch-6": {
    "title": "Step 6: Floor Obstacle Traversal & Maze Testing",
    "description": "Floor Obstacle Traversal & Maze Testing",
    "connections": [
      {
        "from": "Left Bumper Switch (COM tab)",
        "to": "Arduino Pin D2 (INPUT_PULLUP)",
        "color": "#06b6d4",
        "note": "Digital input with internal 20k\u03a9 pull-up resistor to 5V"
      },
      {
        "from": "Left Bumper Switch (NO tab)",
        "to": "Arduino GND Rail",
        "color": "#0f172a",
        "note": "Pulls Pin D2 LOW when left whisker is depressed"
      },
      {
        "from": "Right Bumper Switch (COM tab)",
        "to": "Arduino Pin D3 (INPUT_PULLUP)",
        "color": "#06b6d4",
        "note": "Digital input with internal 20k\u03a9 pull-up resistor to 5V"
      },
      {
        "from": "Right Bumper Switch (NO tab)",
        "to": "Arduino GND Rail",
        "color": "#0f172a",
        "note": "Pulls Pin D3 LOW when right whisker is depressed"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "color": "#ef4444",
        "note": "Motor power rail"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "color": "#0f172a",
        "note": "Common ground rail"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "color": "#38bdf8",
        "note": "Universal shared ground"
      },
      {
        "from": "L298N 5V Terminal",
        "to": "Arduino 5V Pin",
        "color": "#ef4444",
        "note": "Powers Arduino Uno"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/bump-and-turn-robot-microswitch-step-6.png"
  },
  "robotic-arm-4dof-1": {
    "title": "Step 1: Centering Servos Before Mechanical Assembly",
    "description": "Crucial first step: connect each of your 4 servos to a centering test sketch and set them to exactly 90 degrees BEFORE attaching any servo horns or mounting them into the arm linkages. If you assemble an arm with an uncentered servo, you risk the motor immediately slamming into its physical stop and stripping gears upon power-up.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/robotic-arm-4dof-step-1.png"
  },
  "robotic-arm-4dof-2": {
    "title": "Step 2: Why You Must Use the PCA9685 Servo Driver",
    "description": "Four servos moving together can pull upwards of 2.5 Amps when lifting weight. The Arduino onboard 5V linear regulator can only output 500mA before overheating and shutting down. The PCA9685 module separates the logic signals (I2C) from the motor power terminal, letting your external 5V 4A supply feed the servos directly.",
    "connections": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "PCA9685 SDA Pin",
        "color": "#06b6d4",
        "note": "I2C data line"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "PCA9685 SCL Pin",
        "color": "#06b6d4",
        "note": "I2C clock line"
      },
      {
        "from": "Arduino 5V",
        "to": "PCA9685 VCC Pin",
        "color": "#ef4444",
        "note": "Powers the logic chip only"
      },
      {
        "from": "Arduino GND",
        "to": "PCA9685 GND Pin",
        "color": "#38bdf8",
        "note": "Common ground reference"
      },
      {
        "from": "5V 4A Power Supply (+)",
        "to": "PCA9685 Green Terminal (V+)",
        "color": "#ef4444",
        "note": "High-current servo power bus"
      },
      {
        "from": "5V 4A Power Supply (-)",
        "to": "PCA9685 Green Terminal (GND)",
        "color": "#38bdf8",
        "note": "High-current power ground"
      },
      {
        "from": "PCA9685 Channel 0",
        "to": "Base Servo (Joint 1)",
        "color": "#f59e0b",
        "note": "Left-Right Pan (0 - 180\u00b0)"
      },
      {
        "from": "PCA9685 Channel 1",
        "to": "Shoulder Servo (Joint 2)",
        "color": "#f59e0b",
        "note": "Lower Arm Pitch (35 - 145\u00b0)"
      },
      {
        "from": "PCA9685 Channel 2",
        "to": "Elbow Servo (Joint 3)",
        "color": "#f59e0b",
        "note": "Forearm Pitch (25 - 160\u00b0)"
      },
      {
        "from": "PCA9685 Channel 3",
        "to": "Gripper Claw Servo (Joint 4)",
        "color": "#f59e0b",
        "note": "Open / Close Clamp (15 - 85\u00b0)"
      },
      {
        "from": "Joystick 1 X-Axis (VRX)",
        "to": "Arduino Analog Pin A0",
        "color": "#f59e0b",
        "note": "Controls Base Rotation"
      },
      {
        "from": "Joystick 1 Y-Axis (VRY)",
        "to": "Arduino Analog Pin A1",
        "color": "#f59e0b",
        "note": "Controls Shoulder Pitch"
      },
      {
        "from": "Joystick 2 X-Axis (VRX)",
        "to": "Arduino Analog Pin A2",
        "color": "#f59e0b",
        "note": "Controls Elbow Pitch"
      },
      {
        "from": "Joystick 2 Y-Axis (VRY)",
        "to": "Arduino Analog Pin A3",
        "color": "#f59e0b",
        "note": "Controls Claw Gripper"
      }
    ],
    "image": "assets/schematics/robotic-arm-4dof-step-2.png"
  },
  "robotic-arm-4dof-3": {
    "title": "Step 3: Base Turntable & Shoulder Joint Assembly",
    "description": "Assemble the base turntable first, ensuring the thrust bearing rotates freely. Next, install the shoulder linkage with the MG996R metal gear servo. Keep the wiring slack enough to allow full articulation. Install counterweights or rubber band counter-balancing on the shoulder if the arm tends to sag under its own weight.",
    "connections": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "PCA9685 SDA Pin",
        "color": "#06b6d4",
        "note": "I2C data line"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "PCA9685 SCL Pin",
        "color": "#06b6d4",
        "note": "I2C clock line"
      },
      {
        "from": "Arduino 5V",
        "to": "PCA9685 VCC Pin",
        "color": "#ef4444",
        "note": "Powers the logic chip only"
      },
      {
        "from": "Arduino GND",
        "to": "PCA9685 GND Pin",
        "color": "#38bdf8",
        "note": "Common ground reference"
      },
      {
        "from": "5V 4A Power Supply (+)",
        "to": "PCA9685 Green Terminal (V+)",
        "color": "#ef4444",
        "note": "High-current servo power bus"
      },
      {
        "from": "5V 4A Power Supply (-)",
        "to": "PCA9685 Green Terminal (GND)",
        "color": "#38bdf8",
        "note": "High-current power ground"
      },
      {
        "from": "PCA9685 Channel 0",
        "to": "Base Servo (Joint 1)",
        "color": "#f59e0b",
        "note": "Left-Right Pan (0 - 180\u00b0)"
      },
      {
        "from": "PCA9685 Channel 1",
        "to": "Shoulder Servo (Joint 2)",
        "color": "#f59e0b",
        "note": "Lower Arm Pitch (35 - 145\u00b0)"
      },
      {
        "from": "PCA9685 Channel 2",
        "to": "Elbow Servo (Joint 3)",
        "color": "#f59e0b",
        "note": "Forearm Pitch (25 - 160\u00b0)"
      },
      {
        "from": "PCA9685 Channel 3",
        "to": "Gripper Claw Servo (Joint 4)",
        "color": "#f59e0b",
        "note": "Open / Close Clamp (15 - 85\u00b0)"
      },
      {
        "from": "Joystick 1 X-Axis (VRX)",
        "to": "Arduino Analog Pin A0",
        "color": "#f59e0b",
        "note": "Controls Base Rotation"
      },
      {
        "from": "Joystick 1 Y-Axis (VRY)",
        "to": "Arduino Analog Pin A1",
        "color": "#f59e0b",
        "note": "Controls Shoulder Pitch"
      },
      {
        "from": "Joystick 2 X-Axis (VRX)",
        "to": "Arduino Analog Pin A2",
        "color": "#f59e0b",
        "note": "Controls Elbow Pitch"
      },
      {
        "from": "Joystick 2 Y-Axis (VRY)",
        "to": "Arduino Analog Pin A3",
        "color": "#f59e0b",
        "note": "Controls Claw Gripper"
      }
    ],
    "image": "assets/schematics/robotic-arm-4dof-step-3.png"
  },
  "robotic-arm-4dof-4": {
    "title": "Step 4: Forearm, Wrist & Gripper Claw Assembly",
    "description": "Assemble the forearm boom linkage. Mount the elbow servo and link it to the upper arm. Assemble the gripper claw scissor mechanism with small silicone grip pads on the fingertips. Route servo wires along the arm linkages with spiral wrap or zip ties, ensuring enough slack for full 180\\u00b0 travel.",
    "connections": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "PCA9685 SDA Pin",
        "color": "#06b6d4",
        "note": "I2C data line"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "PCA9685 SCL Pin",
        "color": "#06b6d4",
        "note": "I2C clock line"
      },
      {
        "from": "Arduino 5V",
        "to": "PCA9685 VCC Pin",
        "color": "#ef4444",
        "note": "Powers the logic chip only"
      },
      {
        "from": "Arduino GND",
        "to": "PCA9685 GND Pin",
        "color": "#38bdf8",
        "note": "Common ground reference"
      },
      {
        "from": "5V 4A Power Supply (+)",
        "to": "PCA9685 Green Terminal (V+)",
        "color": "#ef4444",
        "note": "High-current servo power bus"
      },
      {
        "from": "5V 4A Power Supply (-)",
        "to": "PCA9685 Green Terminal (GND)",
        "color": "#38bdf8",
        "note": "High-current power ground"
      },
      {
        "from": "PCA9685 Channel 0",
        "to": "Base Servo (Joint 1)",
        "color": "#f59e0b",
        "note": "Left-Right Pan (0 - 180\u00b0)"
      },
      {
        "from": "PCA9685 Channel 1",
        "to": "Shoulder Servo (Joint 2)",
        "color": "#f59e0b",
        "note": "Lower Arm Pitch (35 - 145\u00b0)"
      },
      {
        "from": "PCA9685 Channel 2",
        "to": "Elbow Servo (Joint 3)",
        "color": "#f59e0b",
        "note": "Forearm Pitch (25 - 160\u00b0)"
      },
      {
        "from": "PCA9685 Channel 3",
        "to": "Gripper Claw Servo (Joint 4)",
        "color": "#f59e0b",
        "note": "Open / Close Clamp (15 - 85\u00b0)"
      },
      {
        "from": "Joystick 1 X-Axis (VRX)",
        "to": "Arduino Analog Pin A0",
        "color": "#f59e0b",
        "note": "Controls Base Rotation"
      },
      {
        "from": "Joystick 1 Y-Axis (VRY)",
        "to": "Arduino Analog Pin A1",
        "color": "#f59e0b",
        "note": "Controls Shoulder Pitch"
      },
      {
        "from": "Joystick 2 X-Axis (VRX)",
        "to": "Arduino Analog Pin A2",
        "color": "#f59e0b",
        "note": "Controls Elbow Pitch"
      },
      {
        "from": "Joystick 2 Y-Axis (VRY)",
        "to": "Arduino Analog Pin A3",
        "color": "#f59e0b",
        "note": "Controls Claw Gripper"
      }
    ],
    "image": "assets/schematics/robotic-arm-4dof-step-4.png"
  },
  "robotic-arm-4dof-5": {
    "title": "Step 5: Dual Thumbstick Joystick Wiring & Deadzone Setup",
    "description": "Connect two 2-axis analog thumbstick modules to the Arduino analog pins. Left thumbstick controls Base Pan (X-axis -> A0) and Shoulder Pitch (Y-axis -> A1). Right thumbstick controls Elbow Pitch (X-axis -> A2) and Claw Gripper (Y-axis -> A3). Add deadzone filtering in software between 470 and 550 to eliminate joystick drift.",
    "connections": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "PCA9685 SDA Pin",
        "color": "#06b6d4",
        "note": "I2C data line"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "PCA9685 SCL Pin",
        "color": "#06b6d4",
        "note": "I2C clock line"
      },
      {
        "from": "Arduino 5V",
        "to": "PCA9685 VCC Pin",
        "color": "#ef4444",
        "note": "Powers the logic chip only"
      },
      {
        "from": "Arduino GND",
        "to": "PCA9685 GND Pin",
        "color": "#38bdf8",
        "note": "Common ground reference"
      },
      {
        "from": "5V 4A Power Supply (+)",
        "to": "PCA9685 Green Terminal (V+)",
        "color": "#ef4444",
        "note": "High-current servo power bus"
      },
      {
        "from": "5V 4A Power Supply (-)",
        "to": "PCA9685 Green Terminal (GND)",
        "color": "#38bdf8",
        "note": "High-current power ground"
      },
      {
        "from": "PCA9685 Channel 0",
        "to": "Base Servo (Joint 1)",
        "color": "#f59e0b",
        "note": "Left-Right Pan (0 - 180\u00b0)"
      },
      {
        "from": "PCA9685 Channel 1",
        "to": "Shoulder Servo (Joint 2)",
        "color": "#f59e0b",
        "note": "Lower Arm Pitch (35 - 145\u00b0)"
      },
      {
        "from": "PCA9685 Channel 2",
        "to": "Elbow Servo (Joint 3)",
        "color": "#f59e0b",
        "note": "Forearm Pitch (25 - 160\u00b0)"
      },
      {
        "from": "PCA9685 Channel 3",
        "to": "Gripper Claw Servo (Joint 4)",
        "color": "#f59e0b",
        "note": "Open / Close Clamp (15 - 85\u00b0)"
      },
      {
        "from": "Joystick 1 X-Axis (VRX)",
        "to": "Arduino Analog Pin A0",
        "color": "#f59e0b",
        "note": "Controls Base Rotation"
      },
      {
        "from": "Joystick 1 Y-Axis (VRY)",
        "to": "Arduino Analog Pin A1",
        "color": "#f59e0b",
        "note": "Controls Shoulder Pitch"
      },
      {
        "from": "Joystick 2 X-Axis (VRX)",
        "to": "Arduino Analog Pin A2",
        "color": "#f59e0b",
        "note": "Controls Elbow Pitch"
      },
      {
        "from": "Joystick 2 Y-Axis (VRY)",
        "to": "Arduino Analog Pin A3",
        "color": "#f59e0b",
        "note": "Controls Claw Gripper"
      }
    ],
    "image": "assets/schematics/robotic-arm-4dof-step-5.png"
  },
  "robotic-arm-4dof-6": {
    "title": "Step 6: Exponential Smoothing Firmware & Safety Constraints",
    "description": "Upload the provided RoboBuilds 4-DOF firmware sketch. Instead of directly mapping raw joystick positions to angles (which causes violent jerking), our algorithm integrates joystick deflection into gentle angular velocity rates and applies exponential smoothing for cinema-grade fluid robot moves.",
    "connections": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "PCA9685 SDA Pin",
        "color": "#06b6d4",
        "note": "I2C data line"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "PCA9685 SCL Pin",
        "color": "#06b6d4",
        "note": "I2C clock line"
      },
      {
        "from": "Arduino 5V",
        "to": "PCA9685 VCC Pin",
        "color": "#ef4444",
        "note": "Powers the logic chip only"
      },
      {
        "from": "Arduino GND",
        "to": "PCA9685 GND Pin",
        "color": "#38bdf8",
        "note": "Common ground reference"
      },
      {
        "from": "5V 4A Power Supply (+)",
        "to": "PCA9685 Green Terminal (V+)",
        "color": "#ef4444",
        "note": "High-current servo power bus"
      },
      {
        "from": "5V 4A Power Supply (-)",
        "to": "PCA9685 Green Terminal (GND)",
        "color": "#38bdf8",
        "note": "High-current power ground"
      },
      {
        "from": "PCA9685 Channel 0",
        "to": "Base Servo (Joint 1)",
        "color": "#f59e0b",
        "note": "Left-Right Pan (0 - 180\u00b0)"
      },
      {
        "from": "PCA9685 Channel 1",
        "to": "Shoulder Servo (Joint 2)",
        "color": "#f59e0b",
        "note": "Lower Arm Pitch (35 - 145\u00b0)"
      },
      {
        "from": "PCA9685 Channel 2",
        "to": "Elbow Servo (Joint 3)",
        "color": "#f59e0b",
        "note": "Forearm Pitch (25 - 160\u00b0)"
      },
      {
        "from": "PCA9685 Channel 3",
        "to": "Gripper Claw Servo (Joint 4)",
        "color": "#f59e0b",
        "note": "Open / Close Clamp (15 - 85\u00b0)"
      },
      {
        "from": "Joystick 1 X-Axis (VRX)",
        "to": "Arduino Analog Pin A0",
        "color": "#f59e0b",
        "note": "Controls Base Rotation"
      },
      {
        "from": "Joystick 1 Y-Axis (VRY)",
        "to": "Arduino Analog Pin A1",
        "color": "#f59e0b",
        "note": "Controls Shoulder Pitch"
      },
      {
        "from": "Joystick 2 X-Axis (VRX)",
        "to": "Arduino Analog Pin A2",
        "color": "#f59e0b",
        "note": "Controls Elbow Pitch"
      },
      {
        "from": "Joystick 2 Y-Axis (VRY)",
        "to": "Arduino Analog Pin A3",
        "color": "#f59e0b",
        "note": "Controls Claw Gripper"
      }
    ],
    "image": "assets/schematics/robotic-arm-4dof-step-6.png"
  },
  "robotic-arm-4dof-7": {
    "title": "Step 7: Automated Teach-and-Repeat Recording Mode",
    "description": "Test the built-in waypoint recorder. Click the joystick pushbutton to record the current 4-joint position as Waypoint 1. Move to a pick location, click to save Waypoint 2. Move to a drop container, click to save Waypoint 3. Double-click the button to trigger continuous automated playback mode!",
    "connections": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "PCA9685 SDA Pin",
        "color": "#06b6d4",
        "note": "I2C data line"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "PCA9685 SCL Pin",
        "color": "#06b6d4",
        "note": "I2C clock line"
      },
      {
        "from": "Arduino 5V",
        "to": "PCA9685 VCC Pin",
        "color": "#ef4444",
        "note": "Powers the logic chip only"
      },
      {
        "from": "Arduino GND",
        "to": "PCA9685 GND Pin",
        "color": "#38bdf8",
        "note": "Common ground reference"
      },
      {
        "from": "5V 4A Power Supply (+)",
        "to": "PCA9685 Green Terminal (V+)",
        "color": "#ef4444",
        "note": "High-current servo power bus"
      },
      {
        "from": "5V 4A Power Supply (-)",
        "to": "PCA9685 Green Terminal (GND)",
        "color": "#38bdf8",
        "note": "High-current power ground"
      },
      {
        "from": "PCA9685 Channel 0",
        "to": "Base Servo (Joint 1)",
        "color": "#f59e0b",
        "note": "Left-Right Pan (0 - 180\u00b0)"
      },
      {
        "from": "PCA9685 Channel 1",
        "to": "Shoulder Servo (Joint 2)",
        "color": "#f59e0b",
        "note": "Lower Arm Pitch (35 - 145\u00b0)"
      },
      {
        "from": "PCA9685 Channel 2",
        "to": "Elbow Servo (Joint 3)",
        "color": "#f59e0b",
        "note": "Forearm Pitch (25 - 160\u00b0)"
      },
      {
        "from": "PCA9685 Channel 3",
        "to": "Gripper Claw Servo (Joint 4)",
        "color": "#f59e0b",
        "note": "Open / Close Clamp (15 - 85\u00b0)"
      },
      {
        "from": "Joystick 1 X-Axis (VRX)",
        "to": "Arduino Analog Pin A0",
        "color": "#f59e0b",
        "note": "Controls Base Rotation"
      },
      {
        "from": "Joystick 1 Y-Axis (VRY)",
        "to": "Arduino Analog Pin A1",
        "color": "#f59e0b",
        "note": "Controls Shoulder Pitch"
      },
      {
        "from": "Joystick 2 X-Axis (VRX)",
        "to": "Arduino Analog Pin A2",
        "color": "#f59e0b",
        "note": "Controls Elbow Pitch"
      },
      {
        "from": "Joystick 2 Y-Axis (VRY)",
        "to": "Arduino Analog Pin A3",
        "color": "#f59e0b",
        "note": "Controls Claw Gripper"
      }
    ],
    "image": "assets/schematics/robotic-arm-4dof-step-7.png"
  },
  "gesture-controlled-robot-1": {
    "title": "Step 1: Glove Transmitter Circuit Assembly",
    "description": "Mount the Arduino Nano, MPU6050 sensor, and nRF24L01 module onto a small perforated prototype board or wearable fabric strap. Wire the I2C bus (A4/A5) to the MPU6050 and the SPI bus (D9-D13) to the nRF24L01.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/gesture-controlled-robot-step-1.png"
  },
  "gesture-controlled-robot-2": {
    "title": "Step 2: Rover Receiver & L298N Integration",
    "description": "Assemble the rover chassis with dual TT gearmotors. Mount the Arduino Uno, L298N motor driver, and the second nRF24L01 receiver module. Connect common ground between battery pack, L298N, and Uno.",
    "connections": [
      {
        "from": "Arduino Nano Pin A4 (SDA)",
        "to": "MPU6050 SDA",
        "color": "#06b6d4",
        "note": "I2C Serial Data line for IMU"
      },
      {
        "from": "Arduino Nano Pin A5 (SCL)",
        "to": "MPU6050 SCL",
        "color": "#06b6d4",
        "note": "I2C Serial Clock line for IMU"
      },
      {
        "from": "Arduino Nano Pin D9 (CE)",
        "to": "nRF24L01 CE (Tx)",
        "color": "#10b981",
        "note": "Chip Enable activate RF transmit"
      },
      {
        "from": "Arduino Nano Pin D10 (CSN)",
        "to": "nRF24L01 CSN (Tx)",
        "color": "#10b981",
        "note": "SPI Chip Select Not"
      },
      {
        "from": "Arduino Nano Pin D11 (MOSI)",
        "to": "nRF24L01 MOSI (Tx)",
        "color": "#10b981",
        "note": "SPI Master-Out-Slave-In data"
      },
      {
        "from": "Arduino Nano Pin D12 (MISO)",
        "to": "nRF24L01 MISO (Tx)",
        "color": "#06b6d4",
        "note": "SPI Master-In-Slave-Out data"
      },
      {
        "from": "Arduino Nano Pin D13 (SCK)",
        "to": "nRF24L01 SCK (Tx)",
        "color": "#10b981",
        "note": "SPI Serial Clock"
      },
      {
        "from": "Arduino Uno Pin D9 (CE)",
        "to": "nRF24L01 CE (Rx)",
        "color": "#06b6d4",
        "note": "Rover RF Chip Enable"
      },
      {
        "from": "Arduino Uno Pin D10 (CSN)",
        "to": "nRF24L01 CSN (Rx)",
        "color": "#06b6d4",
        "note": "Rover RF Chip Select Not"
      },
      {
        "from": "Arduino Uno Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Uno Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Uno Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Uno Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Uno Pin D9 (or D4)",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Uno Pin D3 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/gesture-controlled-robot-step-2.png"
  },
  "gesture-controlled-robot-3": {
    "title": "Step 3: Firmware Upload & Calibration",
    "description": "Upload the transmitter code to the glove Nano and receiver firmware to the rover Uno. Open Serial Monitor to verify hand angle deadzones (\\u00b115\\u00b0 neutral zone).",
    "connections": [
      {
        "from": "Arduino Nano Pin A4 (SDA)",
        "to": "MPU6050 SDA",
        "color": "#06b6d4",
        "note": "I2C Serial Data line for IMU"
      },
      {
        "from": "Arduino Nano Pin A5 (SCL)",
        "to": "MPU6050 SCL",
        "color": "#06b6d4",
        "note": "I2C Serial Clock line for IMU"
      },
      {
        "from": "Arduino Nano Pin D9 (CE)",
        "to": "nRF24L01 CE (Tx)",
        "color": "#10b981",
        "note": "Chip Enable activate RF transmit"
      },
      {
        "from": "Arduino Nano Pin D10 (CSN)",
        "to": "nRF24L01 CSN (Tx)",
        "color": "#10b981",
        "note": "SPI Chip Select Not"
      },
      {
        "from": "Arduino Nano Pin D11 (MOSI)",
        "to": "nRF24L01 MOSI (Tx)",
        "color": "#10b981",
        "note": "SPI Master-Out-Slave-In data"
      },
      {
        "from": "Arduino Nano Pin D12 (MISO)",
        "to": "nRF24L01 MISO (Tx)",
        "color": "#06b6d4",
        "note": "SPI Master-In-Slave-Out data"
      },
      {
        "from": "Arduino Nano Pin D13 (SCK)",
        "to": "nRF24L01 SCK (Tx)",
        "color": "#10b981",
        "note": "SPI Serial Clock"
      },
      {
        "from": "Arduino Uno Pin D9 (CE)",
        "to": "nRF24L01 CE (Rx)",
        "color": "#06b6d4",
        "note": "Rover RF Chip Enable"
      },
      {
        "from": "Arduino Uno Pin D10 (CSN)",
        "to": "nRF24L01 CSN (Rx)",
        "color": "#06b6d4",
        "note": "Rover RF Chip Select Not"
      },
      {
        "from": "Arduino Uno Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Uno Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Uno Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Uno Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Uno Pin D9 (or D4)",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Uno Pin D3 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/gesture-controlled-robot-step-3.png"
  },
  "gesture-controlled-robot-4": {
    "title": "Step 4: Field Testing & Dynamic Driving",
    "description": "Power both units via batteries. Test forward tilt for forward drive, backward tilt for reverse, and left/right roll for differential pivoting turns.",
    "connections": [
      {
        "from": "Arduino Nano Pin A4 (SDA)",
        "to": "MPU6050 SDA",
        "color": "#06b6d4",
        "note": "I2C Serial Data line for IMU"
      },
      {
        "from": "Arduino Nano Pin A5 (SCL)",
        "to": "MPU6050 SCL",
        "color": "#06b6d4",
        "note": "I2C Serial Clock line for IMU"
      },
      {
        "from": "Arduino Nano Pin D9 (CE)",
        "to": "nRF24L01 CE (Tx)",
        "color": "#10b981",
        "note": "Chip Enable activate RF transmit"
      },
      {
        "from": "Arduino Nano Pin D10 (CSN)",
        "to": "nRF24L01 CSN (Tx)",
        "color": "#10b981",
        "note": "SPI Chip Select Not"
      },
      {
        "from": "Arduino Nano Pin D11 (MOSI)",
        "to": "nRF24L01 MOSI (Tx)",
        "color": "#10b981",
        "note": "SPI Master-Out-Slave-In data"
      },
      {
        "from": "Arduino Nano Pin D12 (MISO)",
        "to": "nRF24L01 MISO (Tx)",
        "color": "#06b6d4",
        "note": "SPI Master-In-Slave-Out data"
      },
      {
        "from": "Arduino Nano Pin D13 (SCK)",
        "to": "nRF24L01 SCK (Tx)",
        "color": "#10b981",
        "note": "SPI Serial Clock"
      },
      {
        "from": "Arduino Uno Pin D9 (CE)",
        "to": "nRF24L01 CE (Rx)",
        "color": "#06b6d4",
        "note": "Rover RF Chip Enable"
      },
      {
        "from": "Arduino Uno Pin D10 (CSN)",
        "to": "nRF24L01 CSN (Rx)",
        "color": "#06b6d4",
        "note": "Rover RF Chip Select Not"
      },
      {
        "from": "Arduino Uno Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Uno Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Uno Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Uno Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Uno Pin D9 (or D4)",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Uno Pin D3 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/gesture-controlled-robot-step-4.png"
  },
  "voice-controlled-robot-1": {
    "title": "Step 1: Chassis & Motor Driver Wiring",
    "description": "Mount TT motors, wheels, and front caster to chassis plate. Install L298N driver and bridge common ground with Arduino Uno.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/voice-controlled-robot-step-1.png"
  },
  "voice-controlled-robot-2": {
    "title": "Step 2: HC-05 Bluetooth Setup & Voltage Divider",
    "description": "Connect HC-05 module to Arduino pins D10 and D11 using SoftwareSerial. Install the 1k/2k resistor voltage divider to protect HC-05 RX pin.",
    "connections": [
      {
        "from": "HC-05 VCC",
        "to": "Arduino 5V",
        "color": "#ef4444",
        "note": "Bluetooth power supply"
      },
      {
        "from": "HC-05 GND",
        "to": "Arduino GND",
        "color": "#0f172a",
        "note": "Common ground reference"
      },
      {
        "from": "HC-05 TXD",
        "to": "Arduino Pin D10 (SoftwareRx)",
        "color": "#06b6d4",
        "note": "Received voice strings to Arduino"
      },
      {
        "from": "HC-05 RXD",
        "to": "Voltage Divider (D11 -> 1k\u03a9 -> RXD -> 2k\u03a9 -> GND)",
        "color": "#0f172a",
        "note": "3.3V safe logic level translation"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D3 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "Arduino Pin D12",
        "to": "Buzzer (+)",
        "color": "#ef4444",
        "note": "Voice acknowledgment beep confirmation"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/voice-controlled-robot-step-2.png"
  },
  "voice-controlled-robot-3": {
    "title": "Step 3: Voice Firmware Upload & String Parsing",
    "description": "Upload the speech parser firmware to Arduino Uno. Open the voice command app on your phone and link to HC-05.",
    "connections": [
      {
        "from": "HC-05 VCC",
        "to": "Arduino 5V",
        "color": "#ef4444",
        "note": "Bluetooth power supply"
      },
      {
        "from": "HC-05 GND",
        "to": "Arduino GND",
        "color": "#0f172a",
        "note": "Common ground reference"
      },
      {
        "from": "HC-05 TXD",
        "to": "Arduino Pin D10 (SoftwareRx)",
        "color": "#06b6d4",
        "note": "Received voice strings to Arduino"
      },
      {
        "from": "HC-05 RXD",
        "to": "Voltage Divider (D11 -> 1k\u03a9 -> RXD -> 2k\u03a9 -> GND)",
        "color": "#0f172a",
        "note": "3.3V safe logic level translation"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D3 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "Arduino Pin D12",
        "to": "Buzzer (+)",
        "color": "#ef4444",
        "note": "Voice acknowledgment beep confirmation"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/voice-controlled-robot-step-3.png"
  },
  "voice-controlled-robot-4": {
    "title": "Step 4: Autonomous Execution & Timed Moves",
    "description": "Test voice navigation across an obstacle course. Speak commands and observe instantaneous motor reaction with acoustic confirmation.",
    "connections": [
      {
        "from": "HC-05 VCC",
        "to": "Arduino 5V",
        "color": "#ef4444",
        "note": "Bluetooth power supply"
      },
      {
        "from": "HC-05 GND",
        "to": "Arduino GND",
        "color": "#0f172a",
        "note": "Common ground reference"
      },
      {
        "from": "HC-05 TXD",
        "to": "Arduino Pin D10 (SoftwareRx)",
        "color": "#06b6d4",
        "note": "Received voice strings to Arduino"
      },
      {
        "from": "HC-05 RXD",
        "to": "Voltage Divider (D11 -> 1k\u03a9 -> RXD -> 2k\u03a9 -> GND)",
        "color": "#0f172a",
        "note": "3.3V safe logic level translation"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D3 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "Arduino Pin D12",
        "to": "Buzzer (+)",
        "color": "#ef4444",
        "note": "Voice acknowledgment beep confirmation"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/voice-controlled-robot-step-4.png"
  },
  "smartphone-controlled-robot-arm-1": {
    "title": "Step 1: Arm Mechanical Linkage Assembly",
    "description": "Construct the 4-axis arm frame starting from the circular base turntable. Install the base MG996R servo, shoulder rocker, elbow linkage, and claw gripper.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/smartphone-controlled-robot-arm-step-1.png"
  },
  "smartphone-controlled-robot-arm-2": {
    "title": "Step 2: PCA9685 Driver & External Power Bus",
    "description": "Connect the PCA9685 driver to Arduino I2C pins A4/A5. Wire external 5V 4A power supply to the screw terminal and install a 1000\\u00b5F buffer capacitor.",
    "connections": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "PCA9685 SDA",
        "color": "#06b6d4",
        "note": "I2C Serial Data bus"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "PCA9685 SCL",
        "color": "#06b6d4",
        "note": "I2C Serial Clock bus"
      },
      {
        "from": "Arduino 5V",
        "to": "PCA9685 VCC",
        "color": "#ef4444",
        "note": "Logic power for PCA9685 IC"
      },
      {
        "from": "Arduino GND",
        "to": "PCA9685 GND",
        "color": "#38bdf8",
        "note": "Logic common ground"
      },
      {
        "from": "5V 4A External Supply (+)",
        "to": "PCA9685 V+ Screw Terminal",
        "color": "#ef4444",
        "note": "High-current servo power bus"
      },
      {
        "from": "5V 4A External Supply (-)",
        "to": "PCA9685 GND Screw Terminal",
        "color": "#38bdf8",
        "note": "High-current return (internally bonded to GND)"
      },
      {
        "from": "PCA9685 Channel 0",
        "to": "Base Servo (MG996R)",
        "color": "#f59e0b",
        "note": "Horizontal yaw rotation (0-180\u00b0)"
      },
      {
        "from": "PCA9685 Channel 1",
        "to": "Shoulder Servo (MG996R)",
        "color": "#f59e0b",
        "note": "Vertical arm reach elevation (30-150\u00b0)"
      },
      {
        "from": "PCA9685 Channel 2",
        "to": "Elbow Servo (SG90)",
        "color": "#f59e0b",
        "note": "Forearm flex elevation (20-160\u00b0)"
      },
      {
        "from": "PCA9685 Channel 3",
        "to": "Gripper Servo (SG90)",
        "color": "#f59e0b",
        "note": "Claw open/close clamping (10-90\u00b0)"
      },
      {
        "from": "HC-05 TXD",
        "to": "Arduino Pin D10 (SoftwareRx)",
        "color": "#06b6d4",
        "note": "Received smartphone slider angles"
      },
      {
        "from": "HC-05 RXD",
        "to": "Arduino Pin D11 via Resistor Divider",
        "color": "#06b6d4",
        "note": "Safe 3.3V feedback"
      }
    ],
    "image": "assets/schematics/smartphone-controlled-robot-arm-step-2.png"
  },
  "smartphone-controlled-robot-arm-3": {
    "title": "Step 3: Bluetooth Smartphone Interface Setup",
    "description": "Pair HC-05 with Android phone using a multi-slider Bluetooth controller app (such as 'Arduino Bluetooth Controller' or custom Web Bluetooth interface).",
    "connections": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "PCA9685 SDA",
        "color": "#06b6d4",
        "note": "I2C Serial Data bus"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "PCA9685 SCL",
        "color": "#06b6d4",
        "note": "I2C Serial Clock bus"
      },
      {
        "from": "Arduino 5V",
        "to": "PCA9685 VCC",
        "color": "#ef4444",
        "note": "Logic power for PCA9685 IC"
      },
      {
        "from": "Arduino GND",
        "to": "PCA9685 GND",
        "color": "#38bdf8",
        "note": "Logic common ground"
      },
      {
        "from": "5V 4A External Supply (+)",
        "to": "PCA9685 V+ Screw Terminal",
        "color": "#ef4444",
        "note": "High-current servo power bus"
      },
      {
        "from": "5V 4A External Supply (-)",
        "to": "PCA9685 GND Screw Terminal",
        "color": "#38bdf8",
        "note": "High-current return (internally bonded to GND)"
      },
      {
        "from": "PCA9685 Channel 0",
        "to": "Base Servo (MG996R)",
        "color": "#f59e0b",
        "note": "Horizontal yaw rotation (0-180\u00b0)"
      },
      {
        "from": "PCA9685 Channel 1",
        "to": "Shoulder Servo (MG996R)",
        "color": "#f59e0b",
        "note": "Vertical arm reach elevation (30-150\u00b0)"
      },
      {
        "from": "PCA9685 Channel 2",
        "to": "Elbow Servo (SG90)",
        "color": "#f59e0b",
        "note": "Forearm flex elevation (20-160\u00b0)"
      },
      {
        "from": "PCA9685 Channel 3",
        "to": "Gripper Servo (SG90)",
        "color": "#f59e0b",
        "note": "Claw open/close clamping (10-90\u00b0)"
      },
      {
        "from": "HC-05 TXD",
        "to": "Arduino Pin D10 (SoftwareRx)",
        "color": "#06b6d4",
        "note": "Received smartphone slider angles"
      },
      {
        "from": "HC-05 RXD",
        "to": "Arduino Pin D11 via Resistor Divider",
        "color": "#06b6d4",
        "note": "Safe 3.3V feedback"
      }
    ],
    "image": "assets/schematics/smartphone-controlled-robot-arm-step-3.png"
  },
  "smartphone-controlled-robot-arm-4": {
    "title": "Step 4: Pick-and-Place Manipulation Testing",
    "description": "Test smooth multi-axis coordinated motion. Use smartphone sliders to navigate down, grasp a small foam cube, lift it, rotate base 90 degrees, and release.",
    "connections": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "PCA9685 SDA",
        "color": "#06b6d4",
        "note": "I2C Serial Data bus"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "PCA9685 SCL",
        "color": "#06b6d4",
        "note": "I2C Serial Clock bus"
      },
      {
        "from": "Arduino 5V",
        "to": "PCA9685 VCC",
        "color": "#ef4444",
        "note": "Logic power for PCA9685 IC"
      },
      {
        "from": "Arduino GND",
        "to": "PCA9685 GND",
        "color": "#38bdf8",
        "note": "Logic common ground"
      },
      {
        "from": "5V 4A External Supply (+)",
        "to": "PCA9685 V+ Screw Terminal",
        "color": "#ef4444",
        "note": "High-current servo power bus"
      },
      {
        "from": "5V 4A External Supply (-)",
        "to": "PCA9685 GND Screw Terminal",
        "color": "#38bdf8",
        "note": "High-current return (internally bonded to GND)"
      },
      {
        "from": "PCA9685 Channel 0",
        "to": "Base Servo (MG996R)",
        "color": "#f59e0b",
        "note": "Horizontal yaw rotation (0-180\u00b0)"
      },
      {
        "from": "PCA9685 Channel 1",
        "to": "Shoulder Servo (MG996R)",
        "color": "#f59e0b",
        "note": "Vertical arm reach elevation (30-150\u00b0)"
      },
      {
        "from": "PCA9685 Channel 2",
        "to": "Elbow Servo (SG90)",
        "color": "#f59e0b",
        "note": "Forearm flex elevation (20-160\u00b0)"
      },
      {
        "from": "PCA9685 Channel 3",
        "to": "Gripper Servo (SG90)",
        "color": "#f59e0b",
        "note": "Claw open/close clamping (10-90\u00b0)"
      },
      {
        "from": "HC-05 TXD",
        "to": "Arduino Pin D10 (SoftwareRx)",
        "color": "#06b6d4",
        "note": "Received smartphone slider angles"
      },
      {
        "from": "HC-05 RXD",
        "to": "Arduino Pin D11 via Resistor Divider",
        "color": "#06b6d4",
        "note": "Safe 3.3V feedback"
      }
    ],
    "image": "assets/schematics/smartphone-controlled-robot-arm-step-4.png"
  },
  "edge-avoiding-robot-1": {
    "title": "Step 1: Front Sensor Overhang Geometry",
    "description": "Mount the two TCRT5000 IR sensors at the extreme front-left and front-right corners of the chassis plate pointing directly downward.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/edge-avoiding-robot-step-1.png"
  },
  "edge-avoiding-robot-2": {
    "title": "Step 2: Comparator Sensitivity Calibration",
    "description": "Calibrate the onboard 10k trim potentiometers on both TCRT5000 modules so the indicator LED turns ON over the table and OFF when suspended in air.",
    "connections": [
      {
        "from": "Left TCRT5000 D0",
        "to": "Arduino Pin D2 (Interrupt/Input)",
        "color": "#06b6d4",
        "note": "Left edge detection (LOW = tabletop, HIGH = abyss)"
      },
      {
        "from": "Right TCRT5000 D0",
        "to": "Arduino Pin D4",
        "color": "#8b5cf6",
        "note": "Right edge detection (LOW = tabletop, HIGH = abyss)"
      },
      {
        "from": "TCRT5000 VCC (both)",
        "to": "Arduino 5V",
        "color": "#ef4444",
        "note": "Sensor logic power"
      },
      {
        "from": "TCRT5000 GND (both)",
        "to": "Arduino GND",
        "color": "#0f172a",
        "note": "Sensor ground"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "Arduino Pin D12",
        "to": "Buzzer (+)",
        "color": "#ef4444",
        "note": "Acoustic cliff alert"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/edge-avoiding-robot-step-2.png"
  },
  "edge-avoiding-robot-3": {
    "title": "Step 3: Reflex State Machine Firmware",
    "description": "Upload the high-speed edge reflex sketch to Arduino Uno. The logic executes an instantaneous reverse and 120-degree pivot when an edge is encountered.",
    "connections": [
      {
        "from": "Left TCRT5000 D0",
        "to": "Arduino Pin D2 (Interrupt/Input)",
        "color": "#06b6d4",
        "note": "Left edge detection (LOW = tabletop, HIGH = abyss)"
      },
      {
        "from": "Right TCRT5000 D0",
        "to": "Arduino Pin D4",
        "color": "#8b5cf6",
        "note": "Right edge detection (LOW = tabletop, HIGH = abyss)"
      },
      {
        "from": "TCRT5000 VCC (both)",
        "to": "Arduino 5V",
        "color": "#ef4444",
        "note": "Sensor logic power"
      },
      {
        "from": "TCRT5000 GND (both)",
        "to": "Arduino GND",
        "color": "#0f172a",
        "note": "Sensor ground"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "Arduino Pin D12",
        "to": "Buzzer (+)",
        "color": "#ef4444",
        "note": "Acoustic cliff alert"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/edge-avoiding-robot-step-3.png"
  },
  "edge-avoiding-robot-4": {
    "title": "Step 4: Tabletop Roaming Demonstration",
    "description": "Place the robot in the center of an elevated table and engage battery power. Observe fully autonomous wandering with zero falls.",
    "connections": [
      {
        "from": "Left TCRT5000 D0",
        "to": "Arduino Pin D2 (Interrupt/Input)",
        "color": "#06b6d4",
        "note": "Left edge detection (LOW = tabletop, HIGH = abyss)"
      },
      {
        "from": "Right TCRT5000 D0",
        "to": "Arduino Pin D4",
        "color": "#8b5cf6",
        "note": "Right edge detection (LOW = tabletop, HIGH = abyss)"
      },
      {
        "from": "TCRT5000 VCC (both)",
        "to": "Arduino 5V",
        "color": "#ef4444",
        "note": "Sensor logic power"
      },
      {
        "from": "TCRT5000 GND (both)",
        "to": "Arduino GND",
        "color": "#0f172a",
        "note": "Sensor ground"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "Arduino Pin D12",
        "to": "Buzzer (+)",
        "color": "#ef4444",
        "note": "Acoustic cliff alert"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/edge-avoiding-robot-step-4.png"
  },
  "sumo-robot-combat-1": {
    "title": "Step 1: Low-Slung Chassis & Wedge Assembly",
    "description": "Mount the N20 micro gearmotors and sticky silicone wheels to the low-profile chassis. Install the ground-skimming front metal scoop wedge.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/sumo-robot-combat-step-1.png"
  },
  "sumo-robot-combat-2": {
    "title": "Step 2: TB6612FNG MOSFET Wiring",
    "description": "Wire the TB6612FNG driver to the Arduino Nano. Connect STBY to D12, PWM inputs to D6/D9, and VM directly to the 7.4V 2S LiPo battery.",
    "connections": [
      {
        "from": "Arduino Nano Pin D2",
        "to": "Left TCRT5000 D0",
        "color": "#8b5cf6",
        "note": "Left dohyo white border sensor (Active LOW on white line)"
      },
      {
        "from": "Arduino Nano Pin D3",
        "to": "Right TCRT5000 D0",
        "color": "#8b5cf6",
        "note": "Right dohyo white border sensor (Active LOW on white line)"
      },
      {
        "from": "Arduino Nano Pin D4",
        "to": "HC-SR04 Trig",
        "color": "#10b981",
        "note": "Ultrasonic radar trigger pulse"
      },
      {
        "from": "Arduino Nano Pin D5",
        "to": "HC-SR04 Echo",
        "color": "#06b6d4",
        "note": "Ultrasonic radar echo return pulse"
      },
      {
        "from": "Arduino Nano Pin D6 (PWM)",
        "to": "TB6612 PWMA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Nano Pin D7",
        "to": "TB6612 AIN1",
        "color": "#10b981",
        "note": "Left motor direction logic 1"
      },
      {
        "from": "Arduino Nano Pin D8",
        "to": "TB6612 AIN2",
        "color": "#10b981",
        "note": "Left motor direction logic 2"
      },
      {
        "from": "Arduino Nano Pin D9 (PWM)",
        "to": "TB6612 PWMB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "Arduino Nano Pin D10",
        "to": "TB6612 BIN1",
        "color": "#10b981",
        "note": "Right motor direction logic 1"
      },
      {
        "from": "Arduino Nano Pin D11",
        "to": "TB6612 BIN2",
        "color": "#10b981",
        "note": "Right motor direction logic 2"
      },
      {
        "from": "Arduino Nano Pin D12",
        "to": "TB6612 STBY",
        "color": "#8b5cf6",
        "note": "Driver Standby Enable (HIGH = active)"
      },
      {
        "from": "TB6612 AO1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 AO2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return line"
      },
      {
        "from": "TB6612 BO1 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 BO2 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return line"
      }
    ],
    "image": "assets/schematics/sumo-robot-combat-step-2.png"
  },
  "sumo-robot-combat-3": {
    "title": "Step 3: Sensor Calibration & Dohyo Ring Border Setup",
    "description": "Mount the front HC-SR04 sonar radar and dual downward TCRT5000 border line sensors. Adjust trimmers to trigger on the white border ring.",
    "connections": [
      {
        "from": "Arduino Nano Pin D2",
        "to": "Left TCRT5000 D0",
        "color": "#8b5cf6",
        "note": "Left dohyo white border sensor (Active LOW on white line)"
      },
      {
        "from": "Arduino Nano Pin D3",
        "to": "Right TCRT5000 D0",
        "color": "#8b5cf6",
        "note": "Right dohyo white border sensor (Active LOW on white line)"
      },
      {
        "from": "Arduino Nano Pin D4",
        "to": "HC-SR04 Trig",
        "color": "#10b981",
        "note": "Ultrasonic radar trigger pulse"
      },
      {
        "from": "Arduino Nano Pin D5",
        "to": "HC-SR04 Echo",
        "color": "#06b6d4",
        "note": "Ultrasonic radar echo return pulse"
      },
      {
        "from": "Arduino Nano Pin D6 (PWM)",
        "to": "TB6612 PWMA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Nano Pin D7",
        "to": "TB6612 AIN1",
        "color": "#10b981",
        "note": "Left motor direction logic 1"
      },
      {
        "from": "Arduino Nano Pin D8",
        "to": "TB6612 AIN2",
        "color": "#10b981",
        "note": "Left motor direction logic 2"
      },
      {
        "from": "Arduino Nano Pin D9 (PWM)",
        "to": "TB6612 PWMB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "Arduino Nano Pin D10",
        "to": "TB6612 BIN1",
        "color": "#10b981",
        "note": "Right motor direction logic 1"
      },
      {
        "from": "Arduino Nano Pin D11",
        "to": "TB6612 BIN2",
        "color": "#10b981",
        "note": "Right motor direction logic 2"
      },
      {
        "from": "Arduino Nano Pin D12",
        "to": "TB6612 STBY",
        "color": "#8b5cf6",
        "note": "Driver Standby Enable (HIGH = active)"
      },
      {
        "from": "TB6612 AO1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 AO2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return line"
      },
      {
        "from": "TB6612 BO1 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 BO2 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return line"
      }
    ],
    "image": "assets/schematics/sumo-robot-combat-step-3.png"
  },
  "sumo-robot-combat-4": {
    "title": "Step 4: Sumo Combat Arena Battle Testing",
    "description": "Place the sumo robot in a simulated ring against an obstacle block or rival robot. Test search rotation, target acquisition lock-on, and border bounce-back.",
    "connections": [
      {
        "from": "Arduino Nano Pin D2",
        "to": "Left TCRT5000 D0",
        "color": "#8b5cf6",
        "note": "Left dohyo white border sensor (Active LOW on white line)"
      },
      {
        "from": "Arduino Nano Pin D3",
        "to": "Right TCRT5000 D0",
        "color": "#8b5cf6",
        "note": "Right dohyo white border sensor (Active LOW on white line)"
      },
      {
        "from": "Arduino Nano Pin D4",
        "to": "HC-SR04 Trig",
        "color": "#10b981",
        "note": "Ultrasonic radar trigger pulse"
      },
      {
        "from": "Arduino Nano Pin D5",
        "to": "HC-SR04 Echo",
        "color": "#06b6d4",
        "note": "Ultrasonic radar echo return pulse"
      },
      {
        "from": "Arduino Nano Pin D6 (PWM)",
        "to": "TB6612 PWMA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Nano Pin D7",
        "to": "TB6612 AIN1",
        "color": "#10b981",
        "note": "Left motor direction logic 1"
      },
      {
        "from": "Arduino Nano Pin D8",
        "to": "TB6612 AIN2",
        "color": "#10b981",
        "note": "Left motor direction logic 2"
      },
      {
        "from": "Arduino Nano Pin D9 (PWM)",
        "to": "TB6612 PWMB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "Arduino Nano Pin D10",
        "to": "TB6612 BIN1",
        "color": "#10b981",
        "note": "Right motor direction logic 1"
      },
      {
        "from": "Arduino Nano Pin D11",
        "to": "TB6612 BIN2",
        "color": "#10b981",
        "note": "Right motor direction logic 2"
      },
      {
        "from": "Arduino Nano Pin D12",
        "to": "TB6612 STBY",
        "color": "#8b5cf6",
        "note": "Driver Standby Enable (HIGH = active)"
      },
      {
        "from": "TB6612 AO1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 AO2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return line"
      },
      {
        "from": "TB6612 BO1 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 BO2 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return line"
      }
    ],
    "image": "assets/schematics/sumo-robot-combat-step-4.png"
  },
  "maze-solving-robot-1": {
    "title": "Step 1: Triple Orthogonal Sonar Array Alignment",
    "description": "Mount three HC-SR04 sensors onto the robot front and sides facing Left (-90\\u00b0), Center (0\\u00b0), and Right (+90\\u00b0). Ensure all beams are horizontal.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/maze-solving-robot-step-1.png"
  },
  "maze-solving-robot-2": {
    "title": "Step 2: Corridor Metric Distances Calibration",
    "description": "Upload a sensor diagnostics sketch to verify reliable distance readings (in cm) inside your maze corridor. Calibrate target wall offset.",
    "connections": [
      {
        "from": "Arduino Pin D2",
        "to": "Left Sonar Trig",
        "color": "#10b981",
        "note": "Left ultrasonic trigger"
      },
      {
        "from": "Arduino Pin D3",
        "to": "Left Sonar Echo",
        "color": "#06b6d4",
        "note": "Left ultrasonic echo return"
      },
      {
        "from": "Arduino Pin D4",
        "to": "Front Sonar Trig",
        "color": "#10b981",
        "note": "Front ultrasonic trigger"
      },
      {
        "from": "Arduino Pin D11",
        "to": "Front Sonar Echo",
        "color": "#06b6d4",
        "note": "Front ultrasonic echo return"
      },
      {
        "from": "Arduino Pin D12",
        "to": "Right Sonar Trig",
        "color": "#10b981",
        "note": "Right ultrasonic trigger"
      },
      {
        "from": "Arduino Pin D13",
        "to": "Right Sonar Echo",
        "color": "#06b6d4",
        "note": "Right ultrasonic echo return"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/maze-solving-robot-step-2.png"
  },
  "maze-solving-robot-3": {
    "title": "Step 3: Left-Hand Rule Algorithm Firmware",
    "description": "Flash the maze decision tree: 1) If left is open, turn left. 2) Else if front is clear, go straight. 3) Else if right is open, turn right. 4) Else, U-turn out of dead end.",
    "connections": [
      {
        "from": "Arduino Pin D2",
        "to": "Left Sonar Trig",
        "color": "#10b981",
        "note": "Left ultrasonic trigger"
      },
      {
        "from": "Arduino Pin D3",
        "to": "Left Sonar Echo",
        "color": "#06b6d4",
        "note": "Left ultrasonic echo return"
      },
      {
        "from": "Arduino Pin D4",
        "to": "Front Sonar Trig",
        "color": "#10b981",
        "note": "Front ultrasonic trigger"
      },
      {
        "from": "Arduino Pin D11",
        "to": "Front Sonar Echo",
        "color": "#06b6d4",
        "note": "Front ultrasonic echo return"
      },
      {
        "from": "Arduino Pin D12",
        "to": "Right Sonar Trig",
        "color": "#10b981",
        "note": "Right ultrasonic trigger"
      },
      {
        "from": "Arduino Pin D13",
        "to": "Right Sonar Echo",
        "color": "#06b6d4",
        "note": "Right ultrasonic echo return"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/maze-solving-robot-step-3.png"
  },
  "maze-solving-robot-4": {
    "title": "Step 4: Full Maze Traversal & Exit Escape",
    "description": "Place the robot at the maze start line. Release it and observe it methodically negotiate T-junctions, dead ends, and twists until it reaches the goal.",
    "connections": [
      {
        "from": "Arduino Pin D2",
        "to": "Left Sonar Trig",
        "color": "#10b981",
        "note": "Left ultrasonic trigger"
      },
      {
        "from": "Arduino Pin D3",
        "to": "Left Sonar Echo",
        "color": "#06b6d4",
        "note": "Left ultrasonic echo return"
      },
      {
        "from": "Arduino Pin D4",
        "to": "Front Sonar Trig",
        "color": "#10b981",
        "note": "Front ultrasonic trigger"
      },
      {
        "from": "Arduino Pin D11",
        "to": "Front Sonar Echo",
        "color": "#06b6d4",
        "note": "Front ultrasonic echo return"
      },
      {
        "from": "Arduino Pin D12",
        "to": "Right Sonar Trig",
        "color": "#10b981",
        "note": "Right ultrasonic trigger"
      },
      {
        "from": "Arduino Pin D13",
        "to": "Right Sonar Echo",
        "color": "#06b6d4",
        "note": "Right ultrasonic echo return"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/maze-solving-robot-step-4.png"
  },
  "fire-fighting-robot-1": {
    "title": "Step 1: Flame Sensor Array & Nozzle Turret Setup",
    "description": "Mount the 3-channel flame sensor module across the front bumper. Mount the SG90 nozzle aiming servo directly above it with the 4mm water tube attached.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/fire-fighting-robot-step-1.png"
  },
  "fire-fighting-robot-2": {
    "title": "Step 2: Water Pump & 5V Relay Wiring",
    "description": "Wire the submersible water pump through the optically isolated 5V relay. Power the pump directly from the battery pack to prevent voltage dips.",
    "connections": [
      {
        "from": "Flame Sensor Left D0",
        "to": "Arduino Pin A0",
        "color": "#06b6d4",
        "note": "Left fire detector (LOW when flame seen)"
      },
      {
        "from": "Flame Sensor Center D0",
        "to": "Arduino Pin A1",
        "color": "#06b6d4",
        "note": "Center fire detector (LOW when flame seen)"
      },
      {
        "from": "Flame Sensor Right D0",
        "to": "Arduino Pin A2",
        "color": "#06b6d4",
        "note": "Right fire detector (LOW when flame seen)"
      },
      {
        "from": "Arduino Pin D4",
        "to": "Relay Module IN",
        "color": "#10b981",
        "note": "Activates submersible water pump (Active LOW)"
      },
      {
        "from": "Arduino Pin D11",
        "to": "SG90 Servo Signal",
        "color": "#f59e0b",
        "note": "Extinguisher nozzle aim angle"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "Relay COM & NO",
        "to": "Water Pump & Battery (+)",
        "color": "#ef4444",
        "note": "Isolated DC power switching for pump"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/fire-fighting-robot-step-2.png"
  },
  "fire-fighting-robot-3": {
    "title": "Step 3: Fire Tracking & Extinguisher Logic Firmware",
    "description": "Upload the emergency responder firmware. The robot wanders until a flame is detected, aligns itself dead center with the fire, halts 25cm away, and fires a 2-second water blast.",
    "connections": [
      {
        "from": "Flame Sensor Left D0",
        "to": "Arduino Pin A0",
        "color": "#06b6d4",
        "note": "Left fire detector (LOW when flame seen)"
      },
      {
        "from": "Flame Sensor Center D0",
        "to": "Arduino Pin A1",
        "color": "#06b6d4",
        "note": "Center fire detector (LOW when flame seen)"
      },
      {
        "from": "Flame Sensor Right D0",
        "to": "Arduino Pin A2",
        "color": "#06b6d4",
        "note": "Right fire detector (LOW when flame seen)"
      },
      {
        "from": "Arduino Pin D4",
        "to": "Relay Module IN",
        "color": "#10b981",
        "note": "Activates submersible water pump (Active LOW)"
      },
      {
        "from": "Arduino Pin D11",
        "to": "SG90 Servo Signal",
        "color": "#f59e0b",
        "note": "Extinguisher nozzle aim angle"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "Relay COM & NO",
        "to": "Water Pump & Battery (+)",
        "color": "#ef4444",
        "note": "Isolated DC power switching for pump"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/fire-fighting-robot-step-3.png"
  },
  "fire-fighting-robot-4": {
    "title": "Step 4: Live Flame Suppression Demonstration",
    "description": "Place a tea candle inside an aluminum pie tray across the room. Power up the robot and watch it autonomously search, locate, target, and douse the flame.",
    "connections": [
      {
        "from": "Flame Sensor Left D0",
        "to": "Arduino Pin A0",
        "color": "#06b6d4",
        "note": "Left fire detector (LOW when flame seen)"
      },
      {
        "from": "Flame Sensor Center D0",
        "to": "Arduino Pin A1",
        "color": "#06b6d4",
        "note": "Center fire detector (LOW when flame seen)"
      },
      {
        "from": "Flame Sensor Right D0",
        "to": "Arduino Pin A2",
        "color": "#06b6d4",
        "note": "Right fire detector (LOW when flame seen)"
      },
      {
        "from": "Arduino Pin D4",
        "to": "Relay Module IN",
        "color": "#10b981",
        "note": "Activates submersible water pump (Active LOW)"
      },
      {
        "from": "Arduino Pin D11",
        "to": "SG90 Servo Signal",
        "color": "#f59e0b",
        "note": "Extinguisher nozzle aim angle"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "Relay COM & NO",
        "to": "Water Pump & Battery (+)",
        "color": "#ef4444",
        "note": "Isolated DC power switching for pump"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/fire-fighting-robot-step-4.png"
  },
  "quadruped-spider-robot-1": {
    "title": "Step 1: Mechanical Leg Assembly & Zero Calibration",
    "description": "Center all 8 SG90 servos to 90 degrees before fastening horns. Assemble the four 2-joint legs (Hip horizontal yaw, Knee vertical pitch).",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/quadruped-spider-robot-step-1.png"
  },
  "quadruped-spider-robot-2": {
    "title": "Step 2: PCA9685 & Buck Converter Wiring",
    "description": "Wire PCA9685 to Arduino Nano I2C pins. Adjust LM2596 buck converter to 5.2V and wire to PCA9685 high-current terminal block.",
    "connections": [
      {
        "from": "Arduino Nano Pin A4 (SDA)",
        "to": "PCA9685 SDA",
        "color": "#06b6d4",
        "note": "I2C Serial Data bus"
      },
      {
        "from": "Arduino Nano Pin A5 (SCL)",
        "to": "PCA9685 SCL",
        "color": "#06b6d4",
        "note": "I2C Serial Clock bus"
      },
      {
        "from": "Arduino Nano 5V",
        "to": "PCA9685 VCC",
        "color": "#ef4444",
        "note": "Logic power for PCA9685 chip"
      },
      {
        "from": "Arduino Nano GND",
        "to": "PCA9685 GND",
        "color": "#38bdf8",
        "note": "Logic common ground"
      },
      {
        "from": "Buck Converter Output (5.2V)",
        "to": "PCA9685 V+ Screw Terminal",
        "color": "#10b981",
        "note": "High-current servo power rail"
      },
      {
        "from": "Buck Converter GND",
        "to": "PCA9685 GND Screw Terminal",
        "color": "#38bdf8",
        "note": "High-current servo ground"
      },
      {
        "from": "PCA9685 Channels 0 & 1",
        "to": "Front-Left Leg (Hip & Knee Servos)",
        "color": "#f59e0b",
        "note": "Leg 1 articulation"
      },
      {
        "from": "PCA9685 Channels 2 & 3",
        "to": "Front-Right Leg (Hip & Knee Servos)",
        "color": "#f59e0b",
        "note": "Leg 2 articulation"
      },
      {
        "from": "PCA9685 Channels 4 & 5",
        "to": "Rear-Left Leg (Hip & Knee Servos)",
        "color": "#f59e0b",
        "note": "Leg 3 articulation"
      },
      {
        "from": "PCA9685 Channels 6 & 7",
        "to": "Rear-Right Leg (Hip & Knee Servos)",
        "color": "#f59e0b",
        "note": "Leg 4 articulation"
      }
    ],
    "image": "assets/schematics/quadruped-spider-robot-step-2.png"
  },
  "quadruped-spider-robot-3": {
    "title": "Step 3: Gait Sequencer Firmware Upload",
    "description": "Upload the creeping crawl gait firmware. The algorithm lifts diagonal leg pairs (e.g. Front-Left + Rear-Right), swings them forward, and plants them in a continuous cycle.",
    "connections": [
      {
        "from": "Arduino Nano Pin A4 (SDA)",
        "to": "PCA9685 SDA",
        "color": "#06b6d4",
        "note": "I2C Serial Data bus"
      },
      {
        "from": "Arduino Nano Pin A5 (SCL)",
        "to": "PCA9685 SCL",
        "color": "#06b6d4",
        "note": "I2C Serial Clock bus"
      },
      {
        "from": "Arduino Nano 5V",
        "to": "PCA9685 VCC",
        "color": "#ef4444",
        "note": "Logic power for PCA9685 chip"
      },
      {
        "from": "Arduino Nano GND",
        "to": "PCA9685 GND",
        "color": "#38bdf8",
        "note": "Logic common ground"
      },
      {
        "from": "Buck Converter Output (5.2V)",
        "to": "PCA9685 V+ Screw Terminal",
        "color": "#10b981",
        "note": "High-current servo power rail"
      },
      {
        "from": "Buck Converter GND",
        "to": "PCA9685 GND Screw Terminal",
        "color": "#38bdf8",
        "note": "High-current servo ground"
      },
      {
        "from": "PCA9685 Channels 0 & 1",
        "to": "Front-Left Leg (Hip & Knee Servos)",
        "color": "#f59e0b",
        "note": "Leg 1 articulation"
      },
      {
        "from": "PCA9685 Channels 2 & 3",
        "to": "Front-Right Leg (Hip & Knee Servos)",
        "color": "#f59e0b",
        "note": "Leg 2 articulation"
      },
      {
        "from": "PCA9685 Channels 4 & 5",
        "to": "Rear-Left Leg (Hip & Knee Servos)",
        "color": "#f59e0b",
        "note": "Leg 3 articulation"
      },
      {
        "from": "PCA9685 Channels 6 & 7",
        "to": "Rear-Right Leg (Hip & Knee Servos)",
        "color": "#f59e0b",
        "note": "Leg 4 articulation"
      }
    ],
    "image": "assets/schematics/quadruped-spider-robot-step-3.png"
  },
  "quadruped-spider-robot-4": {
    "title": "Step 4: Terrain Traversal & Dynamic Motion",
    "description": "Test omnidirectional locomotion on carpet and hard floors. Demonstrate forward crawl, backward crawl, smooth in-place rotation, and spider push-ups.",
    "connections": [
      {
        "from": "Arduino Nano Pin A4 (SDA)",
        "to": "PCA9685 SDA",
        "color": "#06b6d4",
        "note": "I2C Serial Data bus"
      },
      {
        "from": "Arduino Nano Pin A5 (SCL)",
        "to": "PCA9685 SCL",
        "color": "#06b6d4",
        "note": "I2C Serial Clock bus"
      },
      {
        "from": "Arduino Nano 5V",
        "to": "PCA9685 VCC",
        "color": "#ef4444",
        "note": "Logic power for PCA9685 chip"
      },
      {
        "from": "Arduino Nano GND",
        "to": "PCA9685 GND",
        "color": "#38bdf8",
        "note": "Logic common ground"
      },
      {
        "from": "Buck Converter Output (5.2V)",
        "to": "PCA9685 V+ Screw Terminal",
        "color": "#10b981",
        "note": "High-current servo power rail"
      },
      {
        "from": "Buck Converter GND",
        "to": "PCA9685 GND Screw Terminal",
        "color": "#38bdf8",
        "note": "High-current servo ground"
      },
      {
        "from": "PCA9685 Channels 0 & 1",
        "to": "Front-Left Leg (Hip & Knee Servos)",
        "color": "#f59e0b",
        "note": "Leg 1 articulation"
      },
      {
        "from": "PCA9685 Channels 2 & 3",
        "to": "Front-Right Leg (Hip & Knee Servos)",
        "color": "#f59e0b",
        "note": "Leg 2 articulation"
      },
      {
        "from": "PCA9685 Channels 4 & 5",
        "to": "Rear-Left Leg (Hip & Knee Servos)",
        "color": "#f59e0b",
        "note": "Leg 3 articulation"
      },
      {
        "from": "PCA9685 Channels 6 & 7",
        "to": "Rear-Right Leg (Hip & Knee Servos)",
        "color": "#f59e0b",
        "note": "Leg 4 articulation"
      }
    ],
    "image": "assets/schematics/quadruped-spider-robot-step-4.png"
  },
  "pick-and-place-robot-1": {
    "title": "Step 1: Arm Workcell Geometry & Base Anchoring",
    "description": "Secure the robotic arm base firmly onto a heavy wooden or acrylic workbench platform. Mount the pickup zone tray and drop zone bin at fixed coordinates.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/pick-and-place-robot-step-1.png"
  },
  "pick-and-place-robot-2": {
    "title": "Step 2: PCA9685 Driver & Sensor Integration",
    "description": "Connect the PCA9685 driver to Arduino Uno A4/A5. Wire external 5V 4A DC power supply to the screw terminal block and install IR sensor on pin D2.",
    "connections": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "PCA9685 SDA",
        "color": "#06b6d4",
        "note": "I2C Serial Data bus"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "PCA9685 SCL",
        "color": "#06b6d4",
        "note": "I2C Serial Clock bus"
      },
      {
        "from": "Arduino Pin D2 (Interrupt)",
        "to": "IR Proximity Sensor Out",
        "color": "#06b6d4",
        "note": "Workpiece arrival trigger (Active LOW)"
      },
      {
        "from": "Arduino Pin D3",
        "to": "Cycle Start Pushbutton",
        "color": "#38bdf8",
        "note": "Manual cycle trigger (Internal PULLUP)"
      },
      {
        "from": "PCA9685 Ch 0",
        "to": "Base Servo (MG996R)",
        "color": "#f59e0b",
        "note": "Horizontal rotation across pick & drop bins"
      },
      {
        "from": "PCA9685 Ch 1",
        "to": "Shoulder Servo (MG996R)",
        "color": "#f59e0b",
        "note": "Primary boom arm elevation"
      },
      {
        "from": "PCA9685 Ch 2",
        "to": "Elbow Servo (SG90)",
        "color": "#f59e0b",
        "note": "Secondary forearm reach extension"
      },
      {
        "from": "PCA9685 Ch 3",
        "to": "Gripper Claw Servo (SG90)",
        "color": "#f59e0b",
        "note": "Mechanical part grasping and release"
      }
    ],
    "image": "assets/schematics/pick-and-place-robot-step-2.png"
  },
  "pick-and-place-robot-3": {
    "title": "Step 3: Trajectory Smoothing & Sequence Firmware",
    "description": "Flash the automated workcell state machine. The code features interpolated cosine motion profiles to pick parts smoothly without jarring or dropping.",
    "connections": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "PCA9685 SDA",
        "color": "#06b6d4",
        "note": "I2C Serial Data bus"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "PCA9685 SCL",
        "color": "#06b6d4",
        "note": "I2C Serial Clock bus"
      },
      {
        "from": "Arduino Pin D2 (Interrupt)",
        "to": "IR Proximity Sensor Out",
        "color": "#06b6d4",
        "note": "Workpiece arrival trigger (Active LOW)"
      },
      {
        "from": "Arduino Pin D3",
        "to": "Cycle Start Pushbutton",
        "color": "#38bdf8",
        "note": "Manual cycle trigger (Internal PULLUP)"
      },
      {
        "from": "PCA9685 Ch 0",
        "to": "Base Servo (MG996R)",
        "color": "#f59e0b",
        "note": "Horizontal rotation across pick & drop bins"
      },
      {
        "from": "PCA9685 Ch 1",
        "to": "Shoulder Servo (MG996R)",
        "color": "#f59e0b",
        "note": "Primary boom arm elevation"
      },
      {
        "from": "PCA9685 Ch 2",
        "to": "Elbow Servo (SG90)",
        "color": "#f59e0b",
        "note": "Secondary forearm reach extension"
      },
      {
        "from": "PCA9685 Ch 3",
        "to": "Gripper Claw Servo (SG90)",
        "color": "#f59e0b",
        "note": "Mechanical part grasping and release"
      }
    ],
    "image": "assets/schematics/pick-and-place-robot-step-3.png"
  },
  "pick-and-place-robot-4": {
    "title": "Step 4: Continuous Automated Workcell Cycle",
    "description": "Feed parts one after another into the pickup tray. Verify 100% repeatable automated pickup, transfer, and stacking with zero human intervention.",
    "connections": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "PCA9685 SDA",
        "color": "#06b6d4",
        "note": "I2C Serial Data bus"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "PCA9685 SCL",
        "color": "#06b6d4",
        "note": "I2C Serial Clock bus"
      },
      {
        "from": "Arduino Pin D2 (Interrupt)",
        "to": "IR Proximity Sensor Out",
        "color": "#06b6d4",
        "note": "Workpiece arrival trigger (Active LOW)"
      },
      {
        "from": "Arduino Pin D3",
        "to": "Cycle Start Pushbutton",
        "color": "#38bdf8",
        "note": "Manual cycle trigger (Internal PULLUP)"
      },
      {
        "from": "PCA9685 Ch 0",
        "to": "Base Servo (MG996R)",
        "color": "#f59e0b",
        "note": "Horizontal rotation across pick & drop bins"
      },
      {
        "from": "PCA9685 Ch 1",
        "to": "Shoulder Servo (MG996R)",
        "color": "#f59e0b",
        "note": "Primary boom arm elevation"
      },
      {
        "from": "PCA9685 Ch 2",
        "to": "Elbow Servo (SG90)",
        "color": "#f59e0b",
        "note": "Secondary forearm reach extension"
      },
      {
        "from": "PCA9685 Ch 3",
        "to": "Gripper Claw Servo (SG90)",
        "color": "#f59e0b",
        "note": "Mechanical part grasping and release"
      }
    ],
    "image": "assets/schematics/pick-and-place-robot-step-4.png"
  },
  "metal-detector-robot-1": {
    "title": "Step 1: Inductive Sensor Ground Clearance Bracket",
    "description": "Mount the cylindrical LJ12A3 inductive sensor vertically at the leading front edge of the robot chassis with 3mm to 4mm ground clearance.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/metal-detector-robot-step-1.png"
  },
  "metal-detector-robot-2": {
    "title": "Step 2: Voltage Divider & Power Stage",
    "description": "Power the sensor from the 7.4V battery pack. Use a 10k/4.7k voltage divider so the black signal output stays safely under 5V for Arduino pin D2.",
    "connections": [
      {
        "from": "LJ12A3 Brown (+)",
        "to": "Battery 7.4V (+)",
        "color": "#ef4444",
        "note": "Sensor operating power"
      },
      {
        "from": "LJ12A3 Blue (-)",
        "to": "Battery GND & Arduino GND",
        "color": "#0f172a",
        "note": "Sensor ground return"
      },
      {
        "from": "LJ12A3 Black (Signal)",
        "to": "Voltage Divider (-> Arduino Pin D2)",
        "color": "#0f172a",
        "note": "Metal detected active LOW pulse"
      },
      {
        "from": "Arduino Pin D3",
        "to": "Active Piezo Buzzer (+)",
        "color": "#ef4444",
        "note": "Acoustic treasure alert tone"
      },
      {
        "from": "Arduino Pin D4",
        "to": "LED Search Beacon (+)",
        "color": "#ef4444",
        "note": "Visual strobe light"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/metal-detector-robot-step-2.png"
  },
  "metal-detector-robot-3": {
    "title": "Step 3: Search Pattern & Alarm Firmware",
    "description": "Upload the lawnmower grid search firmware. When metal is detected, the robot halts, flashes lights, and beeps a distinct celebratory siren.",
    "connections": [
      {
        "from": "LJ12A3 Brown (+)",
        "to": "Battery 7.4V (+)",
        "color": "#ef4444",
        "note": "Sensor operating power"
      },
      {
        "from": "LJ12A3 Blue (-)",
        "to": "Battery GND & Arduino GND",
        "color": "#0f172a",
        "note": "Sensor ground return"
      },
      {
        "from": "LJ12A3 Black (Signal)",
        "to": "Voltage Divider (-> Arduino Pin D2)",
        "color": "#0f172a",
        "note": "Metal detected active LOW pulse"
      },
      {
        "from": "Arduino Pin D3",
        "to": "Active Piezo Buzzer (+)",
        "color": "#ef4444",
        "note": "Acoustic treasure alert tone"
      },
      {
        "from": "Arduino Pin D4",
        "to": "LED Search Beacon (+)",
        "color": "#ef4444",
        "note": "Visual strobe light"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/metal-detector-robot-step-3.png"
  },
  "metal-detector-robot-4": {
    "title": "Step 4: Field Treasure Hunt Testing",
    "description": "Bury a metal coin or key under a thin layer of sand or paper. Turn on the rover and watch it methodically scan and locate the hidden metal.",
    "connections": [
      {
        "from": "LJ12A3 Brown (+)",
        "to": "Battery 7.4V (+)",
        "color": "#ef4444",
        "note": "Sensor operating power"
      },
      {
        "from": "LJ12A3 Blue (-)",
        "to": "Battery GND & Arduino GND",
        "color": "#0f172a",
        "note": "Sensor ground return"
      },
      {
        "from": "LJ12A3 Black (Signal)",
        "to": "Voltage Divider (-> Arduino Pin D2)",
        "color": "#0f172a",
        "note": "Metal detected active LOW pulse"
      },
      {
        "from": "Arduino Pin D3",
        "to": "Active Piezo Buzzer (+)",
        "color": "#ef4444",
        "note": "Acoustic treasure alert tone"
      },
      {
        "from": "Arduino Pin D4",
        "to": "LED Search Beacon (+)",
        "color": "#ef4444",
        "note": "Visual strobe light"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/metal-detector-robot-step-4.png"
  },
  "garbage-cleaning-robot-1": {
    "title": "Step 1: Sweeper Brushes & Intake Chute Assembly",
    "description": "Mount the counter-rotating circular sweeper brushes at the front corners underneath the chassis. Channel bristles inward toward a central collection slot.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/garbage-cleaning-robot-step-1.png"
  },
  "garbage-cleaning-robot-2": {
    "title": "Step 2: Centrifugal Blower Vacuum Integration",
    "description": "Mount the 12V centrifugal blower fan directly behind the dust bin. Wire the fan through the 5V relay powered by the 11.1V battery pack.",
    "connections": [
      {
        "from": "Arduino Pin D4",
        "to": "Relay Module IN",
        "color": "#10b981",
        "note": "Vacuum blower fan activation (Active LOW)"
      },
      {
        "from": "Arduino Pin D2",
        "to": "HC-SR04 Trig",
        "color": "#10b981",
        "note": "Sonar trigger pulse"
      },
      {
        "from": "Arduino Pin D3",
        "to": "HC-SR04 Echo",
        "color": "#06b6d4",
        "note": "Sonar echo return pulse"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "Arduino Pin D11",
        "to": "L298N Auxiliary / Sweeper Motor",
        "color": "#10b981",
        "note": "Engages counter-rotating sweeper brushes"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/garbage-cleaning-robot-step-2.png"
  },
  "garbage-cleaning-robot-3": {
    "title": "Step 3: Floor Coverage Navigation Firmware",
    "description": "Upload the room coverage firmware. The robot wanders in straight lines, turns 135\\u00b0 upon detecting walls (< 20cm), and systematically covers the room.",
    "connections": [
      {
        "from": "Arduino Pin D4",
        "to": "Relay Module IN",
        "color": "#10b981",
        "note": "Vacuum blower fan activation (Active LOW)"
      },
      {
        "from": "Arduino Pin D2",
        "to": "HC-SR04 Trig",
        "color": "#10b981",
        "note": "Sonar trigger pulse"
      },
      {
        "from": "Arduino Pin D3",
        "to": "HC-SR04 Echo",
        "color": "#06b6d4",
        "note": "Sonar echo return pulse"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "Arduino Pin D11",
        "to": "L298N Auxiliary / Sweeper Motor",
        "color": "#10b981",
        "note": "Engages counter-rotating sweeper brushes"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/garbage-cleaning-robot-step-3.png"
  },
  "garbage-cleaning-robot-4": {
    "title": "Step 4: Live Room Cleaning Demonstration",
    "description": "Scatter a handful of dry rice or bread crumbs on a hard floor. Turn on the cleaning robot and observe systematic sweeping, suction, and debris trapping.",
    "connections": [
      {
        "from": "Arduino Pin D4",
        "to": "Relay Module IN",
        "color": "#10b981",
        "note": "Vacuum blower fan activation (Active LOW)"
      },
      {
        "from": "Arduino Pin D2",
        "to": "HC-SR04 Trig",
        "color": "#10b981",
        "note": "Sonar trigger pulse"
      },
      {
        "from": "Arduino Pin D3",
        "to": "HC-SR04 Echo",
        "color": "#06b6d4",
        "note": "Sonar echo return pulse"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "Arduino Pin D11",
        "to": "L298N Auxiliary / Sweeper Motor",
        "color": "#10b981",
        "note": "Engages counter-rotating sweeper brushes"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/garbage-cleaning-robot-step-4.png"
  },
  "wireless-controlled-tank-1": {
    "title": "Step 1: Tracked Chassis & Suspension Assembly",
    "description": "Assemble the tank frame, dual gearmotors, drive sprockets, and tension the rubber tracks. Ensure the tracks run true without jumping off teeth.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/wireless-controlled-tank-step-1.png"
  },
  "wireless-controlled-tank-2": {
    "title": "Step 2: Handheld RF Transmitter Build",
    "description": "Construct the handheld remote with the Arduino Nano, dual-axis joystick, and nRF24L01 transceiver on a small perfboard.",
    "connections": [
      {
        "from": "Handheld Nano A0",
        "to": "Joystick X-Axis",
        "color": "#8b5cf6",
        "note": "Steering input (Left/Right)"
      },
      {
        "from": "Handheld Nano A1",
        "to": "Joystick Y-Axis",
        "color": "#8b5cf6",
        "note": "Throttle input (Forward/Reverse)"
      },
      {
        "from": "Handheld Nano D9/D10",
        "to": "Transmitter nRF24 CE/CSN",
        "color": "#8b5cf6",
        "note": "SPI RF enable lines"
      },
      {
        "from": "Tank Uno D9/D10",
        "to": "Receiver nRF24 CE/CSN",
        "color": "#8b5cf6",
        "note": "SPI RF enable lines"
      },
      {
        "from": "Tank Uno D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left track throttle PWM"
      },
      {
        "from": "Tank Uno D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left track forward logic"
      },
      {
        "from": "Tank Uno D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left track reverse logic"
      },
      {
        "from": "Tank Uno D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right track reverse logic"
      },
      {
        "from": "Tank Uno D4",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right track forward logic"
      },
      {
        "from": "Tank Uno D3 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right track throttle PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/wireless-controlled-tank-step-2.png"
  },
  "wireless-controlled-tank-3": {
    "title": "Step 3: Tank Mixer & Teleoperation Firmware",
    "description": "Upload the differential skid-steer mixer algorithm. The code combines Throttle (Y) and Steering (X) into Left and Right track speeds for intuitive one-thumb driving.",
    "connections": [
      {
        "from": "Handheld Nano A0",
        "to": "Joystick X-Axis",
        "color": "#8b5cf6",
        "note": "Steering input (Left/Right)"
      },
      {
        "from": "Handheld Nano A1",
        "to": "Joystick Y-Axis",
        "color": "#8b5cf6",
        "note": "Throttle input (Forward/Reverse)"
      },
      {
        "from": "Handheld Nano D9/D10",
        "to": "Transmitter nRF24 CE/CSN",
        "color": "#8b5cf6",
        "note": "SPI RF enable lines"
      },
      {
        "from": "Tank Uno D9/D10",
        "to": "Receiver nRF24 CE/CSN",
        "color": "#8b5cf6",
        "note": "SPI RF enable lines"
      },
      {
        "from": "Tank Uno D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left track throttle PWM"
      },
      {
        "from": "Tank Uno D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left track forward logic"
      },
      {
        "from": "Tank Uno D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left track reverse logic"
      },
      {
        "from": "Tank Uno D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right track reverse logic"
      },
      {
        "from": "Tank Uno D4",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right track forward logic"
      },
      {
        "from": "Tank Uno D3 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right track throttle PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/wireless-controlled-tank-step-3.png"
  },
  "wireless-controlled-tank-4": {
    "title": "Step 4: Off-Road Terrain Traversal Demonstration",
    "description": "Take the tank outside onto grass, gravel, and incline ramps. Test climbing capability, high-speed straight runs, and snappy in-place tank pivots.",
    "connections": [
      {
        "from": "Handheld Nano A0",
        "to": "Joystick X-Axis",
        "color": "#8b5cf6",
        "note": "Steering input (Left/Right)"
      },
      {
        "from": "Handheld Nano A1",
        "to": "Joystick Y-Axis",
        "color": "#8b5cf6",
        "note": "Throttle input (Forward/Reverse)"
      },
      {
        "from": "Handheld Nano D9/D10",
        "to": "Transmitter nRF24 CE/CSN",
        "color": "#8b5cf6",
        "note": "SPI RF enable lines"
      },
      {
        "from": "Tank Uno D9/D10",
        "to": "Receiver nRF24 CE/CSN",
        "color": "#8b5cf6",
        "note": "SPI RF enable lines"
      },
      {
        "from": "Tank Uno D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left track throttle PWM"
      },
      {
        "from": "Tank Uno D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left track forward logic"
      },
      {
        "from": "Tank Uno D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left track reverse logic"
      },
      {
        "from": "Tank Uno D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right track reverse logic"
      },
      {
        "from": "Tank Uno D4",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right track forward logic"
      },
      {
        "from": "Tank Uno D3 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right track throttle PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/wireless-controlled-tank-step-4.png"
  },
  "camera-pan-tilt-tracker-1": {
    "title": "Step 1: Pan-Tilt Gimbal Mechanical Build",
    "description": "Assemble the bottom horizontal pan base bracket and vertical tilt cradle. Center both servos to 90 degrees before attaching the horn screws.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/camera-pan-tilt-tracker-step-1.png"
  },
  "camera-pan-tilt-tracker-2": {
    "title": "Step 2: Power Rail & Joystick Wiring",
    "description": "Wire the joystick to Arduino pins A0, A1, and D2. Connect external 5V power to the servos with a 1000\\u00b5F buffer capacitor.",
    "connections": [
      {
        "from": "Arduino Pin D9 (PWM)",
        "to": "Pan Servo Signal (Orange/White)",
        "color": "#f59e0b",
        "note": "Horizontal yaw rotation (0-180\u00b0)"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "Tilt Servo Signal (Orange/White)",
        "color": "#f59e0b",
        "note": "Vertical pitch elevation (20-160\u00b0)"
      },
      {
        "from": "Joystick VRX",
        "to": "Arduino Pin A0",
        "color": "#f59e0b",
        "note": "Pan joystick analog voltage (0-1023)"
      },
      {
        "from": "Joystick VRY",
        "to": "Arduino Pin A1",
        "color": "#f59e0b",
        "note": "Tilt joystick analog voltage (0-1023)"
      },
      {
        "from": "Joystick SW",
        "to": "Arduino Pin D2 (INPUT_PULLUP)",
        "color": "#06b6d4",
        "note": "Center click: reset turret to 90\u00b0/90\u00b0"
      },
      {
        "from": "External 5V (+)",
        "to": "Servo Red (+) Wires",
        "color": "#ef4444",
        "note": "Dedicated high-current servo rail"
      },
      {
        "from": "External GND (-)",
        "to": "Servo Brown (-) & Arduino GND",
        "color": "#0f172a",
        "note": "Common ground reference"
      }
    ],
    "image": "assets/schematics/camera-pan-tilt-tracker-step-2.png"
  },
  "camera-pan-tilt-tracker-3": {
    "title": "Step 3: Smooth Velocity Easing Firmware",
    "description": "Upload the rate-controlled velocity gimbal firmware. Deflecting the joystick pans the camera at a proportional speed; releasing the stick holds the camera steady.",
    "connections": [
      {
        "from": "Arduino Pin D9 (PWM)",
        "to": "Pan Servo Signal (Orange/White)",
        "color": "#f59e0b",
        "note": "Horizontal yaw rotation (0-180\u00b0)"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "Tilt Servo Signal (Orange/White)",
        "color": "#f59e0b",
        "note": "Vertical pitch elevation (20-160\u00b0)"
      },
      {
        "from": "Joystick VRX",
        "to": "Arduino Pin A0",
        "color": "#f59e0b",
        "note": "Pan joystick analog voltage (0-1023)"
      },
      {
        "from": "Joystick VRY",
        "to": "Arduino Pin A1",
        "color": "#f59e0b",
        "note": "Tilt joystick analog voltage (0-1023)"
      },
      {
        "from": "Joystick SW",
        "to": "Arduino Pin D2 (INPUT_PULLUP)",
        "color": "#06b6d4",
        "note": "Center click: reset turret to 90\u00b0/90\u00b0"
      },
      {
        "from": "External 5V (+)",
        "to": "Servo Red (+) Wires",
        "color": "#ef4444",
        "note": "Dedicated high-current servo rail"
      },
      {
        "from": "External GND (-)",
        "to": "Servo Brown (-) & Arduino GND",
        "color": "#0f172a",
        "note": "Common ground reference"
      }
    ],
    "image": "assets/schematics/camera-pan-tilt-tracker-step-3.png"
  },
  "camera-pan-tilt-tracker-4": {
    "title": "Step 4: Camera Tracking Demonstration",
    "description": "Mount a lightweight USB webcam or laser pointer onto the top plate. Test smooth cinematography tracking across a room.",
    "connections": [
      {
        "from": "Arduino Pin D9 (PWM)",
        "to": "Pan Servo Signal (Orange/White)",
        "color": "#f59e0b",
        "note": "Horizontal yaw rotation (0-180\u00b0)"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "Tilt Servo Signal (Orange/White)",
        "color": "#f59e0b",
        "note": "Vertical pitch elevation (20-160\u00b0)"
      },
      {
        "from": "Joystick VRX",
        "to": "Arduino Pin A0",
        "color": "#f59e0b",
        "note": "Pan joystick analog voltage (0-1023)"
      },
      {
        "from": "Joystick VRY",
        "to": "Arduino Pin A1",
        "color": "#f59e0b",
        "note": "Tilt joystick analog voltage (0-1023)"
      },
      {
        "from": "Joystick SW",
        "to": "Arduino Pin D2 (INPUT_PULLUP)",
        "color": "#06b6d4",
        "note": "Center click: reset turret to 90\u00b0/90\u00b0"
      },
      {
        "from": "External 5V (+)",
        "to": "Servo Red (+) Wires",
        "color": "#ef4444",
        "note": "Dedicated high-current servo rail"
      },
      {
        "from": "External GND (-)",
        "to": "Servo Brown (-) & Arduino GND",
        "color": "#0f172a",
        "note": "Common ground reference"
      }
    ],
    "image": "assets/schematics/camera-pan-tilt-tracker-step-4.png"
  },
  "solar-tracking-robot-panel-1": {
    "title": "Step 1: Quad-Quadrant Optical Shadow Baffle Assembly",
    "description": "Assemble a 4-quadrant cross baffle. Place one LDR into each quadrant: Top-Left (TL), Top-Right (TR), Bottom-Left (BL), Bottom-Right (BR).",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/solar-tracking-robot-panel-step-1.png"
  },
  "solar-tracking-robot-panel-2": {
    "title": "Step 2: Dual-Axis Pan-Tilt Frame Integration",
    "description": "Mount the horizontal azimuth servo to the base plate and vertical elevation servo to the cradle. Center both servos to 90\\u00b0 before attaching the solar panel.",
    "connections": [
      {
        "from": "Top-Left LDR Divider",
        "to": "Arduino Pin A0",
        "color": "#8b5cf6",
        "note": "Top-Left irradiance reading"
      },
      {
        "from": "Top-Right LDR Divider",
        "to": "Arduino Pin A1",
        "color": "#8b5cf6",
        "note": "Top-Right irradiance reading"
      },
      {
        "from": "Bottom-Left LDR Divider",
        "to": "Arduino Pin A2",
        "color": "#8b5cf6",
        "note": "Bottom-Left irradiance reading"
      },
      {
        "from": "Bottom-Right LDR Divider",
        "to": "Arduino Pin A3",
        "color": "#8b5cf6",
        "note": "Bottom-Right irradiance reading"
      },
      {
        "from": "Arduino Pin D9 (PWM)",
        "to": "Horizontal Azimuth Servo Signal",
        "color": "#f59e0b",
        "note": "East-West rotation (0-180\u00b0)"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "Vertical Elevation Servo Signal",
        "color": "#f59e0b",
        "note": "Horizon-Zenith tilt (20-160\u00b0)"
      },
      {
        "from": "Solar Panel (+)",
        "to": "Arduino Pin A4 (via 10k divider)",
        "color": "#ef4444",
        "note": "Measures generated solar voltage output"
      }
    ],
    "image": "assets/schematics/solar-tracking-robot-panel-step-2.png"
  },
  "solar-tracking-robot-panel-3": {
    "title": "Step 3: Sun-Seeking Differential Algorithm Firmware",
    "description": "Upload the solar tracking differential algorithm. The code computes (Top vs Bottom) for elevation and (Left vs Right) for azimuth, nudging servos until shadows balance.",
    "connections": [
      {
        "from": "Top-Left LDR Divider",
        "to": "Arduino Pin A0",
        "color": "#8b5cf6",
        "note": "Top-Left irradiance reading"
      },
      {
        "from": "Top-Right LDR Divider",
        "to": "Arduino Pin A1",
        "color": "#8b5cf6",
        "note": "Top-Right irradiance reading"
      },
      {
        "from": "Bottom-Left LDR Divider",
        "to": "Arduino Pin A2",
        "color": "#8b5cf6",
        "note": "Bottom-Left irradiance reading"
      },
      {
        "from": "Bottom-Right LDR Divider",
        "to": "Arduino Pin A3",
        "color": "#8b5cf6",
        "note": "Bottom-Right irradiance reading"
      },
      {
        "from": "Arduino Pin D9 (PWM)",
        "to": "Horizontal Azimuth Servo Signal",
        "color": "#f59e0b",
        "note": "East-West rotation (0-180\u00b0)"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "Vertical Elevation Servo Signal",
        "color": "#f59e0b",
        "note": "Horizon-Zenith tilt (20-160\u00b0)"
      },
      {
        "from": "Solar Panel (+)",
        "to": "Arduino Pin A4 (via 10k divider)",
        "color": "#ef4444",
        "note": "Measures generated solar voltage output"
      }
    ],
    "image": "assets/schematics/solar-tracking-robot-panel-step-3.png"
  },
  "solar-tracking-robot-panel-4": {
    "title": "Step 4: Outdoor Solar Irradiance Harvest Testing",
    "description": "Place the solar tracker outside in open sunlight. Compare generated voltage and power output against a static non-moving panel.",
    "connections": [
      {
        "from": "Top-Left LDR Divider",
        "to": "Arduino Pin A0",
        "color": "#8b5cf6",
        "note": "Top-Left irradiance reading"
      },
      {
        "from": "Top-Right LDR Divider",
        "to": "Arduino Pin A1",
        "color": "#8b5cf6",
        "note": "Top-Right irradiance reading"
      },
      {
        "from": "Bottom-Left LDR Divider",
        "to": "Arduino Pin A2",
        "color": "#8b5cf6",
        "note": "Bottom-Left irradiance reading"
      },
      {
        "from": "Bottom-Right LDR Divider",
        "to": "Arduino Pin A3",
        "color": "#8b5cf6",
        "note": "Bottom-Right irradiance reading"
      },
      {
        "from": "Arduino Pin D9 (PWM)",
        "to": "Horizontal Azimuth Servo Signal",
        "color": "#f59e0b",
        "note": "East-West rotation (0-180\u00b0)"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "Vertical Elevation Servo Signal",
        "color": "#f59e0b",
        "note": "Horizon-Zenith tilt (20-160\u00b0)"
      },
      {
        "from": "Solar Panel (+)",
        "to": "Arduino Pin A4 (via 10k divider)",
        "color": "#ef4444",
        "note": "Measures generated solar voltage output"
      }
    ],
    "image": "assets/schematics/solar-tracking-robot-panel-step-4.png"
  },
  "self-balancing-robot-1": {
    "title": "Step 1: Upright Chassis Assembly & Mass Balancing",
    "description": "Construct the vertical two-tier chassis. Mount the two geared motors at the lowest tier and place the heavy 3S LiPo battery on the upper tier to raise the center of mass.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/self-balancing-robot-step-1.png"
  },
  "self-balancing-robot-2": {
    "title": "Step 2: Sensor Calibration & Pitch Filtering",
    "description": "Upload the MPU6050 IMU calibration sketch. Read accelerometer tilt and gyroscope angular velocity, combining them through a 98/2 Complementary Filter.",
    "connections": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "MPU6050 SDA",
        "color": "#06b6d4",
        "note": "I2C Serial Data bus"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "MPU6050 SCL",
        "color": "#06b6d4",
        "note": "I2C Serial Clock bus"
      },
      {
        "from": "Arduino Pin D2 (INT0)",
        "to": "MPU6050 INT",
        "color": "#8b5cf6",
        "note": "Data-Ready hardware interrupt (100Hz loop sync)"
      },
      {
        "from": "Arduino Pin D6 (PWM)",
        "to": "TB6612 PWMA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D7",
        "to": "TB6612 AIN1",
        "color": "#10b981",
        "note": "Left motor direction logic 1"
      },
      {
        "from": "Arduino Pin D8",
        "to": "TB6612 AIN2",
        "color": "#10b981",
        "note": "Left motor direction logic 2"
      },
      {
        "from": "Arduino Pin D9 (PWM)",
        "to": "TB6612 PWMB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "Arduino Pin D10",
        "to": "TB6612 BIN1",
        "color": "#10b981",
        "note": "Right motor direction logic 1"
      },
      {
        "from": "Arduino Pin D11",
        "to": "TB6612 BIN2",
        "color": "#10b981",
        "note": "Right motor direction logic 2"
      },
      {
        "from": "Arduino Pin D12",
        "to": "TB6612 STBY",
        "color": "#8b5cf6",
        "note": "Driver Standby Enable (HIGH = active)"
      },
      {
        "from": "TB6612 AO1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 AO2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return line"
      },
      {
        "from": "TB6612 BO1 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 BO2 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return line"
      }
    ],
    "image": "assets/schematics/self-balancing-robot-step-2.png"
  },
  "self-balancing-robot-3": {
    "title": "Step 3: PID Controller Loop Tuning",
    "description": "Flash the 100Hz PID control algorithm. Tune Proportional (Kp), Derivative (Kd), and Integral (Ki) gains systematically to achieve stiff, oscillation-free balance.",
    "connections": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "MPU6050 SDA",
        "color": "#06b6d4",
        "note": "I2C Serial Data bus"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "MPU6050 SCL",
        "color": "#06b6d4",
        "note": "I2C Serial Clock bus"
      },
      {
        "from": "Arduino Pin D2 (INT0)",
        "to": "MPU6050 INT",
        "color": "#8b5cf6",
        "note": "Data-Ready hardware interrupt (100Hz loop sync)"
      },
      {
        "from": "Arduino Pin D6 (PWM)",
        "to": "TB6612 PWMA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D7",
        "to": "TB6612 AIN1",
        "color": "#10b981",
        "note": "Left motor direction logic 1"
      },
      {
        "from": "Arduino Pin D8",
        "to": "TB6612 AIN2",
        "color": "#10b981",
        "note": "Left motor direction logic 2"
      },
      {
        "from": "Arduino Pin D9 (PWM)",
        "to": "TB6612 PWMB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "Arduino Pin D10",
        "to": "TB6612 BIN1",
        "color": "#10b981",
        "note": "Right motor direction logic 1"
      },
      {
        "from": "Arduino Pin D11",
        "to": "TB6612 BIN2",
        "color": "#10b981",
        "note": "Right motor direction logic 2"
      },
      {
        "from": "Arduino Pin D12",
        "to": "TB6612 STBY",
        "color": "#8b5cf6",
        "note": "Driver Standby Enable (HIGH = active)"
      },
      {
        "from": "TB6612 AO1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 AO2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return line"
      },
      {
        "from": "TB6612 BO1 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 BO2 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return line"
      }
    ],
    "image": "assets/schematics/self-balancing-robot-step-3.png"
  },
  "self-balancing-robot-4": {
    "title": "Step 4: Disturbance Rejection & Push Recovery Demonstration",
    "description": "Place the self-balancing robot on the floor and let go. Push it gently with your finger and observe it recover its balance automatically.",
    "connections": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "MPU6050 SDA",
        "color": "#06b6d4",
        "note": "I2C Serial Data bus"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "MPU6050 SCL",
        "color": "#06b6d4",
        "note": "I2C Serial Clock bus"
      },
      {
        "from": "Arduino Pin D2 (INT0)",
        "to": "MPU6050 INT",
        "color": "#8b5cf6",
        "note": "Data-Ready hardware interrupt (100Hz loop sync)"
      },
      {
        "from": "Arduino Pin D6 (PWM)",
        "to": "TB6612 PWMA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D7",
        "to": "TB6612 AIN1",
        "color": "#10b981",
        "note": "Left motor direction logic 1"
      },
      {
        "from": "Arduino Pin D8",
        "to": "TB6612 AIN2",
        "color": "#10b981",
        "note": "Left motor direction logic 2"
      },
      {
        "from": "Arduino Pin D9 (PWM)",
        "to": "TB6612 PWMB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "Arduino Pin D10",
        "to": "TB6612 BIN1",
        "color": "#10b981",
        "note": "Right motor direction logic 1"
      },
      {
        "from": "Arduino Pin D11",
        "to": "TB6612 BIN2",
        "color": "#10b981",
        "note": "Right motor direction logic 2"
      },
      {
        "from": "Arduino Pin D12",
        "to": "TB6612 STBY",
        "color": "#8b5cf6",
        "note": "Driver Standby Enable (HIGH = active)"
      },
      {
        "from": "TB6612 AO1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 AO2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return line"
      },
      {
        "from": "TB6612 BO1 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 BO2 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return line"
      }
    ],
    "image": "assets/schematics/self-balancing-robot-step-4.png"
  },
  "pid-line-follower-robot-1": {
    "title": "Step 1: Low-Center-of-Gravity Chassis & High-Speed Gearmotors",
    "description": "Assemble your lightweight chassis frame. Mount the two N20 600RPM micro metal gearmotors into aluminum mounting brackets. Secure high-grip silicone racing tires. Position the battery pack as low as possible between the wheels to prevent roll-over torque when navigating sharp 90\\u00b0 bends at speed.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/pid-line-follower-robot-step-1.png"
  },
  "pid-line-follower-robot-2": {
    "title": "Step 2: Sensor Array Geometry & Height Calibration",
    "description": "Mount the 5-channel TCRT5000 IR sensor array at the very front tip of the chassis. Ground clearance is critical: set it strictly between 3mm and 5mm above the track surface. If mounted higher than 6mm, ambient room light bleeds in; if lower than 2mm, the sensor board will drag on track seams.",
    "connections": [
      {
        "from": "IR Sensor 1 (Far Left)",
        "to": "Arduino Analog Pin A0",
        "color": "#f59e0b",
        "note": "Line detection position weight: -2"
      },
      {
        "from": "IR Sensor 2 (Mid Left)",
        "to": "Arduino Analog Pin A1",
        "color": "#f59e0b",
        "note": "Line detection position weight: -1"
      },
      {
        "from": "IR Sensor 3 (Center)",
        "to": "Arduino Analog Pin A2",
        "color": "#f59e0b",
        "note": "Line detection position weight: 0 (Target)"
      },
      {
        "from": "IR Sensor 4 (Mid Right)",
        "to": "Arduino Analog Pin A3",
        "color": "#f59e0b",
        "note": "Line detection position weight: +1"
      },
      {
        "from": "IR Sensor 5 (Far Right)",
        "to": "Arduino Analog Pin A4",
        "color": "#f59e0b",
        "note": "Line detection position weight: +2"
      },
      {
        "from": "Arduino Pin D3",
        "to": "TB6612 PWMA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D4",
        "to": "TB6612 AIN1",
        "color": "#10b981",
        "note": "Left motor phase 1"
      },
      {
        "from": "Arduino Pin D5",
        "to": "TB6612 AIN2",
        "color": "#10b981",
        "note": "Left motor phase 2"
      },
      {
        "from": "Arduino Pin D6",
        "to": "TB6612 BIN1",
        "color": "#10b981",
        "note": "Right motor phase 1"
      },
      {
        "from": "Arduino Pin D7",
        "to": "TB6612 BIN2",
        "color": "#10b981",
        "note": "Right motor phase 2"
      },
      {
        "from": "Arduino Pin D9",
        "to": "TB6612 PWMB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Arduino Pin D8",
        "to": "TB6612 STBY",
        "color": "#8b5cf6",
        "note": "Standby enable (HIGH to run)"
      },
      {
        "from": "TB6612 AO1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 AO2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return line"
      },
      {
        "from": "TB6612 BO1 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 BO2 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return line"
      }
    ],
    "image": "assets/schematics/pid-line-follower-robot-step-2.png"
  },
  "pid-line-follower-robot-3": {
    "title": "Step 3: Wiring TB6612FNG High-Efficiency MOSFET Driver",
    "description": "Wire the TB6612FNG driver module. Unlike the bulky L298N, the TB6612 uses cool MOSFET switches with minimal voltage drop. Connect VM directly to the 7.4V battery positive, VCC to Arduino 5V, and tie all GND pins together. Pull STBY pin HIGH to Arduino D8 to activate the driver.",
    "connections": [
      {
        "from": "IR Sensor 1 (Far Left)",
        "to": "Arduino Analog Pin A0",
        "color": "#f59e0b",
        "note": "Line detection position weight: -2"
      },
      {
        "from": "IR Sensor 2 (Mid Left)",
        "to": "Arduino Analog Pin A1",
        "color": "#f59e0b",
        "note": "Line detection position weight: -1"
      },
      {
        "from": "IR Sensor 3 (Center)",
        "to": "Arduino Analog Pin A2",
        "color": "#f59e0b",
        "note": "Line detection position weight: 0 (Target)"
      },
      {
        "from": "IR Sensor 4 (Mid Right)",
        "to": "Arduino Analog Pin A3",
        "color": "#f59e0b",
        "note": "Line detection position weight: +1"
      },
      {
        "from": "IR Sensor 5 (Far Right)",
        "to": "Arduino Analog Pin A4",
        "color": "#f59e0b",
        "note": "Line detection position weight: +2"
      },
      {
        "from": "Arduino Pin D3",
        "to": "TB6612 PWMA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D4",
        "to": "TB6612 AIN1",
        "color": "#10b981",
        "note": "Left motor phase 1"
      },
      {
        "from": "Arduino Pin D5",
        "to": "TB6612 AIN2",
        "color": "#10b981",
        "note": "Left motor phase 2"
      },
      {
        "from": "Arduino Pin D6",
        "to": "TB6612 BIN1",
        "color": "#10b981",
        "note": "Right motor phase 1"
      },
      {
        "from": "Arduino Pin D7",
        "to": "TB6612 BIN2",
        "color": "#10b981",
        "note": "Right motor phase 2"
      },
      {
        "from": "Arduino Pin D9",
        "to": "TB6612 PWMB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Arduino Pin D8",
        "to": "TB6612 STBY",
        "color": "#8b5cf6",
        "note": "Standby enable (HIGH to run)"
      },
      {
        "from": "TB6612 AO1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 AO2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return line"
      },
      {
        "from": "TB6612 BO1 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 BO2 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return line"
      }
    ],
    "image": "assets/schematics/pid-line-follower-robot-step-3.png"
  },
  "pid-line-follower-robot-4": {
    "title": "Step 4: Automatic Dynamic Sensor Calibration Routine",
    "description": "Never hardcode fixed threshold values like 'if analogRead > 500'. Lighting conditions change in every room! Our firmware runs a 3-second automatic calibration sequence upon power up. Sweep the robot back and forth across the black line during startup so each sensor records its local min (white) and max (black) values.",
    "connections": [
      {
        "from": "IR Sensor 1 (Far Left)",
        "to": "Arduino Analog Pin A0",
        "color": "#f59e0b",
        "note": "Line detection position weight: -2"
      },
      {
        "from": "IR Sensor 2 (Mid Left)",
        "to": "Arduino Analog Pin A1",
        "color": "#f59e0b",
        "note": "Line detection position weight: -1"
      },
      {
        "from": "IR Sensor 3 (Center)",
        "to": "Arduino Analog Pin A2",
        "color": "#f59e0b",
        "note": "Line detection position weight: 0 (Target)"
      },
      {
        "from": "IR Sensor 4 (Mid Right)",
        "to": "Arduino Analog Pin A3",
        "color": "#f59e0b",
        "note": "Line detection position weight: +1"
      },
      {
        "from": "IR Sensor 5 (Far Right)",
        "to": "Arduino Analog Pin A4",
        "color": "#f59e0b",
        "note": "Line detection position weight: +2"
      },
      {
        "from": "Arduino Pin D3",
        "to": "TB6612 PWMA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D4",
        "to": "TB6612 AIN1",
        "color": "#10b981",
        "note": "Left motor phase 1"
      },
      {
        "from": "Arduino Pin D5",
        "to": "TB6612 AIN2",
        "color": "#10b981",
        "note": "Left motor phase 2"
      },
      {
        "from": "Arduino Pin D6",
        "to": "TB6612 BIN1",
        "color": "#10b981",
        "note": "Right motor phase 1"
      },
      {
        "from": "Arduino Pin D7",
        "to": "TB6612 BIN2",
        "color": "#10b981",
        "note": "Right motor phase 2"
      },
      {
        "from": "Arduino Pin D9",
        "to": "TB6612 PWMB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Arduino Pin D8",
        "to": "TB6612 STBY",
        "color": "#8b5cf6",
        "note": "Standby enable (HIGH to run)"
      },
      {
        "from": "TB6612 AO1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 AO2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return line"
      },
      {
        "from": "TB6612 BO1 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 BO2 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return line"
      }
    ],
    "image": "assets/schematics/pid-line-follower-robot-step-4.png"
  },
  "pid-line-follower-robot-5": {
    "title": "Step 5: Understanding the Mathematical PID Control Formula",
    "description": "The weighted centroid algorithm calculates line position from -2000 (far left) to +2000 (far right) with setpoint at 0 (center). Proportional (Kp * error) pushes the robot toward center proportionally to error. Derivative (Kd * rate of change) dampens oscillations, anticipating overshoots. Integral (Ki) eliminates steady-state bias.",
    "connections": [
      {
        "from": "IR Sensor 1 (Far Left)",
        "to": "Arduino Analog Pin A0",
        "color": "#f59e0b",
        "note": "Line detection position weight: -2"
      },
      {
        "from": "IR Sensor 2 (Mid Left)",
        "to": "Arduino Analog Pin A1",
        "color": "#f59e0b",
        "note": "Line detection position weight: -1"
      },
      {
        "from": "IR Sensor 3 (Center)",
        "to": "Arduino Analog Pin A2",
        "color": "#f59e0b",
        "note": "Line detection position weight: 0 (Target)"
      },
      {
        "from": "IR Sensor 4 (Mid Right)",
        "to": "Arduino Analog Pin A3",
        "color": "#f59e0b",
        "note": "Line detection position weight: +1"
      },
      {
        "from": "IR Sensor 5 (Far Right)",
        "to": "Arduino Analog Pin A4",
        "color": "#f59e0b",
        "note": "Line detection position weight: +2"
      },
      {
        "from": "Arduino Pin D3",
        "to": "TB6612 PWMA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D4",
        "to": "TB6612 AIN1",
        "color": "#10b981",
        "note": "Left motor phase 1"
      },
      {
        "from": "Arduino Pin D5",
        "to": "TB6612 AIN2",
        "color": "#10b981",
        "note": "Left motor phase 2"
      },
      {
        "from": "Arduino Pin D6",
        "to": "TB6612 BIN1",
        "color": "#10b981",
        "note": "Right motor phase 1"
      },
      {
        "from": "Arduino Pin D7",
        "to": "TB6612 BIN2",
        "color": "#10b981",
        "note": "Right motor phase 2"
      },
      {
        "from": "Arduino Pin D9",
        "to": "TB6612 PWMB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Arduino Pin D8",
        "to": "TB6612 STBY",
        "color": "#8b5cf6",
        "note": "Standby enable (HIGH to run)"
      },
      {
        "from": "TB6612 AO1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 AO2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return line"
      },
      {
        "from": "TB6612 BO1 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 BO2 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return line"
      }
    ],
    "image": "assets/schematics/pid-line-follower-robot-step-5.png"
  },
  "pid-line-follower-robot-6": {
    "title": "Step 6: Step-by-Step PID Tuning Protocol",
    "description": "Follow this exact tuning order:\\n1. Set Kd = 0, Ki = 0. Gradually increase Kp until the robot tracks the line but wobbles (oscillates).\\n2. Keep that Kp value, now increase Kd in steps of 5 until the wobbling dampens out and tracking becomes razor-smooth.\\n3. Increase BASE_SPEED in steps of 10 until the robot conquers sharp curves at maximum speed.",
    "connections": [
      {
        "from": "IR Sensor 1 (Far Left)",
        "to": "Arduino Analog Pin A0",
        "color": "#f59e0b",
        "note": "Line detection position weight: -2"
      },
      {
        "from": "IR Sensor 2 (Mid Left)",
        "to": "Arduino Analog Pin A1",
        "color": "#f59e0b",
        "note": "Line detection position weight: -1"
      },
      {
        "from": "IR Sensor 3 (Center)",
        "to": "Arduino Analog Pin A2",
        "color": "#f59e0b",
        "note": "Line detection position weight: 0 (Target)"
      },
      {
        "from": "IR Sensor 4 (Mid Right)",
        "to": "Arduino Analog Pin A3",
        "color": "#f59e0b",
        "note": "Line detection position weight: +1"
      },
      {
        "from": "IR Sensor 5 (Far Right)",
        "to": "Arduino Analog Pin A4",
        "color": "#f59e0b",
        "note": "Line detection position weight: +2"
      },
      {
        "from": "Arduino Pin D3",
        "to": "TB6612 PWMA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D4",
        "to": "TB6612 AIN1",
        "color": "#10b981",
        "note": "Left motor phase 1"
      },
      {
        "from": "Arduino Pin D5",
        "to": "TB6612 AIN2",
        "color": "#10b981",
        "note": "Left motor phase 2"
      },
      {
        "from": "Arduino Pin D6",
        "to": "TB6612 BIN1",
        "color": "#10b981",
        "note": "Right motor phase 1"
      },
      {
        "from": "Arduino Pin D7",
        "to": "TB6612 BIN2",
        "color": "#10b981",
        "note": "Right motor phase 2"
      },
      {
        "from": "Arduino Pin D9",
        "to": "TB6612 PWMB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Arduino Pin D8",
        "to": "TB6612 STBY",
        "color": "#8b5cf6",
        "note": "Standby enable (HIGH to run)"
      },
      {
        "from": "TB6612 AO1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 AO2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return line"
      },
      {
        "from": "TB6612 BO1 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 BO2 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return line"
      }
    ],
    "image": "assets/schematics/pid-line-follower-robot-step-6.png"
  },
  "pid-line-follower-robot-7": {
    "title": "Step 7: Handling Sharp 90\\u00b0 Turns & Track Gaps",
    "description": "In competition tracks, 90\\u00b0 right-angle corners and broken line gaps occur. When all 5 sensors read white simultaneously (line lost), the robot checks `lastError` to remember which direction it was turning and maintains a hard pivot until the line is reacquired.",
    "connections": [
      {
        "from": "IR Sensor 1 (Far Left)",
        "to": "Arduino Analog Pin A0",
        "color": "#f59e0b",
        "note": "Line detection position weight: -2"
      },
      {
        "from": "IR Sensor 2 (Mid Left)",
        "to": "Arduino Analog Pin A1",
        "color": "#f59e0b",
        "note": "Line detection position weight: -1"
      },
      {
        "from": "IR Sensor 3 (Center)",
        "to": "Arduino Analog Pin A2",
        "color": "#f59e0b",
        "note": "Line detection position weight: 0 (Target)"
      },
      {
        "from": "IR Sensor 4 (Mid Right)",
        "to": "Arduino Analog Pin A3",
        "color": "#f59e0b",
        "note": "Line detection position weight: +1"
      },
      {
        "from": "IR Sensor 5 (Far Right)",
        "to": "Arduino Analog Pin A4",
        "color": "#f59e0b",
        "note": "Line detection position weight: +2"
      },
      {
        "from": "Arduino Pin D3",
        "to": "TB6612 PWMA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D4",
        "to": "TB6612 AIN1",
        "color": "#10b981",
        "note": "Left motor phase 1"
      },
      {
        "from": "Arduino Pin D5",
        "to": "TB6612 AIN2",
        "color": "#10b981",
        "note": "Left motor phase 2"
      },
      {
        "from": "Arduino Pin D6",
        "to": "TB6612 BIN1",
        "color": "#10b981",
        "note": "Right motor phase 1"
      },
      {
        "from": "Arduino Pin D7",
        "to": "TB6612 BIN2",
        "color": "#10b981",
        "note": "Right motor phase 2"
      },
      {
        "from": "Arduino Pin D9",
        "to": "TB6612 PWMB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "Arduino Pin D8",
        "to": "TB6612 STBY",
        "color": "#8b5cf6",
        "note": "Standby enable (HIGH to run)"
      },
      {
        "from": "TB6612 AO1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 AO2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return line"
      },
      {
        "from": "TB6612 BO1 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 BO2 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return line"
      }
    ],
    "image": "assets/schematics/pid-line-follower-robot-step-7.png"
  },
  "autonomous-mapping-robot-1": {
    "title": "Step 1: Encoder Discs & Turret Assembly",
    "description": "Press the 20-slot optical encoder discs onto the inner motor output shafts. Mount the optical photo-interrupters and the front 180\\u00b0 rangefinder servo turret.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/autonomous-mapping-robot-step-1.png"
  },
  "autonomous-mapping-robot-2": {
    "title": "Step 2: Hardware Interrupt Odometry Wiring",
    "description": "Connect the wheel encoder outputs to hardware interrupt pins (D18 and D19 on Arduino Mega). Wire the L298N motor driver to pins D2-D7.",
    "connections": [
      {
        "from": "Left Wheel Encoder OUT",
        "to": "Mega Pin D18 (INT5)",
        "color": "#8b5cf6",
        "note": "Left wheel tick counter ISR"
      },
      {
        "from": "Right Wheel Encoder OUT",
        "to": "Mega Pin D19 (INT4)",
        "color": "#8b5cf6",
        "note": "Right wheel tick counter ISR"
      },
      {
        "from": "SG90 Pan Servo Signal",
        "to": "Mega Pin D11 (PWM)",
        "color": "#f59e0b",
        "note": "Sweeps rangefinder from 0\u00b0 to 180\u00b0"
      },
      {
        "from": "HC-SR04 Trig",
        "to": "Mega Pin D12",
        "color": "#10b981",
        "note": "Sonar trigger pulse"
      },
      {
        "from": "HC-SR04 Echo",
        "to": "Mega Pin D13",
        "color": "#06b6d4",
        "note": "Sonar echo return pulse"
      },
      {
        "from": "Mega Pin D2 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Mega Pin D3",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Mega Pin D4",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Mega Pin D5",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Mega Pin D6",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Mega Pin D7 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/autonomous-mapping-robot-step-2.png"
  },
  "autonomous-mapping-robot-3": {
    "title": "Step 3: Polar Point-Cloud Telemetry Firmware",
    "description": "Upload the SLAM mapping firmware. The robot sweeps its sensor across 180 degrees, converts polar measurements (Angle, Distance) into Cartesian (X, Y) obstacle points, and streams them over Serial.",
    "connections": [
      {
        "from": "Left Wheel Encoder OUT",
        "to": "Mega Pin D18 (INT5)",
        "color": "#8b5cf6",
        "note": "Left wheel tick counter ISR"
      },
      {
        "from": "Right Wheel Encoder OUT",
        "to": "Mega Pin D19 (INT4)",
        "color": "#8b5cf6",
        "note": "Right wheel tick counter ISR"
      },
      {
        "from": "SG90 Pan Servo Signal",
        "to": "Mega Pin D11 (PWM)",
        "color": "#f59e0b",
        "note": "Sweeps rangefinder from 0\u00b0 to 180\u00b0"
      },
      {
        "from": "HC-SR04 Trig",
        "to": "Mega Pin D12",
        "color": "#10b981",
        "note": "Sonar trigger pulse"
      },
      {
        "from": "HC-SR04 Echo",
        "to": "Mega Pin D13",
        "color": "#06b6d4",
        "note": "Sonar echo return pulse"
      },
      {
        "from": "Mega Pin D2 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Mega Pin D3",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Mega Pin D4",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Mega Pin D5",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Mega Pin D6",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Mega Pin D7 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/autonomous-mapping-robot-step-3.png"
  },
  "autonomous-mapping-robot-4": {
    "title": "Step 4: Autonomous Room Exploration & Map Building",
    "description": "Place the robot in an enclosed room or cardboard arena. Watch it autonomously explore, step forward, rotate, and generate a complete 2D floorplan map.",
    "connections": [
      {
        "from": "Left Wheel Encoder OUT",
        "to": "Mega Pin D18 (INT5)",
        "color": "#8b5cf6",
        "note": "Left wheel tick counter ISR"
      },
      {
        "from": "Right Wheel Encoder OUT",
        "to": "Mega Pin D19 (INT4)",
        "color": "#8b5cf6",
        "note": "Right wheel tick counter ISR"
      },
      {
        "from": "SG90 Pan Servo Signal",
        "to": "Mega Pin D11 (PWM)",
        "color": "#f59e0b",
        "note": "Sweeps rangefinder from 0\u00b0 to 180\u00b0"
      },
      {
        "from": "HC-SR04 Trig",
        "to": "Mega Pin D12",
        "color": "#10b981",
        "note": "Sonar trigger pulse"
      },
      {
        "from": "HC-SR04 Echo",
        "to": "Mega Pin D13",
        "color": "#06b6d4",
        "note": "Sonar echo return pulse"
      },
      {
        "from": "Mega Pin D2 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Mega Pin D3",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Mega Pin D4",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Mega Pin D5",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Mega Pin D6",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Mega Pin D7 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/autonomous-mapping-robot-step-4.png"
  },
  "stair-climbing-robot-1": {
    "title": "Step 1: Tri-Star Wheel Cluster Assembly",
    "description": "Assemble the tri-star triangular wheel spiders. Mount three 60mm rubber wheels on the three equidistant tips (120\\u00b0 apart) using ball bearings and internal spur gears.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/stair-climbing-robot-step-1.png"
  },
  "stair-climbing-robot-2": {
    "title": "Step 2: Chassis Low Center-of-Gravity Stacking",
    "description": "Mount the heavy 3S LiPo battery as far forward and low as possible inside the aluminum frame to prevent the robot from tumbling backward during a 45-degree stair climb.",
    "connections": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "MPU6050 SDA",
        "color": "#06b6d4",
        "note": "I2C pitch angle telemetry"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "MPU6050 SCL",
        "color": "#06b6d4",
        "note": "I2C pitch clock line"
      },
      {
        "from": "Arduino Pin D2",
        "to": "HC-SR04 Trig",
        "color": "#10b981",
        "note": "Stair riser detection trigger"
      },
      {
        "from": "Arduino Pin D3",
        "to": "HC-SR04 Echo",
        "color": "#06b6d4",
        "note": "Stair riser distance measurement"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left climber cluster PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left climber forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left climber reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right climber reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right climber forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right climber cluster PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/stair-climbing-robot-step-2.png"
  },
  "stair-climbing-robot-3": {
    "title": "Step 3: Step Ascent Torque Management Firmware",
    "description": "Upload the adaptive torque climber firmware. When the ultrasonic sensor detects a stair riser and pitch tilts upward (> 15\\u00b0), the controller boosts PWM to 100% to vault the step.",
    "connections": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "MPU6050 SDA",
        "color": "#06b6d4",
        "note": "I2C pitch angle telemetry"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "MPU6050 SCL",
        "color": "#06b6d4",
        "note": "I2C pitch clock line"
      },
      {
        "from": "Arduino Pin D2",
        "to": "HC-SR04 Trig",
        "color": "#10b981",
        "note": "Stair riser detection trigger"
      },
      {
        "from": "Arduino Pin D3",
        "to": "HC-SR04 Echo",
        "color": "#06b6d4",
        "note": "Stair riser distance measurement"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left climber cluster PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left climber forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left climber reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right climber reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right climber forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right climber cluster PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/stair-climbing-robot-step-3.png"
  },
  "stair-climbing-robot-4": {
    "title": "Step 4: Live Staircase & Curb Climbing Demonstration",
    "description": "Drive the robot up to an outdoor curb or 3-step wooden staircase. Observe the tri-stars tumble over the vertical step and pull the rover onto the upper landing.",
    "connections": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "MPU6050 SDA",
        "color": "#06b6d4",
        "note": "I2C pitch angle telemetry"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "MPU6050 SCL",
        "color": "#06b6d4",
        "note": "I2C pitch clock line"
      },
      {
        "from": "Arduino Pin D2",
        "to": "HC-SR04 Trig",
        "color": "#10b981",
        "note": "Stair riser detection trigger"
      },
      {
        "from": "Arduino Pin D3",
        "to": "HC-SR04 Echo",
        "color": "#06b6d4",
        "note": "Stair riser distance measurement"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left climber cluster PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left climber forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left climber reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right climber reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right climber forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right climber cluster PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/stair-climbing-robot-step-4.png"
  },
  "robot-odometry-encoder-1": {
    "title": "Step 1: Encoder Disc Mechanical Alignment",
    "description": "Mount the 20-slot slotted discs onto the rear motor shafts. Fasten the LM393 optical gate sensors so the disc rotates cleanly through the infrared optical gap.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/robot-odometry-encoder-step-1.png"
  },
  "robot-odometry-encoder-2": {
    "title": "Step 2: Hardware Interrupt ISR Wiring",
    "description": "Connect Left Encoder output to Arduino Pin D2 (External Interrupt 0) and Right Encoder output to Pin D3 (External Interrupt 1).",
    "connections": [
      {
        "from": "Left Encoder OUT",
        "to": "Arduino Pin D2 (INT0)",
        "color": "#8b5cf6",
        "note": "Left wheel tick hardware interrupt"
      },
      {
        "from": "Right Encoder OUT",
        "to": "Arduino Pin D3 (INT1)",
        "color": "#8b5cf6",
        "note": "Right wheel tick hardware interrupt"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/robot-odometry-encoder-step-2.png"
  },
  "robot-odometry-encoder-3": {
    "title": "Step 3: Kinematic Pose Estimation Firmware",
    "description": "Upload the differential odometry kinematic firmware. The algorithm computes distance `dLeft` and `dRight`, updates heading `Theta`, and increments `X` and `Y` coordinates.",
    "connections": [
      {
        "from": "Left Encoder OUT",
        "to": "Arduino Pin D2 (INT0)",
        "color": "#8b5cf6",
        "note": "Left wheel tick hardware interrupt"
      },
      {
        "from": "Right Encoder OUT",
        "to": "Arduino Pin D3 (INT1)",
        "color": "#8b5cf6",
        "note": "Right wheel tick hardware interrupt"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/robot-odometry-encoder-step-3.png"
  },
  "robot-odometry-encoder-4": {
    "title": "Step 4: Closed-Loop Geometric Square Traversal",
    "description": "Command the robot to navigate a closed-loop 1x1 meter square trajectory (Drive 1m -> Turn 90\\u00b0 -> Repeat 4x) and stop at its exact starting origin.",
    "connections": [
      {
        "from": "Left Encoder OUT",
        "to": "Arduino Pin D2 (INT0)",
        "color": "#8b5cf6",
        "note": "Left wheel tick hardware interrupt"
      },
      {
        "from": "Right Encoder OUT",
        "to": "Arduino Pin D3 (INT1)",
        "color": "#8b5cf6",
        "note": "Right wheel tick hardware interrupt"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/robot-odometry-encoder-step-4.png"
  },
  "delta-scara-robot-arm-1": {
    "title": "Step 1: Delta Parallel Triangle Frame Assembly",
    "description": "Mount the three NEMA 17 stepper motors symmetrically at 120-degree intervals onto the upper fixed triangular frame. Attach the three upper bicep arms.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/delta-scara-robot-arm-step-1.png"
  },
  "delta-scara-robot-arm-2": {
    "title": "Step 2: A4988 Stepper Driver Current Tuning",
    "description": "Install the A4988 drivers on the shield. Adjust the Vref potentiometer on each driver to 0.6V DC to deliver 0.8A to the stepper coils without overheating.",
    "connections": [
      {
        "from": "Mega Pin D54 (A0)",
        "to": "Driver 1 STEP (Axis A)",
        "color": "#8b5cf6",
        "note": "Motor 1 step pulse generation"
      },
      {
        "from": "Mega Pin D55 (A1)",
        "to": "Driver 1 DIR (Axis A)",
        "color": "#8b5cf6",
        "note": "Motor 1 direction logic"
      },
      {
        "from": "Mega Pin D60 (A6)",
        "to": "Driver 2 STEP (Axis B)",
        "color": "#8b5cf6",
        "note": "Motor 2 step pulse generation"
      },
      {
        "from": "Mega Pin D61 (A7)",
        "to": "Driver 2 DIR (Axis B)",
        "color": "#8b5cf6",
        "note": "Motor 2 direction logic"
      },
      {
        "from": "Mega Pin D46",
        "to": "Driver 3 STEP (Axis C)",
        "color": "#8b5cf6",
        "note": "Motor 3 step pulse generation"
      },
      {
        "from": "Mega Pin D48",
        "to": "Driver 3 DIR (Axis C)",
        "color": "#8b5cf6",
        "note": "Motor 3 direction logic"
      },
      {
        "from": "Mega Pin D38",
        "to": "All Drivers ENABLE",
        "color": "#f59e0b",
        "note": "Active LOW stepper power enable"
      },
      {
        "from": "Mega Pin D10",
        "to": "Electromagnet / Suction Relay",
        "color": "#10b981",
        "note": "End-effector tool activation"
      }
    ],
    "image": "assets/schematics/delta-scara-robot-arm-step-2.png"
  },
  "delta-scara-robot-arm-3": {
    "title": "Step 3: Inverse Kinematics Trigonometry Firmware",
    "description": "Upload the Delta Inverse Kinematics firmware. The sketch converts Cartesian target coordinates (X, Y, Z in mm) into the three motor joint angles (Theta1, Theta2, Theta3).",
    "connections": [
      {
        "from": "Mega Pin D54 (A0)",
        "to": "Driver 1 STEP (Axis A)",
        "color": "#8b5cf6",
        "note": "Motor 1 step pulse generation"
      },
      {
        "from": "Mega Pin D55 (A1)",
        "to": "Driver 1 DIR (Axis A)",
        "color": "#8b5cf6",
        "note": "Motor 1 direction logic"
      },
      {
        "from": "Mega Pin D60 (A6)",
        "to": "Driver 2 STEP (Axis B)",
        "color": "#8b5cf6",
        "note": "Motor 2 step pulse generation"
      },
      {
        "from": "Mega Pin D61 (A7)",
        "to": "Driver 2 DIR (Axis B)",
        "color": "#8b5cf6",
        "note": "Motor 2 direction logic"
      },
      {
        "from": "Mega Pin D46",
        "to": "Driver 3 STEP (Axis C)",
        "color": "#8b5cf6",
        "note": "Motor 3 step pulse generation"
      },
      {
        "from": "Mega Pin D48",
        "to": "Driver 3 DIR (Axis C)",
        "color": "#8b5cf6",
        "note": "Motor 3 direction logic"
      },
      {
        "from": "Mega Pin D38",
        "to": "All Drivers ENABLE",
        "color": "#f59e0b",
        "note": "Active LOW stepper power enable"
      },
      {
        "from": "Mega Pin D10",
        "to": "Electromagnet / Suction Relay",
        "color": "#10b981",
        "note": "End-effector tool activation"
      }
    ],
    "image": "assets/schematics/delta-scara-robot-arm-step-3.png"
  },
  "delta-scara-robot-arm-4": {
    "title": "Step 4: Ultra-High-Speed Sorting Demonstration",
    "description": "Engage high-speed pick-and-place cycling. The Delta robot picks small washers or nuts with its electromagnetic end-effector, achieving over 100 cycles per minute.",
    "connections": [
      {
        "from": "Mega Pin D54 (A0)",
        "to": "Driver 1 STEP (Axis A)",
        "color": "#8b5cf6",
        "note": "Motor 1 step pulse generation"
      },
      {
        "from": "Mega Pin D55 (A1)",
        "to": "Driver 1 DIR (Axis A)",
        "color": "#8b5cf6",
        "note": "Motor 1 direction logic"
      },
      {
        "from": "Mega Pin D60 (A6)",
        "to": "Driver 2 STEP (Axis B)",
        "color": "#8b5cf6",
        "note": "Motor 2 step pulse generation"
      },
      {
        "from": "Mega Pin D61 (A7)",
        "to": "Driver 2 DIR (Axis B)",
        "color": "#8b5cf6",
        "note": "Motor 2 direction logic"
      },
      {
        "from": "Mega Pin D46",
        "to": "Driver 3 STEP (Axis C)",
        "color": "#8b5cf6",
        "note": "Motor 3 step pulse generation"
      },
      {
        "from": "Mega Pin D48",
        "to": "Driver 3 DIR (Axis C)",
        "color": "#8b5cf6",
        "note": "Motor 3 direction logic"
      },
      {
        "from": "Mega Pin D38",
        "to": "All Drivers ENABLE",
        "color": "#f59e0b",
        "note": "Active LOW stepper power enable"
      },
      {
        "from": "Mega Pin D10",
        "to": "Electromagnet / Suction Relay",
        "color": "#10b981",
        "note": "End-effector tool activation"
      }
    ],
    "image": "assets/schematics/delta-scara-robot-arm-step-4.png"
  },
  "drawing-plotter-robot-1": {
    "title": "Step 1: 2020 V-Slot Frame & CoreXY Belt Routing",
    "description": "Construct the rectangular 2020 aluminum extrusion gantry. Assemble the central X-gantry and route the two continuous GT2 belts in the classic CoreXY figure-eight path.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/drawing-plotter-robot-step-1.png"
  },
  "drawing-plotter-robot-2": {
    "title": "Step 2: Pen Lift Mechanism & Driver Current Setup",
    "description": "Mount the SG90 pen lift servo onto the carriage with a linear guide rod. Install A4988 drivers on the CNC shield and adjust Vref to 0.58V.",
    "connections": [
      {
        "from": "CNC Shield X.STEP",
        "to": "Arduino Pin D2",
        "color": "#8b5cf6",
        "note": "Motor A step pulse"
      },
      {
        "from": "CNC Shield X.DIR",
        "to": "Arduino Pin D5",
        "color": "#8b5cf6",
        "note": "Motor A direction"
      },
      {
        "from": "CNC Shield Y.STEP",
        "to": "Arduino Pin D3",
        "color": "#8b5cf6",
        "note": "Motor B step pulse"
      },
      {
        "from": "CNC Shield Y.DIR",
        "to": "Arduino Pin D6",
        "color": "#8b5cf6",
        "note": "Motor B direction"
      },
      {
        "from": "CNC Shield EN",
        "to": "Arduino Pin D8",
        "color": "#8b5cf6",
        "note": "Stepper Enable (Active LOW)"
      },
      {
        "from": "CNC Shield SpnEn / Z+",
        "to": "Arduino Pin D11 (PWM)",
        "color": "#f59e0b",
        "note": "SG90 Pen Lift Servo Signal"
      },
      {
        "from": "12V DC Supply (+)",
        "to": "CNC Shield Screw Terminal (+)",
        "color": "#ef4444",
        "note": "Stepper coil power rail"
      },
      {
        "from": "12V DC Supply (-)",
        "to": "CNC Shield Screw Terminal (-)",
        "color": "#ef4444",
        "note": "Common ground return"
      }
    ],
    "image": "assets/schematics/drawing-plotter-robot-step-2.png"
  },
  "drawing-plotter-robot-3": {
    "title": "Step 3: CoreXY G-Code Interpreter Firmware",
    "description": "Upload the CoreXY G-code parser firmware. The sketch translates G0/G1 Cartesian linear moves into simultaneous motor steps, and M3/M5 commands into pen down/up servo angles.",
    "connections": [
      {
        "from": "CNC Shield X.STEP",
        "to": "Arduino Pin D2",
        "color": "#8b5cf6",
        "note": "Motor A step pulse"
      },
      {
        "from": "CNC Shield X.DIR",
        "to": "Arduino Pin D5",
        "color": "#8b5cf6",
        "note": "Motor A direction"
      },
      {
        "from": "CNC Shield Y.STEP",
        "to": "Arduino Pin D3",
        "color": "#8b5cf6",
        "note": "Motor B step pulse"
      },
      {
        "from": "CNC Shield Y.DIR",
        "to": "Arduino Pin D6",
        "color": "#8b5cf6",
        "note": "Motor B direction"
      },
      {
        "from": "CNC Shield EN",
        "to": "Arduino Pin D8",
        "color": "#8b5cf6",
        "note": "Stepper Enable (Active LOW)"
      },
      {
        "from": "CNC Shield SpnEn / Z+",
        "to": "Arduino Pin D11 (PWM)",
        "color": "#f59e0b",
        "note": "SG90 Pen Lift Servo Signal"
      },
      {
        "from": "12V DC Supply (+)",
        "to": "CNC Shield Screw Terminal (+)",
        "color": "#ef4444",
        "note": "Stepper coil power rail"
      },
      {
        "from": "12V DC Supply (-)",
        "to": "CNC Shield Screw Terminal (-)",
        "color": "#ef4444",
        "note": "Common ground return"
      }
    ],
    "image": "assets/schematics/drawing-plotter-robot-step-3.png"
  },
  "drawing-plotter-robot-4": {
    "title": "Step 4: Precision Vector Artwork Plotting",
    "description": "Tape an A4 paper sheet onto the bed. Stream a complex vector illustration or portrait G-code file from Universal Gcode Sender (UGS) and watch the robot sketch.",
    "connections": [
      {
        "from": "CNC Shield X.STEP",
        "to": "Arduino Pin D2",
        "color": "#8b5cf6",
        "note": "Motor A step pulse"
      },
      {
        "from": "CNC Shield X.DIR",
        "to": "Arduino Pin D5",
        "color": "#8b5cf6",
        "note": "Motor A direction"
      },
      {
        "from": "CNC Shield Y.STEP",
        "to": "Arduino Pin D3",
        "color": "#8b5cf6",
        "note": "Motor B step pulse"
      },
      {
        "from": "CNC Shield Y.DIR",
        "to": "Arduino Pin D6",
        "color": "#8b5cf6",
        "note": "Motor B direction"
      },
      {
        "from": "CNC Shield EN",
        "to": "Arduino Pin D8",
        "color": "#8b5cf6",
        "note": "Stepper Enable (Active LOW)"
      },
      {
        "from": "CNC Shield SpnEn / Z+",
        "to": "Arduino Pin D11 (PWM)",
        "color": "#f59e0b",
        "note": "SG90 Pen Lift Servo Signal"
      },
      {
        "from": "12V DC Supply (+)",
        "to": "CNC Shield Screw Terminal (+)",
        "color": "#ef4444",
        "note": "Stepper coil power rail"
      },
      {
        "from": "12V DC Supply (-)",
        "to": "CNC Shield Screw Terminal (-)",
        "color": "#ef4444",
        "note": "Common ground return"
      }
    ],
    "image": "assets/schematics/drawing-plotter-robot-step-4.png"
  },
  "bipedal-walking-robot-1": {
    "title": "Step 1: Leg Skeleton Assembly & Mechanical Zeroing",
    "description": "Assemble the left and right 3-joint legs from the wide aluminum foot plates up to the pelvic hip block. Center all 6 servos to 90 degrees before fastening horns.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/bipedal-walking-robot-step-1.png"
  },
  "bipedal-walking-robot-2": {
    "title": "Step 2: High-Current Servo Power Bus Wiring",
    "description": "Wire the PCA9685 driver and MPU6050 to the Arduino Nano I2C bus. Tune the buck converter to 6.0V to deliver maximum torque to the MG996R servos.",
    "connections": [
      {
        "from": "Arduino Nano Pin A4 (SDA)",
        "to": "PCA9685 & MPU6050 SDA",
        "color": "#06b6d4",
        "note": "Shared I2C Data bus"
      },
      {
        "from": "Arduino Nano Pin A5 (SCL)",
        "to": "PCA9685 & MPU6050 SCL",
        "color": "#06b6d4",
        "note": "Shared I2C Clock bus"
      },
      {
        "from": "Buck Converter 6V (+)",
        "to": "PCA9685 V+ Screw Terminal",
        "color": "#ef4444",
        "note": "High-current servo power bus"
      },
      {
        "from": "Buck Converter GND (-)",
        "to": "PCA9685 GND Terminal & Nano GND",
        "color": "#38bdf8",
        "note": "Common ground reference"
      },
      {
        "from": "PCA9685 Ch 0",
        "to": "Left Hip Roll Servo",
        "color": "#f59e0b",
        "note": "Left leg lateral weight shift"
      },
      {
        "from": "PCA9685 Ch 1",
        "to": "Left Knee Pitch Servo",
        "color": "#f59e0b",
        "note": "Left knee flexion/extension"
      },
      {
        "from": "PCA9685 Ch 2",
        "to": "Left Ankle Pitch Servo",
        "color": "#f59e0b",
        "note": "Left foot sole ground alignment"
      },
      {
        "from": "PCA9685 Ch 3",
        "to": "Right Hip Roll Servo",
        "color": "#f59e0b",
        "note": "Right leg lateral weight shift"
      },
      {
        "from": "PCA9685 Ch 4",
        "to": "Right Knee Pitch Servo",
        "color": "#f59e0b",
        "note": "Right knee flexion/extension"
      },
      {
        "from": "PCA9685 Ch 5",
        "to": "Right Ankle Pitch Servo",
        "color": "#f59e0b",
        "note": "Right foot sole ground alignment"
      }
    ],
    "image": "assets/schematics/bipedal-walking-robot-step-2.png"
  },
  "bipedal-walking-robot-3": {
    "title": "Step 3: ZMP Weight-Shift Walking Gait Firmware",
    "description": "Upload the bipedal walking gait firmware. The gait cycle follows a 4-phase Zero-Moment Point (ZMP) sequence: Shift weight onto Left Foot -> Swing Right Foot Forward -> Plant Right Foot -> Shift weight to Right -> Swing Left.",
    "connections": [
      {
        "from": "Arduino Nano Pin A4 (SDA)",
        "to": "PCA9685 & MPU6050 SDA",
        "color": "#06b6d4",
        "note": "Shared I2C Data bus"
      },
      {
        "from": "Arduino Nano Pin A5 (SCL)",
        "to": "PCA9685 & MPU6050 SCL",
        "color": "#06b6d4",
        "note": "Shared I2C Clock bus"
      },
      {
        "from": "Buck Converter 6V (+)",
        "to": "PCA9685 V+ Screw Terminal",
        "color": "#ef4444",
        "note": "High-current servo power bus"
      },
      {
        "from": "Buck Converter GND (-)",
        "to": "PCA9685 GND Terminal & Nano GND",
        "color": "#38bdf8",
        "note": "Common ground reference"
      },
      {
        "from": "PCA9685 Ch 0",
        "to": "Left Hip Roll Servo",
        "color": "#f59e0b",
        "note": "Left leg lateral weight shift"
      },
      {
        "from": "PCA9685 Ch 1",
        "to": "Left Knee Pitch Servo",
        "color": "#f59e0b",
        "note": "Left knee flexion/extension"
      },
      {
        "from": "PCA9685 Ch 2",
        "to": "Left Ankle Pitch Servo",
        "color": "#f59e0b",
        "note": "Left foot sole ground alignment"
      },
      {
        "from": "PCA9685 Ch 3",
        "to": "Right Hip Roll Servo",
        "color": "#f59e0b",
        "note": "Right leg lateral weight shift"
      },
      {
        "from": "PCA9685 Ch 4",
        "to": "Right Knee Pitch Servo",
        "color": "#f59e0b",
        "note": "Right knee flexion/extension"
      },
      {
        "from": "PCA9685 Ch 5",
        "to": "Right Ankle Pitch Servo",
        "color": "#f59e0b",
        "note": "Right foot sole ground alignment"
      }
    ],
    "image": "assets/schematics/bipedal-walking-robot-step-3.png"
  },
  "bipedal-walking-robot-4": {
    "title": "Step 4: Autonomous Humanoid Walking Demonstration",
    "description": "Place the biped on a flat hard floor. Turn on power and watch it execute a continuous humanoid walking gait, step forward, pivot, and take a bow.",
    "connections": [
      {
        "from": "Arduino Nano Pin A4 (SDA)",
        "to": "PCA9685 & MPU6050 SDA",
        "color": "#06b6d4",
        "note": "Shared I2C Data bus"
      },
      {
        "from": "Arduino Nano Pin A5 (SCL)",
        "to": "PCA9685 & MPU6050 SCL",
        "color": "#06b6d4",
        "note": "Shared I2C Clock bus"
      },
      {
        "from": "Buck Converter 6V (+)",
        "to": "PCA9685 V+ Screw Terminal",
        "color": "#ef4444",
        "note": "High-current servo power bus"
      },
      {
        "from": "Buck Converter GND (-)",
        "to": "PCA9685 GND Terminal & Nano GND",
        "color": "#38bdf8",
        "note": "Common ground reference"
      },
      {
        "from": "PCA9685 Ch 0",
        "to": "Left Hip Roll Servo",
        "color": "#f59e0b",
        "note": "Left leg lateral weight shift"
      },
      {
        "from": "PCA9685 Ch 1",
        "to": "Left Knee Pitch Servo",
        "color": "#f59e0b",
        "note": "Left knee flexion/extension"
      },
      {
        "from": "PCA9685 Ch 2",
        "to": "Left Ankle Pitch Servo",
        "color": "#f59e0b",
        "note": "Left foot sole ground alignment"
      },
      {
        "from": "PCA9685 Ch 3",
        "to": "Right Hip Roll Servo",
        "color": "#f59e0b",
        "note": "Right leg lateral weight shift"
      },
      {
        "from": "PCA9685 Ch 4",
        "to": "Right Knee Pitch Servo",
        "color": "#f59e0b",
        "note": "Right knee flexion/extension"
      },
      {
        "from": "PCA9685 Ch 5",
        "to": "Right Ankle Pitch Servo",
        "color": "#f59e0b",
        "note": "Right foot sole ground alignment"
      }
    ],
    "image": "assets/schematics/bipedal-walking-robot-step-4.png"
  },
  "wall-climbing-pipe-robot-1": {
    "title": "Step 1: Aerodynamic Vortex Suction Chamber Design",
    "description": "Mount the 50mm EDF centrally inside the lightweight circular chassis. Install the flexible silicone perimeter skirt underneath with 1mm ground clearance.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/wall-climbing-pipe-robot-step-1.png"
  },
  "wall-climbing-pipe-robot-2": {
    "title": "Step 2: Brushless ESC & Drive Motor Wiring",
    "description": "Connect the 30A brushless ESC to Arduino Pin D9. Power the ESC directly from the 3S 11.1V LiPo battery. Wire the N20 drive motors to the motor driver.",
    "connections": [
      {
        "from": "Arduino Nano Pin D9 (PWM)",
        "to": "Brushless ESC Signal",
        "color": "#f59e0b",
        "note": "Controls EDF vacuum suction motor RPM"
      },
      {
        "from": "ESC 5V BEC & GND",
        "to": "Arduino Nano 5V & GND",
        "color": "#ef4444",
        "note": "Clean 5V power from ESC BEC"
      },
      {
        "from": "Arduino Nano Pin D5 (PWM)",
        "to": "Drive Driver PWMA",
        "color": "#f59e0b",
        "note": "Left wall wheel throttle PWM"
      },
      {
        "from": "Arduino Nano Pin D6",
        "to": "Drive Driver AIN1",
        "color": "#10b981",
        "note": "Left wheel direction"
      },
      {
        "from": "Arduino Nano Pin D7",
        "to": "Drive Driver AIN2",
        "color": "#10b981",
        "note": "Left wheel direction"
      },
      {
        "from": "Arduino Nano Pin D10 (PWM)",
        "to": "Drive Driver PWMB",
        "color": "#f59e0b",
        "note": "Right wall wheel throttle PWM"
      },
      {
        "from": "Arduino Nano Pin D11",
        "to": "Drive Driver BIN1",
        "color": "#10b981",
        "note": "Right wheel direction"
      },
      {
        "from": "Arduino Nano Pin D12",
        "to": "Drive Driver BIN2",
        "color": "#10b981",
        "note": "Right wheel direction"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/wall-climbing-pipe-robot-step-2.png"
  },
  "wall-climbing-pipe-robot-3": {
    "title": "Step 3: Suction Pressure & Incline Testing",
    "description": "Test the robot on horizontal ground, then tilt to 45\\u00b0, 75\\u00b0, and finally 90\\u00b0 vertical glass. Tune EDF suction power to provide 2x the robot's total weight in adherence force.",
    "connections": [
      {
        "from": "Arduino Nano Pin D9 (PWM)",
        "to": "Brushless ESC Signal",
        "color": "#f59e0b",
        "note": "Controls EDF vacuum suction motor RPM"
      },
      {
        "from": "ESC 5V BEC & GND",
        "to": "Arduino Nano 5V & GND",
        "color": "#ef4444",
        "note": "Clean 5V power from ESC BEC"
      },
      {
        "from": "Arduino Nano Pin D5 (PWM)",
        "to": "Drive Driver PWMA",
        "color": "#f59e0b",
        "note": "Left wall wheel throttle PWM"
      },
      {
        "from": "Arduino Nano Pin D6",
        "to": "Drive Driver AIN1",
        "color": "#10b981",
        "note": "Left wheel direction"
      },
      {
        "from": "Arduino Nano Pin D7",
        "to": "Drive Driver AIN2",
        "color": "#10b981",
        "note": "Left wheel direction"
      },
      {
        "from": "Arduino Nano Pin D10 (PWM)",
        "to": "Drive Driver PWMB",
        "color": "#f59e0b",
        "note": "Right wall wheel throttle PWM"
      },
      {
        "from": "Arduino Nano Pin D11",
        "to": "Drive Driver BIN1",
        "color": "#10b981",
        "note": "Right wheel direction"
      },
      {
        "from": "Arduino Nano Pin D12",
        "to": "Drive Driver BIN2",
        "color": "#10b981",
        "note": "Right wheel direction"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/wall-climbing-pipe-robot-step-3.png"
  },
  "wall-climbing-pipe-robot-4": {
    "title": "Step 4: Vertical Wall & Pipe Inspection Traversal",
    "description": "Demonstrate autonomous vertical wall traversal and internal pipe inspection. Command the robot to climb up a vertical glass wall, pivot 180\\u00b0, and drive back down.",
    "connections": [
      {
        "from": "Arduino Nano Pin D9 (PWM)",
        "to": "Brushless ESC Signal",
        "color": "#f59e0b",
        "note": "Controls EDF vacuum suction motor RPM"
      },
      {
        "from": "ESC 5V BEC & GND",
        "to": "Arduino Nano 5V & GND",
        "color": "#ef4444",
        "note": "Clean 5V power from ESC BEC"
      },
      {
        "from": "Arduino Nano Pin D5 (PWM)",
        "to": "Drive Driver PWMA",
        "color": "#f59e0b",
        "note": "Left wall wheel throttle PWM"
      },
      {
        "from": "Arduino Nano Pin D6",
        "to": "Drive Driver AIN1",
        "color": "#10b981",
        "note": "Left wheel direction"
      },
      {
        "from": "Arduino Nano Pin D7",
        "to": "Drive Driver AIN2",
        "color": "#10b981",
        "note": "Left wheel direction"
      },
      {
        "from": "Arduino Nano Pin D10 (PWM)",
        "to": "Drive Driver PWMB",
        "color": "#f59e0b",
        "note": "Right wall wheel throttle PWM"
      },
      {
        "from": "Arduino Nano Pin D11",
        "to": "Drive Driver BIN1",
        "color": "#10b981",
        "note": "Right wheel direction"
      },
      {
        "from": "Arduino Nano Pin D12",
        "to": "Drive Driver BIN2",
        "color": "#10b981",
        "note": "Right wheel direction"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/wall-climbing-pipe-robot-step-4.png"
  },
  "gps-waypoint-navigation-rover-1": {
    "title": "Step 1: Compass Isolation Mast & Antenna Mounting",
    "description": "Mount the HMC5883L digital compass and NEO-6M GPS ceramic antenna onto a 15cm elevated non-magnetic mast above the chassis center.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/gps-waypoint-navigation-rover-step-1.png"
  },
  "gps-waypoint-navigation-rover-2": {
    "title": "Step 2: NMEA Telemetry & Compass Calibration",
    "description": "Upload calibration sketch to verify NMEA GPS sentences and rotate the robot through 360 degrees to calculate hard-iron magnetometer calibration offsets.",
    "connections": [
      {
        "from": "NEO-6M GPS TX",
        "to": "Arduino Pin D4 (SoftwareRx)",
        "color": "#06b6d4",
        "note": "NMEA sentence serial stream"
      },
      {
        "from": "NEO-6M GPS RX",
        "to": "Arduino Pin D3 (SoftwareTx)",
        "color": "#06b6d4",
        "note": "GPS configuration commands"
      },
      {
        "from": "HMC5883L SDA",
        "to": "Arduino Pin A4",
        "color": "#06b6d4",
        "note": "I2C Compass Data bus"
      },
      {
        "from": "HMC5883L SCL",
        "to": "Arduino Pin A5",
        "color": "#06b6d4",
        "note": "I2C Compass Clock bus"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motors throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motors forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motors reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motors reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motors forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motors throttle PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/gps-waypoint-navigation-rover-step-2.png"
  },
  "gps-waypoint-navigation-rover-3": {
    "title": "Step 3: Haversine Math & Guidance Algorithm Firmware",
    "description": "Upload the waypoint navigation guidance firmware. The algorithm calculates great-circle distance via Haversine and target bearing angle via spherical trigonometry.",
    "connections": [
      {
        "from": "NEO-6M GPS TX",
        "to": "Arduino Pin D4 (SoftwareRx)",
        "color": "#06b6d4",
        "note": "NMEA sentence serial stream"
      },
      {
        "from": "NEO-6M GPS RX",
        "to": "Arduino Pin D3 (SoftwareTx)",
        "color": "#06b6d4",
        "note": "GPS configuration commands"
      },
      {
        "from": "HMC5883L SDA",
        "to": "Arduino Pin A4",
        "color": "#06b6d4",
        "note": "I2C Compass Data bus"
      },
      {
        "from": "HMC5883L SCL",
        "to": "Arduino Pin A5",
        "color": "#06b6d4",
        "note": "I2C Compass Clock bus"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motors throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motors forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motors reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motors reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motors forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motors throttle PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/gps-waypoint-navigation-rover-step-3.png"
  },
  "gps-waypoint-navigation-rover-4": {
    "title": "Step 4: Autonomous Outdoor Field Traversal",
    "description": "Deploy the rover on an open lawn or sports field. Watch it autonomously navigate between 3 GPS waypoints spaced 30 meters apart and come to a halt.",
    "connections": [
      {
        "from": "NEO-6M GPS TX",
        "to": "Arduino Pin D4 (SoftwareRx)",
        "color": "#06b6d4",
        "note": "NMEA sentence serial stream"
      },
      {
        "from": "NEO-6M GPS RX",
        "to": "Arduino Pin D3 (SoftwareTx)",
        "color": "#06b6d4",
        "note": "GPS configuration commands"
      },
      {
        "from": "HMC5883L SDA",
        "to": "Arduino Pin A4",
        "color": "#06b6d4",
        "note": "I2C Compass Data bus"
      },
      {
        "from": "HMC5883L SCL",
        "to": "Arduino Pin A5",
        "color": "#06b6d4",
        "note": "I2C Compass Clock bus"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motors throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motors forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motors reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motors reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motors forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motors throttle PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/gps-waypoint-navigation-rover-step-4.png"
  },
  "mobile-manipulator-robot-arm-1": {
    "title": "Step 1: 4WD Chassis & Center Arm Turret Mount",
    "description": "Construct the 4WD mobile base with four gearmotors. Mount the 4-DOF robotic arm turntable dead-center over the front-to-back chassis midpoint.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/mobile-manipulator-robot-arm-step-1.png"
  },
  "mobile-manipulator-robot-arm-2": {
    "title": "Step 2: Dual Isolated Power Architecture",
    "description": "Implement two completely isolated power distribution buses: 7.4V Li-Ion pack for the 4WD DC motors, and a separate 5V 4A regulated supply for the PCA9685 servos.",
    "connections": [
      {
        "from": "Mega Pin D20 (SDA)",
        "to": "PCA9685 SDA",
        "color": "#06b6d4",
        "note": "I2C Arm Servo communication"
      },
      {
        "from": "Mega Pin D21 (SCL)",
        "to": "PCA9685 SCL",
        "color": "#06b6d4",
        "note": "I2C Arm Servo clock"
      },
      {
        "from": "PCA9685 Channels 0-3",
        "to": "Arm Base, Shoulder, Elbow, Claw",
        "color": "#8b5cf6",
        "note": "Arm joint control lines"
      },
      {
        "from": "Mega Pin D2 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left 4WD motors throttle PWM"
      },
      {
        "from": "Mega Pin D3",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left 4WD motors forward"
      },
      {
        "from": "Mega Pin D4",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left 4WD motors reverse"
      },
      {
        "from": "Mega Pin D5",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right 4WD motors reverse"
      },
      {
        "from": "Mega Pin D6",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right 4WD motors forward"
      },
      {
        "from": "Mega Pin D7 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right 4WD motors throttle PWM"
      },
      {
        "from": "Mega Pin D8",
        "to": "HC-SR04 Trig",
        "color": "#10b981",
        "note": "Sonar trigger pulse"
      },
      {
        "from": "Mega Pin D9",
        "to": "HC-SR04 Echo",
        "color": "#06b6d4",
        "note": "Sonar echo return pulse"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/mobile-manipulator-robot-arm-step-2.png"
  },
  "mobile-manipulator-robot-arm-3": {
    "title": "Step 3: Coordinated Drive-and-Grab Firmware",
    "description": "Upload the coordinated mobile manipulation state machine: 1) Rover roams and spots target object with sonar; 2) Closes in to precisely 18cm; 3) Halts and locks brakes; 4) Arm executes pickup sequence; 5) Rover transports item to drop zone.",
    "connections": [
      {
        "from": "Mega Pin D20 (SDA)",
        "to": "PCA9685 SDA",
        "color": "#06b6d4",
        "note": "I2C Arm Servo communication"
      },
      {
        "from": "Mega Pin D21 (SCL)",
        "to": "PCA9685 SCL",
        "color": "#06b6d4",
        "note": "I2C Arm Servo clock"
      },
      {
        "from": "PCA9685 Channels 0-3",
        "to": "Arm Base, Shoulder, Elbow, Claw",
        "color": "#8b5cf6",
        "note": "Arm joint control lines"
      },
      {
        "from": "Mega Pin D2 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left 4WD motors throttle PWM"
      },
      {
        "from": "Mega Pin D3",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left 4WD motors forward"
      },
      {
        "from": "Mega Pin D4",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left 4WD motors reverse"
      },
      {
        "from": "Mega Pin D5",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right 4WD motors reverse"
      },
      {
        "from": "Mega Pin D6",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right 4WD motors forward"
      },
      {
        "from": "Mega Pin D7 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right 4WD motors throttle PWM"
      },
      {
        "from": "Mega Pin D8",
        "to": "HC-SR04 Trig",
        "color": "#10b981",
        "note": "Sonar trigger pulse"
      },
      {
        "from": "Mega Pin D9",
        "to": "HC-SR04 Echo",
        "color": "#06b6d4",
        "note": "Sonar echo return pulse"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/mobile-manipulator-robot-arm-step-3.png"
  },
  "mobile-manipulator-robot-arm-4": {
    "title": "Step 4: Autonomous Search, Retrieve & Delivery Mission",
    "description": "Place a target payload on the floor across the room. Trigger autonomous mission: rover drives to payload, picks it up, rotates 180\\u00b0, and drives back to deliver.",
    "connections": [
      {
        "from": "Mega Pin D20 (SDA)",
        "to": "PCA9685 SDA",
        "color": "#06b6d4",
        "note": "I2C Arm Servo communication"
      },
      {
        "from": "Mega Pin D21 (SCL)",
        "to": "PCA9685 SCL",
        "color": "#06b6d4",
        "note": "I2C Arm Servo clock"
      },
      {
        "from": "PCA9685 Channels 0-3",
        "to": "Arm Base, Shoulder, Elbow, Claw",
        "color": "#8b5cf6",
        "note": "Arm joint control lines"
      },
      {
        "from": "Mega Pin D2 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left 4WD motors throttle PWM"
      },
      {
        "from": "Mega Pin D3",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left 4WD motors forward"
      },
      {
        "from": "Mega Pin D4",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left 4WD motors reverse"
      },
      {
        "from": "Mega Pin D5",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right 4WD motors reverse"
      },
      {
        "from": "Mega Pin D6",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right 4WD motors forward"
      },
      {
        "from": "Mega Pin D7 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right 4WD motors throttle PWM"
      },
      {
        "from": "Mega Pin D8",
        "to": "HC-SR04 Trig",
        "color": "#10b981",
        "note": "Sonar trigger pulse"
      },
      {
        "from": "Mega Pin D9",
        "to": "HC-SR04 Echo",
        "color": "#06b6d4",
        "note": "Sonar echo return pulse"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/mobile-manipulator-robot-arm-step-4.png"
  },
  "smart-pet-feeder-robot-1": {
    "title": "Step 1: Auger Funnel Hopper & Dispenser Build",
    "description": "Mount the MG996R continuous rotation servo underneath the 500ml dry kibble canister. Couple the servo output horn directly to the central spiral auger screw.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/smart-pet-feeder-robot-step-1.png"
  },
  "smart-pet-feeder-robot-2": {
    "title": "Step 2: Twin Flywheel Toy Launcher Assembly",
    "description": "Mount two high-RPM 12V motors horizontally facing each other with 45mm clearance between foam wheels. Install an angled ball ramp with an SG90 release gate.",
    "connections": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "DS3231 RTC SDA",
        "color": "#06b6d4",
        "note": "I2C Real-Time Clock Data"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "DS3231 RTC SCL",
        "color": "#06b6d4",
        "note": "I2C Real-Time Clock Clock"
      },
      {
        "from": "Arduino Pin D9 (PWM)",
        "to": "MG996R Continuous Auger Servo",
        "color": "#f59e0b",
        "note": "Rotates auger screw to dispense food"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "SG90 Ball Release Gate Servo",
        "color": "#f59e0b",
        "note": "Opens gate to drop ball into launcher"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA & ENB",
        "color": "#f59e0b",
        "note": "Flywheel launcher speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1 & IN4",
        "color": "#10b981",
        "note": "Spins flywheels inward to launch ball"
      },
      {
        "from": "Arduino Pin D12",
        "to": "Dinner Chime Buzzer (+)",
        "color": "#ef4444",
        "note": "Plays acoustic call-to-dinner tune"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/smart-pet-feeder-robot-step-2.png"
  },
  "smart-pet-feeder-robot-3": {
    "title": "Step 3: DS3231 RTC Scheduling & Chime Firmware",
    "description": "Upload the scheduled care firmware. The code reads the DS3231 RTC every second and executes feeding at 08:00 AM and 06:00 PM, followed by playtime ball tosses.",
    "connections": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "DS3231 RTC SDA",
        "color": "#06b6d4",
        "note": "I2C Real-Time Clock Data"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "DS3231 RTC SCL",
        "color": "#06b6d4",
        "note": "I2C Real-Time Clock Clock"
      },
      {
        "from": "Arduino Pin D9 (PWM)",
        "to": "MG996R Continuous Auger Servo",
        "color": "#f59e0b",
        "note": "Rotates auger screw to dispense food"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "SG90 Ball Release Gate Servo",
        "color": "#f59e0b",
        "note": "Opens gate to drop ball into launcher"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA & ENB",
        "color": "#f59e0b",
        "note": "Flywheel launcher speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1 & IN4",
        "color": "#10b981",
        "note": "Spins flywheels inward to launch ball"
      },
      {
        "from": "Arduino Pin D12",
        "to": "Dinner Chime Buzzer (+)",
        "color": "#ef4444",
        "note": "Plays acoustic call-to-dinner tune"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/smart-pet-feeder-robot-step-3.png"
  },
  "smart-pet-feeder-robot-4": {
    "title": "Step 4: Automated Meal & Playtime Demonstration",
    "description": "Load the hopper with dry kibble and place 3 balls in the magazine chute. Trigger the feeding cycle and observe the complete hands-free automated routine.",
    "connections": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "DS3231 RTC SDA",
        "color": "#06b6d4",
        "note": "I2C Real-Time Clock Data"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "DS3231 RTC SCL",
        "color": "#06b6d4",
        "note": "I2C Real-Time Clock Clock"
      },
      {
        "from": "Arduino Pin D9 (PWM)",
        "to": "MG996R Continuous Auger Servo",
        "color": "#f59e0b",
        "note": "Rotates auger screw to dispense food"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "SG90 Ball Release Gate Servo",
        "color": "#f59e0b",
        "note": "Opens gate to drop ball into launcher"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA & ENB",
        "color": "#f59e0b",
        "note": "Flywheel launcher speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1 & IN4",
        "color": "#10b981",
        "note": "Spins flywheels inward to launch ball"
      },
      {
        "from": "Arduino Pin D12",
        "to": "Dinner Chime Buzzer (+)",
        "color": "#ef4444",
        "note": "Plays acoustic call-to-dinner tune"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/smart-pet-feeder-robot-step-4.png"
  },
  "water-surface-cleaner-boat-1": {
    "title": "Step 1: Catamaran Twin Pontoon Hull Construction",
    "description": "Construct the twin buoyant pontoons using capped 75mm PVC pipes or shaped foam blocks spaced 20cm apart with rigid crossbeams. Suspend the mesh basket in the center.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/water-surface-cleaner-boat-step-1.png"
  },
  "water-surface-cleaner-boat-2": {
    "title": "Step 2: Waterproof Thruster & Gland Box Wiring",
    "description": "Mount the twin waterproof thruster motors on the rear of each pontoon. Run motor cables through waterproof IP68 cable glands into the sealed electronics box.",
    "connections": [
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Port (Left) thruster speed PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Port thruster forward"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Port thruster reverse"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Starboard thruster reverse"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Starboard thruster forward"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Starboard (Right) thruster speed PWM"
      },
      {
        "from": "Arduino Pin D2 / D3",
        "to": "Front Ultrasonic Sensor",
        "color": "#06b6d4",
        "note": "Detects pool edges and banks"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/water-surface-cleaner-boat-step-2.png"
  },
  "water-surface-cleaner-boat-3": {
    "title": "Step 3: Aquatic Differential Cruise Firmware",
    "description": "Upload the surface skimming firmware. The boat navigates pools in systematic sweeping lanes, reversing and pivoting smoothly whenever an edge is detected.",
    "connections": [
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Port (Left) thruster speed PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Port thruster forward"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Port thruster reverse"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Starboard thruster reverse"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Starboard thruster forward"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Starboard (Right) thruster speed PWM"
      },
      {
        "from": "Arduino Pin D2 / D3",
        "to": "Front Ultrasonic Sensor",
        "color": "#06b6d4",
        "note": "Detects pool edges and banks"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/water-surface-cleaner-boat-step-3.png"
  },
  "water-surface-cleaner-boat-4": {
    "title": "Step 4: Pool & Pond Surface Cleaning Demonstration",
    "description": "Launch the cleaner boat in a swimming pool or garden pond with floating leaves and debris. Observe autonomous skimming and waste retention.",
    "connections": [
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Port (Left) thruster speed PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Port thruster forward"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Port thruster reverse"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Starboard thruster reverse"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Starboard thruster forward"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Starboard (Right) thruster speed PWM"
      },
      {
        "from": "Arduino Pin D2 / D3",
        "to": "Front Ultrasonic Sensor",
        "color": "#06b6d4",
        "note": "Detects pool edges and banks"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/water-surface-cleaner-boat-step-4.png"
  },
  "smart-dustbin-robot-1": {
    "title": "Step 1: Lid Servo Linkage & Sonar Mount",
    "description": "Mount the SG90 servo inside the rear rim of the dustbin. Connect the servo horn to the hinged lid using a stiff bent steel wire pushrod. Mount the HC-SR04 on the front.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/smart-dustbin-robot-step-1.png"
  },
  "smart-dustbin-robot-2": {
    "title": "Step 2: Chassis Base Mounting & Mobile Wiring",
    "description": "Fasten the dustbin onto the 2WD mobile base. Connect the L298N motor driver, battery pack, and Arduino Uno underneath the bin.",
    "connections": [
      {
        "from": "HC-SR04 Trig",
        "to": "Arduino Pin D2",
        "color": "#10b981",
        "note": "Proximity trigger pulse"
      },
      {
        "from": "HC-SR04 Echo",
        "to": "Arduino Pin D3",
        "color": "#06b6d4",
        "note": "Proximity echo return pulse"
      },
      {
        "from": "SG90 Servo Signal",
        "to": "Arduino Pin D9 (PWM)",
        "color": "#f59e0b",
        "note": "Controls lid open/closed angle"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D11",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/smart-dustbin-robot-step-2.png"
  },
  "smart-dustbin-robot-3": {
    "title": "Step 3: Touchless State Machine Firmware",
    "description": "Upload the hygienic touchless firmware. When hand distance is < 20cm, the lid opens immediately, waits 3.5 seconds for trash disposal, and softly closes.",
    "connections": [
      {
        "from": "HC-SR04 Trig",
        "to": "Arduino Pin D2",
        "color": "#10b981",
        "note": "Proximity trigger pulse"
      },
      {
        "from": "HC-SR04 Echo",
        "to": "Arduino Pin D3",
        "color": "#06b6d4",
        "note": "Proximity echo return pulse"
      },
      {
        "from": "SG90 Servo Signal",
        "to": "Arduino Pin D9 (PWM)",
        "color": "#f59e0b",
        "note": "Controls lid open/closed angle"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D11",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/smart-dustbin-robot-step-3.png"
  },
  "smart-dustbin-robot-4": {
    "title": "Step 4: Automated Living Room Demonstration",
    "description": "Place the smart dustbin next to your desk. Experience completely hands-free touchless waste disposal and command it to drive forward.",
    "connections": [
      {
        "from": "HC-SR04 Trig",
        "to": "Arduino Pin D2",
        "color": "#10b981",
        "note": "Proximity trigger pulse"
      },
      {
        "from": "HC-SR04 Echo",
        "to": "Arduino Pin D3",
        "color": "#06b6d4",
        "note": "Proximity echo return pulse"
      },
      {
        "from": "SG90 Servo Signal",
        "to": "Arduino Pin D9 (PWM)",
        "color": "#f59e0b",
        "note": "Controls lid open/closed angle"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D11",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motor throttle PWM"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/smart-dustbin-robot-step-4.png"
  },
  "delivery-trolley-follower-robot-1": {
    "title": "Step 1: Dual Sonar Bumper Geometry & Cargo Basket Assembly",
    "description": "Mount the two HC-SR04 ultrasonic sensors across the front bumper spaced 15cm apart, angled slightly outward by 5 degrees. Fasten the cargo basket to the chassis.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/delivery-trolley-follower-robot-step-1.png"
  },
  "delivery-trolley-follower-robot-2": {
    "title": "Step 2: High-Current Motor Driver Wiring",
    "description": "Wire the four TT motors in parallel pairs to the L298N driver. Connect the 11.1V 3S LiPo battery and verify common ground with Arduino Uno.",
    "connections": [
      {
        "from": "Left HC-SR04 Trig",
        "to": "Arduino Pin D2",
        "color": "#10b981",
        "note": "Left target trigger"
      },
      {
        "from": "Left HC-SR04 Echo",
        "to": "Arduino Pin D3",
        "color": "#06b6d4",
        "note": "Left target echo"
      },
      {
        "from": "Right HC-SR04 Trig",
        "to": "Arduino Pin D4",
        "color": "#10b981",
        "note": "Right target trigger"
      },
      {
        "from": "Right HC-SR04 Echo",
        "to": "Arduino Pin D11",
        "color": "#06b6d4",
        "note": "Right target echo"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motors throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motors forward"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motors reverse"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motors reverse"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motors forward"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motors throttle PWM"
      },
      {
        "from": "Arduino Pin D12",
        "to": "Status Buzzer (+)",
        "color": "#ef4444",
        "note": "Target tracking audio status"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/delivery-trolley-follower-robot-step-2.png"
  },
  "delivery-trolley-follower-robot-3": {
    "title": "Step 3: Proportional Distance Tracking Firmware",
    "description": "Upload the proportional follower firmware. The algorithm maintains an ideal target distance of 60cm: if distance > 70cm it accelerates; if < 45cm it stops/backs up.",
    "connections": [
      {
        "from": "Left HC-SR04 Trig",
        "to": "Arduino Pin D2",
        "color": "#10b981",
        "note": "Left target trigger"
      },
      {
        "from": "Left HC-SR04 Echo",
        "to": "Arduino Pin D3",
        "color": "#06b6d4",
        "note": "Left target echo"
      },
      {
        "from": "Right HC-SR04 Trig",
        "to": "Arduino Pin D4",
        "color": "#10b981",
        "note": "Right target trigger"
      },
      {
        "from": "Right HC-SR04 Echo",
        "to": "Arduino Pin D11",
        "color": "#06b6d4",
        "note": "Right target echo"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motors throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motors forward"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motors reverse"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motors reverse"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motors forward"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motors throttle PWM"
      },
      {
        "from": "Arduino Pin D12",
        "to": "Status Buzzer (+)",
        "color": "#ef4444",
        "note": "Target tracking audio status"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/delivery-trolley-follower-robot-step-3.png"
  },
  "delivery-trolley-follower-robot-4": {
    "title": "Step 4: Cargo Load Traversal & Real-World Following",
    "description": "Place 2kg of groceries or books in the basket. Walk through living rooms, hallways, and outdoor sidewalks, observing smooth autonomous trailing.",
    "connections": [
      {
        "from": "Left HC-SR04 Trig",
        "to": "Arduino Pin D2",
        "color": "#10b981",
        "note": "Left target trigger"
      },
      {
        "from": "Left HC-SR04 Echo",
        "to": "Arduino Pin D3",
        "color": "#06b6d4",
        "note": "Left target echo"
      },
      {
        "from": "Right HC-SR04 Trig",
        "to": "Arduino Pin D4",
        "color": "#10b981",
        "note": "Right target trigger"
      },
      {
        "from": "Right HC-SR04 Echo",
        "to": "Arduino Pin D11",
        "color": "#06b6d4",
        "note": "Right target echo"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "color": "#f59e0b",
        "note": "Left motors throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "color": "#10b981",
        "note": "Left motors forward"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "color": "#10b981",
        "note": "Left motors reverse"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "color": "#10b981",
        "note": "Right motors reverse"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "color": "#10b981",
        "note": "Right motors forward"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "color": "#f59e0b",
        "note": "Right motors throttle PWM"
      },
      {
        "from": "Arduino Pin D12",
        "to": "Status Buzzer (+)",
        "color": "#ef4444",
        "note": "Target tracking audio status"
      },
      {
        "from": "L298N OUT1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return terminal"
      },
      {
        "from": "L298N OUT3 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive terminal"
      },
      {
        "from": "L298N OUT4 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return terminal"
      }
    ],
    "image": "assets/schematics/delivery-trolley-follower-robot-step-4.png"
  },
  "desk-companion-robot-1": {
    "title": "Step 1: 2-DOF Pan/Tilt Neck Gimbal Assembly",
    "description": "Assemble the mini 2-axis neck mechanism. The base pan servo rotates horizontally (Yaw), while the upper tilt servo nods vertically (Pitch).",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/desk-companion-robot-step-1.png"
  },
  "desk-companion-robot-2": {
    "title": "Step 2: OLED Eyes & Sensor Integration",
    "description": "Mount the 0.96\\\" OLED display inside the head visor slot. Connect the I2C bus (A4/A5), microphone sensor on A0, and capacitive touch sensor on D2.",
    "connections": [
      {
        "from": "Arduino Nano Pin A4 (SDA)",
        "to": "OLED Display SDA",
        "color": "#06b6d4",
        "note": "I2C graphic display data"
      },
      {
        "from": "Arduino Nano Pin A5 (SCL)",
        "to": "OLED Display SCL",
        "color": "#06b6d4",
        "note": "I2C graphic display clock"
      },
      {
        "from": "Arduino Nano Pin D9 (PWM)",
        "to": "Head Pan (Yaw) Servo Signal",
        "color": "#f59e0b",
        "note": "Looks Left and Right (30-150\u00b0)"
      },
      {
        "from": "Arduino Nano Pin D10 (PWM)",
        "to": "Head Tilt (Pitch) Servo Signal",
        "color": "#f59e0b",
        "note": "Nods Up and Down (45-135\u00b0)"
      },
      {
        "from": "Arduino Nano Pin A0",
        "to": "Microphone Analog Out",
        "color": "#f59e0b",
        "note": "Detects voice speaking or finger snaps"
      },
      {
        "from": "Arduino Nano Pin D2",
        "to": "TTP223 Touch Sensor OUT",
        "color": "#06b6d4",
        "note": "Head pet touch detection (Active HIGH)"
      },
      {
        "from": "Arduino Nano Pin D8",
        "to": "Buzzer (+)",
        "color": "#ef4444",
        "note": "Expressive sound effect chirps"
      }
    ],
    "image": "assets/schematics/desk-companion-robot-step-2.png"
  },
  "desk-companion-robot-3": {
    "title": "Step 3: Dynamic Expressions & Animatronic Firmware",
    "description": "Upload the personality animation firmware. The sketch draws rounded animated eye pupils on the OLED, rendering blinking, happy arches, sleepy droops, and surprised wide pupils with synchronized neck gestures.",
    "connections": [
      {
        "from": "Arduino Nano Pin A4 (SDA)",
        "to": "OLED Display SDA",
        "color": "#06b6d4",
        "note": "I2C graphic display data"
      },
      {
        "from": "Arduino Nano Pin A5 (SCL)",
        "to": "OLED Display SCL",
        "color": "#06b6d4",
        "note": "I2C graphic display clock"
      },
      {
        "from": "Arduino Nano Pin D9 (PWM)",
        "to": "Head Pan (Yaw) Servo Signal",
        "color": "#f59e0b",
        "note": "Looks Left and Right (30-150\u00b0)"
      },
      {
        "from": "Arduino Nano Pin D10 (PWM)",
        "to": "Head Tilt (Pitch) Servo Signal",
        "color": "#f59e0b",
        "note": "Nods Up and Down (45-135\u00b0)"
      },
      {
        "from": "Arduino Nano Pin A0",
        "to": "Microphone Analog Out",
        "color": "#f59e0b",
        "note": "Detects voice speaking or finger snaps"
      },
      {
        "from": "Arduino Nano Pin D2",
        "to": "TTP223 Touch Sensor OUT",
        "color": "#06b6d4",
        "note": "Head pet touch detection (Active HIGH)"
      },
      {
        "from": "Arduino Nano Pin D8",
        "to": "Buzzer (+)",
        "color": "#ef4444",
        "note": "Expressive sound effect chirps"
      }
    ],
    "image": "assets/schematics/desk-companion-robot-step-3.png"
  },
  "desk-companion-robot-4": {
    "title": "Step 4: Desk Companion Personality Demonstration",
    "description": "Place your new animatronic buddy next to your keyboard. Enjoy entertaining, lively companionship while programming, studying, or working.",
    "connections": [
      {
        "from": "Arduino Nano Pin A4 (SDA)",
        "to": "OLED Display SDA",
        "color": "#06b6d4",
        "note": "I2C graphic display data"
      },
      {
        "from": "Arduino Nano Pin A5 (SCL)",
        "to": "OLED Display SCL",
        "color": "#06b6d4",
        "note": "I2C graphic display clock"
      },
      {
        "from": "Arduino Nano Pin D9 (PWM)",
        "to": "Head Pan (Yaw) Servo Signal",
        "color": "#f59e0b",
        "note": "Looks Left and Right (30-150\u00b0)"
      },
      {
        "from": "Arduino Nano Pin D10 (PWM)",
        "to": "Head Tilt (Pitch) Servo Signal",
        "color": "#f59e0b",
        "note": "Nods Up and Down (45-135\u00b0)"
      },
      {
        "from": "Arduino Nano Pin A0",
        "to": "Microphone Analog Out",
        "color": "#f59e0b",
        "note": "Detects voice speaking or finger snaps"
      },
      {
        "from": "Arduino Nano Pin D2",
        "to": "TTP223 Touch Sensor OUT",
        "color": "#06b6d4",
        "note": "Head pet touch detection (Active HIGH)"
      },
      {
        "from": "Arduino Nano Pin D8",
        "to": "Buzzer (+)",
        "color": "#ef4444",
        "note": "Expressive sound effect chirps"
      }
    ],
    "image": "assets/schematics/desk-companion-robot-step-4.png"
  },
  "esp32-wifi-web-teleop-rover-1": {
    "title": "Step 1: ESP32 Pin Pitfalls & 3.3V Logic Compatibility",
    "description": "The ESP32 operates at 3.3V logic level, unlike the Arduino Uno's 5V. Fortunately, modern motor drivers like the TB6612FNG readily accept 3.3V logic inputs. Be careful with strapping pins: GPIO 0, 2, 12, and 15 affect the ESP32 boot mode; do not pull GPIO 12 HIGH during startup or the chip will fail to boot from flash. Stick to safe general-purpose I/O pins like GPIO 18, 19, 21, 22, 23, and 25.",
    "connections": [
      {
        "from": "Chassis Baseplate",
        "to": "Drive Actuators / Servos",
        "color": "#06b6d4",
        "note": "Securely fastened with M3 hardware and brackets"
      },
      {
        "from": "Drive Output Shafts",
        "to": "Traction Wheels / Turntable",
        "color": "#10b981",
        "note": "Press-fit or clamped with brass set screws"
      },
      {
        "from": "Support Standoffs",
        "to": "Center of Gravity Balancer",
        "color": "#f59e0b",
        "note": "Align horizontal stance and weight distribution"
      }
    ],
    "image": "assets/schematics/esp32-wifi-web-teleop-rover-step-1.png"
  },
  "esp32-wifi-web-teleop-rover-2": {
    "title": "Step 2: Dedicated 5V Power for the ESP32",
    "description": "ESP32 WiFi transmission bursts can consume up to 300mA instantaneous spikes. Powering the ESP32 from an unstable motor power rail will cause WiFi dropouts and CPU brownout resets. Use a mini DC-DC buck converter (MP1584 or LM2596) adjusted to exactly 5.0V to feed the ESP32 Vin pin from the 7.4V battery pack.",
    "connections": [
      {
        "from": "ESP32 GPIO 18 (PWM)",
        "to": "TB6612 PWMA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "ESP32 GPIO 19",
        "to": "TB6612 AIN1",
        "color": "#10b981",
        "note": "Left motor forward"
      },
      {
        "from": "ESP32 GPIO 21",
        "to": "TB6612 AIN2",
        "color": "#10b981",
        "note": "Left motor backward"
      },
      {
        "from": "ESP32 GPIO 22",
        "to": "TB6612 BIN1",
        "color": "#10b981",
        "note": "Right motor forward"
      },
      {
        "from": "ESP32 GPIO 23",
        "to": "TB6612 BIN2",
        "color": "#10b981",
        "note": "Right motor backward"
      },
      {
        "from": "ESP32 GPIO 25 (PWM)",
        "to": "TB6612 PWMB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "ESP32 GPIO 33",
        "to": "TB6612 STBY",
        "color": "#8b5cf6",
        "note": "Driver enable"
      },
      {
        "from": "ESP32 GND",
        "to": "TB6612 GND & Battery (-)",
        "color": "#0f172a",
        "note": "Common ground reference"
      },
      {
        "from": "TB6612 AO1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 AO2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return line"
      },
      {
        "from": "TB6612 BO1 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 BO2 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return line"
      }
    ],
    "image": "assets/schematics/esp32-wifi-web-teleop-rover-step-2.png"
  },
  "esp32-wifi-web-teleop-rover-3": {
    "title": "Step 3: Chassis & TB6612FNG Driver Wiring",
    "description": "Mount the ESP32 and TB6612FNG motor driver onto the robot chassis. Connect VM to battery 7.4V (+), VCC to ESP32 3.3V, and tie all grounds together. Connect the left motor to OUT1/OUT2 and right motor to OUT3/OUT4. Wire STBY to GPIO 33.",
    "connections": [
      {
        "from": "ESP32 GPIO 18 (PWM)",
        "to": "TB6612 PWMA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "ESP32 GPIO 19",
        "to": "TB6612 AIN1",
        "color": "#10b981",
        "note": "Left motor forward"
      },
      {
        "from": "ESP32 GPIO 21",
        "to": "TB6612 AIN2",
        "color": "#10b981",
        "note": "Left motor backward"
      },
      {
        "from": "ESP32 GPIO 22",
        "to": "TB6612 BIN1",
        "color": "#10b981",
        "note": "Right motor forward"
      },
      {
        "from": "ESP32 GPIO 23",
        "to": "TB6612 BIN2",
        "color": "#10b981",
        "note": "Right motor backward"
      },
      {
        "from": "ESP32 GPIO 25 (PWM)",
        "to": "TB6612 PWMB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "ESP32 GPIO 33",
        "to": "TB6612 STBY",
        "color": "#8b5cf6",
        "note": "Driver enable"
      },
      {
        "from": "ESP32 GND",
        "to": "TB6612 GND & Battery (-)",
        "color": "#0f172a",
        "note": "Common ground reference"
      },
      {
        "from": "TB6612 AO1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 AO2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return line"
      },
      {
        "from": "TB6612 BO1 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 BO2 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return line"
      }
    ],
    "image": "assets/schematics/esp32-wifi-web-teleop-rover-step-3.png"
  },
  "esp32-wifi-web-teleop-rover-4": {
    "title": "Step 4: Autonomous SoftAP Mode (No Router Needed)",
    "description": "The provided code turns the ESP32 into a standalone WiFi Access Point called 'RoboBuilds-Rover' with password 'robot1234'. You don't need home WiFi or an internet connection in the field! When you connect your phone to the network and open http://192.168.4.1 in Safari or Chrome, the onboard WebSockets interface loads instantly.",
    "connections": [
      {
        "from": "ESP32 GPIO 18 (PWM)",
        "to": "TB6612 PWMA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "ESP32 GPIO 19",
        "to": "TB6612 AIN1",
        "color": "#10b981",
        "note": "Left motor forward"
      },
      {
        "from": "ESP32 GPIO 21",
        "to": "TB6612 AIN2",
        "color": "#10b981",
        "note": "Left motor backward"
      },
      {
        "from": "ESP32 GPIO 22",
        "to": "TB6612 BIN1",
        "color": "#10b981",
        "note": "Right motor forward"
      },
      {
        "from": "ESP32 GPIO 23",
        "to": "TB6612 BIN2",
        "color": "#10b981",
        "note": "Right motor backward"
      },
      {
        "from": "ESP32 GPIO 25 (PWM)",
        "to": "TB6612 PWMB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "ESP32 GPIO 33",
        "to": "TB6612 STBY",
        "color": "#8b5cf6",
        "note": "Driver enable"
      },
      {
        "from": "ESP32 GND",
        "to": "TB6612 GND & Battery (-)",
        "color": "#0f172a",
        "note": "Common ground reference"
      },
      {
        "from": "TB6612 AO1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 AO2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return line"
      },
      {
        "from": "TB6612 BO1 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 BO2 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return line"
      }
    ],
    "image": "assets/schematics/esp32-wifi-web-teleop-rover-step-4.png"
  },
  "esp32-wifi-web-teleop-rover-5": {
    "title": "Step 5: HTML5 Touchscreen Joystick Implementation",
    "description": "The web interface is embedded directly in the ESP32 flash memory string. It uses HTML5 Canvas touch events (`touchstart`, `touchmove`, `touchend`) to compute normalized (X, Y) vectors. These coordinates are streamed 30 times per second over WebSockets to dynamically drive differential motor speeds.",
    "connections": [
      {
        "from": "ESP32 GPIO 18 (PWM)",
        "to": "TB6612 PWMA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "ESP32 GPIO 19",
        "to": "TB6612 AIN1",
        "color": "#10b981",
        "note": "Left motor forward"
      },
      {
        "from": "ESP32 GPIO 21",
        "to": "TB6612 AIN2",
        "color": "#10b981",
        "note": "Left motor backward"
      },
      {
        "from": "ESP32 GPIO 22",
        "to": "TB6612 BIN1",
        "color": "#10b981",
        "note": "Right motor forward"
      },
      {
        "from": "ESP32 GPIO 23",
        "to": "TB6612 BIN2",
        "color": "#10b981",
        "note": "Right motor backward"
      },
      {
        "from": "ESP32 GPIO 25 (PWM)",
        "to": "TB6612 PWMB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "ESP32 GPIO 33",
        "to": "TB6612 STBY",
        "color": "#8b5cf6",
        "note": "Driver enable"
      },
      {
        "from": "ESP32 GND",
        "to": "TB6612 GND & Battery (-)",
        "color": "#0f172a",
        "note": "Common ground reference"
      },
      {
        "from": "TB6612 AO1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 AO2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return line"
      },
      {
        "from": "TB6612 BO1 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 BO2 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return line"
      }
    ],
    "image": "assets/schematics/esp32-wifi-web-teleop-rover-step-5.png"
  },
  "esp32-wifi-web-teleop-rover-6": {
    "title": "Step 6: Differential Drive Kinematics & Motor Mapping",
    "description": "When the virtual joystick is pushed forward and right, the ESP32 calculates differential motor speeds: Left_Speed = Throttle + Steering, Right_Speed = Throttle - Steering. ESP32 hardware LEDC PWM timers smoothly update motor speeds at 20kHz with zero motor hum.",
    "connections": [
      {
        "from": "ESP32 GPIO 18 (PWM)",
        "to": "TB6612 PWMA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "ESP32 GPIO 19",
        "to": "TB6612 AIN1",
        "color": "#10b981",
        "note": "Left motor forward"
      },
      {
        "from": "ESP32 GPIO 21",
        "to": "TB6612 AIN2",
        "color": "#10b981",
        "note": "Left motor backward"
      },
      {
        "from": "ESP32 GPIO 22",
        "to": "TB6612 BIN1",
        "color": "#10b981",
        "note": "Right motor forward"
      },
      {
        "from": "ESP32 GPIO 23",
        "to": "TB6612 BIN2",
        "color": "#10b981",
        "note": "Right motor backward"
      },
      {
        "from": "ESP32 GPIO 25 (PWM)",
        "to": "TB6612 PWMB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "ESP32 GPIO 33",
        "to": "TB6612 STBY",
        "color": "#8b5cf6",
        "note": "Driver enable"
      },
      {
        "from": "ESP32 GND",
        "to": "TB6612 GND & Battery (-)",
        "color": "#0f172a",
        "note": "Common ground reference"
      },
      {
        "from": "TB6612 AO1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 AO2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return line"
      },
      {
        "from": "TB6612 BO1 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 BO2 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return line"
      }
    ],
    "image": "assets/schematics/esp32-wifi-web-teleop-rover-step-6.png"
  },
  "esp32-wifi-web-teleop-rover-7": {
    "title": "Step 7: Failsafe Watchdog & Field Driving",
    "description": "Robotics safety is paramount. If your phone battery dies, WiFi drops out, or you walk out of range (~30 meters), you don't want a runaway robot. Our code includes a 500ms heartbeat watchdog timer: if no command packet is received within 500ms, the robot immediately brakes all motors to a dead stop.",
    "connections": [
      {
        "from": "ESP32 GPIO 18 (PWM)",
        "to": "TB6612 PWMA",
        "color": "#f59e0b",
        "note": "Left motor speed control"
      },
      {
        "from": "ESP32 GPIO 19",
        "to": "TB6612 AIN1",
        "color": "#10b981",
        "note": "Left motor forward"
      },
      {
        "from": "ESP32 GPIO 21",
        "to": "TB6612 AIN2",
        "color": "#10b981",
        "note": "Left motor backward"
      },
      {
        "from": "ESP32 GPIO 22",
        "to": "TB6612 BIN1",
        "color": "#10b981",
        "note": "Right motor forward"
      },
      {
        "from": "ESP32 GPIO 23",
        "to": "TB6612 BIN2",
        "color": "#10b981",
        "note": "Right motor backward"
      },
      {
        "from": "ESP32 GPIO 25 (PWM)",
        "to": "TB6612 PWMB",
        "color": "#f59e0b",
        "note": "Right motor speed control"
      },
      {
        "from": "ESP32 GPIO 33",
        "to": "TB6612 STBY",
        "color": "#8b5cf6",
        "note": "Driver enable"
      },
      {
        "from": "ESP32 GND",
        "to": "TB6612 GND & Battery (-)",
        "color": "#0f172a",
        "note": "Common ground reference"
      },
      {
        "from": "TB6612 AO1 (Motor A+)",
        "to": "Left TT Motor (+)",
        "color": "#eab308",
        "note": "Left DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 AO2 (Motor A-)",
        "to": "Left TT Motor (-)",
        "color": "#0f172a",
        "note": "Left DC Motor Phase 2 return line"
      },
      {
        "from": "TB6612 BO1 (Motor B+)",
        "to": "Right TT Motor (+)",
        "color": "#eab308",
        "note": "Right DC Motor Phase 1 drive line"
      },
      {
        "from": "TB6612 BO2 (Motor B-)",
        "to": "Right TT Motor (-)",
        "color": "#0f172a",
        "note": "Right DC Motor Phase 2 return line"
      }
    ],
    "image": "assets/schematics/esp32-wifi-web-teleop-rover-step-7.png"
  }
};

window.StepSchematicsManager = class {
  static getSchematic(guideId, stepNumber) {
    const key = guideId + '-' + stepNumber;
    if (STEP_SCHEMATICS_DATABASE[key]) {
      return STEP_SCHEMATICS_DATABASE[key];
    }
    for (const k in STEP_SCHEMATICS_DATABASE) {
      if (k.startsWith(guideId) && k.endsWith('-' + stepNumber)) {
        return STEP_SCHEMATICS_DATABASE[k];
      }
    }
    return this.generateGenericSchematic(guideId, stepNumber);
  }

  static generateGenericSchematic(guideId, stepNumber) {
    return {
      title: 'Step ' + stepNumber + ': Hardware Wiring & Circuit Schematic',
      description: 'Hardware pinout and circuit connections blueprint for Step ' + stepNumber + '.',
      connections: [],
      image: 'assets/schematics/' + guideId + '-step-' + stepNumber + '.png'
    };
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { STEP_SCHEMATICS_DATABASE };
}

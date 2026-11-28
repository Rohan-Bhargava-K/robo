# 🤖 RoboBuilds.in — Master Schematic Image Creation Prompts
This document contains **ready-to-copy AI prompts** specifically engineered to generate clean, professional, non-hallucinated robotics circuit diagrams and breadboard wiring schematics.
You can paste these prompts directly into **Midjourney (v6.1)**, **ChatGPT / DALL·E 3**, **Flux 1.1 Pro**, or **Google Imagen 3**.

---

## 🎨 Universal Master Prompt Formula
Whenever you generate a schematic, use this proven architectural prompt structure:

```text
[STYLE]: Professional technical electronics wiring diagram, Fritzing and Cirkit Designer CAD style, clean orthographic top-down or 3D isometric benchtop view.
[COMPONENTS]: [Microcontroller, Motor Driver, Sensors, Power Source, Motors, Breadboard]. Clearly visible physical boards with accurate pinout headers and silkscreen markings.
[WIRING]: Neat, color-coded orthogonal jumper wires with 90-degree Manhattan routing. Red wires for positive power (+5V/VCC/7.4V), Black/Navy wires for common ground (GND), Green and Yellow wires for logic/control signals (IN1-IN4, Trig, Echo), and Orange/Amber wires for PWM speed and servo signal lines.
[BACKGROUND & AESTHETIC]: Clean dark blueprint slate-navy background (#0a101d) with subtle technical engineering grid lines. High contrast, crisp vector clarity, sharp pin labels, studio lighting, technical STEM robotics documentation --ar 16:9 --style raw
```

### 🚫 Negative Prompt (Quality Guardrails)
For tools that accept negative prompts (Midjourney, Flux, Stable Diffusion):
```text
tangled wire mess, messy floating components, cartoon characters, human hands, solder smoke, photorealistic clutter, blurry text, illegible gibberish, artistic watercolor, 3d render artifacts, watermark, low resolution
```

---

## ⚡ Part 1: The 4 Master Circuit Architectures (Tab 03 Circuits)
These 4 images are used in **03 / Circuits** of the web platform.

### 📍 Architecture: Arduino Uno Smart Plant Irrigation System
- **Target Filename:** `assets/schematics/circuit-arduino-smart-irrigation.png`
- **Ready-to-use Prompt:**
```text
Professional technical electronics breadboard wiring diagram, Cirkit Designer and Fritzing CAD style, clean 3D isometric bench view. Components: Arduino Uno R3 board, full-size white solderless breadboard with red (+) and blue (-) power rails, Capacitive Soil Moisture Sensor v2.0 probe, DHT11 temperature/humidity sensor, 0.96-inch I2C SSD1306 OLED display screen, 5V single-channel relay module connected to a small 5V submersible water pump, and KY-040 rotary encoder module. Crisp, color-coded DuPont jumper wires routed with clean 90-degree Manhattan bends: Red wires for +5V rail distribution, Black and Cyan wires for star common ground, Yellow and Green wires for I2C data (SDA/SCL) and analog sensor pins, Orange wire for relay trigger. Dark slate blueprint background with engineering grid, sharp pin headers, professional DIY electronics illustration --ar 16:9 --style raw
```

### 📍 Architecture: Arduino Uno + L298N Dual H-Bridge Differential Drive Rover
- **Target Filename:** `assets/schematics/circuit-arduino-l298n.png`
- **Ready-to-use Prompt:**
```text
Technical electronics hardware wiring diagram, Fritzing CAD style, orthographic top-down workbench perspective. Components: Blue Arduino Uno R3 microcontroller board, red L298N dual H-bridge motor driver module with black extruded aluminum heatsink and screw terminals, two yellow TT DC gear motors with black rubber drive wheels, front HC-SR04 ultrasonic distance sensor mounted on a small blue SG90 micro servo, and a 2S 18650 Li-ion battery holder (7.4V nominal). Neat, color-coded jumper wires: Thick Red wire from battery to L298N 12V terminal, Thick Black wire from battery to L298N GND and Arduino GND (star common ground tie), Red 5V wire from driver to Arduino 5V, Yellow and Green control wires from Arduino D6-D9 to L298N IN1-IN4, Orange PWM wires to ENA/ENB, Green and Blue wires to HC-SR04 Trig/Echo pins D11/D12. Dark navy blueprint background with technical grid, crisp pin labels, 8k resolution --ar 16:9 --style raw
```

### 📍 Architecture: ESP32 + TB6612FNG MOSFET Motor Driver Teleoperation Rover
- **Target Filename:** `assets/schematics/circuit-esp32-tb6612.png`
- **Ready-to-use Prompt:**
```text
Modern high-efficiency robotics wiring schematic, Cirkit Designer engineering blueprint style, 3D isometric view. Components: ESP32 30-pin NodeMCU development board with silver metal RF shield, small red TB6612FNG dual MOSFET motor driver carrier board on a half-size breadboard, two yellow TT DC gearmotors with rubber wheels, LM2596 buck converter module with brass potentiometer screw, and dual 18650 battery pack (7.4V). Color-coded orthogonal wiring: Thick Red wire feeding motor driver VM terminal at 7.4V, regulated 5V wire feeding ESP32 Vin, common black ground line tying all GND pins, Purple standby wire (STBY), Yellow and Green wires connecting ESP32 GPIOs to PWMA, PWMB, AIN1, AIN2, BIN1, BIN2. Clean dark technical background, sharp silkscreen text, studio documentation illustration --ar 16:9 --style raw
```

### 📍 Architecture: Arduino Uno + PCA9685 16-Channel 12-Bit PWM Servo Bus Architecture
- **Target Filename:** `assets/schematics/circuit-arduino-pca9685.png`
- **Ready-to-use Prompt:**
```text
Precision robotic servo bus schematic, technical Fritzing CAD style, clean benchtop view. Components: Arduino Uno R3 board, blue PCA9685 16-channel 12-bit I2C PWM driver breakout board, four black MG996R high-torque metal gear servos with 3-pin servo leads, and an external 5V 5A regulated power supply connected to the PCA9685 screw terminal. Wire connections: Yellow SDA wire from Arduino A4 to PCA9685 SDA, Green SCL wire from Arduino A5 to PCA9685 SCL, Red 5V logic wire, and Black common ground line connecting Arduino GND and external power supply GND. Cleanly arranged color-coded 3-pin servo cables (Brown GND, Red VCC, Orange Signal) plugged into channels 0 to 3. Dark slate background with blueprint grid, sharp vector lines, high-definition CAD graphic --ar 16:9 --style raw
```

---

## 🛠️ Part 2: Step-by-Step Prompts for All 41 Guides (194 Steps)
Place these images inside `assets/schematics/` using the exact specified filenames.

### 📁 Guide: Build an Obstacle-Avoiding Car (HC-SR04 + L298N + 2 Motors) (`obstacle-avoiding-robot`)
*Category: Autonomous Rovers | Level: Beginner | Controller: Arduino Uno | Driver: L298N*

#### 🔹 Step 1: Chassis & Mechanical Assembly
- **Filename:** `assets/schematics/obstacle-avoiding-robot-step-1.png`
- **Procedure Summary:** Peel the protective kraft paper film off your acrylic chassis. Secure the two yellow TT gear motors to the chassis brackets using the long M...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Chassis & Mechanical Assembly'. Hardware setup for Build an Obstacle-Avoiding Car (HC-SR04 + L298N + 2 Motors): Arduino Uno microcontroller, L298N motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: The Golden Rule of Power & Ground
- **Filename:** `assets/schematics/obstacle-avoiding-robot-step-2.png`
- **Procedure Summary:** Never use a single 9V rectangular alkaline battery for DC motors! 9V batteries have high internal resistance (~2Ω) and cannot deliver the 1A...
- **Connections (17 wire paths):**
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA (remove jumper)` (Left motor speed control)
  * `Arduino Pin D6` &rarr; `L298N IN1` (Left motor direction pin 1)
  * `Arduino Pin D7` &rarr; `L298N IN2` (Left motor direction pin 2)
  * `Arduino Pin D8` &rarr; `L298N IN3` (Right motor direction pin 1)
  * `Arduino Pin D9` &rarr; `L298N IN4` (Right motor direction pin 2)
  * *(and 12 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'The Golden Rule of Power & Ground'. Hardware setup for Build an Obstacle-Avoiding Car (HC-SR04 + L298N + 2 Motors): Arduino Uno microcontroller, L298N motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin D5 (PWM) to L298N ENA (remove jumper) (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981); Arduino Pin D7 to L298N IN2 (#10b981); Arduino Pin D8 to L298N IN3 (#10b981); Arduino Pin D9 to L298N IN4 (#10b981); Arduino Pin D10 (PWM) to L298N ENB (remove jumper) (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Wiring the L298N Motor Driver
- **Filename:** `assets/schematics/obstacle-avoiding-robot-step-3.png`
- **Procedure Summary:** Connect the left motor wires to OUT1 and OUT2 screw terminals. Connect the right motor wires to OUT3 and OUT4. Remove the black jumper caps ...
- **Connections (17 wire paths):**
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA (remove jumper)` (Left motor speed control)
  * `Arduino Pin D6` &rarr; `L298N IN1` (Left motor direction pin 1)
  * `Arduino Pin D7` &rarr; `L298N IN2` (Left motor direction pin 2)
  * `Arduino Pin D8` &rarr; `L298N IN3` (Right motor direction pin 1)
  * `Arduino Pin D9` &rarr; `L298N IN4` (Right motor direction pin 2)
  * *(and 12 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Wiring the L298N Motor Driver'. Hardware setup for Build an Obstacle-Avoiding Car (HC-SR04 + L298N + 2 Motors): Arduino Uno microcontroller, L298N motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin D5 (PWM) to L298N ENA (remove jumper) (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981); Arduino Pin D7 to L298N IN2 (#10b981); Arduino Pin D8 to L298N IN3 (#10b981); Arduino Pin D9 to L298N IN4 (#10b981); Arduino Pin D10 (PWM) to L298N ENB (remove jumper) (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Mounting the Ultrasonic Sensor & Servo
- **Filename:** `assets/schematics/obstacle-avoiding-robot-step-4.png`
- **Procedure Summary:** Attach the SG90 micro-servo near the front lip of the chassis facing directly forward. Center the servo at 90 degrees using a quick calibrat...
- **Connections (17 wire paths):**
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA (remove jumper)` (Left motor speed control)
  * `Arduino Pin D6` &rarr; `L298N IN1` (Left motor direction pin 1)
  * `Arduino Pin D7` &rarr; `L298N IN2` (Left motor direction pin 2)
  * `Arduino Pin D8` &rarr; `L298N IN3` (Right motor direction pin 1)
  * `Arduino Pin D9` &rarr; `L298N IN4` (Right motor direction pin 2)
  * *(and 12 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Mounting the Ultrasonic Sensor & Servo'. Hardware setup for Build an Obstacle-Avoiding Car (HC-SR04 + L298N + 2 Motors): Arduino Uno microcontroller, L298N motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin D5 (PWM) to L298N ENA (remove jumper) (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981); Arduino Pin D7 to L298N IN2 (#10b981); Arduino Pin D8 to L298N IN3 (#10b981); Arduino Pin D9 to L298N IN4 (#10b981); Arduino Pin D10 (PWM) to L298N ENB (remove jumper) (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 5: Sonar Calibration & Echo Verification Test
- **Filename:** `assets/schematics/obstacle-avoiding-robot-step-5.png`
- **Procedure Summary:** Before running autonomous navigation, test the ultrasonic distance sensor in isolation. Upload a quick distance verification sketch. Open Se...
- **Connections (17 wire paths):**
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA (remove jumper)` (Left motor speed control)
  * `Arduino Pin D6` &rarr; `L298N IN1` (Left motor direction pin 1)
  * `Arduino Pin D7` &rarr; `L298N IN2` (Left motor direction pin 2)
  * `Arduino Pin D8` &rarr; `L298N IN3` (Right motor direction pin 1)
  * `Arduino Pin D9` &rarr; `L298N IN4` (Right motor direction pin 2)
  * *(and 12 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 5: 'Sonar Calibration & Echo Verification Test'. Hardware setup for Build an Obstacle-Avoiding Car (HC-SR04 + L298N + 2 Motors): Arduino Uno microcontroller, L298N motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin D5 (PWM) to L298N ENA (remove jumper) (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981); Arduino Pin D7 to L298N IN2 (#10b981); Arduino Pin D8 to L298N IN3 (#10b981); Arduino Pin D9 to L298N IN4 (#10b981); Arduino Pin D10 (PWM) to L298N ENB (remove jumper) (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 6: Upload the Autonomous Navigation Code
- **Filename:** `assets/schematics/obstacle-avoiding-robot-step-6.png`
- **Procedure Summary:** Upload the complete firmware sketch below to your Arduino Uno using the Arduino IDE. The algorithm drives forward while continuously pinging...
- **Connections (17 wire paths):**
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA (remove jumper)` (Left motor speed control)
  * `Arduino Pin D6` &rarr; `L298N IN1` (Left motor direction pin 1)
  * `Arduino Pin D7` &rarr; `L298N IN2` (Left motor direction pin 2)
  * `Arduino Pin D8` &rarr; `L298N IN3` (Right motor direction pin 1)
  * `Arduino Pin D9` &rarr; `L298N IN4` (Right motor direction pin 2)
  * *(and 12 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 6: 'Upload the Autonomous Navigation Code'. Hardware setup for Build an Obstacle-Avoiding Car (HC-SR04 + L298N + 2 Motors): Arduino Uno microcontroller, L298N motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin D5 (PWM) to L298N ENA (remove jumper) (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981); Arduino Pin D7 to L298N IN2 (#10b981); Arduino Pin D8 to L298N IN3 (#10b981); Arduino Pin D9 to L298N IN4 (#10b981); Arduino Pin D10 (PWM) to L298N ENB (remove jumper) (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 7: Testing, Tuning & Speed Calibration
- **Filename:** `assets/schematics/obstacle-avoiding-robot-step-7.png`
- **Procedure Summary:** Place the robot on a flat, smooth floor (avoid high-pile rugs). Turn on the power switch. Test whether both wheels rotate at similar speeds....
- **Connections (17 wire paths):**
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA (remove jumper)` (Left motor speed control)
  * `Arduino Pin D6` &rarr; `L298N IN1` (Left motor direction pin 1)
  * `Arduino Pin D7` &rarr; `L298N IN2` (Left motor direction pin 2)
  * `Arduino Pin D8` &rarr; `L298N IN3` (Right motor direction pin 1)
  * `Arduino Pin D9` &rarr; `L298N IN4` (Right motor direction pin 2)
  * *(and 12 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 7: 'Testing, Tuning & Speed Calibration'. Hardware setup for Build an Obstacle-Avoiding Car (HC-SR04 + L298N + 2 Motors): Arduino Uno microcontroller, L298N motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin D5 (PWM) to L298N ENA (remove jumper) (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981); Arduino Pin D7 to L298N IN2 (#10b981); Arduino Pin D8 to L298N IN3 (#10b981); Arduino Pin D9 to L298N IN4 (#10b981); Arduino Pin D10 (PWM) to L298N ENB (remove jumper) (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a Line-Following Robot (2 IR Sensors + L298N + 2 Motors) (`line-following-robot-2-ir`)
*Category: Line Trackers | Level: Beginner | Controller: Arduino Uno | Driver: l298n*

#### 🔹 Step 1: Chassis Assembly & Caster Wheel Alignment
- **Filename:** `assets/schematics/line-following-robot-2-ir-step-1.png`
- **Procedure Summary:** Chassis Assembly & Caster Wheel Alignment...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Chassis Assembly & Caster Wheel Alignment'. Hardware setup for Build a Line-Following Robot (2 IR Sensors + L298N + 2 Motors): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Mounting the Dual TCRT5000 IR Sensor Array
- **Filename:** `assets/schematics/line-following-robot-2-ir-step-2.png`
- **Procedure Summary:** Mounting the Dual TCRT5000 IR Sensor Array...
- **Connections (18 wire paths):**
  * `Left TCRT5000 DO (Digital Out)` &rarr; `Arduino Pin D2` (Reads digital reflection state of left sensor (HIGH on white, LOW on black))
  * `Right TCRT5000 DO (Digital Out)` &rarr; `Arduino Pin D3` (Reads digital reflection state of right sensor (HIGH on white, LOW on black))
  * `TCRT5000 VCC (Both)` &rarr; `Arduino 5V Power Rail` (Powers internal IR emitter LEDs and LM393 comparators)
  * `TCRT5000 GND (Both)` &rarr; `Arduino GND Rail` (Common ground reference)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA (remove jumper)` (Left motor PWM speed control (0-255))
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Mounting the Dual TCRT5000 IR Sensor Array'. Hardware setup for Build a Line-Following Robot (2 IR Sensors + L298N + 2 Motors): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left TCRT5000 DO (Digital Out) to Arduino Pin D2 (#8b5cf6); Right TCRT5000 DO (Digital Out) to Arduino Pin D3 (#8b5cf6); TCRT5000 VCC (Both) to Arduino 5V Power Rail (#ef4444); TCRT5000 GND (Both) to Arduino GND Rail (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (remove jumper) (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Wiring the L298N Dual H-Bridge & Establishing Common Ground
- **Filename:** `assets/schematics/line-following-robot-2-ir-step-3.png`
- **Procedure Summary:** Wiring the L298N Dual H-Bridge & Establishing Common Ground...
- **Connections (18 wire paths):**
  * `Left TCRT5000 DO (Digital Out)` &rarr; `Arduino Pin D2` (Reads digital reflection state of left sensor (HIGH on white, LOW on black))
  * `Right TCRT5000 DO (Digital Out)` &rarr; `Arduino Pin D3` (Reads digital reflection state of right sensor (HIGH on white, LOW on black))
  * `TCRT5000 VCC (Both)` &rarr; `Arduino 5V Power Rail` (Powers internal IR emitter LEDs and LM393 comparators)
  * `TCRT5000 GND (Both)` &rarr; `Arduino GND Rail` (Common ground reference)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA (remove jumper)` (Left motor PWM speed control (0-255))
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Wiring the L298N Dual H-Bridge & Establishing Common Ground'. Hardware setup for Build a Line-Following Robot (2 IR Sensors + L298N + 2 Motors): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left TCRT5000 DO (Digital Out) to Arduino Pin D2 (#8b5cf6); Right TCRT5000 DO (Digital Out) to Arduino Pin D3 (#8b5cf6); TCRT5000 VCC (Both) to Arduino 5V Power Rail (#ef4444); TCRT5000 GND (Both) to Arduino GND Rail (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (remove jumper) (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Connecting Sensor Lines & PWM Control Pins to Arduino
- **Filename:** `assets/schematics/line-following-robot-2-ir-step-4.png`
- **Procedure Summary:** Connecting Sensor Lines & PWM Control Pins to Arduino...
- **Connections (18 wire paths):**
  * `Left TCRT5000 DO (Digital Out)` &rarr; `Arduino Pin D2` (Reads digital reflection state of left sensor (HIGH on white, LOW on black))
  * `Right TCRT5000 DO (Digital Out)` &rarr; `Arduino Pin D3` (Reads digital reflection state of right sensor (HIGH on white, LOW on black))
  * `TCRT5000 VCC (Both)` &rarr; `Arduino 5V Power Rail` (Powers internal IR emitter LEDs and LM393 comparators)
  * `TCRT5000 GND (Both)` &rarr; `Arduino GND Rail` (Common ground reference)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA (remove jumper)` (Left motor PWM speed control (0-255))
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Connecting Sensor Lines & PWM Control Pins to Arduino'. Hardware setup for Build a Line-Following Robot (2 IR Sensors + L298N + 2 Motors): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left TCRT5000 DO (Digital Out) to Arduino Pin D2 (#8b5cf6); Right TCRT5000 DO (Digital Out) to Arduino Pin D3 (#8b5cf6); TCRT5000 VCC (Both) to Arduino 5V Power Rail (#ef4444); TCRT5000 GND (Both) to Arduino GND Rail (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (remove jumper) (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 5: Sensor Calibration & Potentiometer Tuning
- **Filename:** `assets/schematics/line-following-robot-2-ir-step-5.png`
- **Procedure Summary:** Sensor Calibration & Potentiometer Tuning...
- **Connections (18 wire paths):**
  * `Left TCRT5000 DO (Digital Out)` &rarr; `Arduino Pin D2` (Reads digital reflection state of left sensor (HIGH on white, LOW on black))
  * `Right TCRT5000 DO (Digital Out)` &rarr; `Arduino Pin D3` (Reads digital reflection state of right sensor (HIGH on white, LOW on black))
  * `TCRT5000 VCC (Both)` &rarr; `Arduino 5V Power Rail` (Powers internal IR emitter LEDs and LM393 comparators)
  * `TCRT5000 GND (Both)` &rarr; `Arduino GND Rail` (Common ground reference)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA (remove jumper)` (Left motor PWM speed control (0-255))
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 5: 'Sensor Calibration & Potentiometer Tuning'. Hardware setup for Build a Line-Following Robot (2 IR Sensors + L298N + 2 Motors): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left TCRT5000 DO (Digital Out) to Arduino Pin D2 (#8b5cf6); Right TCRT5000 DO (Digital Out) to Arduino Pin D3 (#8b5cf6); TCRT5000 VCC (Both) to Arduino 5V Power Rail (#ef4444); TCRT5000 GND (Both) to Arduino GND Rail (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (remove jumper) (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 6: Upload Line-Tracking Firmware
- **Filename:** `assets/schematics/line-following-robot-2-ir-step-6.png`
- **Procedure Summary:** Upload Line-Tracking Firmware...
- **Connections (18 wire paths):**
  * `Left TCRT5000 DO (Digital Out)` &rarr; `Arduino Pin D2` (Reads digital reflection state of left sensor (HIGH on white, LOW on black))
  * `Right TCRT5000 DO (Digital Out)` &rarr; `Arduino Pin D3` (Reads digital reflection state of right sensor (HIGH on white, LOW on black))
  * `TCRT5000 VCC (Both)` &rarr; `Arduino 5V Power Rail` (Powers internal IR emitter LEDs and LM393 comparators)
  * `TCRT5000 GND (Both)` &rarr; `Arduino GND Rail` (Common ground reference)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA (remove jumper)` (Left motor PWM speed control (0-255))
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 6: 'Upload Line-Tracking Firmware'. Hardware setup for Build a Line-Following Robot (2 IR Sensors + L298N + 2 Motors): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left TCRT5000 DO (Digital Out) to Arduino Pin D2 (#8b5cf6); Right TCRT5000 DO (Digital Out) to Arduino Pin D3 (#8b5cf6); TCRT5000 VCC (Both) to Arduino 5V Power Rail (#ef4444); TCRT5000 GND (Both) to Arduino GND Rail (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (remove jumper) (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 7: Track Testing & Speed Optimization
- **Filename:** `assets/schematics/line-following-robot-2-ir-step-7.png`
- **Procedure Summary:** Track Testing & Speed Optimization...
- **Connections (18 wire paths):**
  * `Left TCRT5000 DO (Digital Out)` &rarr; `Arduino Pin D2` (Reads digital reflection state of left sensor (HIGH on white, LOW on black))
  * `Right TCRT5000 DO (Digital Out)` &rarr; `Arduino Pin D3` (Reads digital reflection state of right sensor (HIGH on white, LOW on black))
  * `TCRT5000 VCC (Both)` &rarr; `Arduino 5V Power Rail` (Powers internal IR emitter LEDs and LM393 comparators)
  * `TCRT5000 GND (Both)` &rarr; `Arduino GND Rail` (Common ground reference)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA (remove jumper)` (Left motor PWM speed control (0-255))
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 7: 'Track Testing & Speed Optimization'. Hardware setup for Build a Line-Following Robot (2 IR Sensors + L298N + 2 Motors): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left TCRT5000 DO (Digital Out) to Arduino Pin D2 (#8b5cf6); Right TCRT5000 DO (Digital Out) to Arduino Pin D3 (#8b5cf6); TCRT5000 VCC (Both) to Arduino 5V Power Rail (#ef4444); TCRT5000 GND (Both) to Arduino GND Rail (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (remove jumper) (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a Smartphone Bluetooth-Controlled Car (HC-05 + Phone App) (`bluetooth-controlled-car-hc05`)
*Category: IoT & Wireless | Level: Beginner | Controller: Arduino Uno | Driver: l298n*

#### 🔹 Step 1: Chassis Assembly & DC Gearmotor Wiring
- **Filename:** `assets/schematics/bluetooth-controlled-car-hc05-step-1.png`
- **Procedure Summary:** Chassis Assembly & DC Gearmotor Wiring...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Chassis Assembly & DC Gearmotor Wiring'. Hardware setup for Build a Smartphone Bluetooth-Controlled Car (HC-05 + Phone App): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: L298N Driver Installation & Power Rail Isolation
- **Filename:** `assets/schematics/bluetooth-controlled-car-hc05-step-2.png`
- **Procedure Summary:** L298N Driver Installation & Power Rail Isolation...
- **Connections (18 wire paths):**
  * `HC-05 TXD` &rarr; `Arduino Pin D2 (Software RX)` (Sends incoming phone serial commands to Arduino)
  * `Arduino Pin D3 (Software TX)` &rarr; `1kΩ Resistor -> HC-05 RXD` (Level-shifted transmission line (drops 5V to 3.3V safely with 2kΩ to GND))
  * `HC-05 VCC` &rarr; `Arduino 5V Pin` (Powers the HC-05 module's onboard 3.3V LDO regulator)
  * `HC-05 GND` &rarr; `Arduino GND` (Common ground reference)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor throttle speed)
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'L298N Driver Installation & Power Rail Isolation'. Hardware setup for Build a Smartphone Bluetooth-Controlled Car (HC-05 + Phone App): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: HC-05 TXD to Arduino Pin D2 (Software RX) (#06b6d4); Arduino Pin D3 (Software TX) to 1kΩ Resistor -> HC-05 RXD (#06b6d4); HC-05 VCC to Arduino 5V Pin (#ef4444); HC-05 GND to Arduino GND (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Wiring HC-05 with Voltage Divider Level Shifting
- **Filename:** `assets/schematics/bluetooth-controlled-car-hc05-step-3.png`
- **Procedure Summary:** Wiring HC-05 with Voltage Divider Level Shifting...
- **Connections (18 wire paths):**
  * `HC-05 TXD` &rarr; `Arduino Pin D2 (Software RX)` (Sends incoming phone serial commands to Arduino)
  * `Arduino Pin D3 (Software TX)` &rarr; `1kΩ Resistor -> HC-05 RXD` (Level-shifted transmission line (drops 5V to 3.3V safely with 2kΩ to GND))
  * `HC-05 VCC` &rarr; `Arduino 5V Pin` (Powers the HC-05 module's onboard 3.3V LDO regulator)
  * `HC-05 GND` &rarr; `Arduino GND` (Common ground reference)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor throttle speed)
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Wiring HC-05 with Voltage Divider Level Shifting'. Hardware setup for Build a Smartphone Bluetooth-Controlled Car (HC-05 + Phone App): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: HC-05 TXD to Arduino Pin D2 (Software RX) (#06b6d4); Arduino Pin D3 (Software TX) to 1kΩ Resistor -> HC-05 RXD (#06b6d4); HC-05 VCC to Arduino 5V Pin (#ef4444); HC-05 GND to Arduino GND (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Connecting Motor Control Lines to Arduino Uno
- **Filename:** `assets/schematics/bluetooth-controlled-car-hc05-step-4.png`
- **Procedure Summary:** Connecting Motor Control Lines to Arduino Uno...
- **Connections (18 wire paths):**
  * `HC-05 TXD` &rarr; `Arduino Pin D2 (Software RX)` (Sends incoming phone serial commands to Arduino)
  * `Arduino Pin D3 (Software TX)` &rarr; `1kΩ Resistor -> HC-05 RXD` (Level-shifted transmission line (drops 5V to 3.3V safely with 2kΩ to GND))
  * `HC-05 VCC` &rarr; `Arduino 5V Pin` (Powers the HC-05 module's onboard 3.3V LDO regulator)
  * `HC-05 GND` &rarr; `Arduino GND` (Common ground reference)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor throttle speed)
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Connecting Motor Control Lines to Arduino Uno'. Hardware setup for Build a Smartphone Bluetooth-Controlled Car (HC-05 + Phone App): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: HC-05 TXD to Arduino Pin D2 (Software RX) (#06b6d4); Arduino Pin D3 (Software TX) to 1kΩ Resistor -> HC-05 RXD (#06b6d4); HC-05 VCC to Arduino 5V Pin (#ef4444); HC-05 GND to Arduino GND (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 5: Upload Bluetooth Serial Parser Firmware
- **Filename:** `assets/schematics/bluetooth-controlled-car-hc05-step-5.png`
- **Procedure Summary:** Upload Bluetooth Serial Parser Firmware...
- **Connections (18 wire paths):**
  * `HC-05 TXD` &rarr; `Arduino Pin D2 (Software RX)` (Sends incoming phone serial commands to Arduino)
  * `Arduino Pin D3 (Software TX)` &rarr; `1kΩ Resistor -> HC-05 RXD` (Level-shifted transmission line (drops 5V to 3.3V safely with 2kΩ to GND))
  * `HC-05 VCC` &rarr; `Arduino 5V Pin` (Powers the HC-05 module's onboard 3.3V LDO regulator)
  * `HC-05 GND` &rarr; `Arduino GND` (Common ground reference)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor throttle speed)
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 5: 'Upload Bluetooth Serial Parser Firmware'. Hardware setup for Build a Smartphone Bluetooth-Controlled Car (HC-05 + Phone App): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: HC-05 TXD to Arduino Pin D2 (Software RX) (#06b6d4); Arduino Pin D3 (Software TX) to 1kΩ Resistor -> HC-05 RXD (#06b6d4); HC-05 VCC to Arduino 5V Pin (#ef4444); HC-05 GND to Arduino GND (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 6: Pairing Smartphone & Configuring Remote Controller App
- **Filename:** `assets/schematics/bluetooth-controlled-car-hc05-step-6.png`
- **Procedure Summary:** Pairing Smartphone & Configuring Remote Controller App...
- **Connections (18 wire paths):**
  * `HC-05 TXD` &rarr; `Arduino Pin D2 (Software RX)` (Sends incoming phone serial commands to Arduino)
  * `Arduino Pin D3 (Software TX)` &rarr; `1kΩ Resistor -> HC-05 RXD` (Level-shifted transmission line (drops 5V to 3.3V safely with 2kΩ to GND))
  * `HC-05 VCC` &rarr; `Arduino 5V Pin` (Powers the HC-05 module's onboard 3.3V LDO regulator)
  * `HC-05 GND` &rarr; `Arduino GND` (Common ground reference)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor throttle speed)
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 6: 'Pairing Smartphone & Configuring Remote Controller App'. Hardware setup for Build a Smartphone Bluetooth-Controlled Car (HC-05 + Phone App): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: HC-05 TXD to Arduino Pin D2 (Software RX) (#06b6d4); Arduino Pin D3 (Software TX) to 1kΩ Resistor -> HC-05 RXD (#06b6d4); HC-05 VCC to Arduino 5V Pin (#ef4444); HC-05 GND to Arduino GND (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 7: Road Testing, Speed Sliders & Safety Watchdogs
- **Filename:** `assets/schematics/bluetooth-controlled-car-hc05-step-7.png`
- **Procedure Summary:** Road Testing, Speed Sliders & Safety Watchdogs...
- **Connections (18 wire paths):**
  * `HC-05 TXD` &rarr; `Arduino Pin D2 (Software RX)` (Sends incoming phone serial commands to Arduino)
  * `Arduino Pin D3 (Software TX)` &rarr; `1kΩ Resistor -> HC-05 RXD` (Level-shifted transmission line (drops 5V to 3.3V safely with 2kΩ to GND))
  * `HC-05 VCC` &rarr; `Arduino 5V Pin` (Powers the HC-05 module's onboard 3.3V LDO regulator)
  * `HC-05 GND` &rarr; `Arduino GND` (Common ground reference)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor throttle speed)
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 7: 'Road Testing, Speed Sliders & Safety Watchdogs'. Hardware setup for Build a Smartphone Bluetooth-Controlled Car (HC-05 + Phone App): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: HC-05 TXD to Arduino Pin D2 (Software RX) (#06b6d4); Arduino Pin D3 (Software TX) to 1kΩ Resistor -> HC-05 RXD (#06b6d4); HC-05 VCC to Arduino 5V Pin (#ef4444); HC-05 GND to Arduino GND (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a Light-Following Robot (LDRs + Motors) (`light-following-robot-ldr`)
*Category: Autonomous Rovers | Level: Beginner | Controller: Arduino Uno | Driver: l298n*

#### 🔹 Step 1: Chassis Assembly & Motor Mounting
- **Filename:** `assets/schematics/light-following-robot-ldr-step-1.png`
- **Procedure Summary:** Chassis Assembly & Motor Mounting...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Chassis Assembly & Motor Mounting'. Hardware setup for Build a Light-Following Robot (LDRs + Motors): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Assembling the LDR Voltage Divider Eyes
- **Filename:** `assets/schematics/light-following-robot-ldr-step-2.png`
- **Procedure Summary:** Assembling the LDR Voltage Divider Eyes...
- **Connections (18 wire paths):**
  * `Left LDR Divider Midpoint` &rarr; `Arduino Pin A0 (Analog In)` (Measures left illumination voltage (0 - 5V / 0 - 1023 counts))
  * `Right LDR Divider Midpoint` &rarr; `Arduino Pin A1 (Analog In)` (Measures right illumination voltage (0 - 5V / 0 - 1023 counts))
  * `LDR Top Terminal (Both)` &rarr; `Arduino 5V Rail` (High side of light sensor voltage divider)
  * `10kΩ Bottom Terminal (Both)` &rarr; `Arduino GND Rail` (Low side of light sensor voltage divider)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor speed control)
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Assembling the LDR Voltage Divider Eyes'. Hardware setup for Build a Light-Following Robot (LDRs + Motors): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left LDR Divider Midpoint to Arduino Pin A0 (Analog In) (#f59e0b); Right LDR Divider Midpoint to Arduino Pin A1 (Analog In) (#f59e0b); LDR Top Terminal (Both) to Arduino 5V Rail (#ef4444); 10kΩ Bottom Terminal (Both) to Arduino GND Rail (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Connecting the L298N Driver to DC Motors
- **Filename:** `assets/schematics/light-following-robot-ldr-step-3.png`
- **Procedure Summary:** Connecting the L298N Driver to DC Motors...
- **Connections (18 wire paths):**
  * `Left LDR Divider Midpoint` &rarr; `Arduino Pin A0 (Analog In)` (Measures left illumination voltage (0 - 5V / 0 - 1023 counts))
  * `Right LDR Divider Midpoint` &rarr; `Arduino Pin A1 (Analog In)` (Measures right illumination voltage (0 - 5V / 0 - 1023 counts))
  * `LDR Top Terminal (Both)` &rarr; `Arduino 5V Rail` (High side of light sensor voltage divider)
  * `10kΩ Bottom Terminal (Both)` &rarr; `Arduino GND Rail` (Low side of light sensor voltage divider)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor speed control)
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Connecting the L298N Driver to DC Motors'. Hardware setup for Build a Light-Following Robot (LDRs + Motors): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left LDR Divider Midpoint to Arduino Pin A0 (Analog In) (#f59e0b); Right LDR Divider Midpoint to Arduino Pin A1 (Analog In) (#f59e0b); LDR Top Terminal (Both) to Arduino 5V Rail (#ef4444); 10kΩ Bottom Terminal (Both) to Arduino GND Rail (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Ambient Light Telemetry & Baseline Calibration
- **Filename:** `assets/schematics/light-following-robot-ldr-step-4.png`
- **Procedure Summary:** Ambient Light Telemetry & Baseline Calibration...
- **Connections (18 wire paths):**
  * `Left LDR Divider Midpoint` &rarr; `Arduino Pin A0 (Analog In)` (Measures left illumination voltage (0 - 5V / 0 - 1023 counts))
  * `Right LDR Divider Midpoint` &rarr; `Arduino Pin A1 (Analog In)` (Measures right illumination voltage (0 - 5V / 0 - 1023 counts))
  * `LDR Top Terminal (Both)` &rarr; `Arduino 5V Rail` (High side of light sensor voltage divider)
  * `10kΩ Bottom Terminal (Both)` &rarr; `Arduino GND Rail` (Low side of light sensor voltage divider)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor speed control)
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Ambient Light Telemetry & Baseline Calibration'. Hardware setup for Build a Light-Following Robot (LDRs + Motors): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left LDR Divider Midpoint to Arduino Pin A0 (Analog In) (#f59e0b); Right LDR Divider Midpoint to Arduino Pin A1 (Analog In) (#f59e0b); LDR Top Terminal (Both) to Arduino 5V Rail (#ef4444); 10kΩ Bottom Terminal (Both) to Arduino GND Rail (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 5: Upload the Phototaxis Steering Firmware
- **Filename:** `assets/schematics/light-following-robot-ldr-step-5.png`
- **Procedure Summary:** Upload the Phototaxis Steering Firmware...
- **Connections (18 wire paths):**
  * `Left LDR Divider Midpoint` &rarr; `Arduino Pin A0 (Analog In)` (Measures left illumination voltage (0 - 5V / 0 - 1023 counts))
  * `Right LDR Divider Midpoint` &rarr; `Arduino Pin A1 (Analog In)` (Measures right illumination voltage (0 - 5V / 0 - 1023 counts))
  * `LDR Top Terminal (Both)` &rarr; `Arduino 5V Rail` (High side of light sensor voltage divider)
  * `10kΩ Bottom Terminal (Both)` &rarr; `Arduino GND Rail` (Low side of light sensor voltage divider)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor speed control)
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 5: 'Upload the Phototaxis Steering Firmware'. Hardware setup for Build a Light-Following Robot (LDRs + Motors): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left LDR Divider Midpoint to Arduino Pin A0 (Analog In) (#f59e0b); Right LDR Divider Midpoint to Arduino Pin A1 (Analog In) (#f59e0b); LDR Top Terminal (Both) to Arduino 5V Rail (#ef4444); 10kΩ Bottom Terminal (Both) to Arduino GND Rail (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 6: Dynamic Flashlight Chasing Trials & Deadband Tuning
- **Filename:** `assets/schematics/light-following-robot-ldr-step-6.png`
- **Procedure Summary:** Dynamic Flashlight Chasing Trials & Deadband Tuning...
- **Connections (18 wire paths):**
  * `Left LDR Divider Midpoint` &rarr; `Arduino Pin A0 (Analog In)` (Measures left illumination voltage (0 - 5V / 0 - 1023 counts))
  * `Right LDR Divider Midpoint` &rarr; `Arduino Pin A1 (Analog In)` (Measures right illumination voltage (0 - 5V / 0 - 1023 counts))
  * `LDR Top Terminal (Both)` &rarr; `Arduino 5V Rail` (High side of light sensor voltage divider)
  * `10kΩ Bottom Terminal (Both)` &rarr; `Arduino GND Rail` (Low side of light sensor voltage divider)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor speed control)
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 6: 'Dynamic Flashlight Chasing Trials & Deadband Tuning'. Hardware setup for Build a Light-Following Robot (LDRs + Motors): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left LDR Divider Midpoint to Arduino Pin A0 (Analog In) (#f59e0b); Right LDR Divider Midpoint to Arduino Pin A1 (Analog In) (#f59e0b); LDR Top Terminal (Both) to Arduino 5V Rail (#ef4444); 10kΩ Bottom Terminal (Both) to Arduino GND Rail (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a Servo-Based Head & Sonar Radar Scanner (Servo + Ultrasonic) (`servo-ultrasonic-radar-scanner`)
*Category: Electronics & Theory | Level: Beginner | Controller: Arduino Uno | Driver: servo-sg90*

#### 🔹 Step 1: Centering the SG90 Servo Horn
- **Filename:** `assets/schematics/servo-ultrasonic-radar-scanner-step-1.png`
- **Procedure Summary:** Centering the SG90 Servo Horn...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Centering the SG90 Servo Horn'. Hardware setup for Build a Servo-Based Head & Sonar Radar Scanner (Servo + Ultrasonic): Arduino Uno microcontroller, servo-sg90 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Mounting the HC-SR04 Ultrasonic Eyes to the Pan Horn
- **Filename:** `assets/schematics/servo-ultrasonic-radar-scanner-step-2.png`
- **Procedure Summary:** Mounting the HC-SR04 Ultrasonic Eyes to the Pan Horn...
- **Connections (7 wire paths):**
  * `SG90 Servo Signal (Orange)` &rarr; `Arduino Pin D9 (PWM)` (Delivers 50Hz PWM pulse train (1000µs - 2000µs) for angle position)
  * `SG90 Servo Power (Red)` &rarr; `Arduino 5V Pin` (Powers internal servo motor and potentiometer circuit)
  * `SG90 Servo Ground (Brown)` &rarr; `Arduino GND Pin` (Servo electrical ground)
  * `HC-SR04 Trig Pin` &rarr; `Arduino Pin D10` (Sends 10 microsecond trigger pulse to fire acoustic burst)
  * `HC-SR04 Echo Pin` &rarr; `Arduino Pin D11` (Returns HIGH pulse proportional to sound travel time)
  * *(and 2 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Mounting the HC-SR04 Ultrasonic Eyes to the Pan Horn'. Hardware setup for Build a Servo-Based Head & Sonar Radar Scanner (Servo + Ultrasonic): Arduino Uno microcontroller, servo-sg90 motor driver stage, power rails, and associated sensors/actuators. Wiring details: SG90 Servo Signal (Orange) to Arduino Pin D9 (PWM) (#f59e0b); SG90 Servo Power (Red) to Arduino 5V Pin (#ef4444); SG90 Servo Ground (Brown) to Arduino GND Pin (#0f172a); HC-SR04 Trig Pin to Arduino Pin D10 (#10b981); HC-SR04 Echo Pin to Arduino Pin D11 (#06b6d4); HC-SR04 VCC to Arduino 5V Pin (#ef4444). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Breadboard Wiring & Decoupling
- **Filename:** `assets/schematics/servo-ultrasonic-radar-scanner-step-3.png`
- **Procedure Summary:** Breadboard Wiring & Decoupling...
- **Connections (7 wire paths):**
  * `SG90 Servo Signal (Orange)` &rarr; `Arduino Pin D9 (PWM)` (Delivers 50Hz PWM pulse train (1000µs - 2000µs) for angle position)
  * `SG90 Servo Power (Red)` &rarr; `Arduino 5V Pin` (Powers internal servo motor and potentiometer circuit)
  * `SG90 Servo Ground (Brown)` &rarr; `Arduino GND Pin` (Servo electrical ground)
  * `HC-SR04 Trig Pin` &rarr; `Arduino Pin D10` (Sends 10 microsecond trigger pulse to fire acoustic burst)
  * `HC-SR04 Echo Pin` &rarr; `Arduino Pin D11` (Returns HIGH pulse proportional to sound travel time)
  * *(and 2 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Breadboard Wiring & Decoupling'. Hardware setup for Build a Servo-Based Head & Sonar Radar Scanner (Servo + Ultrasonic): Arduino Uno microcontroller, servo-sg90 motor driver stage, power rails, and associated sensors/actuators. Wiring details: SG90 Servo Signal (Orange) to Arduino Pin D9 (PWM) (#f59e0b); SG90 Servo Power (Red) to Arduino 5V Pin (#ef4444); SG90 Servo Ground (Brown) to Arduino GND Pin (#0f172a); HC-SR04 Trig Pin to Arduino Pin D10 (#10b981); HC-SR04 Echo Pin to Arduino Pin D11 (#06b6d4); HC-SR04 VCC to Arduino 5V Pin (#ef4444). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Writing the Non-Blocking Sweeping Radar Firmware
- **Filename:** `assets/schematics/servo-ultrasonic-radar-scanner-step-4.png`
- **Procedure Summary:** Writing the Non-Blocking Sweeping Radar Firmware...
- **Connections (7 wire paths):**
  * `SG90 Servo Signal (Orange)` &rarr; `Arduino Pin D9 (PWM)` (Delivers 50Hz PWM pulse train (1000µs - 2000µs) for angle position)
  * `SG90 Servo Power (Red)` &rarr; `Arduino 5V Pin` (Powers internal servo motor and potentiometer circuit)
  * `SG90 Servo Ground (Brown)` &rarr; `Arduino GND Pin` (Servo electrical ground)
  * `HC-SR04 Trig Pin` &rarr; `Arduino Pin D10` (Sends 10 microsecond trigger pulse to fire acoustic burst)
  * `HC-SR04 Echo Pin` &rarr; `Arduino Pin D11` (Returns HIGH pulse proportional to sound travel time)
  * *(and 2 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Writing the Non-Blocking Sweeping Radar Firmware'. Hardware setup for Build a Servo-Based Head & Sonar Radar Scanner (Servo + Ultrasonic): Arduino Uno microcontroller, servo-sg90 motor driver stage, power rails, and associated sensors/actuators. Wiring details: SG90 Servo Signal (Orange) to Arduino Pin D9 (PWM) (#f59e0b); SG90 Servo Power (Red) to Arduino 5V Pin (#ef4444); SG90 Servo Ground (Brown) to Arduino GND Pin (#0f172a); HC-SR04 Trig Pin to Arduino Pin D10 (#10b981); HC-SR04 Echo Pin to Arduino Pin D11 (#06b6d4); HC-SR04 VCC to Arduino 5V Pin (#ef4444). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 5: Telemetry Verification & Sector Obstacle Detection
- **Filename:** `assets/schematics/servo-ultrasonic-radar-scanner-step-5.png`
- **Procedure Summary:** Telemetry Verification & Sector Obstacle Detection...
- **Connections (7 wire paths):**
  * `SG90 Servo Signal (Orange)` &rarr; `Arduino Pin D9 (PWM)` (Delivers 50Hz PWM pulse train (1000µs - 2000µs) for angle position)
  * `SG90 Servo Power (Red)` &rarr; `Arduino 5V Pin` (Powers internal servo motor and potentiometer circuit)
  * `SG90 Servo Ground (Brown)` &rarr; `Arduino GND Pin` (Servo electrical ground)
  * `HC-SR04 Trig Pin` &rarr; `Arduino Pin D10` (Sends 10 microsecond trigger pulse to fire acoustic burst)
  * `HC-SR04 Echo Pin` &rarr; `Arduino Pin D11` (Returns HIGH pulse proportional to sound travel time)
  * *(and 2 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 5: 'Telemetry Verification & Sector Obstacle Detection'. Hardware setup for Build a Servo-Based Head & Sonar Radar Scanner (Servo + Ultrasonic): Arduino Uno microcontroller, servo-sg90 motor driver stage, power rails, and associated sensors/actuators. Wiring details: SG90 Servo Signal (Orange) to Arduino Pin D9 (PWM) (#f59e0b); SG90 Servo Power (Red) to Arduino 5V Pin (#ef4444); SG90 Servo Ground (Brown) to Arduino GND Pin (#0f172a); HC-SR04 Trig Pin to Arduino Pin D10 (#10b981); HC-SR04 Echo Pin to Arduino Pin D11 (#06b6d4); HC-SR04 VCC to Arduino 5V Pin (#ef4444). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 6: Processing PC Radar GUI Visualization (Optional)
- **Filename:** `assets/schematics/servo-ultrasonic-radar-scanner-step-6.png`
- **Procedure Summary:** Processing PC Radar GUI Visualization (Optional)...
- **Connections (7 wire paths):**
  * `SG90 Servo Signal (Orange)` &rarr; `Arduino Pin D9 (PWM)` (Delivers 50Hz PWM pulse train (1000µs - 2000µs) for angle position)
  * `SG90 Servo Power (Red)` &rarr; `Arduino 5V Pin` (Powers internal servo motor and potentiometer circuit)
  * `SG90 Servo Ground (Brown)` &rarr; `Arduino GND Pin` (Servo electrical ground)
  * `HC-SR04 Trig Pin` &rarr; `Arduino Pin D10` (Sends 10 microsecond trigger pulse to fire acoustic burst)
  * `HC-SR04 Echo Pin` &rarr; `Arduino Pin D11` (Returns HIGH pulse proportional to sound travel time)
  * *(and 2 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 6: 'Processing PC Radar GUI Visualization (Optional)'. Hardware setup for Build a Servo-Based Head & Sonar Radar Scanner (Servo + Ultrasonic): Arduino Uno microcontroller, servo-sg90 motor driver stage, power rails, and associated sensors/actuators. Wiring details: SG90 Servo Signal (Orange) to Arduino Pin D9 (PWM) (#f59e0b); SG90 Servo Power (Red) to Arduino 5V Pin (#ef4444); SG90 Servo Ground (Brown) to Arduino GND Pin (#0f172a); HC-SR04 Trig Pin to Arduino Pin D10 (#10b981); HC-SR04 Echo Pin to Arduino Pin D11 (#06b6d4); HC-SR04 VCC to Arduino 5V Pin (#ef4444). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a Wall-Following Robot (Side Ultrasonic Sonar + L298N) (`wall-following-robot-ultrasonic`)
*Category: Autonomous Rovers | Level: Beginner | Controller: Arduino Uno | Driver: l298n*

#### 🔹 Step 1: Chassis Assembly & Dual Sonar Orientation
- **Filename:** `assets/schematics/wall-following-robot-ultrasonic-step-1.png`
- **Procedure Summary:** Chassis Assembly & Dual Sonar Orientation...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Chassis Assembly & Dual Sonar Orientation'. Hardware setup for Build a Wall-Following Robot (Side Ultrasonic Sonar + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Power Stage & Motor Wiring
- **Filename:** `assets/schematics/wall-following-robot-ultrasonic-step-2.png`
- **Procedure Summary:** Power Stage & Motor Wiring...
- **Connections (18 wire paths):**
  * `Front HC-SR04 Trig Pin` &rarr; `Arduino Pin A2` (Fires frontal ping for dead-end & corner detection)
  * `Front HC-SR04 Echo Pin` &rarr; `Arduino Pin A3` (Receives frontal echo return pulse)
  * `Side HC-SR04 Trig Pin` &rarr; `Arduino Pin D11` (Fires side wall distance ping)
  * `Side HC-SR04 Echo Pin` &rarr; `Arduino Pin D12` (Receives side wall echo return pulse)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor speed control)
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Power Stage & Motor Wiring'. Hardware setup for Build a Wall-Following Robot (Side Ultrasonic Sonar + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Front HC-SR04 Trig Pin to Arduino Pin A2 (#10b981); Front HC-SR04 Echo Pin to Arduino Pin A3 (#06b6d4); Side HC-SR04 Trig Pin to Arduino Pin D11 (#10b981); Side HC-SR04 Echo Pin to Arduino Pin D12 (#06b6d4); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Wiring Dual HC-SR04 Ultrasonic Sensors
- **Filename:** `assets/schematics/wall-following-robot-ultrasonic-step-3.png`
- **Procedure Summary:** Wiring Dual HC-SR04 Ultrasonic Sensors...
- **Connections (18 wire paths):**
  * `Front HC-SR04 Trig Pin` &rarr; `Arduino Pin A2` (Fires frontal ping for dead-end & corner detection)
  * `Front HC-SR04 Echo Pin` &rarr; `Arduino Pin A3` (Receives frontal echo return pulse)
  * `Side HC-SR04 Trig Pin` &rarr; `Arduino Pin D11` (Fires side wall distance ping)
  * `Side HC-SR04 Echo Pin` &rarr; `Arduino Pin D12` (Receives side wall echo return pulse)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor speed control)
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Wiring Dual HC-SR04 Ultrasonic Sensors'. Hardware setup for Build a Wall-Following Robot (Side Ultrasonic Sonar + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Front HC-SR04 Trig Pin to Arduino Pin A2 (#10b981); Front HC-SR04 Echo Pin to Arduino Pin A3 (#06b6d4); Side HC-SR04 Trig Pin to Arduino Pin D11 (#10b981); Side HC-SR04 Echo Pin to Arduino Pin D12 (#06b6d4); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Mathematical Principle of Proportional Wall-Following
- **Filename:** `assets/schematics/wall-following-robot-ultrasonic-step-4.png`
- **Procedure Summary:** Mathematical Principle of Proportional Wall-Following...
- **Connections (18 wire paths):**
  * `Front HC-SR04 Trig Pin` &rarr; `Arduino Pin A2` (Fires frontal ping for dead-end & corner detection)
  * `Front HC-SR04 Echo Pin` &rarr; `Arduino Pin A3` (Receives frontal echo return pulse)
  * `Side HC-SR04 Trig Pin` &rarr; `Arduino Pin D11` (Fires side wall distance ping)
  * `Side HC-SR04 Echo Pin` &rarr; `Arduino Pin D12` (Receives side wall echo return pulse)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor speed control)
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Mathematical Principle of Proportional Wall-Following'. Hardware setup for Build a Wall-Following Robot (Side Ultrasonic Sonar + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Front HC-SR04 Trig Pin to Arduino Pin A2 (#10b981); Front HC-SR04 Echo Pin to Arduino Pin A3 (#06b6d4); Side HC-SR04 Trig Pin to Arduino Pin D11 (#10b981); Side HC-SR04 Echo Pin to Arduino Pin D12 (#06b6d4); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 5: Upload Wall-Following Controller Sketch
- **Filename:** `assets/schematics/wall-following-robot-ultrasonic-step-5.png`
- **Procedure Summary:** Upload Wall-Following Controller Sketch...
- **Connections (18 wire paths):**
  * `Front HC-SR04 Trig Pin` &rarr; `Arduino Pin A2` (Fires frontal ping for dead-end & corner detection)
  * `Front HC-SR04 Echo Pin` &rarr; `Arduino Pin A3` (Receives frontal echo return pulse)
  * `Side HC-SR04 Trig Pin` &rarr; `Arduino Pin D11` (Fires side wall distance ping)
  * `Side HC-SR04 Echo Pin` &rarr; `Arduino Pin D12` (Receives side wall echo return pulse)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor speed control)
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 5: 'Upload Wall-Following Controller Sketch'. Hardware setup for Build a Wall-Following Robot (Side Ultrasonic Sonar + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Front HC-SR04 Trig Pin to Arduino Pin A2 (#10b981); Front HC-SR04 Echo Pin to Arduino Pin A3 (#06b6d4); Side HC-SR04 Trig Pin to Arduino Pin D11 (#10b981); Side HC-SR04 Echo Pin to Arduino Pin D12 (#06b6d4); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 6: Corridor Testing & Corner Navigation
- **Filename:** `assets/schematics/wall-following-robot-ultrasonic-step-6.png`
- **Procedure Summary:** Corridor Testing & Corner Navigation...
- **Connections (18 wire paths):**
  * `Front HC-SR04 Trig Pin` &rarr; `Arduino Pin A2` (Fires frontal ping for dead-end & corner detection)
  * `Front HC-SR04 Echo Pin` &rarr; `Arduino Pin A3` (Receives frontal echo return pulse)
  * `Side HC-SR04 Trig Pin` &rarr; `Arduino Pin D11` (Fires side wall distance ping)
  * `Side HC-SR04 Echo Pin` &rarr; `Arduino Pin D12` (Receives side wall echo return pulse)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor speed control)
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 6: 'Corridor Testing & Corner Navigation'. Hardware setup for Build a Wall-Following Robot (Side Ultrasonic Sonar + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Front HC-SR04 Trig Pin to Arduino Pin A2 (#10b981); Front HC-SR04 Echo Pin to Arduino Pin A3 (#06b6d4); Side HC-SR04 Trig Pin to Arduino Pin D11 (#10b981); Side HC-SR04 Echo Pin to Arduino Pin D12 (#06b6d4); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a Tactile Bump-and-Turn Robot (Limit Microswitches + L298N) (`bump-and-turn-robot-microswitch`)
*Category: Autonomous Rovers | Level: Beginner | Controller: Arduino Uno | Driver: l298n*

#### 🔹 Step 1: Chassis Assembly & Motor Mounting
- **Filename:** `assets/schematics/bump-and-turn-robot-microswitch-step-1.png`
- **Procedure Summary:** Chassis Assembly & Motor Mounting...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Chassis Assembly & Motor Mounting'. Hardware setup for Build a Tactile Bump-and-Turn Robot (Limit Microswitches + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Mounting the Front Collision Whisker Switches
- **Filename:** `assets/schematics/bump-and-turn-robot-microswitch-step-2.png`
- **Procedure Summary:** Mounting the Front Collision Whisker Switches...
- **Connections (18 wire paths):**
  * `Left Bumper Switch (COM tab)` &rarr; `Arduino Pin D2 (INPUT_PULLUP)` (Digital input with internal 20kΩ pull-up resistor to 5V)
  * `Left Bumper Switch (NO tab)` &rarr; `Arduino GND Rail` (Pulls Pin D2 LOW when left whisker is depressed)
  * `Right Bumper Switch (COM tab)` &rarr; `Arduino Pin D3 (INPUT_PULLUP)` (Digital input with internal 20kΩ pull-up resistor to 5V)
  * `Right Bumper Switch (NO tab)` &rarr; `Arduino GND Rail` (Pulls Pin D3 LOW when right whisker is depressed)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor speed control)
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Mounting the Front Collision Whisker Switches'. Hardware setup for Build a Tactile Bump-and-Turn Robot (Limit Microswitches + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left Bumper Switch (COM tab) to Arduino Pin D2 (INPUT_PULLUP) (#06b6d4); Left Bumper Switch (NO tab) to Arduino GND Rail (#0f172a); Right Bumper Switch (COM tab) to Arduino Pin D3 (INPUT_PULLUP) (#06b6d4); Right Bumper Switch (NO tab) to Arduino GND Rail (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Wiring Switches Using Arduino's Internal Pull-Up Resistors
- **Filename:** `assets/schematics/bump-and-turn-robot-microswitch-step-3.png`
- **Procedure Summary:** Wiring Switches Using Arduino's Internal Pull-Up Resistors...
- **Connections (18 wire paths):**
  * `Left Bumper Switch (COM tab)` &rarr; `Arduino Pin D2 (INPUT_PULLUP)` (Digital input with internal 20kΩ pull-up resistor to 5V)
  * `Left Bumper Switch (NO tab)` &rarr; `Arduino GND Rail` (Pulls Pin D2 LOW when left whisker is depressed)
  * `Right Bumper Switch (COM tab)` &rarr; `Arduino Pin D3 (INPUT_PULLUP)` (Digital input with internal 20kΩ pull-up resistor to 5V)
  * `Right Bumper Switch (NO tab)` &rarr; `Arduino GND Rail` (Pulls Pin D3 LOW when right whisker is depressed)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor speed control)
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Wiring Switches Using Arduino's Internal Pull-Up Resistors'. Hardware setup for Build a Tactile Bump-and-Turn Robot (Limit Microswitches + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left Bumper Switch (COM tab) to Arduino Pin D2 (INPUT_PULLUP) (#06b6d4); Left Bumper Switch (NO tab) to Arduino GND Rail (#0f172a); Right Bumper Switch (COM tab) to Arduino Pin D3 (INPUT_PULLUP) (#06b6d4); Right Bumper Switch (NO tab) to Arduino GND Rail (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Wiring the L298N Motor Driver Stage
- **Filename:** `assets/schematics/bump-and-turn-robot-microswitch-step-4.png`
- **Procedure Summary:** Wiring the L298N Motor Driver Stage...
- **Connections (18 wire paths):**
  * `Left Bumper Switch (COM tab)` &rarr; `Arduino Pin D2 (INPUT_PULLUP)` (Digital input with internal 20kΩ pull-up resistor to 5V)
  * `Left Bumper Switch (NO tab)` &rarr; `Arduino GND Rail` (Pulls Pin D2 LOW when left whisker is depressed)
  * `Right Bumper Switch (COM tab)` &rarr; `Arduino Pin D3 (INPUT_PULLUP)` (Digital input with internal 20kΩ pull-up resistor to 5V)
  * `Right Bumper Switch (NO tab)` &rarr; `Arduino GND Rail` (Pulls Pin D3 LOW when right whisker is depressed)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor speed control)
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Wiring the L298N Motor Driver Stage'. Hardware setup for Build a Tactile Bump-and-Turn Robot (Limit Microswitches + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left Bumper Switch (COM tab) to Arduino Pin D2 (INPUT_PULLUP) (#06b6d4); Left Bumper Switch (NO tab) to Arduino GND Rail (#0f172a); Right Bumper Switch (COM tab) to Arduino Pin D3 (INPUT_PULLUP) (#06b6d4); Right Bumper Switch (NO tab) to Arduino GND Rail (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 5: Upload Reactive Collision State Machine
- **Filename:** `assets/schematics/bump-and-turn-robot-microswitch-step-5.png`
- **Procedure Summary:** Upload Reactive Collision State Machine...
- **Connections (18 wire paths):**
  * `Left Bumper Switch (COM tab)` &rarr; `Arduino Pin D2 (INPUT_PULLUP)` (Digital input with internal 20kΩ pull-up resistor to 5V)
  * `Left Bumper Switch (NO tab)` &rarr; `Arduino GND Rail` (Pulls Pin D2 LOW when left whisker is depressed)
  * `Right Bumper Switch (COM tab)` &rarr; `Arduino Pin D3 (INPUT_PULLUP)` (Digital input with internal 20kΩ pull-up resistor to 5V)
  * `Right Bumper Switch (NO tab)` &rarr; `Arduino GND Rail` (Pulls Pin D3 LOW when right whisker is depressed)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor speed control)
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 5: 'Upload Reactive Collision State Machine'. Hardware setup for Build a Tactile Bump-and-Turn Robot (Limit Microswitches + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left Bumper Switch (COM tab) to Arduino Pin D2 (INPUT_PULLUP) (#06b6d4); Left Bumper Switch (NO tab) to Arduino GND Rail (#0f172a); Right Bumper Switch (COM tab) to Arduino Pin D3 (INPUT_PULLUP) (#06b6d4); Right Bumper Switch (NO tab) to Arduino GND Rail (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 6: Floor Obstacle Traversal & Maze Testing
- **Filename:** `assets/schematics/bump-and-turn-robot-microswitch-step-6.png`
- **Procedure Summary:** Floor Obstacle Traversal & Maze Testing...
- **Connections (18 wire paths):**
  * `Left Bumper Switch (COM tab)` &rarr; `Arduino Pin D2 (INPUT_PULLUP)` (Digital input with internal 20kΩ pull-up resistor to 5V)
  * `Left Bumper Switch (NO tab)` &rarr; `Arduino GND Rail` (Pulls Pin D2 LOW when left whisker is depressed)
  * `Right Bumper Switch (COM tab)` &rarr; `Arduino Pin D3 (INPUT_PULLUP)` (Digital input with internal 20kΩ pull-up resistor to 5V)
  * `Right Bumper Switch (NO tab)` &rarr; `Arduino GND Rail` (Pulls Pin D3 LOW when right whisker is depressed)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor speed control)
  * *(and 13 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 6: 'Floor Obstacle Traversal & Maze Testing'. Hardware setup for Build a Tactile Bump-and-Turn Robot (Limit Microswitches + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left Bumper Switch (COM tab) to Arduino Pin D2 (INPUT_PULLUP) (#06b6d4); Left Bumper Switch (NO tab) to Arduino GND Rail (#0f172a); Right Bumper Switch (COM tab) to Arduino Pin D3 (INPUT_PULLUP) (#06b6d4); Right Bumper Switch (NO tab) to Arduino GND Rail (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a 4-6 DOF Robotic Arm (Dual Joysticks / Pots + SG90/MG996R Servos) (`robotic-arm-4dof`)
*Category: Robotic Arms | Level: Intermediate | Controller: Arduino Uno | Driver: PCA9685*

#### 🔹 Step 1: Centering Servos Before Mechanical Assembly
- **Filename:** `assets/schematics/robotic-arm-4dof-step-1.png`
- **Procedure Summary:** Crucial first step: connect each of your 4 servos to a centering test sketch and set them to exactly 90 degrees BEFORE attaching any servo h...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Centering Servos Before Mechanical Assembly'. Hardware setup for Build a 4-6 DOF Robotic Arm (Dual Joysticks / Pots + SG90/MG996R Servos): Arduino Uno microcontroller, PCA9685 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Why You Must Use the PCA9685 Servo Driver
- **Filename:** `assets/schematics/robotic-arm-4dof-step-2.png`
- **Procedure Summary:** Four servos moving together can pull upwards of 2.5 Amps when lifting weight. The Arduino onboard 5V linear regulator can only output 500mA ...
- **Connections (14 wire paths):**
  * `Arduino Pin A4 (SDA)` &rarr; `PCA9685 SDA Pin` (I2C data line)
  * `Arduino Pin A5 (SCL)` &rarr; `PCA9685 SCL Pin` (I2C clock line)
  * `Arduino 5V` &rarr; `PCA9685 VCC Pin` (Powers the logic chip only)
  * `Arduino GND` &rarr; `PCA9685 GND Pin` (Common ground reference)
  * `5V 4A Power Supply (+)` &rarr; `PCA9685 Green Terminal (V+)` (High-current servo power bus)
  * *(and 9 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Why You Must Use the PCA9685 Servo Driver'. Hardware setup for Build a 4-6 DOF Robotic Arm (Dual Joysticks / Pots + SG90/MG996R Servos): Arduino Uno microcontroller, PCA9685 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin A4 (SDA) to PCA9685 SDA Pin (#06b6d4); Arduino Pin A5 (SCL) to PCA9685 SCL Pin (#06b6d4); Arduino 5V to PCA9685 VCC Pin (#ef4444); Arduino GND to PCA9685 GND Pin (#38bdf8); 5V 4A Power Supply (+) to PCA9685 Green Terminal (V+) (#ef4444); 5V 4A Power Supply (-) to PCA9685 Green Terminal (GND) (#38bdf8). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Base Turntable & Shoulder Joint Assembly
- **Filename:** `assets/schematics/robotic-arm-4dof-step-3.png`
- **Procedure Summary:** Assemble the base turntable first, ensuring the thrust bearing rotates freely. Next, install the shoulder linkage with the MG996R metal gear...
- **Connections (14 wire paths):**
  * `Arduino Pin A4 (SDA)` &rarr; `PCA9685 SDA Pin` (I2C data line)
  * `Arduino Pin A5 (SCL)` &rarr; `PCA9685 SCL Pin` (I2C clock line)
  * `Arduino 5V` &rarr; `PCA9685 VCC Pin` (Powers the logic chip only)
  * `Arduino GND` &rarr; `PCA9685 GND Pin` (Common ground reference)
  * `5V 4A Power Supply (+)` &rarr; `PCA9685 Green Terminal (V+)` (High-current servo power bus)
  * *(and 9 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Base Turntable & Shoulder Joint Assembly'. Hardware setup for Build a 4-6 DOF Robotic Arm (Dual Joysticks / Pots + SG90/MG996R Servos): Arduino Uno microcontroller, PCA9685 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin A4 (SDA) to PCA9685 SDA Pin (#06b6d4); Arduino Pin A5 (SCL) to PCA9685 SCL Pin (#06b6d4); Arduino 5V to PCA9685 VCC Pin (#ef4444); Arduino GND to PCA9685 GND Pin (#38bdf8); 5V 4A Power Supply (+) to PCA9685 Green Terminal (V+) (#ef4444); 5V 4A Power Supply (-) to PCA9685 Green Terminal (GND) (#38bdf8). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Forearm, Wrist & Gripper Claw Assembly
- **Filename:** `assets/schematics/robotic-arm-4dof-step-4.png`
- **Procedure Summary:** Assemble the forearm boom linkage. Mount the elbow servo and link it to the upper arm. Assemble the gripper claw scissor mechanism with smal...
- **Connections (14 wire paths):**
  * `Arduino Pin A4 (SDA)` &rarr; `PCA9685 SDA Pin` (I2C data line)
  * `Arduino Pin A5 (SCL)` &rarr; `PCA9685 SCL Pin` (I2C clock line)
  * `Arduino 5V` &rarr; `PCA9685 VCC Pin` (Powers the logic chip only)
  * `Arduino GND` &rarr; `PCA9685 GND Pin` (Common ground reference)
  * `5V 4A Power Supply (+)` &rarr; `PCA9685 Green Terminal (V+)` (High-current servo power bus)
  * *(and 9 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Forearm, Wrist & Gripper Claw Assembly'. Hardware setup for Build a 4-6 DOF Robotic Arm (Dual Joysticks / Pots + SG90/MG996R Servos): Arduino Uno microcontroller, PCA9685 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin A4 (SDA) to PCA9685 SDA Pin (#06b6d4); Arduino Pin A5 (SCL) to PCA9685 SCL Pin (#06b6d4); Arduino 5V to PCA9685 VCC Pin (#ef4444); Arduino GND to PCA9685 GND Pin (#38bdf8); 5V 4A Power Supply (+) to PCA9685 Green Terminal (V+) (#ef4444); 5V 4A Power Supply (-) to PCA9685 Green Terminal (GND) (#38bdf8). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 5: Dual Thumbstick Joystick Wiring & Deadzone Setup
- **Filename:** `assets/schematics/robotic-arm-4dof-step-5.png`
- **Procedure Summary:** Connect two 2-axis analog thumbstick modules to the Arduino analog pins. Left thumbstick controls Base Pan (X-axis -> A0) and Shoulder Pitch...
- **Connections (14 wire paths):**
  * `Arduino Pin A4 (SDA)` &rarr; `PCA9685 SDA Pin` (I2C data line)
  * `Arduino Pin A5 (SCL)` &rarr; `PCA9685 SCL Pin` (I2C clock line)
  * `Arduino 5V` &rarr; `PCA9685 VCC Pin` (Powers the logic chip only)
  * `Arduino GND` &rarr; `PCA9685 GND Pin` (Common ground reference)
  * `5V 4A Power Supply (+)` &rarr; `PCA9685 Green Terminal (V+)` (High-current servo power bus)
  * *(and 9 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 5: 'Dual Thumbstick Joystick Wiring & Deadzone Setup'. Hardware setup for Build a 4-6 DOF Robotic Arm (Dual Joysticks / Pots + SG90/MG996R Servos): Arduino Uno microcontroller, PCA9685 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin A4 (SDA) to PCA9685 SDA Pin (#06b6d4); Arduino Pin A5 (SCL) to PCA9685 SCL Pin (#06b6d4); Arduino 5V to PCA9685 VCC Pin (#ef4444); Arduino GND to PCA9685 GND Pin (#38bdf8); 5V 4A Power Supply (+) to PCA9685 Green Terminal (V+) (#ef4444); 5V 4A Power Supply (-) to PCA9685 Green Terminal (GND) (#38bdf8). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 6: Exponential Smoothing Firmware & Safety Constraints
- **Filename:** `assets/schematics/robotic-arm-4dof-step-6.png`
- **Procedure Summary:** Upload the provided RoboBuilds 4-DOF firmware sketch. Instead of directly mapping raw joystick positions to angles (which causes violent jer...
- **Connections (14 wire paths):**
  * `Arduino Pin A4 (SDA)` &rarr; `PCA9685 SDA Pin` (I2C data line)
  * `Arduino Pin A5 (SCL)` &rarr; `PCA9685 SCL Pin` (I2C clock line)
  * `Arduino 5V` &rarr; `PCA9685 VCC Pin` (Powers the logic chip only)
  * `Arduino GND` &rarr; `PCA9685 GND Pin` (Common ground reference)
  * `5V 4A Power Supply (+)` &rarr; `PCA9685 Green Terminal (V+)` (High-current servo power bus)
  * *(and 9 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 6: 'Exponential Smoothing Firmware & Safety Constraints'. Hardware setup for Build a 4-6 DOF Robotic Arm (Dual Joysticks / Pots + SG90/MG996R Servos): Arduino Uno microcontroller, PCA9685 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin A4 (SDA) to PCA9685 SDA Pin (#06b6d4); Arduino Pin A5 (SCL) to PCA9685 SCL Pin (#06b6d4); Arduino 5V to PCA9685 VCC Pin (#ef4444); Arduino GND to PCA9685 GND Pin (#38bdf8); 5V 4A Power Supply (+) to PCA9685 Green Terminal (V+) (#ef4444); 5V 4A Power Supply (-) to PCA9685 Green Terminal (GND) (#38bdf8). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 7: Automated Teach-and-Repeat Recording Mode
- **Filename:** `assets/schematics/robotic-arm-4dof-step-7.png`
- **Procedure Summary:** Test the built-in waypoint recorder. Click the joystick pushbutton to record the current 4-joint position as Waypoint 1. Move to a pick loca...
- **Connections (14 wire paths):**
  * `Arduino Pin A4 (SDA)` &rarr; `PCA9685 SDA Pin` (I2C data line)
  * `Arduino Pin A5 (SCL)` &rarr; `PCA9685 SCL Pin` (I2C clock line)
  * `Arduino 5V` &rarr; `PCA9685 VCC Pin` (Powers the logic chip only)
  * `Arduino GND` &rarr; `PCA9685 GND Pin` (Common ground reference)
  * `5V 4A Power Supply (+)` &rarr; `PCA9685 Green Terminal (V+)` (High-current servo power bus)
  * *(and 9 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 7: 'Automated Teach-and-Repeat Recording Mode'. Hardware setup for Build a 4-6 DOF Robotic Arm (Dual Joysticks / Pots + SG90/MG996R Servos): Arduino Uno microcontroller, PCA9685 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin A4 (SDA) to PCA9685 SDA Pin (#06b6d4); Arduino Pin A5 (SCL) to PCA9685 SCL Pin (#06b6d4); Arduino 5V to PCA9685 VCC Pin (#ef4444); Arduino GND to PCA9685 GND Pin (#38bdf8); 5V 4A Power Supply (+) to PCA9685 Green Terminal (V+) (#ef4444); 5V 4A Power Supply (-) to PCA9685 Green Terminal (GND) (#38bdf8). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a Gesture-Controlled Robot (MPU6050 Accelerometer + nRF24L01 + L298N) (`gesture-controlled-robot`)
*Category: IoT & Wireless | Level: Intermediate | Controller: Arduino Uno | Driver: l298n*

#### 🔹 Step 1: Glove Transmitter Circuit Assembly
- **Filename:** `assets/schematics/gesture-controlled-robot-step-1.png`
- **Procedure Summary:** Mount the Arduino Nano, MPU6050 sensor, and nRF24L01 module onto a small perforated prototype board or wearable fabric strap. Wire the I2C b...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Glove Transmitter Circuit Assembly'. Hardware setup for Build a Gesture-Controlled Robot (MPU6050 Accelerometer + nRF24L01 + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Rover Receiver & L298N Integration
- **Filename:** `assets/schematics/gesture-controlled-robot-step-2.png`
- **Procedure Summary:** Assemble the rover chassis with dual TT gearmotors. Mount the Arduino Uno, L298N motor driver, and the second nRF24L01 receiver module. Conn...
- **Connections (19 wire paths):**
  * `Arduino Nano Pin A4 (SDA)` &rarr; `MPU6050 SDA` (I2C Serial Data line for IMU)
  * `Arduino Nano Pin A5 (SCL)` &rarr; `MPU6050 SCL` (I2C Serial Clock line for IMU)
  * `Arduino Nano Pin D9 (CE)` &rarr; `nRF24L01 CE (Tx)` (Chip Enable activate RF transmit)
  * `Arduino Nano Pin D10 (CSN)` &rarr; `nRF24L01 CSN (Tx)` (SPI Chip Select Not)
  * `Arduino Nano Pin D11 (MOSI)` &rarr; `nRF24L01 MOSI (Tx)` (SPI Master-Out-Slave-In data)
  * *(and 14 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Rover Receiver & L298N Integration'. Hardware setup for Build a Gesture-Controlled Robot (MPU6050 Accelerometer + nRF24L01 + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Nano Pin A4 (SDA) to MPU6050 SDA (#06b6d4); Arduino Nano Pin A5 (SCL) to MPU6050 SCL (#06b6d4); Arduino Nano Pin D9 (CE) to nRF24L01 CE (Tx) (#10b981); Arduino Nano Pin D10 (CSN) to nRF24L01 CSN (Tx) (#10b981); Arduino Nano Pin D11 (MOSI) to nRF24L01 MOSI (Tx) (#10b981); Arduino Nano Pin D12 (MISO) to nRF24L01 MISO (Tx) (#06b6d4). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Firmware Upload & Calibration
- **Filename:** `assets/schematics/gesture-controlled-robot-step-3.png`
- **Procedure Summary:** Upload the transmitter code to the glove Nano and receiver firmware to the rover Uno. Open Serial Monitor to verify hand angle deadzones (±1...
- **Connections (19 wire paths):**
  * `Arduino Nano Pin A4 (SDA)` &rarr; `MPU6050 SDA` (I2C Serial Data line for IMU)
  * `Arduino Nano Pin A5 (SCL)` &rarr; `MPU6050 SCL` (I2C Serial Clock line for IMU)
  * `Arduino Nano Pin D9 (CE)` &rarr; `nRF24L01 CE (Tx)` (Chip Enable activate RF transmit)
  * `Arduino Nano Pin D10 (CSN)` &rarr; `nRF24L01 CSN (Tx)` (SPI Chip Select Not)
  * `Arduino Nano Pin D11 (MOSI)` &rarr; `nRF24L01 MOSI (Tx)` (SPI Master-Out-Slave-In data)
  * *(and 14 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Firmware Upload & Calibration'. Hardware setup for Build a Gesture-Controlled Robot (MPU6050 Accelerometer + nRF24L01 + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Nano Pin A4 (SDA) to MPU6050 SDA (#06b6d4); Arduino Nano Pin A5 (SCL) to MPU6050 SCL (#06b6d4); Arduino Nano Pin D9 (CE) to nRF24L01 CE (Tx) (#10b981); Arduino Nano Pin D10 (CSN) to nRF24L01 CSN (Tx) (#10b981); Arduino Nano Pin D11 (MOSI) to nRF24L01 MOSI (Tx) (#10b981); Arduino Nano Pin D12 (MISO) to nRF24L01 MISO (Tx) (#06b6d4). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Field Testing & Dynamic Driving
- **Filename:** `assets/schematics/gesture-controlled-robot-step-4.png`
- **Procedure Summary:** Power both units via batteries. Test forward tilt for forward drive, backward tilt for reverse, and left/right roll for differential pivotin...
- **Connections (19 wire paths):**
  * `Arduino Nano Pin A4 (SDA)` &rarr; `MPU6050 SDA` (I2C Serial Data line for IMU)
  * `Arduino Nano Pin A5 (SCL)` &rarr; `MPU6050 SCL` (I2C Serial Clock line for IMU)
  * `Arduino Nano Pin D9 (CE)` &rarr; `nRF24L01 CE (Tx)` (Chip Enable activate RF transmit)
  * `Arduino Nano Pin D10 (CSN)` &rarr; `nRF24L01 CSN (Tx)` (SPI Chip Select Not)
  * `Arduino Nano Pin D11 (MOSI)` &rarr; `nRF24L01 MOSI (Tx)` (SPI Master-Out-Slave-In data)
  * *(and 14 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Field Testing & Dynamic Driving'. Hardware setup for Build a Gesture-Controlled Robot (MPU6050 Accelerometer + nRF24L01 + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Nano Pin A4 (SDA) to MPU6050 SDA (#06b6d4); Arduino Nano Pin A5 (SCL) to MPU6050 SCL (#06b6d4); Arduino Nano Pin D9 (CE) to nRF24L01 CE (Tx) (#10b981); Arduino Nano Pin D10 (CSN) to nRF24L01 CSN (Tx) (#10b981); Arduino Nano Pin D11 (MOSI) to nRF24L01 MOSI (Tx) (#10b981); Arduino Nano Pin D12 (MISO) to nRF24L01 MISO (Tx) (#06b6d4). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a Voice-Controlled Robot (Bluetooth HC-05 + Voice-Command App + L298N) (`voice-controlled-robot`)
*Category: IoT & Wireless | Level: Intermediate | Controller: Arduino Uno | Driver: l298n*

#### 🔹 Step 1: Chassis & Motor Driver Wiring
- **Filename:** `assets/schematics/voice-controlled-robot-step-1.png`
- **Procedure Summary:** Mount TT motors, wheels, and front caster to chassis plate. Install L298N driver and bridge common ground with Arduino Uno....
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Chassis & Motor Driver Wiring'. Hardware setup for Build a Voice-Controlled Robot (Bluetooth HC-05 + Voice-Command App + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: HC-05 Bluetooth Setup & Voltage Divider
- **Filename:** `assets/schematics/voice-controlled-robot-step-2.png`
- **Procedure Summary:** Connect HC-05 module to Arduino pins D10 and D11 using SoftwareSerial. Install the 1k/2k resistor voltage divider to protect HC-05 RX pin....
- **Connections (15 wire paths):**
  * `HC-05 VCC` &rarr; `Arduino 5V` (Bluetooth power supply)
  * `HC-05 GND` &rarr; `Arduino GND` (Common ground reference)
  * `HC-05 TXD` &rarr; `Arduino Pin D10 (SoftwareRx)` (Received voice strings to Arduino)
  * `HC-05 RXD` &rarr; `Voltage Divider (D11 -> 1kΩ -> RXD -> 2kΩ -> GND)` (3.3V safe logic level translation)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor throttle PWM)
  * *(and 10 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'HC-05 Bluetooth Setup & Voltage Divider'. Hardware setup for Build a Voice-Controlled Robot (Bluetooth HC-05 + Voice-Command App + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: HC-05 VCC to Arduino 5V (#ef4444); HC-05 GND to Arduino GND (#0f172a); HC-05 TXD to Arduino Pin D10 (SoftwareRx) (#06b6d4); HC-05 RXD to Voltage Divider (D11 -> 1kΩ -> RXD -> 2kΩ -> GND) (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Voice Firmware Upload & String Parsing
- **Filename:** `assets/schematics/voice-controlled-robot-step-3.png`
- **Procedure Summary:** Upload the speech parser firmware to Arduino Uno. Open the voice command app on your phone and link to HC-05....
- **Connections (15 wire paths):**
  * `HC-05 VCC` &rarr; `Arduino 5V` (Bluetooth power supply)
  * `HC-05 GND` &rarr; `Arduino GND` (Common ground reference)
  * `HC-05 TXD` &rarr; `Arduino Pin D10 (SoftwareRx)` (Received voice strings to Arduino)
  * `HC-05 RXD` &rarr; `Voltage Divider (D11 -> 1kΩ -> RXD -> 2kΩ -> GND)` (3.3V safe logic level translation)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor throttle PWM)
  * *(and 10 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Voice Firmware Upload & String Parsing'. Hardware setup for Build a Voice-Controlled Robot (Bluetooth HC-05 + Voice-Command App + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: HC-05 VCC to Arduino 5V (#ef4444); HC-05 GND to Arduino GND (#0f172a); HC-05 TXD to Arduino Pin D10 (SoftwareRx) (#06b6d4); HC-05 RXD to Voltage Divider (D11 -> 1kΩ -> RXD -> 2kΩ -> GND) (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Autonomous Execution & Timed Moves
- **Filename:** `assets/schematics/voice-controlled-robot-step-4.png`
- **Procedure Summary:** Test voice navigation across an obstacle course. Speak commands and observe instantaneous motor reaction with acoustic confirmation....
- **Connections (15 wire paths):**
  * `HC-05 VCC` &rarr; `Arduino 5V` (Bluetooth power supply)
  * `HC-05 GND` &rarr; `Arduino GND` (Common ground reference)
  * `HC-05 TXD` &rarr; `Arduino Pin D10 (SoftwareRx)` (Received voice strings to Arduino)
  * `HC-05 RXD` &rarr; `Voltage Divider (D11 -> 1kΩ -> RXD -> 2kΩ -> GND)` (3.3V safe logic level translation)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor throttle PWM)
  * *(and 10 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Autonomous Execution & Timed Moves'. Hardware setup for Build a Voice-Controlled Robot (Bluetooth HC-05 + Voice-Command App + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: HC-05 VCC to Arduino 5V (#ef4444); HC-05 GND to Arduino GND (#0f172a); HC-05 TXD to Arduino Pin D10 (SoftwareRx) (#06b6d4); HC-05 RXD to Voltage Divider (D11 -> 1kΩ -> RXD -> 2kΩ -> GND) (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a Smartphone-Controlled Robot Arm (Bluetooth HC-05 + 4-DOF Servos + PCA9685) (`smartphone-controlled-robot-arm`)
*Category: Robotic Arms | Level: Intermediate | Controller: Arduino Uno | Driver: pca9685*

#### 🔹 Step 1: Arm Mechanical Linkage Assembly
- **Filename:** `assets/schematics/smartphone-controlled-robot-arm-step-1.png`
- **Procedure Summary:** Construct the 4-axis arm frame starting from the circular base turntable. Install the base MG996R servo, shoulder rocker, elbow linkage, and...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Arm Mechanical Linkage Assembly'. Hardware setup for Build a Smartphone-Controlled Robot Arm (Bluetooth HC-05 + 4-DOF Servos + PCA9685): Arduino Uno microcontroller, pca9685 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: PCA9685 Driver & External Power Bus
- **Filename:** `assets/schematics/smartphone-controlled-robot-arm-step-2.png`
- **Procedure Summary:** Connect the PCA9685 driver to Arduino I2C pins A4/A5. Wire external 5V 4A power supply to the screw terminal and install a 1000µF buffer cap...
- **Connections (12 wire paths):**
  * `Arduino Pin A4 (SDA)` &rarr; `PCA9685 SDA` (I2C Serial Data bus)
  * `Arduino Pin A5 (SCL)` &rarr; `PCA9685 SCL` (I2C Serial Clock bus)
  * `Arduino 5V` &rarr; `PCA9685 VCC` (Logic power for PCA9685 IC)
  * `Arduino GND` &rarr; `PCA9685 GND` (Logic common ground)
  * `5V 4A External Supply (+)` &rarr; `PCA9685 V+ Screw Terminal` (High-current servo power bus)
  * *(and 7 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'PCA9685 Driver & External Power Bus'. Hardware setup for Build a Smartphone-Controlled Robot Arm (Bluetooth HC-05 + 4-DOF Servos + PCA9685): Arduino Uno microcontroller, pca9685 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin A4 (SDA) to PCA9685 SDA (#06b6d4); Arduino Pin A5 (SCL) to PCA9685 SCL (#06b6d4); Arduino 5V to PCA9685 VCC (#ef4444); Arduino GND to PCA9685 GND (#38bdf8); 5V 4A External Supply (+) to PCA9685 V+ Screw Terminal (#ef4444); 5V 4A External Supply (-) to PCA9685 GND Screw Terminal (#38bdf8). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Bluetooth Smartphone Interface Setup
- **Filename:** `assets/schematics/smartphone-controlled-robot-arm-step-3.png`
- **Procedure Summary:** Pair HC-05 with Android phone using a multi-slider Bluetooth controller app (such as 'Arduino Bluetooth Controller' or custom Web Bluetooth ...
- **Connections (12 wire paths):**
  * `Arduino Pin A4 (SDA)` &rarr; `PCA9685 SDA` (I2C Serial Data bus)
  * `Arduino Pin A5 (SCL)` &rarr; `PCA9685 SCL` (I2C Serial Clock bus)
  * `Arduino 5V` &rarr; `PCA9685 VCC` (Logic power for PCA9685 IC)
  * `Arduino GND` &rarr; `PCA9685 GND` (Logic common ground)
  * `5V 4A External Supply (+)` &rarr; `PCA9685 V+ Screw Terminal` (High-current servo power bus)
  * *(and 7 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Bluetooth Smartphone Interface Setup'. Hardware setup for Build a Smartphone-Controlled Robot Arm (Bluetooth HC-05 + 4-DOF Servos + PCA9685): Arduino Uno microcontroller, pca9685 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin A4 (SDA) to PCA9685 SDA (#06b6d4); Arduino Pin A5 (SCL) to PCA9685 SCL (#06b6d4); Arduino 5V to PCA9685 VCC (#ef4444); Arduino GND to PCA9685 GND (#38bdf8); 5V 4A External Supply (+) to PCA9685 V+ Screw Terminal (#ef4444); 5V 4A External Supply (-) to PCA9685 GND Screw Terminal (#38bdf8). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Pick-and-Place Manipulation Testing
- **Filename:** `assets/schematics/smartphone-controlled-robot-arm-step-4.png`
- **Procedure Summary:** Test smooth multi-axis coordinated motion. Use smartphone sliders to navigate down, grasp a small foam cube, lift it, rotate base 90 degrees...
- **Connections (12 wire paths):**
  * `Arduino Pin A4 (SDA)` &rarr; `PCA9685 SDA` (I2C Serial Data bus)
  * `Arduino Pin A5 (SCL)` &rarr; `PCA9685 SCL` (I2C Serial Clock bus)
  * `Arduino 5V` &rarr; `PCA9685 VCC` (Logic power for PCA9685 IC)
  * `Arduino GND` &rarr; `PCA9685 GND` (Logic common ground)
  * `5V 4A External Supply (+)` &rarr; `PCA9685 V+ Screw Terminal` (High-current servo power bus)
  * *(and 7 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Pick-and-Place Manipulation Testing'. Hardware setup for Build a Smartphone-Controlled Robot Arm (Bluetooth HC-05 + 4-DOF Servos + PCA9685): Arduino Uno microcontroller, pca9685 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin A4 (SDA) to PCA9685 SDA (#06b6d4); Arduino Pin A5 (SCL) to PCA9685 SCL (#06b6d4); Arduino 5V to PCA9685 VCC (#ef4444); Arduino GND to PCA9685 GND (#38bdf8); 5V 4A External Supply (+) to PCA9685 V+ Screw Terminal (#ef4444); 5V 4A External Supply (-) to PCA9685 GND Screw Terminal (#38bdf8). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build an Edge-Avoiding Tabletop Robot (Dual Downward IR Sensors + L298N) (`edge-avoiding-robot`)
*Category: Autonomous Rovers | Level: Intermediate | Controller: Arduino Uno | Driver: l298n*

#### 🔹 Step 1: Front Sensor Overhang Geometry
- **Filename:** `assets/schematics/edge-avoiding-robot-step-1.png`
- **Procedure Summary:** Mount the two TCRT5000 IR sensors at the extreme front-left and front-right corners of the chassis plate pointing directly downward....
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Front Sensor Overhang Geometry'. Hardware setup for Build an Edge-Avoiding Tabletop Robot (Dual Downward IR Sensors + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Comparator Sensitivity Calibration
- **Filename:** `assets/schematics/edge-avoiding-robot-step-2.png`
- **Procedure Summary:** Calibrate the onboard 10k trim potentiometers on both TCRT5000 modules so the indicator LED turns ON over the table and OFF when suspended i...
- **Connections (15 wire paths):**
  * `Left TCRT5000 D0` &rarr; `Arduino Pin D2 (Interrupt/Input)` (Left edge detection (LOW = tabletop, HIGH = abyss))
  * `Right TCRT5000 D0` &rarr; `Arduino Pin D4` (Right edge detection (LOW = tabletop, HIGH = abyss))
  * `TCRT5000 VCC (both)` &rarr; `Arduino 5V` (Sensor logic power)
  * `TCRT5000 GND (both)` &rarr; `Arduino GND` (Sensor ground)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor throttle PWM)
  * *(and 10 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Comparator Sensitivity Calibration'. Hardware setup for Build an Edge-Avoiding Tabletop Robot (Dual Downward IR Sensors + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left TCRT5000 D0 to Arduino Pin D2 (Interrupt/Input) (#06b6d4); Right TCRT5000 D0 to Arduino Pin D4 (#8b5cf6); TCRT5000 VCC (both) to Arduino 5V (#ef4444); TCRT5000 GND (both) to Arduino GND (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Reflex State Machine Firmware
- **Filename:** `assets/schematics/edge-avoiding-robot-step-3.png`
- **Procedure Summary:** Upload the high-speed edge reflex sketch to Arduino Uno. The logic executes an instantaneous reverse and 120-degree pivot when an edge is en...
- **Connections (15 wire paths):**
  * `Left TCRT5000 D0` &rarr; `Arduino Pin D2 (Interrupt/Input)` (Left edge detection (LOW = tabletop, HIGH = abyss))
  * `Right TCRT5000 D0` &rarr; `Arduino Pin D4` (Right edge detection (LOW = tabletop, HIGH = abyss))
  * `TCRT5000 VCC (both)` &rarr; `Arduino 5V` (Sensor logic power)
  * `TCRT5000 GND (both)` &rarr; `Arduino GND` (Sensor ground)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor throttle PWM)
  * *(and 10 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Reflex State Machine Firmware'. Hardware setup for Build an Edge-Avoiding Tabletop Robot (Dual Downward IR Sensors + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left TCRT5000 D0 to Arduino Pin D2 (Interrupt/Input) (#06b6d4); Right TCRT5000 D0 to Arduino Pin D4 (#8b5cf6); TCRT5000 VCC (both) to Arduino 5V (#ef4444); TCRT5000 GND (both) to Arduino GND (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Tabletop Roaming Demonstration
- **Filename:** `assets/schematics/edge-avoiding-robot-step-4.png`
- **Procedure Summary:** Place the robot in the center of an elevated table and engage battery power. Observe fully autonomous wandering with zero falls....
- **Connections (15 wire paths):**
  * `Left TCRT5000 D0` &rarr; `Arduino Pin D2 (Interrupt/Input)` (Left edge detection (LOW = tabletop, HIGH = abyss))
  * `Right TCRT5000 D0` &rarr; `Arduino Pin D4` (Right edge detection (LOW = tabletop, HIGH = abyss))
  * `TCRT5000 VCC (both)` &rarr; `Arduino 5V` (Sensor logic power)
  * `TCRT5000 GND (both)` &rarr; `Arduino GND` (Sensor ground)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor throttle PWM)
  * *(and 10 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Tabletop Roaming Demonstration'. Hardware setup for Build an Edge-Avoiding Tabletop Robot (Dual Downward IR Sensors + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left TCRT5000 D0 to Arduino Pin D2 (Interrupt/Input) (#06b6d4); Right TCRT5000 D0 to Arduino Pin D4 (#8b5cf6); TCRT5000 VCC (both) to Arduino 5V (#ef4444); TCRT5000 GND (both) to Arduino GND (#0f172a); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a Mini Sumo Combat Robot (Ultrasonic Opponent Radar + Line Edge IR + High-Torque N20s) (`sumo-robot-combat`)
*Category: Autonomous Rovers | Level: Intermediate | Controller: Arduino Uno | Driver: tb6612*

#### 🔹 Step 1: Low-Slung Chassis & Wedge Assembly
- **Filename:** `assets/schematics/sumo-robot-combat-step-1.png`
- **Procedure Summary:** Mount the N20 micro gearmotors and sticky silicone wheels to the low-profile chassis. Install the ground-skimming front metal scoop wedge....
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Low-Slung Chassis & Wedge Assembly'. Hardware setup for Build a Mini Sumo Combat Robot (Ultrasonic Opponent Radar + Line Edge IR + High-Torque N20s): Arduino Uno microcontroller, tb6612 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: TB6612FNG MOSFET Wiring
- **Filename:** `assets/schematics/sumo-robot-combat-step-2.png`
- **Procedure Summary:** Wire the TB6612FNG driver to the Arduino Nano. Connect STBY to D12, PWM inputs to D6/D9, and VM directly to the 7.4V 2S LiPo battery....
- **Connections (15 wire paths):**
  * `Arduino Nano Pin D2` &rarr; `Left TCRT5000 D0` (Left dohyo white border sensor (Active LOW on white line))
  * `Arduino Nano Pin D3` &rarr; `Right TCRT5000 D0` (Right dohyo white border sensor (Active LOW on white line))
  * `Arduino Nano Pin D4` &rarr; `HC-SR04 Trig` (Ultrasonic radar trigger pulse)
  * `Arduino Nano Pin D5` &rarr; `HC-SR04 Echo` (Ultrasonic radar echo return pulse)
  * `Arduino Nano Pin D6 (PWM)` &rarr; `TB6612 PWMA` (Left motor throttle PWM)
  * *(and 10 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'TB6612FNG MOSFET Wiring'. Hardware setup for Build a Mini Sumo Combat Robot (Ultrasonic Opponent Radar + Line Edge IR + High-Torque N20s): Arduino Uno microcontroller, tb6612 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Nano Pin D2 to Left TCRT5000 D0 (#8b5cf6); Arduino Nano Pin D3 to Right TCRT5000 D0 (#8b5cf6); Arduino Nano Pin D4 to HC-SR04 Trig (#10b981); Arduino Nano Pin D5 to HC-SR04 Echo (#06b6d4); Arduino Nano Pin D6 (PWM) to TB6612 PWMA (#f59e0b); Arduino Nano Pin D7 to TB6612 AIN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Sensor Calibration & Dohyo Ring Border Setup
- **Filename:** `assets/schematics/sumo-robot-combat-step-3.png`
- **Procedure Summary:** Mount the front HC-SR04 sonar radar and dual downward TCRT5000 border line sensors. Adjust trimmers to trigger on the white border ring....
- **Connections (15 wire paths):**
  * `Arduino Nano Pin D2` &rarr; `Left TCRT5000 D0` (Left dohyo white border sensor (Active LOW on white line))
  * `Arduino Nano Pin D3` &rarr; `Right TCRT5000 D0` (Right dohyo white border sensor (Active LOW on white line))
  * `Arduino Nano Pin D4` &rarr; `HC-SR04 Trig` (Ultrasonic radar trigger pulse)
  * `Arduino Nano Pin D5` &rarr; `HC-SR04 Echo` (Ultrasonic radar echo return pulse)
  * `Arduino Nano Pin D6 (PWM)` &rarr; `TB6612 PWMA` (Left motor throttle PWM)
  * *(and 10 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Sensor Calibration & Dohyo Ring Border Setup'. Hardware setup for Build a Mini Sumo Combat Robot (Ultrasonic Opponent Radar + Line Edge IR + High-Torque N20s): Arduino Uno microcontroller, tb6612 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Nano Pin D2 to Left TCRT5000 D0 (#8b5cf6); Arduino Nano Pin D3 to Right TCRT5000 D0 (#8b5cf6); Arduino Nano Pin D4 to HC-SR04 Trig (#10b981); Arduino Nano Pin D5 to HC-SR04 Echo (#06b6d4); Arduino Nano Pin D6 (PWM) to TB6612 PWMA (#f59e0b); Arduino Nano Pin D7 to TB6612 AIN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Sumo Combat Arena Battle Testing
- **Filename:** `assets/schematics/sumo-robot-combat-step-4.png`
- **Procedure Summary:** Place the sumo robot in a simulated ring against an obstacle block or rival robot. Test search rotation, target acquisition lock-on, and bor...
- **Connections (15 wire paths):**
  * `Arduino Nano Pin D2` &rarr; `Left TCRT5000 D0` (Left dohyo white border sensor (Active LOW on white line))
  * `Arduino Nano Pin D3` &rarr; `Right TCRT5000 D0` (Right dohyo white border sensor (Active LOW on white line))
  * `Arduino Nano Pin D4` &rarr; `HC-SR04 Trig` (Ultrasonic radar trigger pulse)
  * `Arduino Nano Pin D5` &rarr; `HC-SR04 Echo` (Ultrasonic radar echo return pulse)
  * `Arduino Nano Pin D6 (PWM)` &rarr; `TB6612 PWMA` (Left motor throttle PWM)
  * *(and 10 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Sumo Combat Arena Battle Testing'. Hardware setup for Build a Mini Sumo Combat Robot (Ultrasonic Opponent Radar + Line Edge IR + High-Torque N20s): Arduino Uno microcontroller, tb6612 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Nano Pin D2 to Left TCRT5000 D0 (#8b5cf6); Arduino Nano Pin D3 to Right TCRT5000 D0 (#8b5cf6); Arduino Nano Pin D4 to HC-SR04 Trig (#10b981); Arduino Nano Pin D5 to HC-SR04 Echo (#06b6d4); Arduino Nano Pin D6 (PWM) to TB6612 PWMA (#f59e0b); Arduino Nano Pin D7 to TB6612 AIN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build an Autonomous Maze-Solving Robot (Triple Sonar Array + Left-Hand Wall Follower) (`maze-solving-robot`)
*Category: Autonomous Rovers | Level: Intermediate | Controller: Arduino Uno | Driver: l298n*

#### 🔹 Step 1: Triple Orthogonal Sonar Array Alignment
- **Filename:** `assets/schematics/maze-solving-robot-step-1.png`
- **Procedure Summary:** Mount three HC-SR04 sensors onto the robot front and sides facing Left (-90°), Center (0°), and Right (+90°). Ensure all beams are horizonta...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Triple Orthogonal Sonar Array Alignment'. Hardware setup for Build an Autonomous Maze-Solving Robot (Triple Sonar Array + Left-Hand Wall Follower): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Corridor Metric Distances Calibration
- **Filename:** `assets/schematics/maze-solving-robot-step-2.png`
- **Procedure Summary:** Upload a sensor diagnostics sketch to verify reliable distance readings (in cm) inside your maze corridor. Calibrate target wall offset....
- **Connections (16 wire paths):**
  * `Arduino Pin D2` &rarr; `Left Sonar Trig` (Left ultrasonic trigger)
  * `Arduino Pin D3` &rarr; `Left Sonar Echo` (Left ultrasonic echo return)
  * `Arduino Pin D4` &rarr; `Front Sonar Trig` (Front ultrasonic trigger)
  * `Arduino Pin D11` &rarr; `Front Sonar Echo` (Front ultrasonic echo return)
  * `Arduino Pin D12` &rarr; `Right Sonar Trig` (Right ultrasonic trigger)
  * *(and 11 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Corridor Metric Distances Calibration'. Hardware setup for Build an Autonomous Maze-Solving Robot (Triple Sonar Array + Left-Hand Wall Follower): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin D2 to Left Sonar Trig (#10b981); Arduino Pin D3 to Left Sonar Echo (#06b6d4); Arduino Pin D4 to Front Sonar Trig (#10b981); Arduino Pin D11 to Front Sonar Echo (#06b6d4); Arduino Pin D12 to Right Sonar Trig (#10b981); Arduino Pin D13 to Right Sonar Echo (#06b6d4). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Left-Hand Rule Algorithm Firmware
- **Filename:** `assets/schematics/maze-solving-robot-step-3.png`
- **Procedure Summary:** Flash the maze decision tree: 1) If left is open, turn left. 2) Else if front is clear, go straight. 3) Else if right is open, turn right. 4...
- **Connections (16 wire paths):**
  * `Arduino Pin D2` &rarr; `Left Sonar Trig` (Left ultrasonic trigger)
  * `Arduino Pin D3` &rarr; `Left Sonar Echo` (Left ultrasonic echo return)
  * `Arduino Pin D4` &rarr; `Front Sonar Trig` (Front ultrasonic trigger)
  * `Arduino Pin D11` &rarr; `Front Sonar Echo` (Front ultrasonic echo return)
  * `Arduino Pin D12` &rarr; `Right Sonar Trig` (Right ultrasonic trigger)
  * *(and 11 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Left-Hand Rule Algorithm Firmware'. Hardware setup for Build an Autonomous Maze-Solving Robot (Triple Sonar Array + Left-Hand Wall Follower): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin D2 to Left Sonar Trig (#10b981); Arduino Pin D3 to Left Sonar Echo (#06b6d4); Arduino Pin D4 to Front Sonar Trig (#10b981); Arduino Pin D11 to Front Sonar Echo (#06b6d4); Arduino Pin D12 to Right Sonar Trig (#10b981); Arduino Pin D13 to Right Sonar Echo (#06b6d4). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Full Maze Traversal & Exit Escape
- **Filename:** `assets/schematics/maze-solving-robot-step-4.png`
- **Procedure Summary:** Place the robot at the maze start line. Release it and observe it methodically negotiate T-junctions, dead ends, and twists until it reaches...
- **Connections (16 wire paths):**
  * `Arduino Pin D2` &rarr; `Left Sonar Trig` (Left ultrasonic trigger)
  * `Arduino Pin D3` &rarr; `Left Sonar Echo` (Left ultrasonic echo return)
  * `Arduino Pin D4` &rarr; `Front Sonar Trig` (Front ultrasonic trigger)
  * `Arduino Pin D11` &rarr; `Front Sonar Echo` (Front ultrasonic echo return)
  * `Arduino Pin D12` &rarr; `Right Sonar Trig` (Right ultrasonic trigger)
  * *(and 11 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Full Maze Traversal & Exit Escape'. Hardware setup for Build an Autonomous Maze-Solving Robot (Triple Sonar Array + Left-Hand Wall Follower): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin D2 to Left Sonar Trig (#10b981); Arduino Pin D3 to Left Sonar Echo (#06b6d4); Arduino Pin D4 to Front Sonar Trig (#10b981); Arduino Pin D11 to Front Sonar Echo (#06b6d4); Arduino Pin D12 to Right Sonar Trig (#10b981); Arduino Pin D13 to Right Sonar Echo (#06b6d4). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build an Autonomous Fire-Fighting Robot (Flame Sensor Array + Submersible Pump + Water Nozzle) (`fire-fighting-robot`)
*Category: Autonomous Rovers | Level: Intermediate | Controller: Arduino Uno | Driver: l298n*

#### 🔹 Step 1: Flame Sensor Array & Nozzle Turret Setup
- **Filename:** `assets/schematics/fire-fighting-robot-step-1.png`
- **Procedure Summary:** Mount the 3-channel flame sensor module across the front bumper. Mount the SG90 nozzle aiming servo directly above it with the 4mm water tub...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Flame Sensor Array & Nozzle Turret Setup'. Hardware setup for Build an Autonomous Fire-Fighting Robot (Flame Sensor Array + Submersible Pump + Water Nozzle): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Water Pump & 5V Relay Wiring
- **Filename:** `assets/schematics/fire-fighting-robot-step-2.png`
- **Procedure Summary:** Wire the submersible water pump through the optically isolated 5V relay. Power the pump directly from the battery pack to prevent voltage di...
- **Connections (16 wire paths):**
  * `Flame Sensor Left D0` &rarr; `Arduino Pin A0` (Left fire detector (LOW when flame seen))
  * `Flame Sensor Center D0` &rarr; `Arduino Pin A1` (Center fire detector (LOW when flame seen))
  * `Flame Sensor Right D0` &rarr; `Arduino Pin A2` (Right fire detector (LOW when flame seen))
  * `Arduino Pin D4` &rarr; `Relay Module IN` (Activates submersible water pump (Active LOW))
  * `Arduino Pin D11` &rarr; `SG90 Servo Signal` (Extinguisher nozzle aim angle)
  * *(and 11 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Water Pump & 5V Relay Wiring'. Hardware setup for Build an Autonomous Fire-Fighting Robot (Flame Sensor Array + Submersible Pump + Water Nozzle): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Flame Sensor Left D0 to Arduino Pin A0 (#06b6d4); Flame Sensor Center D0 to Arduino Pin A1 (#06b6d4); Flame Sensor Right D0 to Arduino Pin A2 (#06b6d4); Arduino Pin D4 to Relay Module IN (#10b981); Arduino Pin D11 to SG90 Servo Signal (#f59e0b); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Fire Tracking & Extinguisher Logic Firmware
- **Filename:** `assets/schematics/fire-fighting-robot-step-3.png`
- **Procedure Summary:** Upload the emergency responder firmware. The robot wanders until a flame is detected, aligns itself dead center with the fire, halts 25cm aw...
- **Connections (16 wire paths):**
  * `Flame Sensor Left D0` &rarr; `Arduino Pin A0` (Left fire detector (LOW when flame seen))
  * `Flame Sensor Center D0` &rarr; `Arduino Pin A1` (Center fire detector (LOW when flame seen))
  * `Flame Sensor Right D0` &rarr; `Arduino Pin A2` (Right fire detector (LOW when flame seen))
  * `Arduino Pin D4` &rarr; `Relay Module IN` (Activates submersible water pump (Active LOW))
  * `Arduino Pin D11` &rarr; `SG90 Servo Signal` (Extinguisher nozzle aim angle)
  * *(and 11 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Fire Tracking & Extinguisher Logic Firmware'. Hardware setup for Build an Autonomous Fire-Fighting Robot (Flame Sensor Array + Submersible Pump + Water Nozzle): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Flame Sensor Left D0 to Arduino Pin A0 (#06b6d4); Flame Sensor Center D0 to Arduino Pin A1 (#06b6d4); Flame Sensor Right D0 to Arduino Pin A2 (#06b6d4); Arduino Pin D4 to Relay Module IN (#10b981); Arduino Pin D11 to SG90 Servo Signal (#f59e0b); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Live Flame Suppression Demonstration
- **Filename:** `assets/schematics/fire-fighting-robot-step-4.png`
- **Procedure Summary:** Place a tea candle inside an aluminum pie tray across the room. Power up the robot and watch it autonomously search, locate, target, and dou...
- **Connections (16 wire paths):**
  * `Flame Sensor Left D0` &rarr; `Arduino Pin A0` (Left fire detector (LOW when flame seen))
  * `Flame Sensor Center D0` &rarr; `Arduino Pin A1` (Center fire detector (LOW when flame seen))
  * `Flame Sensor Right D0` &rarr; `Arduino Pin A2` (Right fire detector (LOW when flame seen))
  * `Arduino Pin D4` &rarr; `Relay Module IN` (Activates submersible water pump (Active LOW))
  * `Arduino Pin D11` &rarr; `SG90 Servo Signal` (Extinguisher nozzle aim angle)
  * *(and 11 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Live Flame Suppression Demonstration'. Hardware setup for Build an Autonomous Fire-Fighting Robot (Flame Sensor Array + Submersible Pump + Water Nozzle): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Flame Sensor Left D0 to Arduino Pin A0 (#06b6d4); Flame Sensor Center D0 to Arduino Pin A1 (#06b6d4); Flame Sensor Right D0 to Arduino Pin A2 (#06b6d4); Arduino Pin D4 to Relay Module IN (#10b981); Arduino Pin D11 to SG90 Servo Signal (#f59e0b); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a Spider Quadruped Walking Robot (8-12 SG90 Servos + PCA9685 I2C + Inverse Kinematics) (`quadruped-spider-robot`)
*Category: Autonomous Rovers | Level: Intermediate | Controller: Arduino Uno | Driver: pca9685*

#### 🔹 Step 1: Mechanical Leg Assembly & Zero Calibration
- **Filename:** `assets/schematics/quadruped-spider-robot-step-1.png`
- **Procedure Summary:** Center all 8 SG90 servos to 90 degrees before fastening horns. Assemble the four 2-joint legs (Hip horizontal yaw, Knee vertical pitch)....
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Mechanical Leg Assembly & Zero Calibration'. Hardware setup for Build a Spider Quadruped Walking Robot (8-12 SG90 Servos + PCA9685 I2C + Inverse Kinematics): Arduino Uno microcontroller, pca9685 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: PCA9685 & Buck Converter Wiring
- **Filename:** `assets/schematics/quadruped-spider-robot-step-2.png`
- **Procedure Summary:** Wire PCA9685 to Arduino Nano I2C pins. Adjust LM2596 buck converter to 5.2V and wire to PCA9685 high-current terminal block....
- **Connections (10 wire paths):**
  * `Arduino Nano Pin A4 (SDA)` &rarr; `PCA9685 SDA` (I2C Serial Data bus)
  * `Arduino Nano Pin A5 (SCL)` &rarr; `PCA9685 SCL` (I2C Serial Clock bus)
  * `Arduino Nano 5V` &rarr; `PCA9685 VCC` (Logic power for PCA9685 chip)
  * `Arduino Nano GND` &rarr; `PCA9685 GND` (Logic common ground)
  * `Buck Converter Output (5.2V)` &rarr; `PCA9685 V+ Screw Terminal` (High-current servo power rail)
  * *(and 5 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'PCA9685 & Buck Converter Wiring'. Hardware setup for Build a Spider Quadruped Walking Robot (8-12 SG90 Servos + PCA9685 I2C + Inverse Kinematics): Arduino Uno microcontroller, pca9685 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Nano Pin A4 (SDA) to PCA9685 SDA (#06b6d4); Arduino Nano Pin A5 (SCL) to PCA9685 SCL (#06b6d4); Arduino Nano 5V to PCA9685 VCC (#ef4444); Arduino Nano GND to PCA9685 GND (#38bdf8); Buck Converter Output (5.2V) to PCA9685 V+ Screw Terminal (#10b981); Buck Converter GND to PCA9685 GND Screw Terminal (#38bdf8). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Gait Sequencer Firmware Upload
- **Filename:** `assets/schematics/quadruped-spider-robot-step-3.png`
- **Procedure Summary:** Upload the creeping crawl gait firmware. The algorithm lifts diagonal leg pairs (e.g. Front-Left + Rear-Right), swings them forward, and pla...
- **Connections (10 wire paths):**
  * `Arduino Nano Pin A4 (SDA)` &rarr; `PCA9685 SDA` (I2C Serial Data bus)
  * `Arduino Nano Pin A5 (SCL)` &rarr; `PCA9685 SCL` (I2C Serial Clock bus)
  * `Arduino Nano 5V` &rarr; `PCA9685 VCC` (Logic power for PCA9685 chip)
  * `Arduino Nano GND` &rarr; `PCA9685 GND` (Logic common ground)
  * `Buck Converter Output (5.2V)` &rarr; `PCA9685 V+ Screw Terminal` (High-current servo power rail)
  * *(and 5 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Gait Sequencer Firmware Upload'. Hardware setup for Build a Spider Quadruped Walking Robot (8-12 SG90 Servos + PCA9685 I2C + Inverse Kinematics): Arduino Uno microcontroller, pca9685 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Nano Pin A4 (SDA) to PCA9685 SDA (#06b6d4); Arduino Nano Pin A5 (SCL) to PCA9685 SCL (#06b6d4); Arduino Nano 5V to PCA9685 VCC (#ef4444); Arduino Nano GND to PCA9685 GND (#38bdf8); Buck Converter Output (5.2V) to PCA9685 V+ Screw Terminal (#10b981); Buck Converter GND to PCA9685 GND Screw Terminal (#38bdf8). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Terrain Traversal & Dynamic Motion
- **Filename:** `assets/schematics/quadruped-spider-robot-step-4.png`
- **Procedure Summary:** Test omnidirectional locomotion on carpet and hard floors. Demonstrate forward crawl, backward crawl, smooth in-place rotation, and spider p...
- **Connections (10 wire paths):**
  * `Arduino Nano Pin A4 (SDA)` &rarr; `PCA9685 SDA` (I2C Serial Data bus)
  * `Arduino Nano Pin A5 (SCL)` &rarr; `PCA9685 SCL` (I2C Serial Clock bus)
  * `Arduino Nano 5V` &rarr; `PCA9685 VCC` (Logic power for PCA9685 chip)
  * `Arduino Nano GND` &rarr; `PCA9685 GND` (Logic common ground)
  * `Buck Converter Output (5.2V)` &rarr; `PCA9685 V+ Screw Terminal` (High-current servo power rail)
  * *(and 5 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Terrain Traversal & Dynamic Motion'. Hardware setup for Build a Spider Quadruped Walking Robot (8-12 SG90 Servos + PCA9685 I2C + Inverse Kinematics): Arduino Uno microcontroller, pca9685 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Nano Pin A4 (SDA) to PCA9685 SDA (#06b6d4); Arduino Nano Pin A5 (SCL) to PCA9685 SCL (#06b6d4); Arduino Nano 5V to PCA9685 VCC (#ef4444); Arduino Nano GND to PCA9685 GND (#38bdf8); Buck Converter Output (5.2V) to PCA9685 V+ Screw Terminal (#10b981); Buck Converter GND to PCA9685 GND Screw Terminal (#38bdf8). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build an Automated Pick-and-Place Workcell (4-DOF Manipulator + IR Part Proximity + Sequence Memory) (`pick-and-place-robot`)
*Category: Robotic Arms | Level: Intermediate | Controller: Arduino Uno | Driver: pca9685*

#### 🔹 Step 1: Arm Workcell Geometry & Base Anchoring
- **Filename:** `assets/schematics/pick-and-place-robot-step-1.png`
- **Procedure Summary:** Secure the robotic arm base firmly onto a heavy wooden or acrylic workbench platform. Mount the pickup zone tray and drop zone bin at fixed ...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Arm Workcell Geometry & Base Anchoring'. Hardware setup for Build an Automated Pick-and-Place Workcell (4-DOF Manipulator + IR Part Proximity + Sequence Memory): Arduino Uno microcontroller, pca9685 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: PCA9685 Driver & Sensor Integration
- **Filename:** `assets/schematics/pick-and-place-robot-step-2.png`
- **Procedure Summary:** Connect the PCA9685 driver to Arduino Uno A4/A5. Wire external 5V 4A DC power supply to the screw terminal block and install IR sensor on pi...
- **Connections (8 wire paths):**
  * `Arduino Pin A4 (SDA)` &rarr; `PCA9685 SDA` (I2C Serial Data bus)
  * `Arduino Pin A5 (SCL)` &rarr; `PCA9685 SCL` (I2C Serial Clock bus)
  * `Arduino Pin D2 (Interrupt)` &rarr; `IR Proximity Sensor Out` (Workpiece arrival trigger (Active LOW))
  * `Arduino Pin D3` &rarr; `Cycle Start Pushbutton` (Manual cycle trigger (Internal PULLUP))
  * `PCA9685 Ch 0` &rarr; `Base Servo (MG996R)` (Horizontal rotation across pick & drop bins)
  * *(and 3 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'PCA9685 Driver & Sensor Integration'. Hardware setup for Build an Automated Pick-and-Place Workcell (4-DOF Manipulator + IR Part Proximity + Sequence Memory): Arduino Uno microcontroller, pca9685 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin A4 (SDA) to PCA9685 SDA (#06b6d4); Arduino Pin A5 (SCL) to PCA9685 SCL (#06b6d4); Arduino Pin D2 (Interrupt) to IR Proximity Sensor Out (#06b6d4); Arduino Pin D3 to Cycle Start Pushbutton (#38bdf8); PCA9685 Ch 0 to Base Servo (MG996R) (#f59e0b); PCA9685 Ch 1 to Shoulder Servo (MG996R) (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Trajectory Smoothing & Sequence Firmware
- **Filename:** `assets/schematics/pick-and-place-robot-step-3.png`
- **Procedure Summary:** Flash the automated workcell state machine. The code features interpolated cosine motion profiles to pick parts smoothly without jarring or ...
- **Connections (8 wire paths):**
  * `Arduino Pin A4 (SDA)` &rarr; `PCA9685 SDA` (I2C Serial Data bus)
  * `Arduino Pin A5 (SCL)` &rarr; `PCA9685 SCL` (I2C Serial Clock bus)
  * `Arduino Pin D2 (Interrupt)` &rarr; `IR Proximity Sensor Out` (Workpiece arrival trigger (Active LOW))
  * `Arduino Pin D3` &rarr; `Cycle Start Pushbutton` (Manual cycle trigger (Internal PULLUP))
  * `PCA9685 Ch 0` &rarr; `Base Servo (MG996R)` (Horizontal rotation across pick & drop bins)
  * *(and 3 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Trajectory Smoothing & Sequence Firmware'. Hardware setup for Build an Automated Pick-and-Place Workcell (4-DOF Manipulator + IR Part Proximity + Sequence Memory): Arduino Uno microcontroller, pca9685 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin A4 (SDA) to PCA9685 SDA (#06b6d4); Arduino Pin A5 (SCL) to PCA9685 SCL (#06b6d4); Arduino Pin D2 (Interrupt) to IR Proximity Sensor Out (#06b6d4); Arduino Pin D3 to Cycle Start Pushbutton (#38bdf8); PCA9685 Ch 0 to Base Servo (MG996R) (#f59e0b); PCA9685 Ch 1 to Shoulder Servo (MG996R) (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Continuous Automated Workcell Cycle
- **Filename:** `assets/schematics/pick-and-place-robot-step-4.png`
- **Procedure Summary:** Feed parts one after another into the pickup tray. Verify 100% repeatable automated pickup, transfer, and stacking with zero human intervent...
- **Connections (8 wire paths):**
  * `Arduino Pin A4 (SDA)` &rarr; `PCA9685 SDA` (I2C Serial Data bus)
  * `Arduino Pin A5 (SCL)` &rarr; `PCA9685 SCL` (I2C Serial Clock bus)
  * `Arduino Pin D2 (Interrupt)` &rarr; `IR Proximity Sensor Out` (Workpiece arrival trigger (Active LOW))
  * `Arduino Pin D3` &rarr; `Cycle Start Pushbutton` (Manual cycle trigger (Internal PULLUP))
  * `PCA9685 Ch 0` &rarr; `Base Servo (MG996R)` (Horizontal rotation across pick & drop bins)
  * *(and 3 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Continuous Automated Workcell Cycle'. Hardware setup for Build an Automated Pick-and-Place Workcell (4-DOF Manipulator + IR Part Proximity + Sequence Memory): Arduino Uno microcontroller, pca9685 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin A4 (SDA) to PCA9685 SDA (#06b6d4); Arduino Pin A5 (SCL) to PCA9685 SCL (#06b6d4); Arduino Pin D2 (Interrupt) to IR Proximity Sensor Out (#06b6d4); Arduino Pin D3 to Cycle Start Pushbutton (#38bdf8); PCA9685 Ch 0 to Base Servo (MG996R) (#f59e0b); PCA9685 Ch 1 to Shoulder Servo (MG996R) (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build an Autonomous Metal-Detector Rover (Inductive Proximity Sensor + Audio Alarm + L298N) (`metal-detector-robot`)
*Category: Autonomous Rovers | Level: Intermediate | Controller: Arduino Uno | Driver: l298n*

#### 🔹 Step 1: Inductive Sensor Ground Clearance Bracket
- **Filename:** `assets/schematics/metal-detector-robot-step-1.png`
- **Procedure Summary:** Mount the cylindrical LJ12A3 inductive sensor vertically at the leading front edge of the robot chassis with 3mm to 4mm ground clearance....
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Inductive Sensor Ground Clearance Bracket'. Hardware setup for Build an Autonomous Metal-Detector Rover (Inductive Proximity Sensor + Audio Alarm + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Voltage Divider & Power Stage
- **Filename:** `assets/schematics/metal-detector-robot-step-2.png`
- **Procedure Summary:** Power the sensor from the 7.4V battery pack. Use a 10k/4.7k voltage divider so the black signal output stays safely under 5V for Arduino pin...
- **Connections (15 wire paths):**
  * `LJ12A3 Brown (+)` &rarr; `Battery 7.4V (+)` (Sensor operating power)
  * `LJ12A3 Blue (-)` &rarr; `Battery GND & Arduino GND` (Sensor ground return)
  * `LJ12A3 Black (Signal)` &rarr; `Voltage Divider (-> Arduino Pin D2)` (Metal detected active LOW pulse)
  * `Arduino Pin D3` &rarr; `Active Piezo Buzzer (+)` (Acoustic treasure alert tone)
  * `Arduino Pin D4` &rarr; `LED Search Beacon (+)` (Visual strobe light)
  * *(and 10 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Voltage Divider & Power Stage'. Hardware setup for Build an Autonomous Metal-Detector Rover (Inductive Proximity Sensor + Audio Alarm + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: LJ12A3 Brown (+) to Battery 7.4V (+) (#ef4444); LJ12A3 Blue (-) to Battery GND & Arduino GND (#0f172a); LJ12A3 Black (Signal) to Voltage Divider (-> Arduino Pin D2) (#0f172a); Arduino Pin D3 to Active Piezo Buzzer (+) (#ef4444); Arduino Pin D4 to LED Search Beacon (+) (#ef4444); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Search Pattern & Alarm Firmware
- **Filename:** `assets/schematics/metal-detector-robot-step-3.png`
- **Procedure Summary:** Upload the lawnmower grid search firmware. When metal is detected, the robot halts, flashes lights, and beeps a distinct celebratory siren....
- **Connections (15 wire paths):**
  * `LJ12A3 Brown (+)` &rarr; `Battery 7.4V (+)` (Sensor operating power)
  * `LJ12A3 Blue (-)` &rarr; `Battery GND & Arduino GND` (Sensor ground return)
  * `LJ12A3 Black (Signal)` &rarr; `Voltage Divider (-> Arduino Pin D2)` (Metal detected active LOW pulse)
  * `Arduino Pin D3` &rarr; `Active Piezo Buzzer (+)` (Acoustic treasure alert tone)
  * `Arduino Pin D4` &rarr; `LED Search Beacon (+)` (Visual strobe light)
  * *(and 10 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Search Pattern & Alarm Firmware'. Hardware setup for Build an Autonomous Metal-Detector Rover (Inductive Proximity Sensor + Audio Alarm + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: LJ12A3 Brown (+) to Battery 7.4V (+) (#ef4444); LJ12A3 Blue (-) to Battery GND & Arduino GND (#0f172a); LJ12A3 Black (Signal) to Voltage Divider (-> Arduino Pin D2) (#0f172a); Arduino Pin D3 to Active Piezo Buzzer (+) (#ef4444); Arduino Pin D4 to LED Search Beacon (+) (#ef4444); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Field Treasure Hunt Testing
- **Filename:** `assets/schematics/metal-detector-robot-step-4.png`
- **Procedure Summary:** Bury a metal coin or key under a thin layer of sand or paper. Turn on the rover and watch it methodically scan and locate the hidden metal....
- **Connections (15 wire paths):**
  * `LJ12A3 Brown (+)` &rarr; `Battery 7.4V (+)` (Sensor operating power)
  * `LJ12A3 Blue (-)` &rarr; `Battery GND & Arduino GND` (Sensor ground return)
  * `LJ12A3 Black (Signal)` &rarr; `Voltage Divider (-> Arduino Pin D2)` (Metal detected active LOW pulse)
  * `Arduino Pin D3` &rarr; `Active Piezo Buzzer (+)` (Acoustic treasure alert tone)
  * `Arduino Pin D4` &rarr; `LED Search Beacon (+)` (Visual strobe light)
  * *(and 10 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Field Treasure Hunt Testing'. Hardware setup for Build an Autonomous Metal-Detector Rover (Inductive Proximity Sensor + Audio Alarm + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: LJ12A3 Brown (+) to Battery 7.4V (+) (#ef4444); LJ12A3 Blue (-) to Battery GND & Arduino GND (#0f172a); LJ12A3 Black (Signal) to Voltage Divider (-> Arduino Pin D2) (#0f172a); Arduino Pin D3 to Active Piezo Buzzer (+) (#ef4444); Arduino Pin D4 to LED Search Beacon (+) (#ef4444); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build an Autonomous Surface-Cleaning Robot (Counter-Rotating Sweeper + Mini DC Vacuum + Debris Bin) (`garbage-cleaning-robot`)
*Category: Fun & Utility | Level: Intermediate | Controller: Arduino Uno | Driver: l298n*

#### 🔹 Step 1: Sweeper Brushes & Intake Chute Assembly
- **Filename:** `assets/schematics/garbage-cleaning-robot-step-1.png`
- **Procedure Summary:** Mount the counter-rotating circular sweeper brushes at the front corners underneath the chassis. Channel bristles inward toward a central co...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Sweeper Brushes & Intake Chute Assembly'. Hardware setup for Build an Autonomous Surface-Cleaning Robot (Counter-Rotating Sweeper + Mini DC Vacuum + Debris Bin): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Centrifugal Blower Vacuum Integration
- **Filename:** `assets/schematics/garbage-cleaning-robot-step-2.png`
- **Procedure Summary:** Mount the 12V centrifugal blower fan directly behind the dust bin. Wire the fan through the 5V relay powered by the 11.1V battery pack....
- **Connections (14 wire paths):**
  * `Arduino Pin D4` &rarr; `Relay Module IN` (Vacuum blower fan activation (Active LOW))
  * `Arduino Pin D2` &rarr; `HC-SR04 Trig` (Sonar trigger pulse)
  * `Arduino Pin D3` &rarr; `HC-SR04 Echo` (Sonar echo return pulse)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor throttle PWM)
  * `Arduino Pin D6` &rarr; `L298N IN1` (Left motor forward logic)
  * *(and 9 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Centrifugal Blower Vacuum Integration'. Hardware setup for Build an Autonomous Surface-Cleaning Robot (Counter-Rotating Sweeper + Mini DC Vacuum + Debris Bin): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin D4 to Relay Module IN (#10b981); Arduino Pin D2 to HC-SR04 Trig (#10b981); Arduino Pin D3 to HC-SR04 Echo (#06b6d4); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981); Arduino Pin D7 to L298N IN2 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Floor Coverage Navigation Firmware
- **Filename:** `assets/schematics/garbage-cleaning-robot-step-3.png`
- **Procedure Summary:** Upload the room coverage firmware. The robot wanders in straight lines, turns 135° upon detecting walls (< 20cm), and systematically covers ...
- **Connections (14 wire paths):**
  * `Arduino Pin D4` &rarr; `Relay Module IN` (Vacuum blower fan activation (Active LOW))
  * `Arduino Pin D2` &rarr; `HC-SR04 Trig` (Sonar trigger pulse)
  * `Arduino Pin D3` &rarr; `HC-SR04 Echo` (Sonar echo return pulse)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor throttle PWM)
  * `Arduino Pin D6` &rarr; `L298N IN1` (Left motor forward logic)
  * *(and 9 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Floor Coverage Navigation Firmware'. Hardware setup for Build an Autonomous Surface-Cleaning Robot (Counter-Rotating Sweeper + Mini DC Vacuum + Debris Bin): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin D4 to Relay Module IN (#10b981); Arduino Pin D2 to HC-SR04 Trig (#10b981); Arduino Pin D3 to HC-SR04 Echo (#06b6d4); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981); Arduino Pin D7 to L298N IN2 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Live Room Cleaning Demonstration
- **Filename:** `assets/schematics/garbage-cleaning-robot-step-4.png`
- **Procedure Summary:** Scatter a handful of dry rice or bread crumbs on a hard floor. Turn on the cleaning robot and observe systematic sweeping, suction, and debr...
- **Connections (14 wire paths):**
  * `Arduino Pin D4` &rarr; `Relay Module IN` (Vacuum blower fan activation (Active LOW))
  * `Arduino Pin D2` &rarr; `HC-SR04 Trig` (Sonar trigger pulse)
  * `Arduino Pin D3` &rarr; `HC-SR04 Echo` (Sonar echo return pulse)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor throttle PWM)
  * `Arduino Pin D6` &rarr; `L298N IN1` (Left motor forward logic)
  * *(and 9 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Live Room Cleaning Demonstration'. Hardware setup for Build an Autonomous Surface-Cleaning Robot (Counter-Rotating Sweeper + Mini DC Vacuum + Debris Bin): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin D4 to Relay Module IN (#10b981); Arduino Pin D2 to HC-SR04 Trig (#10b981); Arduino Pin D3 to HC-SR04 Echo (#06b6d4); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981); Arduino Pin D7 to L298N IN2 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a Wireless All-Terrain Tracked Tank (Track Chassis + nRF24L01 RF Remote + L298N) (`wireless-controlled-tank`)
*Category: IoT & Wireless | Level: Intermediate | Controller: Arduino Uno | Driver: l298n*

#### 🔹 Step 1: Tracked Chassis & Suspension Assembly
- **Filename:** `assets/schematics/wireless-controlled-tank-step-1.png`
- **Procedure Summary:** Assemble the tank frame, dual gearmotors, drive sprockets, and tension the rubber tracks. Ensure the tracks run true without jumping off tee...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Tracked Chassis & Suspension Assembly'. Hardware setup for Build a Wireless All-Terrain Tracked Tank (Track Chassis + nRF24L01 RF Remote + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Handheld RF Transmitter Build
- **Filename:** `assets/schematics/wireless-controlled-tank-step-2.png`
- **Procedure Summary:** Construct the handheld remote with the Arduino Nano, dual-axis joystick, and nRF24L01 transceiver on a small perfboard....
- **Connections (14 wire paths):**
  * `Handheld Nano A0` &rarr; `Joystick X-Axis` (Steering input (Left/Right))
  * `Handheld Nano A1` &rarr; `Joystick Y-Axis` (Throttle input (Forward/Reverse))
  * `Handheld Nano D9/D10` &rarr; `Transmitter nRF24 CE/CSN` (SPI RF enable lines)
  * `Tank Uno D9/D10` &rarr; `Receiver nRF24 CE/CSN` (SPI RF enable lines)
  * `Tank Uno D5 (PWM)` &rarr; `L298N ENA` (Left track throttle PWM)
  * *(and 9 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Handheld RF Transmitter Build'. Hardware setup for Build a Wireless All-Terrain Tracked Tank (Track Chassis + nRF24L01 RF Remote + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Handheld Nano A0 to Joystick X-Axis (#8b5cf6); Handheld Nano A1 to Joystick Y-Axis (#8b5cf6); Handheld Nano D9/D10 to Transmitter nRF24 CE/CSN (#8b5cf6); Tank Uno D9/D10 to Receiver nRF24 CE/CSN (#8b5cf6); Tank Uno D5 (PWM) to L298N ENA (#f59e0b); Tank Uno D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Tank Mixer & Teleoperation Firmware
- **Filename:** `assets/schematics/wireless-controlled-tank-step-3.png`
- **Procedure Summary:** Upload the differential skid-steer mixer algorithm. The code combines Throttle (Y) and Steering (X) into Left and Right track speeds for int...
- **Connections (14 wire paths):**
  * `Handheld Nano A0` &rarr; `Joystick X-Axis` (Steering input (Left/Right))
  * `Handheld Nano A1` &rarr; `Joystick Y-Axis` (Throttle input (Forward/Reverse))
  * `Handheld Nano D9/D10` &rarr; `Transmitter nRF24 CE/CSN` (SPI RF enable lines)
  * `Tank Uno D9/D10` &rarr; `Receiver nRF24 CE/CSN` (SPI RF enable lines)
  * `Tank Uno D5 (PWM)` &rarr; `L298N ENA` (Left track throttle PWM)
  * *(and 9 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Tank Mixer & Teleoperation Firmware'. Hardware setup for Build a Wireless All-Terrain Tracked Tank (Track Chassis + nRF24L01 RF Remote + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Handheld Nano A0 to Joystick X-Axis (#8b5cf6); Handheld Nano A1 to Joystick Y-Axis (#8b5cf6); Handheld Nano D9/D10 to Transmitter nRF24 CE/CSN (#8b5cf6); Tank Uno D9/D10 to Receiver nRF24 CE/CSN (#8b5cf6); Tank Uno D5 (PWM) to L298N ENA (#f59e0b); Tank Uno D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Off-Road Terrain Traversal Demonstration
- **Filename:** `assets/schematics/wireless-controlled-tank-step-4.png`
- **Procedure Summary:** Take the tank outside onto grass, gravel, and incline ramps. Test climbing capability, high-speed straight runs, and snappy in-place tank pi...
- **Connections (14 wire paths):**
  * `Handheld Nano A0` &rarr; `Joystick X-Axis` (Steering input (Left/Right))
  * `Handheld Nano A1` &rarr; `Joystick Y-Axis` (Throttle input (Forward/Reverse))
  * `Handheld Nano D9/D10` &rarr; `Transmitter nRF24 CE/CSN` (SPI RF enable lines)
  * `Tank Uno D9/D10` &rarr; `Receiver nRF24 CE/CSN` (SPI RF enable lines)
  * `Tank Uno D5 (PWM)` &rarr; `L298N ENA` (Left track throttle PWM)
  * *(and 9 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Off-Road Terrain Traversal Demonstration'. Hardware setup for Build a Wireless All-Terrain Tracked Tank (Track Chassis + nRF24L01 RF Remote + L298N): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Handheld Nano A0 to Joystick X-Axis (#8b5cf6); Handheld Nano A1 to Joystick Y-Axis (#8b5cf6); Handheld Nano D9/D10 to Transmitter nRF24 CE/CSN (#8b5cf6); Tank Uno D9/D10 to Receiver nRF24 CE/CSN (#8b5cf6); Tank Uno D5 (PWM) to L298N ENA (#f59e0b); Tank Uno D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a 2-Axis Camera Pan-Tilt Tracking Turret (Dual Servos + Joystick / Serial Tracking) (`camera-pan-tilt-tracker`)
*Category: Robotic Arms | Level: Intermediate | Controller: Arduino Uno | Driver: servos*

#### 🔹 Step 1: Pan-Tilt Gimbal Mechanical Build
- **Filename:** `assets/schematics/camera-pan-tilt-tracker-step-1.png`
- **Procedure Summary:** Assemble the bottom horizontal pan base bracket and vertical tilt cradle. Center both servos to 90 degrees before attaching the horn screws....
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Pan-Tilt Gimbal Mechanical Build'. Hardware setup for Build a 2-Axis Camera Pan-Tilt Tracking Turret (Dual Servos + Joystick / Serial Tracking): Arduino Uno microcontroller, servos motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Power Rail & Joystick Wiring
- **Filename:** `assets/schematics/camera-pan-tilt-tracker-step-2.png`
- **Procedure Summary:** Wire the joystick to Arduino pins A0, A1, and D2. Connect external 5V power to the servos with a 1000µF buffer capacitor....
- **Connections (7 wire paths):**
  * `Arduino Pin D9 (PWM)` &rarr; `Pan Servo Signal (Orange/White)` (Horizontal yaw rotation (0-180°))
  * `Arduino Pin D10 (PWM)` &rarr; `Tilt Servo Signal (Orange/White)` (Vertical pitch elevation (20-160°))
  * `Joystick VRX` &rarr; `Arduino Pin A0` (Pan joystick analog voltage (0-1023))
  * `Joystick VRY` &rarr; `Arduino Pin A1` (Tilt joystick analog voltage (0-1023))
  * `Joystick SW` &rarr; `Arduino Pin D2 (INPUT_PULLUP)` (Center click: reset turret to 90°/90°)
  * *(and 2 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Power Rail & Joystick Wiring'. Hardware setup for Build a 2-Axis Camera Pan-Tilt Tracking Turret (Dual Servos + Joystick / Serial Tracking): Arduino Uno microcontroller, servos motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin D9 (PWM) to Pan Servo Signal (Orange/White) (#f59e0b); Arduino Pin D10 (PWM) to Tilt Servo Signal (Orange/White) (#f59e0b); Joystick VRX to Arduino Pin A0 (#f59e0b); Joystick VRY to Arduino Pin A1 (#f59e0b); Joystick SW to Arduino Pin D2 (INPUT_PULLUP) (#06b6d4); External 5V (+) to Servo Red (+) Wires (#ef4444). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Smooth Velocity Easing Firmware
- **Filename:** `assets/schematics/camera-pan-tilt-tracker-step-3.png`
- **Procedure Summary:** Upload the rate-controlled velocity gimbal firmware. Deflecting the joystick pans the camera at a proportional speed; releasing the stick ho...
- **Connections (7 wire paths):**
  * `Arduino Pin D9 (PWM)` &rarr; `Pan Servo Signal (Orange/White)` (Horizontal yaw rotation (0-180°))
  * `Arduino Pin D10 (PWM)` &rarr; `Tilt Servo Signal (Orange/White)` (Vertical pitch elevation (20-160°))
  * `Joystick VRX` &rarr; `Arduino Pin A0` (Pan joystick analog voltage (0-1023))
  * `Joystick VRY` &rarr; `Arduino Pin A1` (Tilt joystick analog voltage (0-1023))
  * `Joystick SW` &rarr; `Arduino Pin D2 (INPUT_PULLUP)` (Center click: reset turret to 90°/90°)
  * *(and 2 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Smooth Velocity Easing Firmware'. Hardware setup for Build a 2-Axis Camera Pan-Tilt Tracking Turret (Dual Servos + Joystick / Serial Tracking): Arduino Uno microcontroller, servos motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin D9 (PWM) to Pan Servo Signal (Orange/White) (#f59e0b); Arduino Pin D10 (PWM) to Tilt Servo Signal (Orange/White) (#f59e0b); Joystick VRX to Arduino Pin A0 (#f59e0b); Joystick VRY to Arduino Pin A1 (#f59e0b); Joystick SW to Arduino Pin D2 (INPUT_PULLUP) (#06b6d4); External 5V (+) to Servo Red (+) Wires (#ef4444). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Camera Tracking Demonstration
- **Filename:** `assets/schematics/camera-pan-tilt-tracker-step-4.png`
- **Procedure Summary:** Mount a lightweight USB webcam or laser pointer onto the top plate. Test smooth cinematography tracking across a room....
- **Connections (7 wire paths):**
  * `Arduino Pin D9 (PWM)` &rarr; `Pan Servo Signal (Orange/White)` (Horizontal yaw rotation (0-180°))
  * `Arduino Pin D10 (PWM)` &rarr; `Tilt Servo Signal (Orange/White)` (Vertical pitch elevation (20-160°))
  * `Joystick VRX` &rarr; `Arduino Pin A0` (Pan joystick analog voltage (0-1023))
  * `Joystick VRY` &rarr; `Arduino Pin A1` (Tilt joystick analog voltage (0-1023))
  * `Joystick SW` &rarr; `Arduino Pin D2 (INPUT_PULLUP)` (Center click: reset turret to 90°/90°)
  * *(and 2 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Camera Tracking Demonstration'. Hardware setup for Build a 2-Axis Camera Pan-Tilt Tracking Turret (Dual Servos + Joystick / Serial Tracking): Arduino Uno microcontroller, servos motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin D9 (PWM) to Pan Servo Signal (Orange/White) (#f59e0b); Arduino Pin D10 (PWM) to Tilt Servo Signal (Orange/White) (#f59e0b); Joystick VRX to Arduino Pin A0 (#f59e0b); Joystick VRY to Arduino Pin A1 (#f59e0b); Joystick SW to Arduino Pin D2 (INPUT_PULLUP) (#06b6d4); External 5V (+) to Servo Red (+) Wires (#ef4444). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a Dual-Axis Sun-Tracking Solar Robot (Quad LDR Baffle + Dual Micro Servos) (`solar-tracking-robot-panel`)
*Category: Fun & Utility | Level: Intermediate | Controller: Arduino Uno | Driver: servos*

#### 🔹 Step 1: Quad-Quadrant Optical Shadow Baffle Assembly
- **Filename:** `assets/schematics/solar-tracking-robot-panel-step-1.png`
- **Procedure Summary:** Assemble a 4-quadrant cross baffle. Place one LDR into each quadrant: Top-Left (TL), Top-Right (TR), Bottom-Left (BL), Bottom-Right (BR)....
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Quad-Quadrant Optical Shadow Baffle Assembly'. Hardware setup for Build a Dual-Axis Sun-Tracking Solar Robot (Quad LDR Baffle + Dual Micro Servos): Arduino Uno microcontroller, servos motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Dual-Axis Pan-Tilt Frame Integration
- **Filename:** `assets/schematics/solar-tracking-robot-panel-step-2.png`
- **Procedure Summary:** Mount the horizontal azimuth servo to the base plate and vertical elevation servo to the cradle. Center both servos to 90° before attaching ...
- **Connections (7 wire paths):**
  * `Top-Left LDR Divider` &rarr; `Arduino Pin A0` (Top-Left irradiance reading)
  * `Top-Right LDR Divider` &rarr; `Arduino Pin A1` (Top-Right irradiance reading)
  * `Bottom-Left LDR Divider` &rarr; `Arduino Pin A2` (Bottom-Left irradiance reading)
  * `Bottom-Right LDR Divider` &rarr; `Arduino Pin A3` (Bottom-Right irradiance reading)
  * `Arduino Pin D9 (PWM)` &rarr; `Horizontal Azimuth Servo Signal` (East-West rotation (0-180°))
  * *(and 2 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Dual-Axis Pan-Tilt Frame Integration'. Hardware setup for Build a Dual-Axis Sun-Tracking Solar Robot (Quad LDR Baffle + Dual Micro Servos): Arduino Uno microcontroller, servos motor driver stage, power rails, and associated sensors/actuators. Wiring details: Top-Left LDR Divider to Arduino Pin A0 (#8b5cf6); Top-Right LDR Divider to Arduino Pin A1 (#8b5cf6); Bottom-Left LDR Divider to Arduino Pin A2 (#8b5cf6); Bottom-Right LDR Divider to Arduino Pin A3 (#8b5cf6); Arduino Pin D9 (PWM) to Horizontal Azimuth Servo Signal (#f59e0b); Arduino Pin D10 (PWM) to Vertical Elevation Servo Signal (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Sun-Seeking Differential Algorithm Firmware
- **Filename:** `assets/schematics/solar-tracking-robot-panel-step-3.png`
- **Procedure Summary:** Upload the solar tracking differential algorithm. The code computes (Top vs Bottom) for elevation and (Left vs Right) for azimuth, nudging s...
- **Connections (7 wire paths):**
  * `Top-Left LDR Divider` &rarr; `Arduino Pin A0` (Top-Left irradiance reading)
  * `Top-Right LDR Divider` &rarr; `Arduino Pin A1` (Top-Right irradiance reading)
  * `Bottom-Left LDR Divider` &rarr; `Arduino Pin A2` (Bottom-Left irradiance reading)
  * `Bottom-Right LDR Divider` &rarr; `Arduino Pin A3` (Bottom-Right irradiance reading)
  * `Arduino Pin D9 (PWM)` &rarr; `Horizontal Azimuth Servo Signal` (East-West rotation (0-180°))
  * *(and 2 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Sun-Seeking Differential Algorithm Firmware'. Hardware setup for Build a Dual-Axis Sun-Tracking Solar Robot (Quad LDR Baffle + Dual Micro Servos): Arduino Uno microcontroller, servos motor driver stage, power rails, and associated sensors/actuators. Wiring details: Top-Left LDR Divider to Arduino Pin A0 (#8b5cf6); Top-Right LDR Divider to Arduino Pin A1 (#8b5cf6); Bottom-Left LDR Divider to Arduino Pin A2 (#8b5cf6); Bottom-Right LDR Divider to Arduino Pin A3 (#8b5cf6); Arduino Pin D9 (PWM) to Horizontal Azimuth Servo Signal (#f59e0b); Arduino Pin D10 (PWM) to Vertical Elevation Servo Signal (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Outdoor Solar Irradiance Harvest Testing
- **Filename:** `assets/schematics/solar-tracking-robot-panel-step-4.png`
- **Procedure Summary:** Place the solar tracker outside in open sunlight. Compare generated voltage and power output against a static non-moving panel....
- **Connections (7 wire paths):**
  * `Top-Left LDR Divider` &rarr; `Arduino Pin A0` (Top-Left irradiance reading)
  * `Top-Right LDR Divider` &rarr; `Arduino Pin A1` (Top-Right irradiance reading)
  * `Bottom-Left LDR Divider` &rarr; `Arduino Pin A2` (Bottom-Left irradiance reading)
  * `Bottom-Right LDR Divider` &rarr; `Arduino Pin A3` (Bottom-Right irradiance reading)
  * `Arduino Pin D9 (PWM)` &rarr; `Horizontal Azimuth Servo Signal` (East-West rotation (0-180°))
  * *(and 2 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Outdoor Solar Irradiance Harvest Testing'. Hardware setup for Build a Dual-Axis Sun-Tracking Solar Robot (Quad LDR Baffle + Dual Micro Servos): Arduino Uno microcontroller, servos motor driver stage, power rails, and associated sensors/actuators. Wiring details: Top-Left LDR Divider to Arduino Pin A0 (#8b5cf6); Top-Right LDR Divider to Arduino Pin A1 (#8b5cf6); Bottom-Left LDR Divider to Arduino Pin A2 (#8b5cf6); Bottom-Right LDR Divider to Arduino Pin A3 (#8b5cf6); Arduino Pin D9 (PWM) to Horizontal Azimuth Servo Signal (#f59e0b); Arduino Pin D10 (PWM) to Vertical Elevation Servo Signal (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a Two-Wheeled Self-Balancing Robot (MPU6050 IMU + Kalman/Complementary Filter + PID + Encoders) (`self-balancing-robot`)
*Category: Autonomous Rovers | Level: Advanced | Controller: Arduino Uno | Driver: tb6612*

#### 🔹 Step 1: Upright Chassis Assembly & Mass Balancing
- **Filename:** `assets/schematics/self-balancing-robot-step-1.png`
- **Procedure Summary:** Construct the vertical two-tier chassis. Mount the two geared motors at the lowest tier and place the heavy 3S LiPo battery on the upper tie...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Upright Chassis Assembly & Mass Balancing'. Hardware setup for Build a Two-Wheeled Self-Balancing Robot (MPU6050 IMU + Kalman/Complementary Filter + PID + Encoders): Arduino Uno microcontroller, tb6612 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Sensor Calibration & Pitch Filtering
- **Filename:** `assets/schematics/self-balancing-robot-step-2.png`
- **Procedure Summary:** Upload the MPU6050 IMU calibration sketch. Read accelerometer tilt and gyroscope angular velocity, combining them through a 98/2 Complementa...
- **Connections (14 wire paths):**
  * `Arduino Pin A4 (SDA)` &rarr; `MPU6050 SDA` (I2C Serial Data bus)
  * `Arduino Pin A5 (SCL)` &rarr; `MPU6050 SCL` (I2C Serial Clock bus)
  * `Arduino Pin D2 (INT0)` &rarr; `MPU6050 INT` (Data-Ready hardware interrupt (100Hz loop sync))
  * `Arduino Pin D6 (PWM)` &rarr; `TB6612 PWMA` (Left motor throttle PWM)
  * `Arduino Pin D7` &rarr; `TB6612 AIN1` (Left motor direction logic 1)
  * *(and 9 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Sensor Calibration & Pitch Filtering'. Hardware setup for Build a Two-Wheeled Self-Balancing Robot (MPU6050 IMU + Kalman/Complementary Filter + PID + Encoders): Arduino Uno microcontroller, tb6612 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin A4 (SDA) to MPU6050 SDA (#06b6d4); Arduino Pin A5 (SCL) to MPU6050 SCL (#06b6d4); Arduino Pin D2 (INT0) to MPU6050 INT (#8b5cf6); Arduino Pin D6 (PWM) to TB6612 PWMA (#f59e0b); Arduino Pin D7 to TB6612 AIN1 (#10b981); Arduino Pin D8 to TB6612 AIN2 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: PID Controller Loop Tuning
- **Filename:** `assets/schematics/self-balancing-robot-step-3.png`
- **Procedure Summary:** Flash the 100Hz PID control algorithm. Tune Proportional (Kp), Derivative (Kd), and Integral (Ki) gains systematically to achieve stiff, osc...
- **Connections (14 wire paths):**
  * `Arduino Pin A4 (SDA)` &rarr; `MPU6050 SDA` (I2C Serial Data bus)
  * `Arduino Pin A5 (SCL)` &rarr; `MPU6050 SCL` (I2C Serial Clock bus)
  * `Arduino Pin D2 (INT0)` &rarr; `MPU6050 INT` (Data-Ready hardware interrupt (100Hz loop sync))
  * `Arduino Pin D6 (PWM)` &rarr; `TB6612 PWMA` (Left motor throttle PWM)
  * `Arduino Pin D7` &rarr; `TB6612 AIN1` (Left motor direction logic 1)
  * *(and 9 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'PID Controller Loop Tuning'. Hardware setup for Build a Two-Wheeled Self-Balancing Robot (MPU6050 IMU + Kalman/Complementary Filter + PID + Encoders): Arduino Uno microcontroller, tb6612 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin A4 (SDA) to MPU6050 SDA (#06b6d4); Arduino Pin A5 (SCL) to MPU6050 SCL (#06b6d4); Arduino Pin D2 (INT0) to MPU6050 INT (#8b5cf6); Arduino Pin D6 (PWM) to TB6612 PWMA (#f59e0b); Arduino Pin D7 to TB6612 AIN1 (#10b981); Arduino Pin D8 to TB6612 AIN2 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Disturbance Rejection & Push Recovery Demonstration
- **Filename:** `assets/schematics/self-balancing-robot-step-4.png`
- **Procedure Summary:** Place the self-balancing robot on the floor and let go. Push it gently with your finger and observe it recover its balance automatically....
- **Connections (14 wire paths):**
  * `Arduino Pin A4 (SDA)` &rarr; `MPU6050 SDA` (I2C Serial Data bus)
  * `Arduino Pin A5 (SCL)` &rarr; `MPU6050 SCL` (I2C Serial Clock bus)
  * `Arduino Pin D2 (INT0)` &rarr; `MPU6050 INT` (Data-Ready hardware interrupt (100Hz loop sync))
  * `Arduino Pin D6 (PWM)` &rarr; `TB6612 PWMA` (Left motor throttle PWM)
  * `Arduino Pin D7` &rarr; `TB6612 AIN1` (Left motor direction logic 1)
  * *(and 9 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Disturbance Rejection & Push Recovery Demonstration'. Hardware setup for Build a Two-Wheeled Self-Balancing Robot (MPU6050 IMU + Kalman/Complementary Filter + PID + Encoders): Arduino Uno microcontroller, tb6612 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin A4 (SDA) to MPU6050 SDA (#06b6d4); Arduino Pin A5 (SCL) to MPU6050 SCL (#06b6d4); Arduino Pin D2 (INT0) to MPU6050 INT (#8b5cf6); Arduino Pin D6 (PWM) to TB6612 PWMA (#f59e0b); Arduino Pin D7 to TB6612 AIN1 (#10b981); Arduino Pin D8 to TB6612 AIN2 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a High-Speed PID Line-Follower Robot (5-8 IR Sensor Array + Differential Drive) (`pid-line-follower-robot`)
*Category: Line Trackers | Level: Advanced | Controller: Arduino Uno | Driver: TB6612FNG*

#### 🔹 Step 1: Low-Center-of-Gravity Chassis & High-Speed Gearmotors
- **Filename:** `assets/schematics/pid-line-follower-robot-step-1.png`
- **Procedure Summary:** Assemble your lightweight chassis frame. Mount the two N20 600RPM micro metal gearmotors into aluminum mounting brackets. Secure high-grip s...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Low-Center-of-Gravity Chassis & High-Speed Gearmotors'. Hardware setup for Build a High-Speed PID Line-Follower Robot (5-8 IR Sensor Array + Differential Drive): Arduino Uno microcontroller, TB6612FNG motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Sensor Array Geometry & Height Calibration
- **Filename:** `assets/schematics/pid-line-follower-robot-step-2.png`
- **Procedure Summary:** Mount the 5-channel TCRT5000 IR sensor array at the very front tip of the chassis. Ground clearance is critical: set it strictly between 3mm...
- **Connections (16 wire paths):**
  * `IR Sensor 1 (Far Left)` &rarr; `Arduino Analog Pin A0` (Line detection position weight: -2)
  * `IR Sensor 2 (Mid Left)` &rarr; `Arduino Analog Pin A1` (Line detection position weight: -1)
  * `IR Sensor 3 (Center)` &rarr; `Arduino Analog Pin A2` (Line detection position weight: 0 (Target))
  * `IR Sensor 4 (Mid Right)` &rarr; `Arduino Analog Pin A3` (Line detection position weight: +1)
  * `IR Sensor 5 (Far Right)` &rarr; `Arduino Analog Pin A4` (Line detection position weight: +2)
  * *(and 11 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Sensor Array Geometry & Height Calibration'. Hardware setup for Build a High-Speed PID Line-Follower Robot (5-8 IR Sensor Array + Differential Drive): Arduino Uno microcontroller, TB6612FNG motor driver stage, power rails, and associated sensors/actuators. Wiring details: IR Sensor 1 (Far Left) to Arduino Analog Pin A0 (#f59e0b); IR Sensor 2 (Mid Left) to Arduino Analog Pin A1 (#f59e0b); IR Sensor 3 (Center) to Arduino Analog Pin A2 (#f59e0b); IR Sensor 4 (Mid Right) to Arduino Analog Pin A3 (#f59e0b); IR Sensor 5 (Far Right) to Arduino Analog Pin A4 (#f59e0b); Arduino Pin D3 to TB6612 PWMA (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Wiring TB6612FNG High-Efficiency MOSFET Driver
- **Filename:** `assets/schematics/pid-line-follower-robot-step-3.png`
- **Procedure Summary:** Wire the TB6612FNG driver module. Unlike the bulky L298N, the TB6612 uses cool MOSFET switches with minimal voltage drop. Connect VM directl...
- **Connections (16 wire paths):**
  * `IR Sensor 1 (Far Left)` &rarr; `Arduino Analog Pin A0` (Line detection position weight: -2)
  * `IR Sensor 2 (Mid Left)` &rarr; `Arduino Analog Pin A1` (Line detection position weight: -1)
  * `IR Sensor 3 (Center)` &rarr; `Arduino Analog Pin A2` (Line detection position weight: 0 (Target))
  * `IR Sensor 4 (Mid Right)` &rarr; `Arduino Analog Pin A3` (Line detection position weight: +1)
  * `IR Sensor 5 (Far Right)` &rarr; `Arduino Analog Pin A4` (Line detection position weight: +2)
  * *(and 11 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Wiring TB6612FNG High-Efficiency MOSFET Driver'. Hardware setup for Build a High-Speed PID Line-Follower Robot (5-8 IR Sensor Array + Differential Drive): Arduino Uno microcontroller, TB6612FNG motor driver stage, power rails, and associated sensors/actuators. Wiring details: IR Sensor 1 (Far Left) to Arduino Analog Pin A0 (#f59e0b); IR Sensor 2 (Mid Left) to Arduino Analog Pin A1 (#f59e0b); IR Sensor 3 (Center) to Arduino Analog Pin A2 (#f59e0b); IR Sensor 4 (Mid Right) to Arduino Analog Pin A3 (#f59e0b); IR Sensor 5 (Far Right) to Arduino Analog Pin A4 (#f59e0b); Arduino Pin D3 to TB6612 PWMA (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Automatic Dynamic Sensor Calibration Routine
- **Filename:** `assets/schematics/pid-line-follower-robot-step-4.png`
- **Procedure Summary:** Never hardcode fixed threshold values like 'if analogRead > 500'. Lighting conditions change in every room! Our firmware runs a 3-second aut...
- **Connections (16 wire paths):**
  * `IR Sensor 1 (Far Left)` &rarr; `Arduino Analog Pin A0` (Line detection position weight: -2)
  * `IR Sensor 2 (Mid Left)` &rarr; `Arduino Analog Pin A1` (Line detection position weight: -1)
  * `IR Sensor 3 (Center)` &rarr; `Arduino Analog Pin A2` (Line detection position weight: 0 (Target))
  * `IR Sensor 4 (Mid Right)` &rarr; `Arduino Analog Pin A3` (Line detection position weight: +1)
  * `IR Sensor 5 (Far Right)` &rarr; `Arduino Analog Pin A4` (Line detection position weight: +2)
  * *(and 11 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Automatic Dynamic Sensor Calibration Routine'. Hardware setup for Build a High-Speed PID Line-Follower Robot (5-8 IR Sensor Array + Differential Drive): Arduino Uno microcontroller, TB6612FNG motor driver stage, power rails, and associated sensors/actuators. Wiring details: IR Sensor 1 (Far Left) to Arduino Analog Pin A0 (#f59e0b); IR Sensor 2 (Mid Left) to Arduino Analog Pin A1 (#f59e0b); IR Sensor 3 (Center) to Arduino Analog Pin A2 (#f59e0b); IR Sensor 4 (Mid Right) to Arduino Analog Pin A3 (#f59e0b); IR Sensor 5 (Far Right) to Arduino Analog Pin A4 (#f59e0b); Arduino Pin D3 to TB6612 PWMA (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 5: Understanding the Mathematical PID Control Formula
- **Filename:** `assets/schematics/pid-line-follower-robot-step-5.png`
- **Procedure Summary:** The weighted centroid algorithm calculates line position from -2000 (far left) to +2000 (far right) with setpoint at 0 (center). Proportiona...
- **Connections (16 wire paths):**
  * `IR Sensor 1 (Far Left)` &rarr; `Arduino Analog Pin A0` (Line detection position weight: -2)
  * `IR Sensor 2 (Mid Left)` &rarr; `Arduino Analog Pin A1` (Line detection position weight: -1)
  * `IR Sensor 3 (Center)` &rarr; `Arduino Analog Pin A2` (Line detection position weight: 0 (Target))
  * `IR Sensor 4 (Mid Right)` &rarr; `Arduino Analog Pin A3` (Line detection position weight: +1)
  * `IR Sensor 5 (Far Right)` &rarr; `Arduino Analog Pin A4` (Line detection position weight: +2)
  * *(and 11 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 5: 'Understanding the Mathematical PID Control Formula'. Hardware setup for Build a High-Speed PID Line-Follower Robot (5-8 IR Sensor Array + Differential Drive): Arduino Uno microcontroller, TB6612FNG motor driver stage, power rails, and associated sensors/actuators. Wiring details: IR Sensor 1 (Far Left) to Arduino Analog Pin A0 (#f59e0b); IR Sensor 2 (Mid Left) to Arduino Analog Pin A1 (#f59e0b); IR Sensor 3 (Center) to Arduino Analog Pin A2 (#f59e0b); IR Sensor 4 (Mid Right) to Arduino Analog Pin A3 (#f59e0b); IR Sensor 5 (Far Right) to Arduino Analog Pin A4 (#f59e0b); Arduino Pin D3 to TB6612 PWMA (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 6: Step-by-Step PID Tuning Protocol
- **Filename:** `assets/schematics/pid-line-follower-robot-step-6.png`
- **Procedure Summary:** Follow this exact tuning order:
1. Set Kd = 0, Ki = 0. Gradually increase Kp until the robot tracks the line but wobbles (oscillates).
2. Ke...
- **Connections (16 wire paths):**
  * `IR Sensor 1 (Far Left)` &rarr; `Arduino Analog Pin A0` (Line detection position weight: -2)
  * `IR Sensor 2 (Mid Left)` &rarr; `Arduino Analog Pin A1` (Line detection position weight: -1)
  * `IR Sensor 3 (Center)` &rarr; `Arduino Analog Pin A2` (Line detection position weight: 0 (Target))
  * `IR Sensor 4 (Mid Right)` &rarr; `Arduino Analog Pin A3` (Line detection position weight: +1)
  * `IR Sensor 5 (Far Right)` &rarr; `Arduino Analog Pin A4` (Line detection position weight: +2)
  * *(and 11 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 6: 'Step-by-Step PID Tuning Protocol'. Hardware setup for Build a High-Speed PID Line-Follower Robot (5-8 IR Sensor Array + Differential Drive): Arduino Uno microcontroller, TB6612FNG motor driver stage, power rails, and associated sensors/actuators. Wiring details: IR Sensor 1 (Far Left) to Arduino Analog Pin A0 (#f59e0b); IR Sensor 2 (Mid Left) to Arduino Analog Pin A1 (#f59e0b); IR Sensor 3 (Center) to Arduino Analog Pin A2 (#f59e0b); IR Sensor 4 (Mid Right) to Arduino Analog Pin A3 (#f59e0b); IR Sensor 5 (Far Right) to Arduino Analog Pin A4 (#f59e0b); Arduino Pin D3 to TB6612 PWMA (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 7: Handling Sharp 90° Turns & Track Gaps
- **Filename:** `assets/schematics/pid-line-follower-robot-step-7.png`
- **Procedure Summary:** In competition tracks, 90° right-angle corners and broken line gaps occur. When all 5 sensors read white simultaneously (line lost), the rob...
- **Connections (16 wire paths):**
  * `IR Sensor 1 (Far Left)` &rarr; `Arduino Analog Pin A0` (Line detection position weight: -2)
  * `IR Sensor 2 (Mid Left)` &rarr; `Arduino Analog Pin A1` (Line detection position weight: -1)
  * `IR Sensor 3 (Center)` &rarr; `Arduino Analog Pin A2` (Line detection position weight: 0 (Target))
  * `IR Sensor 4 (Mid Right)` &rarr; `Arduino Analog Pin A3` (Line detection position weight: +1)
  * `IR Sensor 5 (Far Right)` &rarr; `Arduino Analog Pin A4` (Line detection position weight: +2)
  * *(and 11 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 7: 'Handling Sharp 90° Turns & Track Gaps'. Hardware setup for Build a High-Speed PID Line-Follower Robot (5-8 IR Sensor Array + Differential Drive): Arduino Uno microcontroller, TB6612FNG motor driver stage, power rails, and associated sensors/actuators. Wiring details: IR Sensor 1 (Far Left) to Arduino Analog Pin A0 (#f59e0b); IR Sensor 2 (Mid Left) to Arduino Analog Pin A1 (#f59e0b); IR Sensor 3 (Center) to Arduino Analog Pin A2 (#f59e0b); IR Sensor 4 (Mid Right) to Arduino Analog Pin A3 (#f59e0b); IR Sensor 5 (Far Right) to Arduino Analog Pin A4 (#f59e0b); Arduino Pin D3 to TB6612 PWMA (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a 2D Autonomous SLAM Mapping Robot (Rotating Ultrasonic/LiDAR + Wheel Encoders + Serial Telemetry) (`autonomous-mapping-robot`)
*Category: Autonomous Rovers | Level: Advanced | Controller: Arduino Uno | Driver: l298n*

#### 🔹 Step 1: Encoder Discs & Turret Assembly
- **Filename:** `assets/schematics/autonomous-mapping-robot-step-1.png`
- **Procedure Summary:** Press the 20-slot optical encoder discs onto the inner motor output shafts. Mount the optical photo-interrupters and the front 180° rangefin...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Encoder Discs & Turret Assembly'. Hardware setup for Build a 2D Autonomous SLAM Mapping Robot (Rotating Ultrasonic/LiDAR + Wheel Encoders + Serial Telemetry): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Hardware Interrupt Odometry Wiring
- **Filename:** `assets/schematics/autonomous-mapping-robot-step-2.png`
- **Procedure Summary:** Connect the wheel encoder outputs to hardware interrupt pins (D18 and D19 on Arduino Mega). Wire the L298N motor driver to pins D2-D7....
- **Connections (15 wire paths):**
  * `Left Wheel Encoder OUT` &rarr; `Mega Pin D18 (INT5)` (Left wheel tick counter ISR)
  * `Right Wheel Encoder OUT` &rarr; `Mega Pin D19 (INT4)` (Right wheel tick counter ISR)
  * `SG90 Pan Servo Signal` &rarr; `Mega Pin D11 (PWM)` (Sweeps rangefinder from 0° to 180°)
  * `HC-SR04 Trig` &rarr; `Mega Pin D12` (Sonar trigger pulse)
  * `HC-SR04 Echo` &rarr; `Mega Pin D13` (Sonar echo return pulse)
  * *(and 10 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Hardware Interrupt Odometry Wiring'. Hardware setup for Build a 2D Autonomous SLAM Mapping Robot (Rotating Ultrasonic/LiDAR + Wheel Encoders + Serial Telemetry): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left Wheel Encoder OUT to Mega Pin D18 (INT5) (#8b5cf6); Right Wheel Encoder OUT to Mega Pin D19 (INT4) (#8b5cf6); SG90 Pan Servo Signal to Mega Pin D11 (PWM) (#f59e0b); HC-SR04 Trig to Mega Pin D12 (#10b981); HC-SR04 Echo to Mega Pin D13 (#06b6d4); Mega Pin D2 (PWM) to L298N ENA (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Polar Point-Cloud Telemetry Firmware
- **Filename:** `assets/schematics/autonomous-mapping-robot-step-3.png`
- **Procedure Summary:** Upload the SLAM mapping firmware. The robot sweeps its sensor across 180 degrees, converts polar measurements (Angle, Distance) into Cartesi...
- **Connections (15 wire paths):**
  * `Left Wheel Encoder OUT` &rarr; `Mega Pin D18 (INT5)` (Left wheel tick counter ISR)
  * `Right Wheel Encoder OUT` &rarr; `Mega Pin D19 (INT4)` (Right wheel tick counter ISR)
  * `SG90 Pan Servo Signal` &rarr; `Mega Pin D11 (PWM)` (Sweeps rangefinder from 0° to 180°)
  * `HC-SR04 Trig` &rarr; `Mega Pin D12` (Sonar trigger pulse)
  * `HC-SR04 Echo` &rarr; `Mega Pin D13` (Sonar echo return pulse)
  * *(and 10 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Polar Point-Cloud Telemetry Firmware'. Hardware setup for Build a 2D Autonomous SLAM Mapping Robot (Rotating Ultrasonic/LiDAR + Wheel Encoders + Serial Telemetry): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left Wheel Encoder OUT to Mega Pin D18 (INT5) (#8b5cf6); Right Wheel Encoder OUT to Mega Pin D19 (INT4) (#8b5cf6); SG90 Pan Servo Signal to Mega Pin D11 (PWM) (#f59e0b); HC-SR04 Trig to Mega Pin D12 (#10b981); HC-SR04 Echo to Mega Pin D13 (#06b6d4); Mega Pin D2 (PWM) to L298N ENA (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Autonomous Room Exploration & Map Building
- **Filename:** `assets/schematics/autonomous-mapping-robot-step-4.png`
- **Procedure Summary:** Place the robot in an enclosed room or cardboard arena. Watch it autonomously explore, step forward, rotate, and generate a complete 2D floo...
- **Connections (15 wire paths):**
  * `Left Wheel Encoder OUT` &rarr; `Mega Pin D18 (INT5)` (Left wheel tick counter ISR)
  * `Right Wheel Encoder OUT` &rarr; `Mega Pin D19 (INT4)` (Right wheel tick counter ISR)
  * `SG90 Pan Servo Signal` &rarr; `Mega Pin D11 (PWM)` (Sweeps rangefinder from 0° to 180°)
  * `HC-SR04 Trig` &rarr; `Mega Pin D12` (Sonar trigger pulse)
  * `HC-SR04 Echo` &rarr; `Mega Pin D13` (Sonar echo return pulse)
  * *(and 10 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Autonomous Room Exploration & Map Building'. Hardware setup for Build a 2D Autonomous SLAM Mapping Robot (Rotating Ultrasonic/LiDAR + Wheel Encoders + Serial Telemetry): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left Wheel Encoder OUT to Mega Pin D18 (INT5) (#8b5cf6); Right Wheel Encoder OUT to Mega Pin D19 (INT4) (#8b5cf6); SG90 Pan Servo Signal to Mega Pin D11 (PWM) (#f59e0b); HC-SR04 Trig to Mega Pin D12 (#10b981); HC-SR04 Echo to Mega Pin D13 (#06b6d4); Mega Pin D2 (PWM) to L298N ENA (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a Stair & Obstacle Climbing Robot (Tri-Star Wheel Cluster + High-Torque Planetary Motors) (`stair-climbing-robot`)
*Category: Autonomous Rovers | Level: Advanced | Controller: Arduino Uno | Driver: l298n*

#### 🔹 Step 1: Tri-Star Wheel Cluster Assembly
- **Filename:** `assets/schematics/stair-climbing-robot-step-1.png`
- **Procedure Summary:** Assemble the tri-star triangular wheel spiders. Mount three 60mm rubber wheels on the three equidistant tips (120° apart) using ball bearing...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Tri-Star Wheel Cluster Assembly'. Hardware setup for Build a Stair & Obstacle Climbing Robot (Tri-Star Wheel Cluster + High-Torque Planetary Motors): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Chassis Low Center-of-Gravity Stacking
- **Filename:** `assets/schematics/stair-climbing-robot-step-2.png`
- **Procedure Summary:** Mount the heavy 3S LiPo battery as far forward and low as possible inside the aluminum frame to prevent the robot from tumbling backward dur...
- **Connections (14 wire paths):**
  * `Arduino Pin A4 (SDA)` &rarr; `MPU6050 SDA` (I2C pitch angle telemetry)
  * `Arduino Pin A5 (SCL)` &rarr; `MPU6050 SCL` (I2C pitch clock line)
  * `Arduino Pin D2` &rarr; `HC-SR04 Trig` (Stair riser detection trigger)
  * `Arduino Pin D3` &rarr; `HC-SR04 Echo` (Stair riser distance measurement)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left climber cluster PWM)
  * *(and 9 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Chassis Low Center-of-Gravity Stacking'. Hardware setup for Build a Stair & Obstacle Climbing Robot (Tri-Star Wheel Cluster + High-Torque Planetary Motors): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin A4 (SDA) to MPU6050 SDA (#06b6d4); Arduino Pin A5 (SCL) to MPU6050 SCL (#06b6d4); Arduino Pin D2 to HC-SR04 Trig (#10b981); Arduino Pin D3 to HC-SR04 Echo (#06b6d4); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Step Ascent Torque Management Firmware
- **Filename:** `assets/schematics/stair-climbing-robot-step-3.png`
- **Procedure Summary:** Upload the adaptive torque climber firmware. When the ultrasonic sensor detects a stair riser and pitch tilts upward (> 15°), the controller...
- **Connections (14 wire paths):**
  * `Arduino Pin A4 (SDA)` &rarr; `MPU6050 SDA` (I2C pitch angle telemetry)
  * `Arduino Pin A5 (SCL)` &rarr; `MPU6050 SCL` (I2C pitch clock line)
  * `Arduino Pin D2` &rarr; `HC-SR04 Trig` (Stair riser detection trigger)
  * `Arduino Pin D3` &rarr; `HC-SR04 Echo` (Stair riser distance measurement)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left climber cluster PWM)
  * *(and 9 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Step Ascent Torque Management Firmware'. Hardware setup for Build a Stair & Obstacle Climbing Robot (Tri-Star Wheel Cluster + High-Torque Planetary Motors): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin A4 (SDA) to MPU6050 SDA (#06b6d4); Arduino Pin A5 (SCL) to MPU6050 SCL (#06b6d4); Arduino Pin D2 to HC-SR04 Trig (#10b981); Arduino Pin D3 to HC-SR04 Echo (#06b6d4); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Live Staircase & Curb Climbing Demonstration
- **Filename:** `assets/schematics/stair-climbing-robot-step-4.png`
- **Procedure Summary:** Drive the robot up to an outdoor curb or 3-step wooden staircase. Observe the tri-stars tumble over the vertical step and pull the rover ont...
- **Connections (14 wire paths):**
  * `Arduino Pin A4 (SDA)` &rarr; `MPU6050 SDA` (I2C pitch angle telemetry)
  * `Arduino Pin A5 (SCL)` &rarr; `MPU6050 SCL` (I2C pitch clock line)
  * `Arduino Pin D2` &rarr; `HC-SR04 Trig` (Stair riser detection trigger)
  * `Arduino Pin D3` &rarr; `HC-SR04 Echo` (Stair riser distance measurement)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left climber cluster PWM)
  * *(and 9 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Live Staircase & Curb Climbing Demonstration'. Hardware setup for Build a Stair & Obstacle Climbing Robot (Tri-Star Wheel Cluster + High-Torque Planetary Motors): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin A4 (SDA) to MPU6050 SDA (#06b6d4); Arduino Pin A5 (SCL) to MPU6050 SCL (#06b6d4); Arduino Pin D2 to HC-SR04 Trig (#10b981); Arduino Pin D3 to HC-SR04 Echo (#06b6d4); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a Precision Odometry Dead-Reckoning Robot (Dual Optical Encoders + Hardware ISR + Pose Estimation) (`robot-odometry-encoder`)
*Category: Autonomous Rovers | Level: Advanced | Controller: Arduino Uno | Driver: l298n*

#### 🔹 Step 1: Encoder Disc Mechanical Alignment
- **Filename:** `assets/schematics/robot-odometry-encoder-step-1.png`
- **Procedure Summary:** Mount the 20-slot slotted discs onto the rear motor shafts. Fasten the LM393 optical gate sensors so the disc rotates cleanly through the in...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Encoder Disc Mechanical Alignment'. Hardware setup for Build a Precision Odometry Dead-Reckoning Robot (Dual Optical Encoders + Hardware ISR + Pose Estimation): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Hardware Interrupt ISR Wiring
- **Filename:** `assets/schematics/robot-odometry-encoder-step-2.png`
- **Procedure Summary:** Connect Left Encoder output to Arduino Pin D2 (External Interrupt 0) and Right Encoder output to Pin D3 (External Interrupt 1)....
- **Connections (12 wire paths):**
  * `Left Encoder OUT` &rarr; `Arduino Pin D2 (INT0)` (Left wheel tick hardware interrupt)
  * `Right Encoder OUT` &rarr; `Arduino Pin D3 (INT1)` (Right wheel tick hardware interrupt)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor throttle PWM)
  * `Arduino Pin D6` &rarr; `L298N IN1` (Left motor forward logic)
  * `Arduino Pin D7` &rarr; `L298N IN2` (Left motor reverse logic)
  * *(and 7 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Hardware Interrupt ISR Wiring'. Hardware setup for Build a Precision Odometry Dead-Reckoning Robot (Dual Optical Encoders + Hardware ISR + Pose Estimation): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left Encoder OUT to Arduino Pin D2 (INT0) (#8b5cf6); Right Encoder OUT to Arduino Pin D3 (INT1) (#8b5cf6); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981); Arduino Pin D7 to L298N IN2 (#10b981); Arduino Pin D8 to L298N IN3 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Kinematic Pose Estimation Firmware
- **Filename:** `assets/schematics/robot-odometry-encoder-step-3.png`
- **Procedure Summary:** Upload the differential odometry kinematic firmware. The algorithm computes distance `dLeft` and `dRight`, updates heading `Theta`, and incr...
- **Connections (12 wire paths):**
  * `Left Encoder OUT` &rarr; `Arduino Pin D2 (INT0)` (Left wheel tick hardware interrupt)
  * `Right Encoder OUT` &rarr; `Arduino Pin D3 (INT1)` (Right wheel tick hardware interrupt)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor throttle PWM)
  * `Arduino Pin D6` &rarr; `L298N IN1` (Left motor forward logic)
  * `Arduino Pin D7` &rarr; `L298N IN2` (Left motor reverse logic)
  * *(and 7 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Kinematic Pose Estimation Firmware'. Hardware setup for Build a Precision Odometry Dead-Reckoning Robot (Dual Optical Encoders + Hardware ISR + Pose Estimation): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left Encoder OUT to Arduino Pin D2 (INT0) (#8b5cf6); Right Encoder OUT to Arduino Pin D3 (INT1) (#8b5cf6); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981); Arduino Pin D7 to L298N IN2 (#10b981); Arduino Pin D8 to L298N IN3 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Closed-Loop Geometric Square Traversal
- **Filename:** `assets/schematics/robot-odometry-encoder-step-4.png`
- **Procedure Summary:** Command the robot to navigate a closed-loop 1x1 meter square trajectory (Drive 1m -> Turn 90° -> Repeat 4x) and stop at its exact starting o...
- **Connections (12 wire paths):**
  * `Left Encoder OUT` &rarr; `Arduino Pin D2 (INT0)` (Left wheel tick hardware interrupt)
  * `Right Encoder OUT` &rarr; `Arduino Pin D3 (INT1)` (Right wheel tick hardware interrupt)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor throttle PWM)
  * `Arduino Pin D6` &rarr; `L298N IN1` (Left motor forward logic)
  * `Arduino Pin D7` &rarr; `L298N IN2` (Left motor reverse logic)
  * *(and 7 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Closed-Loop Geometric Square Traversal'. Hardware setup for Build a Precision Odometry Dead-Reckoning Robot (Dual Optical Encoders + Hardware ISR + Pose Estimation): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left Encoder OUT to Arduino Pin D2 (INT0) (#8b5cf6); Right Encoder OUT to Arduino Pin D3 (INT1) (#8b5cf6); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981); Arduino Pin D7 to L298N IN2 (#10b981); Arduino Pin D8 to L298N IN3 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a High-Speed Delta / SCARA Robot (3x NEMA 17 Steppers + A4988 Drivers + Inverse Kinematics) (`delta-scara-robot-arm`)
*Category: Robotic Arms | Level: Advanced | Controller: Arduino Uno | Driver: a4988*

#### 🔹 Step 1: Delta Parallel Triangle Frame Assembly
- **Filename:** `assets/schematics/delta-scara-robot-arm-step-1.png`
- **Procedure Summary:** Mount the three NEMA 17 stepper motors symmetrically at 120-degree intervals onto the upper fixed triangular frame. Attach the three upper b...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Delta Parallel Triangle Frame Assembly'. Hardware setup for Build a High-Speed Delta / SCARA Robot (3x NEMA 17 Steppers + A4988 Drivers + Inverse Kinematics): Arduino Uno microcontroller, a4988 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: A4988 Stepper Driver Current Tuning
- **Filename:** `assets/schematics/delta-scara-robot-arm-step-2.png`
- **Procedure Summary:** Install the A4988 drivers on the shield. Adjust the Vref potentiometer on each driver to 0.6V DC to deliver 0.8A to the stepper coils withou...
- **Connections (8 wire paths):**
  * `Mega Pin D54 (A0)` &rarr; `Driver 1 STEP (Axis A)` (Motor 1 step pulse generation)
  * `Mega Pin D55 (A1)` &rarr; `Driver 1 DIR (Axis A)` (Motor 1 direction logic)
  * `Mega Pin D60 (A6)` &rarr; `Driver 2 STEP (Axis B)` (Motor 2 step pulse generation)
  * `Mega Pin D61 (A7)` &rarr; `Driver 2 DIR (Axis B)` (Motor 2 direction logic)
  * `Mega Pin D46` &rarr; `Driver 3 STEP (Axis C)` (Motor 3 step pulse generation)
  * *(and 3 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'A4988 Stepper Driver Current Tuning'. Hardware setup for Build a High-Speed Delta / SCARA Robot (3x NEMA 17 Steppers + A4988 Drivers + Inverse Kinematics): Arduino Uno microcontroller, a4988 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Mega Pin D54 (A0) to Driver 1 STEP (Axis A) (#8b5cf6); Mega Pin D55 (A1) to Driver 1 DIR (Axis A) (#8b5cf6); Mega Pin D60 (A6) to Driver 2 STEP (Axis B) (#8b5cf6); Mega Pin D61 (A7) to Driver 2 DIR (Axis B) (#8b5cf6); Mega Pin D46 to Driver 3 STEP (Axis C) (#8b5cf6); Mega Pin D48 to Driver 3 DIR (Axis C) (#8b5cf6). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Inverse Kinematics Trigonometry Firmware
- **Filename:** `assets/schematics/delta-scara-robot-arm-step-3.png`
- **Procedure Summary:** Upload the Delta Inverse Kinematics firmware. The sketch converts Cartesian target coordinates (X, Y, Z in mm) into the three motor joint an...
- **Connections (8 wire paths):**
  * `Mega Pin D54 (A0)` &rarr; `Driver 1 STEP (Axis A)` (Motor 1 step pulse generation)
  * `Mega Pin D55 (A1)` &rarr; `Driver 1 DIR (Axis A)` (Motor 1 direction logic)
  * `Mega Pin D60 (A6)` &rarr; `Driver 2 STEP (Axis B)` (Motor 2 step pulse generation)
  * `Mega Pin D61 (A7)` &rarr; `Driver 2 DIR (Axis B)` (Motor 2 direction logic)
  * `Mega Pin D46` &rarr; `Driver 3 STEP (Axis C)` (Motor 3 step pulse generation)
  * *(and 3 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Inverse Kinematics Trigonometry Firmware'. Hardware setup for Build a High-Speed Delta / SCARA Robot (3x NEMA 17 Steppers + A4988 Drivers + Inverse Kinematics): Arduino Uno microcontroller, a4988 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Mega Pin D54 (A0) to Driver 1 STEP (Axis A) (#8b5cf6); Mega Pin D55 (A1) to Driver 1 DIR (Axis A) (#8b5cf6); Mega Pin D60 (A6) to Driver 2 STEP (Axis B) (#8b5cf6); Mega Pin D61 (A7) to Driver 2 DIR (Axis B) (#8b5cf6); Mega Pin D46 to Driver 3 STEP (Axis C) (#8b5cf6); Mega Pin D48 to Driver 3 DIR (Axis C) (#8b5cf6). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Ultra-High-Speed Sorting Demonstration
- **Filename:** `assets/schematics/delta-scara-robot-arm-step-4.png`
- **Procedure Summary:** Engage high-speed pick-and-place cycling. The Delta robot picks small washers or nuts with its electromagnetic end-effector, achieving over ...
- **Connections (8 wire paths):**
  * `Mega Pin D54 (A0)` &rarr; `Driver 1 STEP (Axis A)` (Motor 1 step pulse generation)
  * `Mega Pin D55 (A1)` &rarr; `Driver 1 DIR (Axis A)` (Motor 1 direction logic)
  * `Mega Pin D60 (A6)` &rarr; `Driver 2 STEP (Axis B)` (Motor 2 step pulse generation)
  * `Mega Pin D61 (A7)` &rarr; `Driver 2 DIR (Axis B)` (Motor 2 direction logic)
  * `Mega Pin D46` &rarr; `Driver 3 STEP (Axis C)` (Motor 3 step pulse generation)
  * *(and 3 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Ultra-High-Speed Sorting Demonstration'. Hardware setup for Build a High-Speed Delta / SCARA Robot (3x NEMA 17 Steppers + A4988 Drivers + Inverse Kinematics): Arduino Uno microcontroller, a4988 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Mega Pin D54 (A0) to Driver 1 STEP (Axis A) (#8b5cf6); Mega Pin D55 (A1) to Driver 1 DIR (Axis A) (#8b5cf6); Mega Pin D60 (A6) to Driver 2 STEP (Axis B) (#8b5cf6); Mega Pin D61 (A7) to Driver 2 DIR (Axis B) (#8b5cf6); Mega Pin D46 to Driver 3 STEP (Axis C) (#8b5cf6); Mega Pin D48 to Driver 3 DIR (Axis C) (#8b5cf6). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a 2-Axis CoreXY CNC Drawing Plotter Robot (Twin NEMA 17 Steppers + Pen Servo + G-Code Interpreter) (`drawing-plotter-robot`)
*Category: Robotic Arms | Level: Advanced | Controller: Arduino Uno | Driver: a4988*

#### 🔹 Step 1: 2020 V-Slot Frame & CoreXY Belt Routing
- **Filename:** `assets/schematics/drawing-plotter-robot-step-1.png`
- **Procedure Summary:** Construct the rectangular 2020 aluminum extrusion gantry. Assemble the central X-gantry and route the two continuous GT2 belts in the classi...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: '2020 V-Slot Frame & CoreXY Belt Routing'. Hardware setup for Build a 2-Axis CoreXY CNC Drawing Plotter Robot (Twin NEMA 17 Steppers + Pen Servo + G-Code Interpreter): Arduino Uno microcontroller, a4988 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Pen Lift Mechanism & Driver Current Setup
- **Filename:** `assets/schematics/drawing-plotter-robot-step-2.png`
- **Procedure Summary:** Mount the SG90 pen lift servo onto the carriage with a linear guide rod. Install A4988 drivers on the CNC shield and adjust Vref to 0.58V....
- **Connections (8 wire paths):**
  * `CNC Shield X.STEP` &rarr; `Arduino Pin D2` (Motor A step pulse)
  * `CNC Shield X.DIR` &rarr; `Arduino Pin D5` (Motor A direction)
  * `CNC Shield Y.STEP` &rarr; `Arduino Pin D3` (Motor B step pulse)
  * `CNC Shield Y.DIR` &rarr; `Arduino Pin D6` (Motor B direction)
  * `CNC Shield EN` &rarr; `Arduino Pin D8` (Stepper Enable (Active LOW))
  * *(and 3 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Pen Lift Mechanism & Driver Current Setup'. Hardware setup for Build a 2-Axis CoreXY CNC Drawing Plotter Robot (Twin NEMA 17 Steppers + Pen Servo + G-Code Interpreter): Arduino Uno microcontroller, a4988 motor driver stage, power rails, and associated sensors/actuators. Wiring details: CNC Shield X.STEP to Arduino Pin D2 (#8b5cf6); CNC Shield X.DIR to Arduino Pin D5 (#8b5cf6); CNC Shield Y.STEP to Arduino Pin D3 (#8b5cf6); CNC Shield Y.DIR to Arduino Pin D6 (#8b5cf6); CNC Shield EN to Arduino Pin D8 (#8b5cf6); CNC Shield SpnEn / Z+ to Arduino Pin D11 (PWM) (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: CoreXY G-Code Interpreter Firmware
- **Filename:** `assets/schematics/drawing-plotter-robot-step-3.png`
- **Procedure Summary:** Upload the CoreXY G-code parser firmware. The sketch translates G0/G1 Cartesian linear moves into simultaneous motor steps, and M3/M5 comman...
- **Connections (8 wire paths):**
  * `CNC Shield X.STEP` &rarr; `Arduino Pin D2` (Motor A step pulse)
  * `CNC Shield X.DIR` &rarr; `Arduino Pin D5` (Motor A direction)
  * `CNC Shield Y.STEP` &rarr; `Arduino Pin D3` (Motor B step pulse)
  * `CNC Shield Y.DIR` &rarr; `Arduino Pin D6` (Motor B direction)
  * `CNC Shield EN` &rarr; `Arduino Pin D8` (Stepper Enable (Active LOW))
  * *(and 3 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'CoreXY G-Code Interpreter Firmware'. Hardware setup for Build a 2-Axis CoreXY CNC Drawing Plotter Robot (Twin NEMA 17 Steppers + Pen Servo + G-Code Interpreter): Arduino Uno microcontroller, a4988 motor driver stage, power rails, and associated sensors/actuators. Wiring details: CNC Shield X.STEP to Arduino Pin D2 (#8b5cf6); CNC Shield X.DIR to Arduino Pin D5 (#8b5cf6); CNC Shield Y.STEP to Arduino Pin D3 (#8b5cf6); CNC Shield Y.DIR to Arduino Pin D6 (#8b5cf6); CNC Shield EN to Arduino Pin D8 (#8b5cf6); CNC Shield SpnEn / Z+ to Arduino Pin D11 (PWM) (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Precision Vector Artwork Plotting
- **Filename:** `assets/schematics/drawing-plotter-robot-step-4.png`
- **Procedure Summary:** Tape an A4 paper sheet onto the bed. Stream a complex vector illustration or portrait G-code file from Universal Gcode Sender (UGS) and watc...
- **Connections (8 wire paths):**
  * `CNC Shield X.STEP` &rarr; `Arduino Pin D2` (Motor A step pulse)
  * `CNC Shield X.DIR` &rarr; `Arduino Pin D5` (Motor A direction)
  * `CNC Shield Y.STEP` &rarr; `Arduino Pin D3` (Motor B step pulse)
  * `CNC Shield Y.DIR` &rarr; `Arduino Pin D6` (Motor B direction)
  * `CNC Shield EN` &rarr; `Arduino Pin D8` (Stepper Enable (Active LOW))
  * *(and 3 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Precision Vector Artwork Plotting'. Hardware setup for Build a 2-Axis CoreXY CNC Drawing Plotter Robot (Twin NEMA 17 Steppers + Pen Servo + G-Code Interpreter): Arduino Uno microcontroller, a4988 motor driver stage, power rails, and associated sensors/actuators. Wiring details: CNC Shield X.STEP to Arduino Pin D2 (#8b5cf6); CNC Shield X.DIR to Arduino Pin D5 (#8b5cf6); CNC Shield Y.STEP to Arduino Pin D3 (#8b5cf6); CNC Shield Y.DIR to Arduino Pin D6 (#8b5cf6); CNC Shield EN to Arduino Pin D8 (#8b5cf6); CNC Shield SpnEn / Z+ to Arduino Pin D11 (PWM) (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a Bipedal Humanoid Walking Robot (6x High-Torque MG996R Servos + MPU6050 Dynamic Balance) (`bipedal-walking-robot`)
*Category: Autonomous Rovers | Level: Advanced | Controller: Arduino Uno | Driver: pca9685*

#### 🔹 Step 1: Leg Skeleton Assembly & Mechanical Zeroing
- **Filename:** `assets/schematics/bipedal-walking-robot-step-1.png`
- **Procedure Summary:** Assemble the left and right 3-joint legs from the wide aluminum foot plates up to the pelvic hip block. Center all 6 servos to 90 degrees be...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Leg Skeleton Assembly & Mechanical Zeroing'. Hardware setup for Build a Bipedal Humanoid Walking Robot (6x High-Torque MG996R Servos + MPU6050 Dynamic Balance): Arduino Uno microcontroller, pca9685 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: High-Current Servo Power Bus Wiring
- **Filename:** `assets/schematics/bipedal-walking-robot-step-2.png`
- **Procedure Summary:** Wire the PCA9685 driver and MPU6050 to the Arduino Nano I2C bus. Tune the buck converter to 6.0V to deliver maximum torque to the MG996R ser...
- **Connections (10 wire paths):**
  * `Arduino Nano Pin A4 (SDA)` &rarr; `PCA9685 & MPU6050 SDA` (Shared I2C Data bus)
  * `Arduino Nano Pin A5 (SCL)` &rarr; `PCA9685 & MPU6050 SCL` (Shared I2C Clock bus)
  * `Buck Converter 6V (+)` &rarr; `PCA9685 V+ Screw Terminal` (High-current servo power bus)
  * `Buck Converter GND (-)` &rarr; `PCA9685 GND Terminal & Nano GND` (Common ground reference)
  * `PCA9685 Ch 0` &rarr; `Left Hip Roll Servo` (Left leg lateral weight shift)
  * *(and 5 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'High-Current Servo Power Bus Wiring'. Hardware setup for Build a Bipedal Humanoid Walking Robot (6x High-Torque MG996R Servos + MPU6050 Dynamic Balance): Arduino Uno microcontroller, pca9685 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Nano Pin A4 (SDA) to PCA9685 & MPU6050 SDA (#06b6d4); Arduino Nano Pin A5 (SCL) to PCA9685 & MPU6050 SCL (#06b6d4); Buck Converter 6V (+) to PCA9685 V+ Screw Terminal (#ef4444); Buck Converter GND (-) to PCA9685 GND Terminal & Nano GND (#38bdf8); PCA9685 Ch 0 to Left Hip Roll Servo (#f59e0b); PCA9685 Ch 1 to Left Knee Pitch Servo (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: ZMP Weight-Shift Walking Gait Firmware
- **Filename:** `assets/schematics/bipedal-walking-robot-step-3.png`
- **Procedure Summary:** Upload the bipedal walking gait firmware. The gait cycle follows a 4-phase Zero-Moment Point (ZMP) sequence: Shift weight onto Left Foot -> ...
- **Connections (10 wire paths):**
  * `Arduino Nano Pin A4 (SDA)` &rarr; `PCA9685 & MPU6050 SDA` (Shared I2C Data bus)
  * `Arduino Nano Pin A5 (SCL)` &rarr; `PCA9685 & MPU6050 SCL` (Shared I2C Clock bus)
  * `Buck Converter 6V (+)` &rarr; `PCA9685 V+ Screw Terminal` (High-current servo power bus)
  * `Buck Converter GND (-)` &rarr; `PCA9685 GND Terminal & Nano GND` (Common ground reference)
  * `PCA9685 Ch 0` &rarr; `Left Hip Roll Servo` (Left leg lateral weight shift)
  * *(and 5 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'ZMP Weight-Shift Walking Gait Firmware'. Hardware setup for Build a Bipedal Humanoid Walking Robot (6x High-Torque MG996R Servos + MPU6050 Dynamic Balance): Arduino Uno microcontroller, pca9685 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Nano Pin A4 (SDA) to PCA9685 & MPU6050 SDA (#06b6d4); Arduino Nano Pin A5 (SCL) to PCA9685 & MPU6050 SCL (#06b6d4); Buck Converter 6V (+) to PCA9685 V+ Screw Terminal (#ef4444); Buck Converter GND (-) to PCA9685 GND Terminal & Nano GND (#38bdf8); PCA9685 Ch 0 to Left Hip Roll Servo (#f59e0b); PCA9685 Ch 1 to Left Knee Pitch Servo (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Autonomous Humanoid Walking Demonstration
- **Filename:** `assets/schematics/bipedal-walking-robot-step-4.png`
- **Procedure Summary:** Place the biped on a flat hard floor. Turn on power and watch it execute a continuous humanoid walking gait, step forward, pivot, and take a...
- **Connections (10 wire paths):**
  * `Arduino Nano Pin A4 (SDA)` &rarr; `PCA9685 & MPU6050 SDA` (Shared I2C Data bus)
  * `Arduino Nano Pin A5 (SCL)` &rarr; `PCA9685 & MPU6050 SCL` (Shared I2C Clock bus)
  * `Buck Converter 6V (+)` &rarr; `PCA9685 V+ Screw Terminal` (High-current servo power bus)
  * `Buck Converter GND (-)` &rarr; `PCA9685 GND Terminal & Nano GND` (Common ground reference)
  * `PCA9685 Ch 0` &rarr; `Left Hip Roll Servo` (Left leg lateral weight shift)
  * *(and 5 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Autonomous Humanoid Walking Demonstration'. Hardware setup for Build a Bipedal Humanoid Walking Robot (6x High-Torque MG996R Servos + MPU6050 Dynamic Balance): Arduino Uno microcontroller, pca9685 motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Nano Pin A4 (SDA) to PCA9685 & MPU6050 SDA (#06b6d4); Arduino Nano Pin A5 (SCL) to PCA9685 & MPU6050 SCL (#06b6d4); Buck Converter 6V (+) to PCA9685 V+ Screw Terminal (#ef4444); Buck Converter GND (-) to PCA9685 GND Terminal & Nano GND (#38bdf8); PCA9685 Ch 0 to Left Hip Roll Servo (#f59e0b); PCA9685 Ch 1 to Left Knee Pitch Servo (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a Wall-Climbing & Pipe-Inspection Robot (High-Thrust Negative Vacuum EDF Suction + Geared Drive) (`wall-climbing-pipe-robot`)
*Category: Autonomous Rovers | Level: Advanced | Controller: Arduino Uno | Driver: l298n*

#### 🔹 Step 1: Aerodynamic Vortex Suction Chamber Design
- **Filename:** `assets/schematics/wall-climbing-pipe-robot-step-1.png`
- **Procedure Summary:** Mount the 50mm EDF centrally inside the lightweight circular chassis. Install the flexible silicone perimeter skirt underneath with 1mm grou...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Aerodynamic Vortex Suction Chamber Design'. Hardware setup for Build a Wall-Climbing & Pipe-Inspection Robot (High-Thrust Negative Vacuum EDF Suction + Geared Drive): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Brushless ESC & Drive Motor Wiring
- **Filename:** `assets/schematics/wall-climbing-pipe-robot-step-2.png`
- **Procedure Summary:** Connect the 30A brushless ESC to Arduino Pin D9. Power the ESC directly from the 3S 11.1V LiPo battery. Wire the N20 drive motors to the mot...
- **Connections (12 wire paths):**
  * `Arduino Nano Pin D9 (PWM)` &rarr; `Brushless ESC Signal` (Controls EDF vacuum suction motor RPM)
  * `ESC 5V BEC & GND` &rarr; `Arduino Nano 5V & GND` (Clean 5V power from ESC BEC)
  * `Arduino Nano Pin D5 (PWM)` &rarr; `Drive Driver PWMA` (Left wall wheel throttle PWM)
  * `Arduino Nano Pin D6` &rarr; `Drive Driver AIN1` (Left wheel direction)
  * `Arduino Nano Pin D7` &rarr; `Drive Driver AIN2` (Left wheel direction)
  * *(and 7 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Brushless ESC & Drive Motor Wiring'. Hardware setup for Build a Wall-Climbing & Pipe-Inspection Robot (High-Thrust Negative Vacuum EDF Suction + Geared Drive): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Nano Pin D9 (PWM) to Brushless ESC Signal (#f59e0b); ESC 5V BEC & GND to Arduino Nano 5V & GND (#ef4444); Arduino Nano Pin D5 (PWM) to Drive Driver PWMA (#f59e0b); Arduino Nano Pin D6 to Drive Driver AIN1 (#10b981); Arduino Nano Pin D7 to Drive Driver AIN2 (#10b981); Arduino Nano Pin D10 (PWM) to Drive Driver PWMB (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Suction Pressure & Incline Testing
- **Filename:** `assets/schematics/wall-climbing-pipe-robot-step-3.png`
- **Procedure Summary:** Test the robot on horizontal ground, then tilt to 45°, 75°, and finally 90° vertical glass. Tune EDF suction power to provide 2x the robot's...
- **Connections (12 wire paths):**
  * `Arduino Nano Pin D9 (PWM)` &rarr; `Brushless ESC Signal` (Controls EDF vacuum suction motor RPM)
  * `ESC 5V BEC & GND` &rarr; `Arduino Nano 5V & GND` (Clean 5V power from ESC BEC)
  * `Arduino Nano Pin D5 (PWM)` &rarr; `Drive Driver PWMA` (Left wall wheel throttle PWM)
  * `Arduino Nano Pin D6` &rarr; `Drive Driver AIN1` (Left wheel direction)
  * `Arduino Nano Pin D7` &rarr; `Drive Driver AIN2` (Left wheel direction)
  * *(and 7 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Suction Pressure & Incline Testing'. Hardware setup for Build a Wall-Climbing & Pipe-Inspection Robot (High-Thrust Negative Vacuum EDF Suction + Geared Drive): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Nano Pin D9 (PWM) to Brushless ESC Signal (#f59e0b); ESC 5V BEC & GND to Arduino Nano 5V & GND (#ef4444); Arduino Nano Pin D5 (PWM) to Drive Driver PWMA (#f59e0b); Arduino Nano Pin D6 to Drive Driver AIN1 (#10b981); Arduino Nano Pin D7 to Drive Driver AIN2 (#10b981); Arduino Nano Pin D10 (PWM) to Drive Driver PWMB (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Vertical Wall & Pipe Inspection Traversal
- **Filename:** `assets/schematics/wall-climbing-pipe-robot-step-4.png`
- **Procedure Summary:** Demonstrate autonomous vertical wall traversal and internal pipe inspection. Command the robot to climb up a vertical glass wall, pivot 180°...
- **Connections (12 wire paths):**
  * `Arduino Nano Pin D9 (PWM)` &rarr; `Brushless ESC Signal` (Controls EDF vacuum suction motor RPM)
  * `ESC 5V BEC & GND` &rarr; `Arduino Nano 5V & GND` (Clean 5V power from ESC BEC)
  * `Arduino Nano Pin D5 (PWM)` &rarr; `Drive Driver PWMA` (Left wall wheel throttle PWM)
  * `Arduino Nano Pin D6` &rarr; `Drive Driver AIN1` (Left wheel direction)
  * `Arduino Nano Pin D7` &rarr; `Drive Driver AIN2` (Left wheel direction)
  * *(and 7 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Vertical Wall & Pipe Inspection Traversal'. Hardware setup for Build a Wall-Climbing & Pipe-Inspection Robot (High-Thrust Negative Vacuum EDF Suction + Geared Drive): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Nano Pin D9 (PWM) to Brushless ESC Signal (#f59e0b); ESC 5V BEC & GND to Arduino Nano 5V & GND (#ef4444); Arduino Nano Pin D5 (PWM) to Drive Driver PWMA (#f59e0b); Arduino Nano Pin D6 to Drive Driver AIN1 (#10b981); Arduino Nano Pin D7 to Drive Driver AIN2 (#10b981); Arduino Nano Pin D10 (PWM) to Drive Driver PWMB (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build an Outdoor GPS Waypoint Autonomous Rover (u-blox NEO-6M GPS + HMC5883L Compass + Great-Circle Math) (`gps-waypoint-navigation-rover`)
*Category: Autonomous Rovers | Level: Advanced | Controller: Arduino Uno | Driver: l298n*

#### 🔹 Step 1: Compass Isolation Mast & Antenna Mounting
- **Filename:** `assets/schematics/gps-waypoint-navigation-rover-step-1.png`
- **Procedure Summary:** Mount the HMC5883L digital compass and NEO-6M GPS ceramic antenna onto a 15cm elevated non-magnetic mast above the chassis center....
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Compass Isolation Mast & Antenna Mounting'. Hardware setup for Build an Outdoor GPS Waypoint Autonomous Rover (u-blox NEO-6M GPS + HMC5883L Compass + Great-Circle Math): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: NMEA Telemetry & Compass Calibration
- **Filename:** `assets/schematics/gps-waypoint-navigation-rover-step-2.png`
- **Procedure Summary:** Upload calibration sketch to verify NMEA GPS sentences and rotate the robot through 360 degrees to calculate hard-iron magnetometer calibrat...
- **Connections (14 wire paths):**
  * `NEO-6M GPS TX` &rarr; `Arduino Pin D4 (SoftwareRx)` (NMEA sentence serial stream)
  * `NEO-6M GPS RX` &rarr; `Arduino Pin D3 (SoftwareTx)` (GPS configuration commands)
  * `HMC5883L SDA` &rarr; `Arduino Pin A4` (I2C Compass Data bus)
  * `HMC5883L SCL` &rarr; `Arduino Pin A5` (I2C Compass Clock bus)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motors throttle PWM)
  * *(and 9 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'NMEA Telemetry & Compass Calibration'. Hardware setup for Build an Outdoor GPS Waypoint Autonomous Rover (u-blox NEO-6M GPS + HMC5883L Compass + Great-Circle Math): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: NEO-6M GPS TX to Arduino Pin D4 (SoftwareRx) (#06b6d4); NEO-6M GPS RX to Arduino Pin D3 (SoftwareTx) (#06b6d4); HMC5883L SDA to Arduino Pin A4 (#06b6d4); HMC5883L SCL to Arduino Pin A5 (#06b6d4); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Haversine Math & Guidance Algorithm Firmware
- **Filename:** `assets/schematics/gps-waypoint-navigation-rover-step-3.png`
- **Procedure Summary:** Upload the waypoint navigation guidance firmware. The algorithm calculates great-circle distance via Haversine and target bearing angle via ...
- **Connections (14 wire paths):**
  * `NEO-6M GPS TX` &rarr; `Arduino Pin D4 (SoftwareRx)` (NMEA sentence serial stream)
  * `NEO-6M GPS RX` &rarr; `Arduino Pin D3 (SoftwareTx)` (GPS configuration commands)
  * `HMC5883L SDA` &rarr; `Arduino Pin A4` (I2C Compass Data bus)
  * `HMC5883L SCL` &rarr; `Arduino Pin A5` (I2C Compass Clock bus)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motors throttle PWM)
  * *(and 9 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Haversine Math & Guidance Algorithm Firmware'. Hardware setup for Build an Outdoor GPS Waypoint Autonomous Rover (u-blox NEO-6M GPS + HMC5883L Compass + Great-Circle Math): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: NEO-6M GPS TX to Arduino Pin D4 (SoftwareRx) (#06b6d4); NEO-6M GPS RX to Arduino Pin D3 (SoftwareTx) (#06b6d4); HMC5883L SDA to Arduino Pin A4 (#06b6d4); HMC5883L SCL to Arduino Pin A5 (#06b6d4); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Autonomous Outdoor Field Traversal
- **Filename:** `assets/schematics/gps-waypoint-navigation-rover-step-4.png`
- **Procedure Summary:** Deploy the rover on an open lawn or sports field. Watch it autonomously navigate between 3 GPS waypoints spaced 30 meters apart and come to ...
- **Connections (14 wire paths):**
  * `NEO-6M GPS TX` &rarr; `Arduino Pin D4 (SoftwareRx)` (NMEA sentence serial stream)
  * `NEO-6M GPS RX` &rarr; `Arduino Pin D3 (SoftwareTx)` (GPS configuration commands)
  * `HMC5883L SDA` &rarr; `Arduino Pin A4` (I2C Compass Data bus)
  * `HMC5883L SCL` &rarr; `Arduino Pin A5` (I2C Compass Clock bus)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motors throttle PWM)
  * *(and 9 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Autonomous Outdoor Field Traversal'. Hardware setup for Build an Outdoor GPS Waypoint Autonomous Rover (u-blox NEO-6M GPS + HMC5883L Compass + Great-Circle Math): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: NEO-6M GPS TX to Arduino Pin D4 (SoftwareRx) (#06b6d4); NEO-6M GPS RX to Arduino Pin D3 (SoftwareTx) (#06b6d4); HMC5883L SDA to Arduino Pin A4 (#06b6d4); HMC5883L SCL to Arduino Pin A5 (#06b6d4); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a Mobile Manipulator Rover (4WD Heavy Chassis + 4-DOF Arm + Dual Power Distribution Buses) (`mobile-manipulator-robot-arm`)
*Category: Robotic Arms | Level: Advanced | Controller: Arduino Uno | Driver: l298n*

#### 🔹 Step 1: 4WD Chassis & Center Arm Turret Mount
- **Filename:** `assets/schematics/mobile-manipulator-robot-arm-step-1.png`
- **Procedure Summary:** Construct the 4WD mobile base with four gearmotors. Mount the 4-DOF robotic arm turntable dead-center over the front-to-back chassis midpoin...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: '4WD Chassis & Center Arm Turret Mount'. Hardware setup for Build a Mobile Manipulator Rover (4WD Heavy Chassis + 4-DOF Arm + Dual Power Distribution Buses): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Dual Isolated Power Architecture
- **Filename:** `assets/schematics/mobile-manipulator-robot-arm-step-2.png`
- **Procedure Summary:** Implement two completely isolated power distribution buses: 7.4V Li-Ion pack for the 4WD DC motors, and a separate 5V 4A regulated supply fo...
- **Connections (15 wire paths):**
  * `Mega Pin D20 (SDA)` &rarr; `PCA9685 SDA` (I2C Arm Servo communication)
  * `Mega Pin D21 (SCL)` &rarr; `PCA9685 SCL` (I2C Arm Servo clock)
  * `PCA9685 Channels 0-3` &rarr; `Arm Base, Shoulder, Elbow, Claw` (Arm joint control lines)
  * `Mega Pin D2 (PWM)` &rarr; `L298N ENA` (Left 4WD motors throttle PWM)
  * `Mega Pin D3` &rarr; `L298N IN1` (Left 4WD motors forward)
  * *(and 10 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Dual Isolated Power Architecture'. Hardware setup for Build a Mobile Manipulator Rover (4WD Heavy Chassis + 4-DOF Arm + Dual Power Distribution Buses): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Mega Pin D20 (SDA) to PCA9685 SDA (#06b6d4); Mega Pin D21 (SCL) to PCA9685 SCL (#06b6d4); PCA9685 Channels 0-3 to Arm Base, Shoulder, Elbow, Claw (#8b5cf6); Mega Pin D2 (PWM) to L298N ENA (#f59e0b); Mega Pin D3 to L298N IN1 (#10b981); Mega Pin D4 to L298N IN2 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Coordinated Drive-and-Grab Firmware
- **Filename:** `assets/schematics/mobile-manipulator-robot-arm-step-3.png`
- **Procedure Summary:** Upload the coordinated mobile manipulation state machine: 1) Rover roams and spots target object with sonar; 2) Closes in to precisely 18cm;...
- **Connections (15 wire paths):**
  * `Mega Pin D20 (SDA)` &rarr; `PCA9685 SDA` (I2C Arm Servo communication)
  * `Mega Pin D21 (SCL)` &rarr; `PCA9685 SCL` (I2C Arm Servo clock)
  * `PCA9685 Channels 0-3` &rarr; `Arm Base, Shoulder, Elbow, Claw` (Arm joint control lines)
  * `Mega Pin D2 (PWM)` &rarr; `L298N ENA` (Left 4WD motors throttle PWM)
  * `Mega Pin D3` &rarr; `L298N IN1` (Left 4WD motors forward)
  * *(and 10 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Coordinated Drive-and-Grab Firmware'. Hardware setup for Build a Mobile Manipulator Rover (4WD Heavy Chassis + 4-DOF Arm + Dual Power Distribution Buses): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Mega Pin D20 (SDA) to PCA9685 SDA (#06b6d4); Mega Pin D21 (SCL) to PCA9685 SCL (#06b6d4); PCA9685 Channels 0-3 to Arm Base, Shoulder, Elbow, Claw (#8b5cf6); Mega Pin D2 (PWM) to L298N ENA (#f59e0b); Mega Pin D3 to L298N IN1 (#10b981); Mega Pin D4 to L298N IN2 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Autonomous Search, Retrieve & Delivery Mission
- **Filename:** `assets/schematics/mobile-manipulator-robot-arm-step-4.png`
- **Procedure Summary:** Place a target payload on the floor across the room. Trigger autonomous mission: rover drives to payload, picks it up, rotates 180°, and dri...
- **Connections (15 wire paths):**
  * `Mega Pin D20 (SDA)` &rarr; `PCA9685 SDA` (I2C Arm Servo communication)
  * `Mega Pin D21 (SCL)` &rarr; `PCA9685 SCL` (I2C Arm Servo clock)
  * `PCA9685 Channels 0-3` &rarr; `Arm Base, Shoulder, Elbow, Claw` (Arm joint control lines)
  * `Mega Pin D2 (PWM)` &rarr; `L298N ENA` (Left 4WD motors throttle PWM)
  * `Mega Pin D3` &rarr; `L298N IN1` (Left 4WD motors forward)
  * *(and 10 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Autonomous Search, Retrieve & Delivery Mission'. Hardware setup for Build a Mobile Manipulator Rover (4WD Heavy Chassis + 4-DOF Arm + Dual Power Distribution Buses): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Mega Pin D20 (SDA) to PCA9685 SDA (#06b6d4); Mega Pin D21 (SCL) to PCA9685 SCL (#06b6d4); PCA9685 Channels 0-3 to Arm Base, Shoulder, Elbow, Claw (#8b5cf6); Mega Pin D2 (PWM) to L298N ENA (#f59e0b); Mega Pin D3 to L298N IN1 (#10b981); Mega Pin D4 to L298N IN2 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build an Interactive Pet-Feeder & Toy-Launcher Robot (Scheduled Portion Dispenser + Flywheel Launcher) (`smart-pet-feeder-robot`)
*Category: Fun & Utility | Level: Intermediate | Controller: Arduino Uno | Driver: l298n*

#### 🔹 Step 1: Auger Funnel Hopper & Dispenser Build
- **Filename:** `assets/schematics/smart-pet-feeder-robot-step-1.png`
- **Procedure Summary:** Mount the MG996R continuous rotation servo underneath the 500ml dry kibble canister. Couple the servo output horn directly to the central sp...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Auger Funnel Hopper & Dispenser Build'. Hardware setup for Build an Interactive Pet-Feeder & Toy-Launcher Robot (Scheduled Portion Dispenser + Flywheel Launcher): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Twin Flywheel Toy Launcher Assembly
- **Filename:** `assets/schematics/smart-pet-feeder-robot-step-2.png`
- **Procedure Summary:** Mount two high-RPM 12V motors horizontally facing each other with 45mm clearance between foam wheels. Install an angled ball ramp with an SG...
- **Connections (11 wire paths):**
  * `Arduino Pin A4 (SDA)` &rarr; `DS3231 RTC SDA` (I2C Real-Time Clock Data)
  * `Arduino Pin A5 (SCL)` &rarr; `DS3231 RTC SCL` (I2C Real-Time Clock Clock)
  * `Arduino Pin D9 (PWM)` &rarr; `MG996R Continuous Auger Servo` (Rotates auger screw to dispense food)
  * `Arduino Pin D10 (PWM)` &rarr; `SG90 Ball Release Gate Servo` (Opens gate to drop ball into launcher)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA & ENB` (Flywheel launcher speed control)
  * *(and 6 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Twin Flywheel Toy Launcher Assembly'. Hardware setup for Build an Interactive Pet-Feeder & Toy-Launcher Robot (Scheduled Portion Dispenser + Flywheel Launcher): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin A4 (SDA) to DS3231 RTC SDA (#06b6d4); Arduino Pin A5 (SCL) to DS3231 RTC SCL (#06b6d4); Arduino Pin D9 (PWM) to MG996R Continuous Auger Servo (#f59e0b); Arduino Pin D10 (PWM) to SG90 Ball Release Gate Servo (#f59e0b); Arduino Pin D5 (PWM) to L298N ENA & ENB (#f59e0b); Arduino Pin D6 to L298N IN1 & IN4 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: DS3231 RTC Scheduling & Chime Firmware
- **Filename:** `assets/schematics/smart-pet-feeder-robot-step-3.png`
- **Procedure Summary:** Upload the scheduled care firmware. The code reads the DS3231 RTC every second and executes feeding at 08:00 AM and 06:00 PM, followed by pl...
- **Connections (11 wire paths):**
  * `Arduino Pin A4 (SDA)` &rarr; `DS3231 RTC SDA` (I2C Real-Time Clock Data)
  * `Arduino Pin A5 (SCL)` &rarr; `DS3231 RTC SCL` (I2C Real-Time Clock Clock)
  * `Arduino Pin D9 (PWM)` &rarr; `MG996R Continuous Auger Servo` (Rotates auger screw to dispense food)
  * `Arduino Pin D10 (PWM)` &rarr; `SG90 Ball Release Gate Servo` (Opens gate to drop ball into launcher)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA & ENB` (Flywheel launcher speed control)
  * *(and 6 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'DS3231 RTC Scheduling & Chime Firmware'. Hardware setup for Build an Interactive Pet-Feeder & Toy-Launcher Robot (Scheduled Portion Dispenser + Flywheel Launcher): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin A4 (SDA) to DS3231 RTC SDA (#06b6d4); Arduino Pin A5 (SCL) to DS3231 RTC SCL (#06b6d4); Arduino Pin D9 (PWM) to MG996R Continuous Auger Servo (#f59e0b); Arduino Pin D10 (PWM) to SG90 Ball Release Gate Servo (#f59e0b); Arduino Pin D5 (PWM) to L298N ENA & ENB (#f59e0b); Arduino Pin D6 to L298N IN1 & IN4 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Automated Meal & Playtime Demonstration
- **Filename:** `assets/schematics/smart-pet-feeder-robot-step-4.png`
- **Procedure Summary:** Load the hopper with dry kibble and place 3 balls in the magazine chute. Trigger the feeding cycle and observe the complete hands-free autom...
- **Connections (11 wire paths):**
  * `Arduino Pin A4 (SDA)` &rarr; `DS3231 RTC SDA` (I2C Real-Time Clock Data)
  * `Arduino Pin A5 (SCL)` &rarr; `DS3231 RTC SCL` (I2C Real-Time Clock Clock)
  * `Arduino Pin D9 (PWM)` &rarr; `MG996R Continuous Auger Servo` (Rotates auger screw to dispense food)
  * `Arduino Pin D10 (PWM)` &rarr; `SG90 Ball Release Gate Servo` (Opens gate to drop ball into launcher)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA & ENB` (Flywheel launcher speed control)
  * *(and 6 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Automated Meal & Playtime Demonstration'. Hardware setup for Build an Interactive Pet-Feeder & Toy-Launcher Robot (Scheduled Portion Dispenser + Flywheel Launcher): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin A4 (SDA) to DS3231 RTC SDA (#06b6d4); Arduino Pin A5 (SCL) to DS3231 RTC SCL (#06b6d4); Arduino Pin D9 (PWM) to MG996R Continuous Auger Servo (#f59e0b); Arduino Pin D10 (PWM) to SG90 Ball Release Gate Servo (#f59e0b); Arduino Pin D5 (PWM) to L298N ENA & ENB (#f59e0b); Arduino Pin D6 to L298N IN1 & IN4 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a Dual-Pontoon Water-Surface Cleaner Boat (Twin Waterproof Thrusters + Debris Skimmer Hopper) (`water-surface-cleaner-boat`)
*Category: Fun & Utility | Level: Intermediate | Controller: Arduino Uno | Driver: l298n*

#### 🔹 Step 1: Catamaran Twin Pontoon Hull Construction
- **Filename:** `assets/schematics/water-surface-cleaner-boat-step-1.png`
- **Procedure Summary:** Construct the twin buoyant pontoons using capped 75mm PVC pipes or shaped foam blocks spaced 20cm apart with rigid crossbeams. Suspend the m...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Catamaran Twin Pontoon Hull Construction'. Hardware setup for Build a Dual-Pontoon Water-Surface Cleaner Boat (Twin Waterproof Thrusters + Debris Skimmer Hopper): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Waterproof Thruster & Gland Box Wiring
- **Filename:** `assets/schematics/water-surface-cleaner-boat-step-2.png`
- **Procedure Summary:** Mount the twin waterproof thruster motors on the rear of each pontoon. Run motor cables through waterproof IP68 cable glands into the sealed...
- **Connections (11 wire paths):**
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Port (Left) thruster speed PWM)
  * `Arduino Pin D6` &rarr; `L298N IN1` (Port thruster forward)
  * `Arduino Pin D7` &rarr; `L298N IN2` (Port thruster reverse)
  * `Arduino Pin D8` &rarr; `L298N IN3` (Starboard thruster reverse)
  * `Arduino Pin D9` &rarr; `L298N IN4` (Starboard thruster forward)
  * *(and 6 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Waterproof Thruster & Gland Box Wiring'. Hardware setup for Build a Dual-Pontoon Water-Surface Cleaner Boat (Twin Waterproof Thrusters + Debris Skimmer Hopper): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981); Arduino Pin D7 to L298N IN2 (#10b981); Arduino Pin D8 to L298N IN3 (#10b981); Arduino Pin D9 to L298N IN4 (#10b981); Arduino Pin D10 (PWM) to L298N ENB (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Aquatic Differential Cruise Firmware
- **Filename:** `assets/schematics/water-surface-cleaner-boat-step-3.png`
- **Procedure Summary:** Upload the surface skimming firmware. The boat navigates pools in systematic sweeping lanes, reversing and pivoting smoothly whenever an edg...
- **Connections (11 wire paths):**
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Port (Left) thruster speed PWM)
  * `Arduino Pin D6` &rarr; `L298N IN1` (Port thruster forward)
  * `Arduino Pin D7` &rarr; `L298N IN2` (Port thruster reverse)
  * `Arduino Pin D8` &rarr; `L298N IN3` (Starboard thruster reverse)
  * `Arduino Pin D9` &rarr; `L298N IN4` (Starboard thruster forward)
  * *(and 6 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Aquatic Differential Cruise Firmware'. Hardware setup for Build a Dual-Pontoon Water-Surface Cleaner Boat (Twin Waterproof Thrusters + Debris Skimmer Hopper): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981); Arduino Pin D7 to L298N IN2 (#10b981); Arduino Pin D8 to L298N IN3 (#10b981); Arduino Pin D9 to L298N IN4 (#10b981); Arduino Pin D10 (PWM) to L298N ENB (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Pool & Pond Surface Cleaning Demonstration
- **Filename:** `assets/schematics/water-surface-cleaner-boat-step-4.png`
- **Procedure Summary:** Launch the cleaner boat in a swimming pool or garden pond with floating leaves and debris. Observe autonomous skimming and waste retention....
- **Connections (11 wire paths):**
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Port (Left) thruster speed PWM)
  * `Arduino Pin D6` &rarr; `L298N IN1` (Port thruster forward)
  * `Arduino Pin D7` &rarr; `L298N IN2` (Port thruster reverse)
  * `Arduino Pin D8` &rarr; `L298N IN3` (Starboard thruster reverse)
  * `Arduino Pin D9` &rarr; `L298N IN4` (Starboard thruster forward)
  * *(and 6 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Pool & Pond Surface Cleaning Demonstration'. Hardware setup for Build a Dual-Pontoon Water-Surface Cleaner Boat (Twin Waterproof Thrusters + Debris Skimmer Hopper): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981); Arduino Pin D7 to L298N IN2 (#10b981); Arduino Pin D8 to L298N IN3 (#10b981); Arduino Pin D9 to L298N IN4 (#10b981); Arduino Pin D10 (PWM) to L298N ENB (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build an Autonomous Smart Dustbin Robot (Hands-Free Sonar Lid + Summon Navigation Base) (`smart-dustbin-robot`)
*Category: Fun & Utility | Level: Beginner | Controller: Arduino Uno | Driver: l298n*

#### 🔹 Step 1: Lid Servo Linkage & Sonar Mount
- **Filename:** `assets/schematics/smart-dustbin-robot-step-1.png`
- **Procedure Summary:** Mount the SG90 servo inside the rear rim of the dustbin. Connect the servo horn to the hinged lid using a stiff bent steel wire pushrod. Mou...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Lid Servo Linkage & Sonar Mount'. Hardware setup for Build an Autonomous Smart Dustbin Robot (Hands-Free Sonar Lid + Summon Navigation Base): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Chassis Base Mounting & Mobile Wiring
- **Filename:** `assets/schematics/smart-dustbin-robot-step-2.png`
- **Procedure Summary:** Fasten the dustbin onto the 2WD mobile base. Connect the L298N motor driver, battery pack, and Arduino Uno underneath the bin....
- **Connections (13 wire paths):**
  * `HC-SR04 Trig` &rarr; `Arduino Pin D2` (Proximity trigger pulse)
  * `HC-SR04 Echo` &rarr; `Arduino Pin D3` (Proximity echo return pulse)
  * `SG90 Servo Signal` &rarr; `Arduino Pin D9 (PWM)` (Controls lid open/closed angle)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor throttle PWM)
  * `Arduino Pin D6` &rarr; `L298N IN1` (Left motor forward logic)
  * *(and 8 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Chassis Base Mounting & Mobile Wiring'. Hardware setup for Build an Autonomous Smart Dustbin Robot (Hands-Free Sonar Lid + Summon Navigation Base): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: HC-SR04 Trig to Arduino Pin D2 (#10b981); HC-SR04 Echo to Arduino Pin D3 (#06b6d4); SG90 Servo Signal to Arduino Pin D9 (PWM) (#f59e0b); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981); Arduino Pin D7 to L298N IN2 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Touchless State Machine Firmware
- **Filename:** `assets/schematics/smart-dustbin-robot-step-3.png`
- **Procedure Summary:** Upload the hygienic touchless firmware. When hand distance is < 20cm, the lid opens immediately, waits 3.5 seconds for trash disposal, and s...
- **Connections (13 wire paths):**
  * `HC-SR04 Trig` &rarr; `Arduino Pin D2` (Proximity trigger pulse)
  * `HC-SR04 Echo` &rarr; `Arduino Pin D3` (Proximity echo return pulse)
  * `SG90 Servo Signal` &rarr; `Arduino Pin D9 (PWM)` (Controls lid open/closed angle)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor throttle PWM)
  * `Arduino Pin D6` &rarr; `L298N IN1` (Left motor forward logic)
  * *(and 8 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Touchless State Machine Firmware'. Hardware setup for Build an Autonomous Smart Dustbin Robot (Hands-Free Sonar Lid + Summon Navigation Base): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: HC-SR04 Trig to Arduino Pin D2 (#10b981); HC-SR04 Echo to Arduino Pin D3 (#06b6d4); SG90 Servo Signal to Arduino Pin D9 (PWM) (#f59e0b); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981); Arduino Pin D7 to L298N IN2 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Automated Living Room Demonstration
- **Filename:** `assets/schematics/smart-dustbin-robot-step-4.png`
- **Procedure Summary:** Place the smart dustbin next to your desk. Experience completely hands-free touchless waste disposal and command it to drive forward....
- **Connections (13 wire paths):**
  * `HC-SR04 Trig` &rarr; `Arduino Pin D2` (Proximity trigger pulse)
  * `HC-SR04 Echo` &rarr; `Arduino Pin D3` (Proximity echo return pulse)
  * `SG90 Servo Signal` &rarr; `Arduino Pin D9 (PWM)` (Controls lid open/closed angle)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motor throttle PWM)
  * `Arduino Pin D6` &rarr; `L298N IN1` (Left motor forward logic)
  * *(and 8 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Automated Living Room Demonstration'. Hardware setup for Build an Autonomous Smart Dustbin Robot (Hands-Free Sonar Lid + Summon Navigation Base): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: HC-SR04 Trig to Arduino Pin D2 (#10b981); HC-SR04 Echo to Arduino Pin D3 (#06b6d4); SG90 Servo Signal to Arduino Pin D9 (PWM) (#f59e0b); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981); Arduino Pin D7 to L298N IN2 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build a Human-Following Delivery Trolley Robot (Dual Ultrasonic Person Tracking + High-Payload 4WD) (`delivery-trolley-follower-robot`)
*Category: Fun & Utility | Level: Intermediate | Controller: Arduino Uno | Driver: l298n*

#### 🔹 Step 1: Dual Sonar Bumper Geometry & Cargo Basket Assembly
- **Filename:** `assets/schematics/delivery-trolley-follower-robot-step-1.png`
- **Procedure Summary:** Mount the two HC-SR04 ultrasonic sensors across the front bumper spaced 15cm apart, angled slightly outward by 5 degrees. Fasten the cargo b...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Dual Sonar Bumper Geometry & Cargo Basket Assembly'. Hardware setup for Build a Human-Following Delivery Trolley Robot (Dual Ultrasonic Person Tracking + High-Payload 4WD): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: High-Current Motor Driver Wiring
- **Filename:** `assets/schematics/delivery-trolley-follower-robot-step-2.png`
- **Procedure Summary:** Wire the four TT motors in parallel pairs to the L298N driver. Connect the 11.1V 3S LiPo battery and verify common ground with Arduino Uno....
- **Connections (15 wire paths):**
  * `Left HC-SR04 Trig` &rarr; `Arduino Pin D2` (Left target trigger)
  * `Left HC-SR04 Echo` &rarr; `Arduino Pin D3` (Left target echo)
  * `Right HC-SR04 Trig` &rarr; `Arduino Pin D4` (Right target trigger)
  * `Right HC-SR04 Echo` &rarr; `Arduino Pin D11` (Right target echo)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motors throttle PWM)
  * *(and 10 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'High-Current Motor Driver Wiring'. Hardware setup for Build a Human-Following Delivery Trolley Robot (Dual Ultrasonic Person Tracking + High-Payload 4WD): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left HC-SR04 Trig to Arduino Pin D2 (#10b981); Left HC-SR04 Echo to Arduino Pin D3 (#06b6d4); Right HC-SR04 Trig to Arduino Pin D4 (#10b981); Right HC-SR04 Echo to Arduino Pin D11 (#06b6d4); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Proportional Distance Tracking Firmware
- **Filename:** `assets/schematics/delivery-trolley-follower-robot-step-3.png`
- **Procedure Summary:** Upload the proportional follower firmware. The algorithm maintains an ideal target distance of 60cm: if distance > 70cm it accelerates; if <...
- **Connections (15 wire paths):**
  * `Left HC-SR04 Trig` &rarr; `Arduino Pin D2` (Left target trigger)
  * `Left HC-SR04 Echo` &rarr; `Arduino Pin D3` (Left target echo)
  * `Right HC-SR04 Trig` &rarr; `Arduino Pin D4` (Right target trigger)
  * `Right HC-SR04 Echo` &rarr; `Arduino Pin D11` (Right target echo)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motors throttle PWM)
  * *(and 10 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Proportional Distance Tracking Firmware'. Hardware setup for Build a Human-Following Delivery Trolley Robot (Dual Ultrasonic Person Tracking + High-Payload 4WD): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left HC-SR04 Trig to Arduino Pin D2 (#10b981); Left HC-SR04 Echo to Arduino Pin D3 (#06b6d4); Right HC-SR04 Trig to Arduino Pin D4 (#10b981); Right HC-SR04 Echo to Arduino Pin D11 (#06b6d4); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Cargo Load Traversal & Real-World Following
- **Filename:** `assets/schematics/delivery-trolley-follower-robot-step-4.png`
- **Procedure Summary:** Place 2kg of groceries or books in the basket. Walk through living rooms, hallways, and outdoor sidewalks, observing smooth autonomous trail...
- **Connections (15 wire paths):**
  * `Left HC-SR04 Trig` &rarr; `Arduino Pin D2` (Left target trigger)
  * `Left HC-SR04 Echo` &rarr; `Arduino Pin D3` (Left target echo)
  * `Right HC-SR04 Trig` &rarr; `Arduino Pin D4` (Right target trigger)
  * `Right HC-SR04 Echo` &rarr; `Arduino Pin D11` (Right target echo)
  * `Arduino Pin D5 (PWM)` &rarr; `L298N ENA` (Left motors throttle PWM)
  * *(and 10 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Cargo Load Traversal & Real-World Following'. Hardware setup for Build a Human-Following Delivery Trolley Robot (Dual Ultrasonic Person Tracking + High-Payload 4WD): Arduino Uno microcontroller, l298n motor driver stage, power rails, and associated sensors/actuators. Wiring details: Left HC-SR04 Trig to Arduino Pin D2 (#10b981); Left HC-SR04 Echo to Arduino Pin D3 (#06b6d4); Right HC-SR04 Trig to Arduino Pin D4 (#10b981); Right HC-SR04 Echo to Arduino Pin D11 (#06b6d4); Arduino Pin D5 (PWM) to L298N ENA (#f59e0b); Arduino Pin D6 to L298N IN1 (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build an Expressive Desk Companion Robot (0.96" OLED Dynamic Eyes + 2-DOF Head Servos + Mic Interaction) (`desk-companion-robot`)
*Category: Fun & Utility | Level: Beginner | Controller: Arduino Uno | Driver: servos*

#### 🔹 Step 1: 2-DOF Pan/Tilt Neck Gimbal Assembly
- **Filename:** `assets/schematics/desk-companion-robot-step-1.png`
- **Procedure Summary:** Assemble the mini 2-axis neck mechanism. The base pan servo rotates horizontally (Yaw), while the upper tilt servo nods vertically (Pitch)....
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: '2-DOF Pan/Tilt Neck Gimbal Assembly'. Hardware setup for Build an Expressive Desk Companion Robot (0.96" OLED Dynamic Eyes + 2-DOF Head Servos + Mic Interaction): Arduino Uno microcontroller, servos motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: OLED Eyes & Sensor Integration
- **Filename:** `assets/schematics/desk-companion-robot-step-2.png`
- **Procedure Summary:** Mount the 0.96" OLED display inside the head visor slot. Connect the I2C bus (A4/A5), microphone sensor on A0, and capacitive touch sensor o...
- **Connections (7 wire paths):**
  * `Arduino Nano Pin A4 (SDA)` &rarr; `OLED Display SDA` (I2C graphic display data)
  * `Arduino Nano Pin A5 (SCL)` &rarr; `OLED Display SCL` (I2C graphic display clock)
  * `Arduino Nano Pin D9 (PWM)` &rarr; `Head Pan (Yaw) Servo Signal` (Looks Left and Right (30-150°))
  * `Arduino Nano Pin D10 (PWM)` &rarr; `Head Tilt (Pitch) Servo Signal` (Nods Up and Down (45-135°))
  * `Arduino Nano Pin A0` &rarr; `Microphone Analog Out` (Detects voice speaking or finger snaps)
  * *(and 2 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'OLED Eyes & Sensor Integration'. Hardware setup for Build an Expressive Desk Companion Robot (0.96" OLED Dynamic Eyes + 2-DOF Head Servos + Mic Interaction): Arduino Uno microcontroller, servos motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Nano Pin A4 (SDA) to OLED Display SDA (#06b6d4); Arduino Nano Pin A5 (SCL) to OLED Display SCL (#06b6d4); Arduino Nano Pin D9 (PWM) to Head Pan (Yaw) Servo Signal (#f59e0b); Arduino Nano Pin D10 (PWM) to Head Tilt (Pitch) Servo Signal (#f59e0b); Arduino Nano Pin A0 to Microphone Analog Out (#f59e0b); Arduino Nano Pin D2 to TTP223 Touch Sensor OUT (#06b6d4). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Dynamic Expressions & Animatronic Firmware
- **Filename:** `assets/schematics/desk-companion-robot-step-3.png`
- **Procedure Summary:** Upload the personality animation firmware. The sketch draws rounded animated eye pupils on the OLED, rendering blinking, happy arches, sleep...
- **Connections (7 wire paths):**
  * `Arduino Nano Pin A4 (SDA)` &rarr; `OLED Display SDA` (I2C graphic display data)
  * `Arduino Nano Pin A5 (SCL)` &rarr; `OLED Display SCL` (I2C graphic display clock)
  * `Arduino Nano Pin D9 (PWM)` &rarr; `Head Pan (Yaw) Servo Signal` (Looks Left and Right (30-150°))
  * `Arduino Nano Pin D10 (PWM)` &rarr; `Head Tilt (Pitch) Servo Signal` (Nods Up and Down (45-135°))
  * `Arduino Nano Pin A0` &rarr; `Microphone Analog Out` (Detects voice speaking or finger snaps)
  * *(and 2 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Dynamic Expressions & Animatronic Firmware'. Hardware setup for Build an Expressive Desk Companion Robot (0.96" OLED Dynamic Eyes + 2-DOF Head Servos + Mic Interaction): Arduino Uno microcontroller, servos motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Nano Pin A4 (SDA) to OLED Display SDA (#06b6d4); Arduino Nano Pin A5 (SCL) to OLED Display SCL (#06b6d4); Arduino Nano Pin D9 (PWM) to Head Pan (Yaw) Servo Signal (#f59e0b); Arduino Nano Pin D10 (PWM) to Head Tilt (Pitch) Servo Signal (#f59e0b); Arduino Nano Pin A0 to Microphone Analog Out (#f59e0b); Arduino Nano Pin D2 to TTP223 Touch Sensor OUT (#06b6d4). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Desk Companion Personality Demonstration
- **Filename:** `assets/schematics/desk-companion-robot-step-4.png`
- **Procedure Summary:** Place your new animatronic buddy next to your keyboard. Enjoy entertaining, lively companionship while programming, studying, or working....
- **Connections (7 wire paths):**
  * `Arduino Nano Pin A4 (SDA)` &rarr; `OLED Display SDA` (I2C graphic display data)
  * `Arduino Nano Pin A5 (SCL)` &rarr; `OLED Display SCL` (I2C graphic display clock)
  * `Arduino Nano Pin D9 (PWM)` &rarr; `Head Pan (Yaw) Servo Signal` (Looks Left and Right (30-150°))
  * `Arduino Nano Pin D10 (PWM)` &rarr; `Head Tilt (Pitch) Servo Signal` (Nods Up and Down (45-135°))
  * `Arduino Nano Pin A0` &rarr; `Microphone Analog Out` (Detects voice speaking or finger snaps)
  * *(and 2 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Desk Companion Personality Demonstration'. Hardware setup for Build an Expressive Desk Companion Robot (0.96" OLED Dynamic Eyes + 2-DOF Head Servos + Mic Interaction): Arduino Uno microcontroller, servos motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino Nano Pin A4 (SDA) to OLED Display SDA (#06b6d4); Arduino Nano Pin A5 (SCL) to OLED Display SCL (#06b6d4); Arduino Nano Pin D9 (PWM) to Head Pan (Yaw) Servo Signal (#f59e0b); Arduino Nano Pin D10 (PWM) to Head Tilt (Pitch) Servo Signal (#f59e0b); Arduino Nano Pin A0 to Microphone Analog Out (#f59e0b); Arduino Nano Pin D2 to TTP223 Touch Sensor OUT (#06b6d4). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: WiFi Teleoperated Robot with ESP32 & Browser Touchscreen Joystick (`esp32-wifi-web-teleop-rover`)
*Category: IoT & Wireless | Level: Intermediate | Controller: Arduino Uno | Driver: TB6612FNG*

#### 🔹 Step 1: ESP32 Pin Pitfalls & 3.3V Logic Compatibility
- **Filename:** `assets/schematics/esp32-wifi-web-teleop-rover-step-1.png`
- **Procedure Summary:** The ESP32 operates at 3.3V logic level, unlike the Arduino Uno's 5V. Fortunately, modern motor drivers like the TB6612FNG readily accept 3.3...
- **Connections (3 wire paths):**
  * `Chassis Baseplate` &rarr; `Drive Actuators / Servos` (Securely fastened with M3 hardware and brackets)
  * `Drive Output Shafts` &rarr; `Traction Wheels / Turntable` (Press-fit or clamped with brass set screws)
  * `Support Standoffs` &rarr; `Center of Gravity Balancer` (Align horizontal stance and weight distribution)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'ESP32 Pin Pitfalls & 3.3V Logic Compatibility'. Hardware setup for WiFi Teleoperated Robot with ESP32 & Browser Touchscreen Joystick: Arduino Uno microcontroller, TB6612FNG motor driver stage, power rails, and associated sensors/actuators. Wiring details: Chassis Baseplate to Drive Actuators / Servos (#06b6d4); Drive Output Shafts to Traction Wheels / Turntable (#10b981); Support Standoffs to Center of Gravity Balancer (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Dedicated 5V Power for the ESP32
- **Filename:** `assets/schematics/esp32-wifi-web-teleop-rover-step-2.png`
- **Procedure Summary:** ESP32 WiFi transmission bursts can consume up to 300mA instantaneous spikes. Powering the ESP32 from an unstable motor power rail will cause...
- **Connections (12 wire paths):**
  * `ESP32 GPIO 18 (PWM)` &rarr; `TB6612 PWMA` (Left motor speed control)
  * `ESP32 GPIO 19` &rarr; `TB6612 AIN1` (Left motor forward)
  * `ESP32 GPIO 21` &rarr; `TB6612 AIN2` (Left motor backward)
  * `ESP32 GPIO 22` &rarr; `TB6612 BIN1` (Right motor forward)
  * `ESP32 GPIO 23` &rarr; `TB6612 BIN2` (Right motor backward)
  * *(and 7 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Dedicated 5V Power for the ESP32'. Hardware setup for WiFi Teleoperated Robot with ESP32 & Browser Touchscreen Joystick: Arduino Uno microcontroller, TB6612FNG motor driver stage, power rails, and associated sensors/actuators. Wiring details: ESP32 GPIO 18 (PWM) to TB6612 PWMA (#f59e0b); ESP32 GPIO 19 to TB6612 AIN1 (#10b981); ESP32 GPIO 21 to TB6612 AIN2 (#10b981); ESP32 GPIO 22 to TB6612 BIN1 (#10b981); ESP32 GPIO 23 to TB6612 BIN2 (#10b981); ESP32 GPIO 25 (PWM) to TB6612 PWMB (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Chassis & TB6612FNG Driver Wiring
- **Filename:** `assets/schematics/esp32-wifi-web-teleop-rover-step-3.png`
- **Procedure Summary:** Mount the ESP32 and TB6612FNG motor driver onto the robot chassis. Connect VM to battery 7.4V (+), VCC to ESP32 3.3V, and tie all grounds to...
- **Connections (12 wire paths):**
  * `ESP32 GPIO 18 (PWM)` &rarr; `TB6612 PWMA` (Left motor speed control)
  * `ESP32 GPIO 19` &rarr; `TB6612 AIN1` (Left motor forward)
  * `ESP32 GPIO 21` &rarr; `TB6612 AIN2` (Left motor backward)
  * `ESP32 GPIO 22` &rarr; `TB6612 BIN1` (Right motor forward)
  * `ESP32 GPIO 23` &rarr; `TB6612 BIN2` (Right motor backward)
  * *(and 7 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Chassis & TB6612FNG Driver Wiring'. Hardware setup for WiFi Teleoperated Robot with ESP32 & Browser Touchscreen Joystick: Arduino Uno microcontroller, TB6612FNG motor driver stage, power rails, and associated sensors/actuators. Wiring details: ESP32 GPIO 18 (PWM) to TB6612 PWMA (#f59e0b); ESP32 GPIO 19 to TB6612 AIN1 (#10b981); ESP32 GPIO 21 to TB6612 AIN2 (#10b981); ESP32 GPIO 22 to TB6612 BIN1 (#10b981); ESP32 GPIO 23 to TB6612 BIN2 (#10b981); ESP32 GPIO 25 (PWM) to TB6612 PWMB (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Autonomous SoftAP Mode (No Router Needed)
- **Filename:** `assets/schematics/esp32-wifi-web-teleop-rover-step-4.png`
- **Procedure Summary:** The provided code turns the ESP32 into a standalone WiFi Access Point called 'RoboBuilds-Rover' with password 'robot1234'. You don't need ho...
- **Connections (12 wire paths):**
  * `ESP32 GPIO 18 (PWM)` &rarr; `TB6612 PWMA` (Left motor speed control)
  * `ESP32 GPIO 19` &rarr; `TB6612 AIN1` (Left motor forward)
  * `ESP32 GPIO 21` &rarr; `TB6612 AIN2` (Left motor backward)
  * `ESP32 GPIO 22` &rarr; `TB6612 BIN1` (Right motor forward)
  * `ESP32 GPIO 23` &rarr; `TB6612 BIN2` (Right motor backward)
  * *(and 7 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Autonomous SoftAP Mode (No Router Needed)'. Hardware setup for WiFi Teleoperated Robot with ESP32 & Browser Touchscreen Joystick: Arduino Uno microcontroller, TB6612FNG motor driver stage, power rails, and associated sensors/actuators. Wiring details: ESP32 GPIO 18 (PWM) to TB6612 PWMA (#f59e0b); ESP32 GPIO 19 to TB6612 AIN1 (#10b981); ESP32 GPIO 21 to TB6612 AIN2 (#10b981); ESP32 GPIO 22 to TB6612 BIN1 (#10b981); ESP32 GPIO 23 to TB6612 BIN2 (#10b981); ESP32 GPIO 25 (PWM) to TB6612 PWMB (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 5: HTML5 Touchscreen Joystick Implementation
- **Filename:** `assets/schematics/esp32-wifi-web-teleop-rover-step-5.png`
- **Procedure Summary:** The web interface is embedded directly in the ESP32 flash memory string. It uses HTML5 Canvas touch events (`touchstart`, `touchmove`, `touc...
- **Connections (12 wire paths):**
  * `ESP32 GPIO 18 (PWM)` &rarr; `TB6612 PWMA` (Left motor speed control)
  * `ESP32 GPIO 19` &rarr; `TB6612 AIN1` (Left motor forward)
  * `ESP32 GPIO 21` &rarr; `TB6612 AIN2` (Left motor backward)
  * `ESP32 GPIO 22` &rarr; `TB6612 BIN1` (Right motor forward)
  * `ESP32 GPIO 23` &rarr; `TB6612 BIN2` (Right motor backward)
  * *(and 7 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 5: 'HTML5 Touchscreen Joystick Implementation'. Hardware setup for WiFi Teleoperated Robot with ESP32 & Browser Touchscreen Joystick: Arduino Uno microcontroller, TB6612FNG motor driver stage, power rails, and associated sensors/actuators. Wiring details: ESP32 GPIO 18 (PWM) to TB6612 PWMA (#f59e0b); ESP32 GPIO 19 to TB6612 AIN1 (#10b981); ESP32 GPIO 21 to TB6612 AIN2 (#10b981); ESP32 GPIO 22 to TB6612 BIN1 (#10b981); ESP32 GPIO 23 to TB6612 BIN2 (#10b981); ESP32 GPIO 25 (PWM) to TB6612 PWMB (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 6: Differential Drive Kinematics & Motor Mapping
- **Filename:** `assets/schematics/esp32-wifi-web-teleop-rover-step-6.png`
- **Procedure Summary:** When the virtual joystick is pushed forward and right, the ESP32 calculates differential motor speeds: Left_Speed = Throttle + Steering, Rig...
- **Connections (12 wire paths):**
  * `ESP32 GPIO 18 (PWM)` &rarr; `TB6612 PWMA` (Left motor speed control)
  * `ESP32 GPIO 19` &rarr; `TB6612 AIN1` (Left motor forward)
  * `ESP32 GPIO 21` &rarr; `TB6612 AIN2` (Left motor backward)
  * `ESP32 GPIO 22` &rarr; `TB6612 BIN1` (Right motor forward)
  * `ESP32 GPIO 23` &rarr; `TB6612 BIN2` (Right motor backward)
  * *(and 7 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 6: 'Differential Drive Kinematics & Motor Mapping'. Hardware setup for WiFi Teleoperated Robot with ESP32 & Browser Touchscreen Joystick: Arduino Uno microcontroller, TB6612FNG motor driver stage, power rails, and associated sensors/actuators. Wiring details: ESP32 GPIO 18 (PWM) to TB6612 PWMA (#f59e0b); ESP32 GPIO 19 to TB6612 AIN1 (#10b981); ESP32 GPIO 21 to TB6612 AIN2 (#10b981); ESP32 GPIO 22 to TB6612 BIN1 (#10b981); ESP32 GPIO 23 to TB6612 BIN2 (#10b981); ESP32 GPIO 25 (PWM) to TB6612 PWMB (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 7: Failsafe Watchdog & Field Driving
- **Filename:** `assets/schematics/esp32-wifi-web-teleop-rover-step-7.png`
- **Procedure Summary:** Robotics safety is paramount. If your phone battery dies, WiFi drops out, or you walk out of range (~30 meters), you don't want a runaway ro...
- **Connections (12 wire paths):**
  * `ESP32 GPIO 18 (PWM)` &rarr; `TB6612 PWMA` (Left motor speed control)
  * `ESP32 GPIO 19` &rarr; `TB6612 AIN1` (Left motor forward)
  * `ESP32 GPIO 21` &rarr; `TB6612 AIN2` (Left motor backward)
  * `ESP32 GPIO 22` &rarr; `TB6612 BIN1` (Right motor forward)
  * `ESP32 GPIO 23` &rarr; `TB6612 BIN2` (Right motor backward)
  * *(and 7 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 7: 'Failsafe Watchdog & Field Driving'. Hardware setup for WiFi Teleoperated Robot with ESP32 & Browser Touchscreen Joystick: Arduino Uno microcontroller, TB6612FNG motor driver stage, power rails, and associated sensors/actuators. Wiring details: ESP32 GPIO 18 (PWM) to TB6612 PWMA (#f59e0b); ESP32 GPIO 19 to TB6612 AIN1 (#10b981); ESP32 GPIO 21 to TB6612 AIN2 (#10b981); ESP32 GPIO 22 to TB6612 BIN1 (#10b981); ESP32 GPIO 23 to TB6612 BIN2 (#10b981); ESP32 GPIO 25 (PWM) to TB6612 PWMB (#f59e0b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Build an Automated Smart Plant Irrigation & Soil Hydration Station (`arduino-smart-plant-irrigation`)
*Category: IoT & Wireless | Level: Beginner | Controller: Arduino Uno | Driver: relay*

#### 🔹 Step 1: Establish Central Solderless Breadboard Power Rails
- **Filename:** `assets/schematics/arduino-smart-plant-irrigation-step-1.png`
- **Procedure Summary:** Place the solderless breadboard to the left of your Arduino Uno. Connect a red jumper wire from the Arduino 5V pin to the right-side positiv...
- **Connections (4 wire paths):**
  * `Arduino 5V Header Pin` &rarr; `Breadboard Right (+) Rail` (Primary 5V DC regulated power feed)
  * `Arduino GND Header Pin` &rarr; `Breadboard Right (-) Rail` (Primary 0V common system ground reference)
  * `Right (+) Rail (Row 30)` &rarr; `Left (+) Rail (Row 30)` (Red cross-jumper powering left positive rail)
  * `Right (-) Rail (Row 29)` &rarr; `Left (-) Rail (Row 29)` (Blue cross-jumper linking left ground rail)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Establish Central Solderless Breadboard Power Rails'. Hardware setup for Build an Automated Smart Plant Irrigation & Soil Hydration Station: Arduino Uno microcontroller, relay motor driver stage, power rails, and associated sensors/actuators. Wiring details: Arduino 5V Header Pin to Breadboard Right (+) Rail (#ef4444); Arduino GND Header Pin to Breadboard Right (-) Rail (#06b6d4); Right (+) Rail (Row 30) to Left (+) Rail (Row 30) (#ef4444); Right (-) Rail (Row 29) to Left (-) Rail (Row 29) (#3b82f6). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Wire the Capacitive Soil Moisture Sensor v2.0
- **Filename:** `assets/schematics/arduino-smart-plant-irrigation-step-2.png`
- **Procedure Summary:** Insert 3 jumper wires into the sensor header: VCC to the breadboard (+) red rail, GND to the breadboard (-) blue rail, and the AOUT (Analog ...
- **Connections (3 wire paths):**
  * `Soil Sensor VCC` &rarr; `Breadboard Right (+) Rail` (Power input for onboard NE555 timer)
  * `Soil Sensor GND` &rarr; `Breadboard Right (-) Rail` (0V reference ground)
  * `Soil Sensor AOUT` &rarr; `Arduino Pin A0` (Analog moisture voltage signal (1.2V wet to 3.0V air dry))
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Wire the Capacitive Soil Moisture Sensor v2.0'. Hardware setup for Build an Automated Smart Plant Irrigation & Soil Hydration Station: Arduino Uno microcontroller, relay motor driver stage, power rails, and associated sensors/actuators. Wiring details: Soil Sensor VCC to Breadboard Right (+) Rail (#ef4444); Soil Sensor GND to Breadboard Right (-) Rail (#0891b2); Soil Sensor AOUT to Arduino Pin A0 (#9333ea). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: Connect the DHT11 Temperature & Humidity Sensor
- **Filename:** `assets/schematics/arduino-smart-plant-irrigation-step-3.png`
- **Procedure Summary:** Mount the DHT11 sensor onto the breadboard or wire its 3-pin breakout cable: connect Pin + to the positive 5V rail, Pin - to the negative gr...
- **Connections (3 wire paths):**
  * `DHT11 Pin + (VCC)` &rarr; `Breadboard Right (+) Rail` (5V sensor power input)
  * `DHT11 Pin OUT (Data)` &rarr; `Arduino Pin D8` (Single-bus bi-directional temperature and humidity data)
  * `DHT11 Pin - (GND)` &rarr; `Breadboard Right (-) Rail` (Ground return line)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'Connect the DHT11 Temperature & Humidity Sensor'. Hardware setup for Build an Automated Smart Plant Irrigation & Soil Hydration Station: Arduino Uno microcontroller, relay motor driver stage, power rails, and associated sensors/actuators. Wiring details: DHT11 Pin + (VCC) to Breadboard Right (+) Rail (#ea580c); DHT11 Pin OUT (Data) to Arduino Pin D8 (#ea580c); DHT11 Pin - (GND) to Breadboard Right (-) Rail (#1d4ed8). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Wire the 0.96-Inch SSD1306 OLED Display (I2C)
- **Filename:** `assets/schematics/arduino-smart-plant-irrigation-step-4.png`
- **Procedure Summary:** Connect the 4-pin OLED display to the hardware I2C bus: wire GND to the left (-) ground rail, VCC to the left (+) 5V rail, SCL (Serial Clock...
- **Connections (4 wire paths):**
  * `OLED GND` &rarr; `Breadboard Left (-) Rail` (Display panel ground)
  * `OLED VCC` &rarr; `Breadboard Left (+) Rail` (Display logic power)
  * `OLED SCL (Clock)` &rarr; `Arduino Pin A5 / SCL` (Hardware I2C clock line)
  * `OLED SDA (Data)` &rarr; `Arduino Pin A4 / SDA` (Hardware I2C data line)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Wire the 0.96-Inch SSD1306 OLED Display (I2C)'. Hardware setup for Build an Automated Smart Plant Irrigation & Soil Hydration Station: Arduino Uno microcontroller, relay motor driver stage, power rails, and associated sensors/actuators. Wiring details: OLED GND to Breadboard Left (-) Rail (#06b6d4); OLED VCC to Breadboard Left (+) Rail (#ef4444); OLED SCL (Clock) to Arduino Pin A5 / SCL (#0284c7); OLED SDA (Data) to Arduino Pin A4 / SDA (#0284c7). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 5: Connect the KY-040 Rotary Encoder Navigation Dial
- **Filename:** `assets/schematics/arduino-smart-plant-irrigation-step-5.png`
- **Procedure Summary:** Wire the 5-pin rotary encoder module: GND to the left ground rail, + to the left 5V rail, SW (Pushbutton) to Arduino Pin D4, DT (Data B) to ...
- **Connections (5 wire paths):**
  * `Keyes GND` &rarr; `Breadboard Left (-) Rail` (Encoder module ground)
  * `Keyes + (VCC)` &rarr; `Breadboard Left (+) Rail` (Encoder pull-up power)
  * `Keyes SW (Pushbutton)` &rarr; `Arduino Pin D4` (Menu select toggle button)
  * `Keyes DT (Data B)` &rarr; `Arduino Pin D3` (Hardware interrupt INT1 for rotation sensing)
  * `Keyes CLK (Data A)` &rarr; `Arduino Pin D2` (Hardware interrupt INT0 for direction tracking)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 5: 'Connect the KY-040 Rotary Encoder Navigation Dial'. Hardware setup for Build an Automated Smart Plant Irrigation & Soil Hydration Station: Arduino Uno microcontroller, relay motor driver stage, power rails, and associated sensors/actuators. Wiring details: Keyes GND to Breadboard Left (-) Rail (#1d4ed8); Keyes + (VCC) to Breadboard Left (+) Rail (#ef4444); Keyes SW (Pushbutton) to Arduino Pin D4 (#1d4ed8); Keyes DT (Data B) to Arduino Pin D3 (#16a34a); Keyes CLK (Data A) to Arduino Pin D2 (#22c55e). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 6: Wire the 5V Relay Module & Submersible Water Pump Loop
- **Filename:** `assets/schematics/arduino-smart-plant-irrigation-step-6.png`
- **Procedure Summary:** Connect the 1-channel relay module: VCC to the right 5V rail, GND to the right ground rail, and IN (Control) to Arduino Digital Pin D7. On t...
- **Connections (6 wire paths):**
  * `Relay VCC` &rarr; `Breadboard Right (+) Rail` (Relay optocoupler & coil power)
  * `Relay GND` &rarr; `Breadboard Right (-) Rail` (Coil ground return)
  * `Relay IN Pin` &rarr; `Arduino Pin D7` (Active-LOW digital pump trigger bit)
  * `Relay COM Terminal` &rarr; `Breadboard (+) 5V Rail` (High-current supply contact)
  * `Relay NO Terminal` &rarr; `Water Pump Red (+) Lead` (Switched positive power into pump motor)
  * *(and 1 more connections)*
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 6: 'Wire the 5V Relay Module & Submersible Water Pump Loop'. Hardware setup for Build an Automated Smart Plant Irrigation & Soil Hydration Station: Arduino Uno microcontroller, relay motor driver stage, power rails, and associated sensors/actuators. Wiring details: Relay VCC to Breadboard Right (+) Rail (#ef4444); Relay GND to Breadboard Right (-) Rail (#06b6d4); Relay IN Pin to Arduino Pin D7 (#eab308); Relay COM Terminal to Breadboard (+) 5V Rail (#ef4444); Relay NO Terminal to Water Pump Red (+) Lead (#ef4444); Water Pump Black (-) Lead to Breadboard (-) Ground Rail (#0f172a). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

### 📁 Guide: Robotics Electronics 101: Brains, Drivers, Batteries & Grounding (`robotics-electronics-power-101`)
*Category: Electronics & Theory | Level: Beginner / Reference | Controller: Arduino Uno | Driver: All Drivers (Comparison)*

#### 🔹 Step 1: Why You Must NEVER Use a 9V Block Battery for Motors
- **Filename:** `assets/schematics/robotics-electronics-power-101-step-1.png`
- **Procedure Summary:** Standard rectangular 9V alkaline batteries (PP3) were engineered in the 1950s for low-power transistor radios that consume 15mA. A typical p...
- **Connections (2 wire paths):**
  * `9V PP3 Alkaline Block` &rarr; `High Internal Resistance (35Ω)` (Voltage collapses from 9V to 3.8V under 1A load (MCU reboots!))
  * `2x 18650 Li-Ion Cells` &rarr; `Ultra-Low Resistance (< 0.05Ω)` (Delivers stable 7.4V at 20 Amps continuous)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 1: 'Why You Must NEVER Use a 9V Block Battery for Motors'. Hardware setup for Robotics Electronics 101: Brains, Drivers, Batteries & Grounding: Arduino Uno microcontroller, All Drivers (Comparison) motor driver stage, power rails, and associated sensors/actuators. Wiring details: 9V PP3 Alkaline Block to High Internal Resistance (35Ω) (#ef4444); 2x 18650 Li-Ion Cells to Ultra-Low Resistance (< 0.05Ω) (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 2: Motor Drivers: L298N vs TB6612FNG vs DRV8833
- **Filename:** `assets/schematics/robotics-electronics-power-101-step-2.png`
- **Procedure Summary:** The classic red L298N module uses bipolar junction transistors (BJT). BJTs have an inherent forward voltage drop of 1.8V to 2.5V across the ...
- **Connections (2 wire paths):**
  * `L298N (BJT)` &rarr; `2.5V-3.2V Saturation Loss` (Dissipates heat, needs large heatsink)
  * `TB6612FNG (MOSFET)` &rarr; `0.5Ω Rds(on) Ultra-Low Loss` (Stays ice-cold at 1.2A continuous)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 2: 'Motor Drivers: L298N vs TB6612FNG vs DRV8833'. Hardware setup for Robotics Electronics 101: Brains, Drivers, Batteries & Grounding: Arduino Uno microcontroller, All Drivers (Comparison) motor driver stage, power rails, and associated sensors/actuators. Wiring details: L298N (BJT) to 2.5V-3.2V Saturation Loss (#ef4444); TB6612FNG (MOSFET) to 0.5Ω Rds(on) Ultra-Low Loss (#10b981). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 3: The Sacred Law of Common Ground (GND)
- **Filename:** `assets/schematics/robotics-electronics-power-101-step-3.png`
- **Procedure Summary:** In electronics, voltage is not an absolute number; it is a potential difference measured RELATIVE TO GROUND. If your Arduino is powered by a...
- **Connections (3 wire paths):**
  * `Battery Negative (-)` &rarr; `Central Star Ground Junction` (Main high-current return path)
  * `Motor Driver GND` &rarr; `Central Star Ground Junction` (Eliminates motor switching ground bounce)
  * `MCU GND Pin` &rarr; `Central Star Ground Junction` (Provides identical 0V reference for logic signals)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 3: 'The Sacred Law of Common Ground (GND)'. Hardware setup for Robotics Electronics 101: Brains, Drivers, Batteries & Grounding: Arduino Uno microcontroller, All Drivers (Comparison) motor driver stage, power rails, and associated sensors/actuators. Wiring details: Battery Negative (-) to Central Star Ground Junction (#0f172a); Motor Driver GND to Central Star Ground Junction (#64748b); MCU GND Pin to Central Star Ground Junction (#38bdf8). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 4: Flyback Diodes & Electrical Noise Suppression
- **Filename:** `assets/schematics/robotics-electronics-power-101-step-4.png`
- **Procedure Summary:** DC motors are inductive loads. When current through a motor coil is suddenly switched off by PWM, the collapsing magnetic field generates a ...
- **Connections (2 wire paths):**
  * `1N5819 Schottky Diode` &rarr; `Motor Terminal Clamp` (Dissipates 50V+ counter-EMF spike)
  * `100nF Ceramic Capacitor` &rarr; `Across Motor (+) and (-)` (Shorts out high-frequency brush commutator RF sparking)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 4: 'Flyback Diodes & Electrical Noise Suppression'. Hardware setup for Robotics Electronics 101: Brains, Drivers, Batteries & Grounding: Arduino Uno microcontroller, All Drivers (Comparison) motor driver stage, power rails, and associated sensors/actuators. Wiring details: 1N5819 Schottky Diode to Motor Terminal Clamp (#ef4444); 100nF Ceramic Capacitor to Across Motor (+) and (-) (#06b6d4). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 5: Voltage Regulators: Buck Converters vs Linear 7805
- **Filename:** `assets/schematics/robotics-electronics-power-101-step-5.png`
- **Procedure Summary:** To power your 5V microcontroller from an 8.4V battery, you need voltage step-down. Linear regulators (like the LM7805 or the tiny chip on yo...
- **Connections (2 wire paths):**
  * `Unregulated Battery (7.4V - 14.8V)` &rarr; `Buck Converter IN+ / IN-` (Raw battery voltage)
  * `Regulated 5.0V Output` &rarr; `Microcontroller 5V & Sensors` (Clean, ripple-free 5V at up to 3 Amps)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 5: 'Voltage Regulators: Buck Converters vs Linear 7805'. Hardware setup for Robotics Electronics 101: Brains, Drivers, Batteries & Grounding: Arduino Uno microcontroller, All Drivers (Comparison) motor driver stage, power rails, and associated sensors/actuators. Wiring details: Unregulated Battery (7.4V - 14.8V) to Buck Converter IN+ / IN- (#ef4444); Regulated 5.0V Output to Microcontroller 5V & Sensors (#06b6d4). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

#### 🔹 Step 6: Battery Voltage Health Monitor Sketch
- **Filename:** `assets/schematics/robotics-electronics-power-101-step-6.png`
- **Procedure Summary:** Li-ion cells must never be discharged below 3.0V per cell (6.0V total for 2S), or permanent chemical degradation occurs. Build a simple 2-re...
- **Connections (3 wire paths):**
  * `Battery (+) 7.4V - 8.4V` &rarr; `Resistor R1 (10kΩ 1%)` (High-side voltage divider leg)
  * `R1 / R2 Midpoint` &rarr; `Arduino Analog Pin A0` (Safe 0-5V input: V_out = V_bat * (10k / 20k))
  * `Resistor R2 (10kΩ 1%)` &rarr; `Common Ground (GND)` (Low-side voltage divider leg)
- **Image Generator Prompt:**
```text
Professional technical electronics schematic wiring diagram, Fritzing and Cirkit Designer CAD style, benchtop view for Step 6: 'Battery Voltage Health Monitor Sketch'. Hardware setup for Robotics Electronics 101: Brains, Drivers, Batteries & Grounding: Arduino Uno microcontroller, All Drivers (Comparison) motor driver stage, power rails, and associated sensors/actuators. Wiring details: Battery (+) 7.4V - 8.4V to Resistor R1 (10kΩ 1%) (#ef4444); R1 / R2 Midpoint to Arduino Analog Pin A0 (#06b6d4); Resistor R2 (10kΩ 1%) to Common Ground (GND) (#64748b). Neat orthogonal color-coded jumper wires with 90-degree Manhattan routing. Dark slate blueprint background with subtle engineering grid, sharp component pinout labels, clean technical STEM education illustration, 8k resolution --ar 16:9 --style raw
```

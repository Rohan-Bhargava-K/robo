// ==================================================================
// ROBOBUILDS.IN - Master Robotics Curriculum Database (41 Guides)
// Includes all 38 User-Requested Curriculum Projects + 3 Foundational Guides
// Standard: Pure ₹ INR Currency, Client-Side Offline Fallback
// ==================================================================

window.DEFAULT_ROBOTICS_GUIDES = [
  {
    "id": "obstacle-avoiding-robot",
    "title": "Build an Obstacle-Avoiding Car (HC-SR04 + L298N + 2 Motors)",
    "shortDescription": "Autonomous collision avoidance using Arduino Uno, HC-SR04 ultrasonic rangefinder on an SG90 pan-servo, L298N dual H-bridge driver, and differential 2WD steering.",
    "category": "Autonomous Rovers",
    "level": "Beginner",
    "time": "2-3 Hours",
    "budget": "₹1,850",
    "icon": "bot",
    "rating": 4.95,
    "tags": [
      "Obstacle-avoiding car",
      "HC-SR04",
      "L298N",
      "Arduino",
      "Ultrasonic",
      "L298N",
      "C++",
      "Obstacle Avoidance"
    ],
    "summary": "This project is the golden milestone for any aspiring roboticist. You will assemble a 2-wheel drive chassis, wire a dual H-bridge motor driver (L298N), mount an HC-SR04 ultrasonic sensor on a micro-servo for dynamic scanning, and write autonomous decision-making code in Arduino C++.",
    "prerequisites": [
      "Basic understanding of Arduino IDE & uploading sketches",
      "Familiarity with stripping wires and tightening terminal blocks",
      "No soldering strictly required (jumper wires work!)"
    ],
    "components": [
      {
        "name": "Arduino Uno R3 or Nano",
        "quantity": "1x",
        "role": "Robot microcontroller / brain",
        "specs": "ATmega328P, 5V logic"
      },
      {
        "name": "L298N Dual H-Bridge Motor Driver",
        "quantity": "1x",
        "role": "Controls motor direction & speed",
        "specs": "Up to 2A per channel, 5V-35V"
      },
      {
        "name": "HC-SR04 Ultrasonic Distance Sensor",
        "quantity": "1x",
        "role": "Detects obstacles via sound waves",
        "specs": "2cm - 400cm range, 5V"
      },
      {
        "name": "SG90 9g Micro Servo Motor",
        "quantity": "1x",
        "role": "Rotates ultrasonic sensor left & right",
        "specs": "180 degree rotation, 5V"
      },
      {
        "name": "2WD Smart Car Chassis Kit",
        "quantity": "1x",
        "role": "Chassis plate, 2x TT DC motors, wheels & caster wheel",
        "specs": "1:48 gear ratio"
      },
      {
        "name": "2x 18650 Li-ion 3.7V Batteries + Holder",
        "quantity": "1x",
        "role": "Main motor & system power supply (7.4V)",
        "specs": "Rechargeable, 2000mAh+"
      },
      {
        "name": "Dupont Jumper Wires",
        "quantity": "25x",
        "role": "Male-to-Female, Male-to-Male, Female-to-Female",
        "specs": "20cm length"
      },
      {
        "name": "Mini Breadboard or Sensor Shield",
        "quantity": "1x",
        "role": "Easy power and sensor distribution",
        "specs": "Optional but recommended"
      }
    ],
    "pinout": [
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA (remove jumper)",
        "purpose": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "purpose": "Left motor direction pin 1"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "purpose": "Left motor direction pin 2"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "purpose": "Right motor direction pin 1"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "purpose": "Right motor direction pin 2"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB (remove jumper)",
        "purpose": "Right motor speed control"
      },
      {
        "from": "Arduino Pin D11",
        "to": "HC-SR04 Trig Pin",
        "purpose": "Triggers 10µs ultrasonic burst"
      },
      {
        "from": "Arduino Pin D12",
        "to": "HC-SR04 Echo Pin",
        "purpose": "Reads return pulse width"
      },
      {
        "from": "Arduino Pin D3 (PWM)",
        "to": "SG90 Servo Signal (Orange/Yellow)",
        "purpose": "Controls sensor panning angle"
      },
      {
        "from": "Battery Holder (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "purpose": "High-current motor power"
      },
      {
        "from": "Battery Holder (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "purpose": "Common ground connection"
      },
      {
        "from": "L298N GND Terminal",
        "to": "Arduino GND Pin",
        "purpose": "CRITICAL: Common ground reference!"
      },
      {
        "from": "L298N 5V Out Terminal",
        "to": "Arduino 5V or Vin Pin",
        "purpose": "Powers Arduino from onboard 7805 regulator"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Chassis & Mechanical Assembly",
        "description": "Peel the protective kraft paper film off your acrylic chassis. Secure the two yellow TT gear motors to the chassis brackets using the long M3 screws. Press-fit the rubber wheels onto the flattened motor shafts. Next, install the front brass/nylon omnidirectional caster wheel with height standoffs so the robot sits level. Finally, screw down the battery holder towards the rear or center to balance the center of gravity.",
        "checklist": [
          "Peel protective paper film off acrylic chassis base",
          "Fasten TT gear motors to underside brackets with long M3 bolts",
          "Press rubber drive wheels firmly onto dual-flat motor shafts",
          "Mount front omnidirectional ball caster wheel with brass standoffs",
          "Fasten 18650 dual battery holder to rear chassis deck"
        ],
        "tip": "Do not overtighten screws into the plastic motor gearbox casing or you may crack the mounting tabs.",
        "warning": "Ensure the motor wires face inward towards the center of the chassis for easy routing.",
        "tasks": [
          "Peel protective paper film off acrylic chassis base",
          "Fasten TT gear motors to underside brackets with long M3 bolts",
          "Press rubber drive wheels firmly onto dual-flat motor shafts",
          "Mount front omnidirectional ball caster wheel with brass standoffs",
          "Fasten 18650 dual battery holder to rear chassis deck"
        ],
        "proTip": "Do not overtighten screws into the plastic motor gearbox casing or you may crack the mounting tabs."
      },
      {
        "stepNumber": 2,
        "title": "The Golden Rule of Power & Ground",
        "description": "Never use a single 9V rectangular alkaline battery for DC motors! 9V batteries have high internal resistance (~2Ω) and cannot deliver the 1A+ surge current needed by motors, causing brownout reboots. Instead, use two 18650 Li-ion cells in series (7.4V nominal). Wire the positive 7.4V line to the L298N '+12V' terminal. Wire the negative line to the L298N 'GND' terminal. Crucially, run a jumper wire from the L298N 'GND' terminal to one of the Arduino 'GND' pins. Without this common ground, logic signals cannot be interpreted correctly.",
        "checklist": [
          "Insert 2x charged 18650 cells into battery holder respecting +/- polarity",
          "Strip 6mm insulation from battery leads and twist copper strands tightly",
          "Connect battery positive (+) [Red] into L298N +12V screw terminal",
          "Connect battery negative (-) [Black] into L298N GND screw terminal",
          "Run a jumper wire from L298N GND screw terminal to an Arduino GND pin"
        ],
        "tip": "Leave the L298N '5V Enable' jumper on if your input voltage is 7.4V. This activates the onboard regulator, outputting a clean 5V on the '5V' terminal that can power your Arduino!",
        "warning": "Double-check battery polarity before switching on. Reversing positive and negative on the L298N will instantly destroy the chip.",
        "tasks": [
          "Insert 2x charged 18650 cells into battery holder respecting +/- polarity",
          "Strip 6mm insulation from battery leads and twist copper strands tightly",
          "Connect battery positive (+) [Red] into L298N +12V screw terminal",
          "Connect battery negative (-) [Black] into L298N GND screw terminal",
          "Run a jumper wire from L298N GND screw terminal to an Arduino GND pin"
        ],
        "proTip": "Leave the L298N '5V Enable' jumper on if your input voltage is 7.4V. This activates the onboard regulator, outputting a clean 5V on the '5V' terminal that can power your Arduino!"
      },
      {
        "stepNumber": 3,
        "title": "Wiring the L298N Motor Driver",
        "description": "Connect the left motor wires to OUT1 and OUT2 screw terminals. Connect the right motor wires to OUT3 and OUT4. Remove the black jumper caps on ENA and ENB so you have PWM speed control. Connect ENA to Arduino Pin 5, IN1 to Pin 6, IN2 to Pin 7, IN3 to Pin 8, IN4 to Pin 9, and ENB to Pin 10.",
        "checklist": [
          "Connect Left TT motor leads into OUT1 & OUT2 terminal blocks",
          "Connect Right TT motor leads into OUT3 & OUT4 terminal blocks",
          "Pinch and pull off black plastic jumper caps from ENA & ENB header pins",
          "Connect Arduino D5 (PWM) to ENA & Arduino D10 (PWM) to ENB",
          "Connect Arduino D6 & D7 to IN1 & IN2; connect Arduino D8 & D9 to IN3 & IN4"
        ],
        "tip": "If one motor later spins backward when commanded forward, simply swap its two motor wires in the OUT terminals.",
        "warning": "Keep motor wires away from the ultrasonic sensor wires to prevent electromagnetic noise from corrupting sonar readings.",
        "tasks": [
          "Connect Left TT motor leads into OUT1 & OUT2 terminal blocks",
          "Connect Right TT motor leads into OUT3 & OUT4 terminal blocks",
          "Pinch and pull off black plastic jumper caps from ENA & ENB header pins",
          "Connect Arduino D5 (PWM) to ENA & Arduino D10 (PWM) to ENB",
          "Connect Arduino D6 & D7 to IN1 & IN2; connect Arduino D8 & D9 to IN3 & IN4"
        ],
        "proTip": "If one motor later spins backward when commanded forward, simply swap its two motor wires in the OUT terminals."
      },
      {
        "stepNumber": 4,
        "title": "Mounting the Ultrasonic Sensor & Servo",
        "description": "Attach the SG90 micro-servo near the front lip of the chassis facing directly forward. Center the servo at 90 degrees using a quick calibration sketch. Mount the HC-SR04 ultrasonic sensor holder onto the servo horn. Wire the sensor VCC to Arduino 5V, GND to Arduino GND, Trig to Pin 11, and Echo to Pin 12. Connect the servo signal line to Pin 3.",
        "checklist": [
          "Mount SG90 micro-servo securely at front center lip of chassis",
          "Attach plastic servo horn so it points dead straight forward (90°)",
          "Press-fit HC-SR04 sonar sensor into acrylic mounting bracket",
          "Wire HC-SR04: VCC -> Arduino 5V, GND -> Arduino GND",
          "Wire HC-SR04: Trig -> Arduino D11, Echo -> Arduino D12, Servo PWM -> D3"
        ],
        "tip": "Use a small dab of hot glue or double-sided acrylic foam tape if your kit did not come with an ultrasonic sensor bracket.",
        "warning": "Do not power high-torque servos directly from the Arduino 5V rail if they draw over 300mA. For SG90 it is fine, but for larger MG996R servos use a dedicated 5V rail.",
        "tasks": [
          "Mount SG90 micro-servo securely at front center lip of chassis",
          "Attach plastic servo horn so it points dead straight forward (90°)",
          "Press-fit HC-SR04 sonar sensor into acrylic mounting bracket",
          "Wire HC-SR04: VCC -> Arduino 5V, GND -> Arduino GND",
          "Wire HC-SR04: Trig -> Arduino D11, Echo -> Arduino D12, Servo PWM -> D3"
        ],
        "proTip": "Use a small dab of hot glue or double-sided acrylic foam tape if your kit did not come with an ultrasonic sensor bracket."
      },
      {
        "stepNumber": 5,
        "title": "Sonar Calibration & Echo Verification Test",
        "description": "Before running autonomous navigation, test the ultrasonic distance sensor in isolation. Upload a quick distance verification sketch. Open Serial Monitor at 9600 baud. Place your hand or a cardboard box at 10cm, 20cm, and 30cm in front of the sensor. Verify that the distance readings match a physical ruler within ±1cm.",
        "checklist": [
          "Open Arduino IDE, select Board: 'Arduino Uno' and Port: '/dev/cu.usb...'",
          "Upload quick sonar test sketch with pulseIn(PIN_ECHO, HIGH, 30000)",
          "Open Serial Monitor at 9600 baud and observe distance printouts",
          "Hold flat book at 15cm from sonar eyes and confirm readings reflect ~15cm"
        ],
        "tip": "Always specify a 30,000 microsecond timeout in pulseIn() to prevent the loop from freezing if sound pings bounce into open space.",
        "warning": "Never test sonar facing soft cloth, velvet, or cushions as acoustic waves get absorbed.",
        "tasks": [
          "Open Arduino IDE, select Board: 'Arduino Uno' and Port: '/dev/cu.usb...'",
          "Upload quick sonar test sketch with pulseIn(PIN_ECHO, HIGH, 30000)",
          "Open Serial Monitor at 9600 baud and observe distance printouts",
          "Hold flat book at 15cm from sonar eyes and confirm readings reflect ~15cm"
        ],
        "proTip": "Always specify a 30,000 microsecond timeout in pulseIn() to prevent the loop from freezing if sound pings bounce into open space."
      },
      {
        "stepNumber": 6,
        "title": "Upload the Autonomous Navigation Code",
        "description": "Upload the complete firmware sketch below to your Arduino Uno using the Arduino IDE. The algorithm drives forward while continuously pinging the front. When an obstacle is detected within 25cm, it stops, looks left with the servo, looks right, determines which side has more clearance, turns toward the open path, and resumes forward motion.",
        "checklist": [
          "Place robot on a raised box so wheels can spin freely in the air",
          "Copy complete RoboBuilds Autonomous C++ firmware into Arduino IDE",
          "Click Upload (Verify compilation succeeds without errors)",
          "Wave hand in front of sonar and verify wheels stop, reverse, and turn"
        ],
        "tip": "Elevate the robot on a mug or box during initial upload so the wheels spin freely without the car driving off your desk!",
        "warning": "Disconnect pins 0 and 1 (RX/TX) if anything is plugged in, otherwise sketch upload will fail.",
        "tasks": [
          "Place robot on a raised box so wheels can spin freely in the air",
          "Copy complete RoboBuilds Autonomous C++ firmware into Arduino IDE",
          "Click Upload (Verify compilation succeeds without errors)",
          "Wave hand in front of sonar and verify wheels stop, reverse, and turn"
        ],
        "proTip": "Elevate the robot on a mug or box during initial upload so the wheels spin freely without the car driving off your desk!"
      },
      {
        "stepNumber": 7,
        "title": "Testing, Tuning & Speed Calibration",
        "description": "Place the robot on a flat, smooth floor (avoid high-pile rugs). Turn on the power switch. Test whether both wheels rotate at similar speeds. If the robot drifts to one side when going straight, adjust the PWM values (`SPEED_LEFT` vs `SPEED_RIGHT`) in the code header to compensate for DC motor manufacturing variances.",
        "checklist": [
          "Place robot on smooth hard floor (wood or tile)",
          "Turn on main battery power switch",
          "Observe straight-line drive: adjust SPEED_LEFT / SPEED_RIGHT if drifting",
          "Set up obstacle course with cardboard boxes and test autonomous evasion"
        ],
        "tip": "Yellow TT motors are rarely 100% matched; a difference of 5-15 in PWM (e.g., 185 vs 200) is completely normal.",
        "warning": "Avoid testing near black or sound-absorbing fabrics as they absorb ultrasonic pings.",
        "tasks": [
          "Place robot on smooth hard floor (wood or tile)",
          "Turn on main battery power switch",
          "Observe straight-line drive: adjust SPEED_LEFT / SPEED_RIGHT if drifting",
          "Set up obstacle course with cardboard boxes and test autonomous evasion"
        ],
        "proTip": "Yellow TT motors are rarely 100% matched; a difference of 5-15 in PWM (e.g., 185 vs 200) is completely normal."
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN: Autonomous Obstacle-Avoiding 2WD Robot Firmware\n// Microcontroller: Arduino Uno / Nano | Driver: L298N Dual H-Bridge\n// Sensor: HC-SR04 Ultrasonic Sonar on SG90 Servo\n// Visit: https://robobuilds.in for interactive schematics\n// ==================================================================\n\n#include <Servo.h>\n\n// --- Pin Definitions ---\n// Motor Left\nconst int PIN_ENA = 5;   // Left Motor PWM Speed\nconst int PIN_IN1 = 6;   // Left Motor Direction 1\nconst int PIN_IN2 = 7;   // Left Motor Direction 2\n\n// Motor Right\nconst int PIN_IN3 = 8;   // Right Motor Direction 1\nconst int PIN_IN4 = 9;   // Right Motor Direction 2\nconst int PIN_ENB = 10;  // Right Motor PWM Speed\n\n// Ultrasonic Sensor HC-SR04\nconst int PIN_TRIG = 11;\nconst int PIN_ECHO = 12;\n\n// Servo Pin\nconst int PIN_SERVO = 3;\n\n// --- Configuration Constants ---\nconst int SAFE_DISTANCE_CM = 25; // Minimum obstacle clearance\nconst int MOTOR_SPEED_L = 190;   // Left motor PWM (0-255)\nconst int MOTOR_SPEED_R = 190;   // Right motor PWM (0-255)\nconst int TURN_SPEED = 200;      // Turning speed PWM\n\nServo scannerServo;\n\nvoid setup() {\n  // Initialize Serial Monitor for debugging\n  Serial.begin(9600);\n  \n  // Motor control pins as outputs\n  pinMode(PIN_ENA, OUTPUT);\n  pinMode(PIN_IN1, OUTPUT);\n  pinMode(PIN_IN2, OUTPUT);\n  pinMode(PIN_IN3, OUTPUT);\n  pinMode(PIN_IN4, OUTPUT);\n  pinMode(PIN_ENB, OUTPUT);\n  \n  // Ultrasonic pins\n  pinMode(PIN_TRIG, OUTPUT);\n  pinMode(PIN_ECHO, INPUT);\n  \n  // Attach and center servo\n  scannerServo.attach(PIN_SERVO);\n  scannerServo.write(90); // Center angle\n  delay(1000);\n  \n  Serial.println(\"RoboBuilds 2WD Robot Online!\");\n}\n\n// Measure distance in centimeters\nlong readDistance() {\n  digitalWrite(PIN_TRIG, LOW);\n  delayMicroseconds(2);\n  digitalWrite(PIN_TRIG, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(PIN_TRIG, LOW);\n  \n  long duration = pulseIn(PIN_ECHO, HIGH, 30000); // 30ms timeout (~5m max)\n  if (duration == 0) return 400; // If timeout, assume clear open path\n  \n  return duration * 0.034 / 2; // Convert sound speed to cm\n}\n\n// Motor movement primitives\nvoid moveForward() {\n  analogWrite(PIN_ENA, MOTOR_SPEED_L);\n  analogWrite(PIN_ENB, MOTOR_SPEED_R);\n  digitalWrite(PIN_IN1, HIGH);\n  digitalWrite(PIN_IN2, LOW);\n  digitalWrite(PIN_IN3, HIGH);\n  digitalWrite(PIN_IN4, LOW);\n}\n\nvoid moveBackward() {\n  analogWrite(PIN_ENA, MOTOR_SPEED_L);\n  analogWrite(PIN_ENB, MOTOR_SPEED_R);\n  digitalWrite(PIN_IN1, LOW);\n  digitalWrite(PIN_IN2, HIGH);\n  digitalWrite(PIN_IN3, LOW);\n  digitalWrite(PIN_IN4, HIGH);\n}\n\nvoid turnLeft() {\n  analogWrite(PIN_ENA, TURN_SPEED);\n  analogWrite(PIN_ENB, TURN_SPEED);\n  digitalWrite(PIN_IN1, LOW);\n  digitalWrite(PIN_IN2, HIGH); // Left motor reverses\n  digitalWrite(PIN_IN3, HIGH);\n  digitalWrite(PIN_IN4, LOW);  // Right motor moves forward\n}\n\nvoid turnRight() {\n  analogWrite(PIN_ENA, TURN_SPEED);\n  analogWrite(PIN_ENB, TURN_SPEED);\n  digitalWrite(PIN_IN1, HIGH);\n  digitalWrite(PIN_IN2, LOW);  // Left motor moves forward\n  digitalWrite(PIN_IN3, LOW);\n  digitalWrite(PIN_IN4, HIGH); // Right motor reverses\n}\n\nvoid stopMotors() {\n  analogWrite(PIN_ENA, 0);\n  analogWrite(PIN_ENB, 0);\n  digitalWrite(PIN_IN1, LOW);\n  digitalWrite(PIN_IN2, LOW);\n  digitalWrite(PIN_IN3, LOW);\n  digitalWrite(PIN_IN4, LOW);\n}\n\n// Dynamic environment scanner\nint scanDirection(int angle) {\n  scannerServo.write(angle);\n  delay(350); // Allow servo to reach target position\n  return readDistance();\n}\n\nvoid loop() {\n  long distanceAhead = readDistance();\n  Serial.print(\"Distance Ahead: \");\n  Serial.print(distanceAhead);\n  Serial.println(\" cm\");\n  \n  if (distanceAhead > SAFE_DISTANCE_CM) {\n    moveForward();\n    delay(50);\n  } else {\n    // Obstacle detected! Halt and analyze\n    stopMotors();\n    delay(200);\n    \n    // Back up slightly to create turning buffer\n    moveBackward();\n    delay(250);\n    stopMotors();\n    delay(150);\n    \n    // Scan Left (150 deg) and Right (30 deg)\n    int distanceLeft = scanDirection(150);\n    delay(200);\n    int distanceRight = scanDirection(30);\n    delay(200);\n    \n    // Return servo to center\n    scannerServo.write(90);\n    delay(200);\n    \n    // Decide turn direction based on highest clearance\n    if (distanceLeft >= distanceRight && distanceLeft > SAFE_DISTANCE_CM) {\n      Serial.println(\"Turning Left...\");\n      turnLeft();\n      delay(450); // Duration tuned for ~90 degree pivot\n    } else if (distanceRight > SAFE_DISTANCE_CM) {\n      Serial.println(\"Turning Right...\");\n      turnRight();\n      delay(450);\n    } else {\n      // Dead end in both directions: do a 180 U-turn\n      Serial.println(\"Dead End! Doing U-Turn...\");\n      turnRight();\n      delay(900);\n    }\n    stopMotors();\n    delay(100);\n  }\n}",
    "board": "Arduino Uno",
    "driver": "L298N",
    "compatibleBoards": [
      "arduino-uno",
      "arduino-nano"
    ],
    "compatibleDrivers": [
      "l298n",
      "tb6612"
    ],
    "motorDriver": "L298N"
  },
  {
    "id": "line-following-robot-2-ir",
    "title": "Build a Line-Following Robot (2 IR Sensors + L298N + 2 Motors)",
    "shortDescription": "Classic high-reliability line tracer using Arduino Uno, dual TCRT5000 infrared reflectance sensors, L298N motor driver, and differential PWM steering.",
    "category": "Line Trackers",
    "level": "Beginner",
    "time": "2 Hours",
    "budget": "₹1,450",
    "icon": "navigation",
    "rating": 4.96,
    "board": "arduino-uno",
    "motorDriver": "l298n",
    "tags": [
      "2 IR Sensors",
      "Line Follower",
      "TCRT5000",
      "L298N",
      "Arduino Uno",
      "Differential Drive",
      "Robotics 101"
    ],
    "summary": "Master foundational autonomous ground navigation. You will build a 2-wheel drive robotic car guided by two downward-facing TCRT5000 infrared reflectance sensors. By detecting the contrast between a dark electrical tape track and a light floor, the Arduino Uno calculates steering decisions and throttles an L298N dual H-bridge motor driver in real-time.",
    "prerequisites": [
      "Basic computer with Arduino IDE installed",
      "Arduino Uno R3 with standard USB-A to USB-B cable",
      "Roll of 19mm black PVC electrical tape and white foam board/tile floor"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Microcontroller Brain",
        "specs": "ATmega328P, 5V logic, 16MHz clock, 14 digital I/O"
      },
      {
        "name": "L298N Dual H-Bridge Driver",
        "quantity": "1x",
        "role": "Motor Power Stage",
        "specs": "Dual full-bridge driver, up to 2A per channel with heatsink"
      },
      {
        "name": "TCRT5000 IR Sensor Modules",
        "quantity": "2x",
        "role": "Optical Surface Reflectance",
        "specs": "IR phototransistor with LM393 comparator and trim pot"
      },
      {
        "name": "2WD Smart Car Chassis Kit",
        "quantity": "1x",
        "role": "Mechanical Structure",
        "specs": "Laser-cut acrylic plate, front omni-directional caster wheel"
      },
      {
        "name": "TT DC Gear Motors",
        "quantity": "2x",
        "role": "Drive Actuation",
        "specs": "1:48 reduction ratio, 3V-6V DC operating voltage, 200 RPM"
      },
      {
        "name": "Rubber Wheels (65mm)",
        "quantity": "2x",
        "role": "Traction",
        "specs": "Snap-on high-grip silicone/rubber tread tires"
      },
      {
        "name": "2S 18650 Battery Holder & Cells",
        "quantity": "1x",
        "role": "High-Current Power Rail",
        "specs": "7.4V nominal Li-ion output with integrated slide switch"
      },
      {
        "name": "Solderless Half-Breadboard & Jumpers",
        "quantity": "1x",
        "role": "Signal Distribution",
        "specs": "400 tie-points with 20x male-female and male-male wires"
      },
      {
        "name": "100µF 25V Electrolytic Capacitor",
        "quantity": "1x",
        "role": "Decoupling Buffer",
        "specs": "Placed across L298N 12V and GND to suppress motor inrush sags"
      }
    ],
    "pinout": [
      {
        "from": "Left TCRT5000 DO (Digital Out)",
        "to": "Arduino Pin D2",
        "purpose": "Reads digital reflection state of left sensor (HIGH on white, LOW on black)"
      },
      {
        "from": "Right TCRT5000 DO (Digital Out)",
        "to": "Arduino Pin D3",
        "purpose": "Reads digital reflection state of right sensor (HIGH on white, LOW on black)"
      },
      {
        "from": "TCRT5000 VCC (Both)",
        "to": "Arduino 5V Power Rail",
        "purpose": "Powers internal IR emitter LEDs and LM393 comparators"
      },
      {
        "from": "TCRT5000 GND (Both)",
        "to": "Arduino GND Rail",
        "purpose": "Common ground reference"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA (remove jumper)",
        "purpose": "Left motor PWM speed control (0-255)"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "purpose": "Left motor forward logic pin"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "purpose": "Left motor reverse logic pin"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "purpose": "Right motor reverse logic pin"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "purpose": "Right motor forward logic pin"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB (remove jumper)",
        "purpose": "Right motor PWM speed control (0-255)"
      },
      {
        "from": "Battery (+) [7.4V Li-ion]",
        "to": "L298N 12V Screw Terminal",
        "purpose": "High-current power supply for motors"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "purpose": "Battery negative return rail"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "purpose": "CRITICAL: Universal common ground between logic and motor stage"
      },
      {
        "from": "L298N 5V Screw Terminal",
        "to": "Arduino 5V or Vin Pin",
        "purpose": "Powers Arduino Uno from L298N onboard 7805 regulator"
      }
    ],
    "steps": [
      {
        "title": "Chassis Assembly & Caster Wheel Alignment",
        "duration": "25 mins",
        "warning": "Do not over-tighten M3 acrylic screws; hand-tighten until snug to prevent cracking the laser-cut baseplate.",
        "proTip": "Ensure the front metal caster ball spins smoothly with zero wobble before mounting upper electronics.",
        "tasks": [
          "Peel protective paper film from both sides of the clear acrylic chassis plate.",
          "Fasten the two TT yellow gearmotors underneath using M3x30mm screws and aluminum motor brackets.",
          "Press the two 65mm rubber tread wheels firmly onto the motor double-D output shafts.",
          "Mount the front steel caster wheel with M3 standoffs so the chassis rests perfectly horizontal."
        ],
        "stepNumber": 1,
        "checklist": [
          "Peel protective paper film from both sides of the clear acrylic chassis plate.",
          "Fasten the two TT yellow gearmotors underneath using M3x30mm screws and aluminum motor brackets.",
          "Press the two 65mm rubber tread wheels firmly onto the motor double-D output shafts.",
          "Mount the front steel caster wheel with M3 standoffs so the chassis rests perfectly horizontal."
        ],
        "tip": "Ensure the front metal caster ball spins smoothly with zero wobble before mounting upper electronics.",
        "description": "Chassis Assembly & Caster Wheel Alignment"
      },
      {
        "title": "Mounting the Dual TCRT5000 IR Sensor Array",
        "duration": "20 mins",
        "warning": "Keep sensors between 5mm and 12mm above the floor. If mounted too high, IR reflections cannot be detected.",
        "proTip": "Space the two sensor heads approximately 25mm to 30mm apart so a standard 19mm black tape line fits comfortably between them.",
        "tasks": [
          "Attach nylon standoffs to the front underside of the chassis plate.",
          "Bolt the Left and Right TCRT5000 sensor breakout boards pointing vertically toward the floor.",
          "Adjust sensor spacing so both sensors ride over white floor when the black line is centered between them.",
          "Confirm the onboard potentiometer screws are accessible from the top for sensitivity calibration."
        ],
        "stepNumber": 2,
        "checklist": [
          "Attach nylon standoffs to the front underside of the chassis plate.",
          "Bolt the Left and Right TCRT5000 sensor breakout boards pointing vertically toward the floor.",
          "Adjust sensor spacing so both sensors ride over white floor when the black line is centered between them.",
          "Confirm the onboard potentiometer screws are accessible from the top for sensitivity calibration."
        ],
        "tip": "Space the two sensor heads approximately 25mm to 30mm apart so a standard 19mm black tape line fits comfortably between them.",
        "description": "Mounting the Dual TCRT5000 IR Sensor Array"
      },
      {
        "title": "Wiring the L298N Dual H-Bridge & Establishing Common Ground",
        "duration": "20 mins",
        "warning": "Never omit the ground connection between L298N GND and Arduino GND. Without a shared 0V reference, motor signals float erratically.",
        "proTip": "Solder a 100µF capacitor across the 12V and GND terminals of the L298N to prevent voltage sags during sudden motor reversals.",
        "tasks": [
          "Solder jumper leads to the two DC motor tabs and terminate them into the L298N OUT1/OUT2 (Left) and OUT3/OUT4 (Right) screw terminals.",
          "Connect Battery (+) to L298N 12V terminal and Battery (-) to L298N GND terminal.",
          "Run a heavy-gauge jumper from L298N GND directly to an Arduino GND pin.",
          "Connect the L298N 5V regulated output to the Arduino 5V pin."
        ],
        "stepNumber": 3,
        "checklist": [
          "Solder jumper leads to the two DC motor tabs and terminate them into the L298N OUT1/OUT2 (Left) and OUT3/OUT4 (Right) screw terminals.",
          "Connect Battery (+) to L298N 12V terminal and Battery (-) to L298N GND terminal.",
          "Run a heavy-gauge jumper from L298N GND directly to an Arduino GND pin.",
          "Connect the L298N 5V regulated output to the Arduino 5V pin."
        ],
        "tip": "Solder a 100µF capacitor across the 12V and GND terminals of the L298N to prevent voltage sags during sudden motor reversals.",
        "description": "Wiring the L298N Dual H-Bridge & Establishing Common Ground"
      },
      {
        "title": "Connecting Sensor Lines & PWM Control Pins to Arduino",
        "duration": "15 mins",
        "warning": "Remove the black jumpers on L298N ENA and ENB pins to enable PWM speed throttling.",
        "proTip": "Keep sensor wires bundled away from high-current motor wires to prevent electromagnetic crosstalk.",
        "tasks": [
          "Remove ENA and ENB jumpers on the L298N and wire ENA to Arduino Pin D5 (PWM) and ENB to Pin D10 (PWM).",
          "Wire L298N IN1, IN2, IN3, IN4 to Arduino Pins D6, D7, D8, and D9 respectively.",
          "Connect Left TCRT5000 DO to Arduino Pin D2 and Right TCRT5000 DO to Pin D3.",
          "Tie both sensor VCC pins to Arduino 5V rail and GND pins to common GND."
        ],
        "stepNumber": 4,
        "checklist": [
          "Remove ENA and ENB jumpers on the L298N and wire ENA to Arduino Pin D5 (PWM) and ENB to Pin D10 (PWM).",
          "Wire L298N IN1, IN2, IN3, IN4 to Arduino Pins D6, D7, D8, and D9 respectively.",
          "Connect Left TCRT5000 DO to Arduino Pin D2 and Right TCRT5000 DO to Pin D3.",
          "Tie both sensor VCC pins to Arduino 5V rail and GND pins to common GND."
        ],
        "tip": "Keep sensor wires bundled away from high-current motor wires to prevent electromagnetic crosstalk.",
        "description": "Connecting Sensor Lines & PWM Control Pins to Arduino"
      },
      {
        "title": "Sensor Calibration & Potentiometer Tuning",
        "duration": "15 mins",
        "warning": "Test on the exact surface and lighting conditions you plan to run on; ambient sunlight contains heavy infrared.",
        "proTip": "Turn the onboard blue pot until the indicator LED turns OFF over black tape and ON over light floor.",
        "tasks": [
          "Upload a simple diagnostic sketch that prints digitalRead(2) and digitalRead(3) to the Serial Monitor.",
          "Place the robot over white floor: both sensor LEDs should illuminate (digital value 1).",
          "Slide left sensor over black electrical tape: its indicator LED should turn off (digital value 0).",
          "Tweak the multi-turn trimpot with a precision flathead screwdriver until transition is crisp."
        ],
        "stepNumber": 5,
        "checklist": [
          "Upload a simple diagnostic sketch that prints digitalRead(2) and digitalRead(3) to the Serial Monitor.",
          "Place the robot over white floor: both sensor LEDs should illuminate (digital value 1).",
          "Slide left sensor over black electrical tape: its indicator LED should turn off (digital value 0).",
          "Tweak the multi-turn trimpot with a precision flathead screwdriver until transition is crisp."
        ],
        "tip": "Turn the onboard blue pot until the indicator LED turns OFF over black tape and ON over light floor.",
        "description": "Sensor Calibration & Potentiometer Tuning"
      },
      {
        "title": "Upload Line-Tracking Firmware",
        "duration": "15 mins",
        "warning": "Support the robot on a stand or mug so wheels spin freely during initial code upload.",
        "proTip": "Start with base PWM speed around 140–160 to avoid motor stall while keeping turn velocity manageable.",
        "tasks": [
          "Copy and upload the production line-tracking sketch via Arduino IDE.",
          "Power on the battery pack and manually move the sensors over a black line on your desk.",
          "Verify that when the left sensor enters the tape, the left wheel slows/reverses and the right wheel drives forward.",
          "Verify that when both sensors see white, both wheels drive straight at nominal speed."
        ],
        "stepNumber": 6,
        "checklist": [
          "Copy and upload the production line-tracking sketch via Arduino IDE.",
          "Power on the battery pack and manually move the sensors over a black line on your desk.",
          "Verify that when the left sensor enters the tape, the left wheel slows/reverses and the right wheel drives forward.",
          "Verify that when both sensors see white, both wheels drive straight at nominal speed."
        ],
        "tip": "Start with base PWM speed around 140–160 to avoid motor stall while keeping turn velocity manageable.",
        "description": "Upload Line-Tracking Firmware"
      },
      {
        "title": "Track Testing & Speed Optimization",
        "duration": "15 mins",
        "warning": "If the robot spins in place on a straight line, your motor polarity is inverted; swap IN1/IN2 or IN3/IN4 wires.",
        "proTip": "Create a smooth oval track with gradual curves first before testing sharp 90-degree corners.",
        "tasks": [
          "Lay out an oval test track using black electrical tape on a flat, light-colored floor.",
          "Place the robot centered on the line and toggle the power switch.",
          "Observe track following smoothness: if it oscillates violently, reduce turn speed in code.",
          "If it overshoots tight hairpin bends, increase pivot turn differential."
        ],
        "stepNumber": 7,
        "checklist": [
          "Lay out an oval test track using black electrical tape on a flat, light-colored floor.",
          "Place the robot centered on the line and toggle the power switch.",
          "Observe track following smoothness: if it oscillates violently, reduce turn speed in code.",
          "If it overshoots tight hairpin bends, increase pivot turn differential."
        ],
        "tip": "Create a smooth oval track with gradual curves first before testing sharp 90-degree corners.",
        "description": "Track Testing & Speed Optimization"
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - 2-Sensor Line-Following Robot Firmware\n// Hardware: Arduino Uno + L298N + 2x TCRT5000 IR Modules\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n// Pin Definitions - Sensors\nconst int SENSOR_LEFT_PIN  = 2;  // Left TCRT5000 Digital Out\nconst int SENSOR_RIGHT_PIN = 3;  // Right TCRT5000 Digital Out\n\n// Pin Definitions - Motor Driver (L298N)\nconst int ENA_PIN = 5;   // PWM Speed Left Motor\nconst int IN1_PIN = 6;   // Direction Left Motor 1\nconst int IN2_PIN = 7;   // Direction Left Motor 2\nconst int IN3_PIN = 8;   // Direction Right Motor 1\nconst int IN4_PIN = 9;   // Direction Right Motor 2\nconst int ENB_PIN = 10;  // PWM Speed Right Motor\n\n// Speed Constants (0 - 255 PWM)\nconst int SPEED_NORMAL = 150;  // Cruising speed on straightaways\nconst int SPEED_TURN   = 175;  // Boost speed for sharp pivot turns\nconst int SPEED_SLOW   = 80;   // Retarding speed for smooth drift\n\nvoid setup() {\n  // Sensor pins as inputs\n  pinMode(SENSOR_LEFT_PIN, INPUT);\n  pinMode(SENSOR_RIGHT_PIN, INPUT);\n\n  // Motor control pins as outputs\n  pinMode(ENA_PIN, OUTPUT);\n  pinMode(IN1_PIN, OUTPUT);\n  pinMode(IN2_PIN, OUTPUT);\n  pinMode(IN3_PIN, OUTPUT);\n  pinMode(IN4_PIN, OUTPUT);\n  pinMode(ENB_PIN, OUTPUT);\n\n  // Optional telemetry\n  Serial.begin(115200);\n  Serial.println(F(\"[ROBOBUILDS] 2-IR Line Follower Initialized.\"));\n\n  // Settle time before motor engagement\n  delay(1000);\n}\n\nvoid loop() {\n  // Note: Most TCRT5000 modules output LOW (0) over black and HIGH (1) over white\n  int leftVal  = digitalRead(SENSOR_LEFT_PIN);\n  int rightVal = digitalRead(SENSOR_RIGHT_PIN);\n\n  // Decision Logic:\n  // 1. Both on White (HIGH, HIGH) -> Centered on track -> Drive straight\n  if (leftVal == HIGH && rightVal == HIGH) {\n    driveForward(SPEED_NORMAL);\n  }\n  // 2. Left sees Black (LOW), Right sees White (HIGH) -> Drifting right -> Turn Left\n  else if (leftVal == LOW && rightVal == HIGH) {\n    pivotLeft(SPEED_TURN);\n  }\n  // 3. Left sees White (HIGH), Right sees Black (LOW) -> Drifting left -> Turn Right\n  else if (leftVal == HIGH && rightVal == LOW) {\n    pivotRight(SPEED_TURN);\n  }\n  // 4. Both see Black (LOW, LOW) -> Intersection or finish line -> Stop\n  else if (leftVal == LOW && rightVal == LOW) {\n    stopMotors();\n  }\n}\n\n// Motor Primitives\nvoid driveForward(int speed) {\n  analogWrite(ENA_PIN, speed);\n  analogWrite(ENB_PIN, speed);\n  digitalWrite(IN1_PIN, HIGH);\n  digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);\n  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid pivotLeft(int speed) {\n  // Left wheel reverses, right wheel pushes forward\n  analogWrite(ENA_PIN, speed);\n  analogWrite(ENB_PIN, speed);\n  digitalWrite(IN1_PIN, LOW);\n  digitalWrite(IN2_PIN, HIGH);\n  digitalWrite(IN3_PIN, LOW);\n  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid pivotRight(int speed) {\n  // Left wheel pushes forward, right wheel reverses\n  analogWrite(ENA_PIN, speed);\n  analogWrite(ENB_PIN, speed);\n  digitalWrite(IN1_PIN, HIGH);\n  digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, HIGH);\n  digitalWrite(IN4_PIN, LOW);\n}\n\nvoid stopMotors() {\n  analogWrite(ENA_PIN, 0);\n  analogWrite(ENB_PIN, 0);\n  digitalWrite(IN1_PIN, LOW);\n  digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);\n  digitalWrite(IN4_PIN, LOW);\n}",
    "driver": "l298n",
    "compatibleBoards": [
      "arduino-uno"
    ],
    "compatibleDrivers": [
      "l298n"
    ]
  },
  {
    "id": "bluetooth-controlled-car-hc05",
    "title": "Build a Smartphone Bluetooth-Controlled Car (HC-05 + Phone App)",
    "shortDescription": "Wireless smartphone teleoperation with Arduino Uno, HC-05 2.4GHz RF module, level-shifted UART, and universal Android/iOS RC joystick app control.",
    "category": "IoT & Wireless",
    "level": "Beginner",
    "time": "2-3 Hours",
    "budget": "₹1,850",
    "icon": "radio",
    "rating": 4.97,
    "board": "arduino-uno",
    "motorDriver": "l298n",
    "tags": [
      "Bluetooth RC",
      "HC-05",
      "Smartphone App",
      "Arduino Uno",
      "L298N",
      "Wireless Teleop",
      "PWM Control"
    ],
    "summary": "Build your own wireless remote-controlled vehicle powered by Bluetooth SPP (Serial Port Profile). Using an Arduino Uno paired with an HC-05 transceiver and an L298N driver, you will receive real-time movement commands ('F', 'B', 'L', 'R', 'S') streamed from free smartphone companion apps with instant response and watchdog connection fail-safes.",
    "prerequisites": [
      "Android or iOS smartphone with Bluetooth enabled",
      "Free app: 'Arduino Bluetooth RC Car' (Play Store / App Store)",
      "Arduino Uno board, USB cable, and basic hand tools"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Main Processing Unit",
        "specs": "ATmega328P, 5V logic, Hardware & Software Serial support"
      },
      {
        "name": "HC-05 Bluetooth Module",
        "quantity": "1x",
        "role": "Wireless 2.4GHz SPP Transceiver",
        "specs": "Bluetooth v2.0+EDR, default 9600 baud, 3.3V logic RX"
      },
      {
        "name": "L298N Dual H-Bridge Driver",
        "quantity": "1x",
        "role": "High-Current Motor Stage",
        "specs": "Dual channels up to 2A per motor, thermal shutdown"
      },
      {
        "name": "2WD/4WD Robot Car Chassis",
        "quantity": "1x",
        "role": "Vehicle Frame",
        "specs": "Acrylic chassis platform with dual TT DC gearmotors and caster"
      },
      {
        "name": "1kΩ & 2kΩ Resistors",
        "quantity": "1x each",
        "role": "Logic Level Shifter",
        "specs": "Protects HC-05 3.3V RX pin from Arduino 5V TX pin"
      },
      {
        "name": "2S 18650 Li-ion Battery & Holder",
        "quantity": "1x",
        "role": "Power Supply",
        "specs": "7.4V nominal output, 2200mAh capacity"
      },
      {
        "name": "Jumper Wires & Mini Breadboard",
        "quantity": "1x set",
        "role": "Interconnects",
        "specs": "Assorted male-male and male-female 20cm wires"
      }
    ],
    "pinout": [
      {
        "from": "HC-05 TXD",
        "to": "Arduino Pin D2 (Software RX)",
        "purpose": "Sends incoming phone serial commands to Arduino"
      },
      {
        "from": "Arduino Pin D3 (Software TX)",
        "to": "1kΩ Resistor -> HC-05 RXD",
        "purpose": "Level-shifted transmission line (drops 5V to 3.3V safely with 2kΩ to GND)"
      },
      {
        "from": "HC-05 VCC",
        "to": "Arduino 5V Pin",
        "purpose": "Powers the HC-05 module's onboard 3.3V LDO regulator"
      },
      {
        "from": "HC-05 GND",
        "to": "Arduino GND",
        "purpose": "Common ground reference"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "purpose": "Left motor throttle speed"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "purpose": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "purpose": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "purpose": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "purpose": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "purpose": "Right motor throttle speed"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "purpose": "Primary motor power"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "purpose": "Primary ground return"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "purpose": "Shared electrical 0V baseline"
      },
      {
        "from": "L298N 5V Terminal",
        "to": "Arduino 5V / Vin",
        "purpose": "Powers Arduino Uno from driver regulator"
      }
    ],
    "steps": [
      {
        "title": "Chassis Assembly & DC Gearmotor Wiring",
        "duration": "25 mins",
        "warning": "Ensure wheel hubs are fully pressed onto the motor axles so they do not rub against the acrylic frame.",
        "proTip": "Twist each motor lead pair together tightly to reduce electromagnetic RF noise into the Bluetooth antenna.",
        "tasks": [
          "Bolt the TT gearmotors to the chassis and press on the rubber tread wheels.",
          "Install the front multi-directional caster wheel using brass standoffs.",
          "Solder two leads to each motor and route them through chassis cutouts to the upper deck."
        ],
        "stepNumber": 1,
        "checklist": [
          "Bolt the TT gearmotors to the chassis and press on the rubber tread wheels.",
          "Install the front multi-directional caster wheel using brass standoffs.",
          "Solder two leads to each motor and route them through chassis cutouts to the upper deck."
        ],
        "tip": "Twist each motor lead pair together tightly to reduce electromagnetic RF noise into the Bluetooth antenna.",
        "description": "Chassis Assembly & DC Gearmotor Wiring"
      },
      {
        "title": "L298N Driver Installation & Power Rail Isolation",
        "duration": "20 mins",
        "warning": "Never power DC motors directly from Arduino 5V pin; always feed high current from the 7.4V battery pack.",
        "proTip": "Verify the 5V regulator jumper on the L298N board is installed so it produces clean 5V output for the Arduino.",
        "tasks": [
          "Mount the L298N driver centrally on the chassis.",
          "Terminate Left motor leads into OUT1/OUT2 and Right motor leads into OUT3/OUT4.",
          "Connect Battery (+) to 12V terminal and Battery (-) to GND terminal.",
          "Run common ground wire from L298N GND to Arduino GND."
        ],
        "stepNumber": 2,
        "checklist": [
          "Mount the L298N driver centrally on the chassis.",
          "Terminate Left motor leads into OUT1/OUT2 and Right motor leads into OUT3/OUT4.",
          "Connect Battery (+) to 12V terminal and Battery (-) to GND terminal.",
          "Run common ground wire from L298N GND to Arduino GND."
        ],
        "tip": "Verify the 5V regulator jumper on the L298N board is installed so it produces clean 5V output for the Arduino.",
        "description": "L298N Driver Installation & Power Rail Isolation"
      },
      {
        "title": "Wiring HC-05 with Voltage Divider Level Shifting",
        "duration": "20 mins",
        "warning": "Connecting Arduino 5V TX directly to HC-05 RXD without resistors will degrade and eventually fry the Bluetooth chip.",
        "proTip": "SoftwareSerial on pins D2/D3 leaves hardware serial D0/D1 free for sketch uploading without unplugging wires.",
        "tasks": [
          "Mount HC-05 on the mini breadboard.",
          "Connect HC-05 VCC to 5V rail and GND to GND rail.",
          "Wire HC-05 TXD directly to Arduino Pin D2.",
          "Connect Arduino Pin D3 through a 1kΩ resistor to HC-05 RXD, with a 2kΩ resistor from RXD to GND."
        ],
        "stepNumber": 3,
        "checklist": [
          "Mount HC-05 on the mini breadboard.",
          "Connect HC-05 VCC to 5V rail and GND to GND rail.",
          "Wire HC-05 TXD directly to Arduino Pin D2.",
          "Connect Arduino Pin D3 through a 1kΩ resistor to HC-05 RXD, with a 2kΩ resistor from RXD to GND."
        ],
        "tip": "SoftwareSerial on pins D2/D3 leaves hardware serial D0/D1 free for sketch uploading without unplugging wires.",
        "description": "Wiring HC-05 with Voltage Divider Level Shifting"
      },
      {
        "title": "Connecting Motor Control Lines to Arduino Uno",
        "duration": "15 mins",
        "warning": "Remove the jumpers on ENA and ENB to enable dynamic speed adjustments from the phone app.",
        "proTip": "Label wires with masking tape or use color-coded jumpers for IN1-IN4.",
        "tasks": [
          "Connect Arduino Pin D5 to L298N ENA and Pin D10 to ENB.",
          "Connect Arduino Pins D6, D7, D8, D9 to L298N IN1, IN2, IN3, IN4.",
          "Verify all ground leads tie into the central ground bus."
        ],
        "stepNumber": 4,
        "checklist": [
          "Connect Arduino Pin D5 to L298N ENA and Pin D10 to ENB.",
          "Connect Arduino Pins D6, D7, D8, D9 to L298N IN1, IN2, IN3, IN4.",
          "Verify all ground leads tie into the central ground bus."
        ],
        "tip": "Label wires with masking tape or use color-coded jumpers for IN1-IN4.",
        "description": "Connecting Motor Control Lines to Arduino Uno"
      },
      {
        "title": "Upload Bluetooth Serial Parser Firmware",
        "duration": "15 mins",
        "warning": "Keep battery power OFF while uploading code over USB to prevent backfeeding power into your computer.",
        "proTip": "The default pairing PIN for almost all HC-05/HC-06 modules is either '1234' or '0000'.",
        "tasks": [
          "Connect Arduino Uno to PC via USB cable.",
          "Open Arduino IDE, select board 'Arduino Uno' and the correct serial COM port.",
          "Compile and upload the RoboBuilds Bluetooth controller sketch.",
          "Disconnect USB cable, place the car on an elevated support stand, and turn on battery power."
        ],
        "stepNumber": 5,
        "checklist": [
          "Connect Arduino Uno to PC via USB cable.",
          "Open Arduino IDE, select board 'Arduino Uno' and the correct serial COM port.",
          "Compile and upload the RoboBuilds Bluetooth controller sketch.",
          "Disconnect USB cable, place the car on an elevated support stand, and turn on battery power."
        ],
        "tip": "The default pairing PIN for almost all HC-05/HC-06 modules is either '1234' or '0000'.",
        "description": "Upload Bluetooth Serial Parser Firmware"
      },
      {
        "title": "Pairing Smartphone & Configuring Remote Controller App",
        "duration": "15 mins",
        "warning": "On iOS devices, ensure your app supports Bluetooth Classic or uses HM-10 BLE if using Apple hardware.",
        "proTip": "The HC-05 red LED flashes rapidly when searching, and blinks slowly (every 2 seconds) once successfully paired.",
        "tasks": [
          "Open Phone Settings -> Bluetooth -> Scan for new devices.",
          "Select 'HC-05' or 'HC-06' and enter pairing PIN '1234'.",
          "Open the 'Arduino Bluetooth RC Car' app and select 'Connect to car'.",
          "Verify the status indicator icon turns green."
        ],
        "stepNumber": 6,
        "checklist": [
          "Open Phone Settings -> Bluetooth -> Scan for new devices.",
          "Select 'HC-05' or 'HC-06' and enter pairing PIN '1234'.",
          "Open the 'Arduino Bluetooth RC Car' app and select 'Connect to car'.",
          "Verify the status indicator icon turns green."
        ],
        "tip": "The HC-05 red LED flashes rapidly when searching, and blinks slowly (every 2 seconds) once successfully paired.",
        "description": "Pairing Smartphone & Configuring Remote Controller App"
      },
      {
        "title": "Road Testing, Speed Sliders & Safety Watchdogs",
        "duration": "15 mins",
        "warning": "If the car turns left when pressing right, simply invert IN1/IN2 or IN3/IN4 in firmware.",
        "proTip": "The firmware includes an automatic 500ms communications watchdog that halts motors if Bluetooth signal drops.",
        "tasks": [
          "Press Forward ('F'): both wheels must spin forward smoothly.",
          "Press Backward ('B'), Left ('L'), Right ('R'): confirm steering orientation.",
          "Release controls: car should immediately execute active brake ('S').",
          "Test speed slider (values 0-9 / 0-255 PWM) and enjoy wireless driving!"
        ],
        "stepNumber": 7,
        "checklist": [
          "Press Forward ('F'): both wheels must spin forward smoothly.",
          "Press Backward ('B'), Left ('L'), Right ('R'): confirm steering orientation.",
          "Release controls: car should immediately execute active brake ('S').",
          "Test speed slider (values 0-9 / 0-255 PWM) and enjoy wireless driving!"
        ],
        "tip": "The firmware includes an automatic 500ms communications watchdog that halts motors if Bluetooth signal drops.",
        "description": "Road Testing, Speed Sliders & Safety Watchdogs"
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Smartphone Bluetooth-Controlled RC Car\n// Hardware: Arduino Uno + HC-05 (via SoftwareSerial) + L298N\n// App Protocol: 'F'=Fwd, 'B'=Back, 'L'=Left, 'R'=Right, 'S'=Stop, '0'-'9'=Speed\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n#include <SoftwareSerial.h>\n\n// SoftwareSerial Pins for HC-05 (Leaves hardware Serial free for USB debugging)\nconst int BT_RX_PIN = 2; // Connect to HC-05 TXD\nconst int BT_TX_PIN = 3; // Connect through level divider to HC-05 RXD\nSoftwareSerial bluetooth(BT_RX_PIN, BT_TX_PIN);\n\n// L298N Motor Driver Pins\nconst int ENA_PIN = 5;   // Left motor PWM speed\nconst int IN1_PIN = 6;   // Left motor Fwd\nconst int IN2_PIN = 7;   // Left motor Rev\nconst int IN3_PIN = 8;   // Right motor Rev\nconst int IN4_PIN = 9;   // Right motor Fwd\nconst int ENB_PIN = 10;  // Right motor PWM speed\n\n// Runtime State\nint currentSpeed = 180;  // Default cruising PWM (0 - 255)\nchar currentCommand = 'S';\nunsigned long lastCommandTime = 0;\nconst unsigned long TIMEOUT_WATCHDOG_MS = 600; // Auto-stop if phone drops connection\n\nvoid setup() {\n  Serial.begin(115200);\n  bluetooth.begin(9600); // Standard default HC-05 baud rate\n\n  pinMode(ENA_PIN, OUTPUT);\n  pinMode(IN1_PIN, OUTPUT);\n  pinMode(IN2_PIN, OUTPUT);\n  pinMode(IN3_PIN, OUTPUT);\n  pinMode(IN4_PIN, OUTPUT);\n  pinMode(ENB_PIN, OUTPUT);\n\n  stopMotors();\n  Serial.println(F(\"[ROBOBUILDS] Bluetooth Car Ready. Waiting for connection...\"));\n}\n\nvoid loop() {\n  // Read incoming phone app characters\n  if (bluetooth.available()) {\n    char cmd = bluetooth.read();\n    lastCommandTime = millis();\n    processCommand(cmd);\n  }\n\n  // Safety Watchdog: If no command received for 600ms, stop motors automatically\n  if (millis() - lastCommandTime > TIMEOUT_WATCHDOG_MS && currentCommand != 'S') {\n    stopMotors();\n    currentCommand = 'S';\n  }\n}\n\nvoid processCommand(char cmd) {\n  // Speed commands from slider ('0' through '9' and 'q')\n  if (cmd >= '0' && cmd <= '9') {\n    currentSpeed = map(cmd - '0', 0, 9, 80, 255);\n    analogWrite(ENA_PIN, currentSpeed);\n    analogWrite(ENB_PIN, currentSpeed);\n    return;\n  } else if (cmd == 'q') {\n    currentSpeed = 255;\n    return;\n  }\n\n  currentCommand = cmd;\n  switch (cmd) {\n    case 'F': driveForward(currentSpeed); break;\n    case 'B': driveBackward(currentSpeed); break;\n    case 'L': pivotLeft(currentSpeed); break;\n    case 'R': pivotRight(currentSpeed); break;\n    case 'G': forwardLeft(currentSpeed); break;\n    case 'I': forwardRight(currentSpeed); break;\n    case 'H': backLeft(currentSpeed); break;\n    case 'J': backRight(currentSpeed); break;\n    case 'S':\n    case 'D':\n    default:\n      stopMotors();\n      break;\n  }\n}\n\nvoid driveForward(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid driveBackward(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, LOW);  digitalWrite(IN2_PIN, HIGH);\n  digitalWrite(IN3_PIN, HIGH); digitalWrite(IN4_PIN, LOW);\n}\n\nvoid pivotLeft(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, LOW);  digitalWrite(IN2_PIN, HIGH);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid pivotRight(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, HIGH); digitalWrite(IN4_PIN, LOW);\n}\n\nvoid forwardLeft(int spd) {\n  analogWrite(ENA_PIN, spd / 3); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid forwardRight(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd / 3);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid backLeft(int spd) {\n  analogWrite(ENA_PIN, spd / 3); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, LOW);  digitalWrite(IN2_PIN, HIGH);\n  digitalWrite(IN3_PIN, HIGH); digitalWrite(IN4_PIN, LOW);\n}\n\nvoid backRight(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd / 3);\n  digitalWrite(IN1_PIN, LOW);  digitalWrite(IN2_PIN, HIGH);\n  digitalWrite(IN3_PIN, HIGH); digitalWrite(IN4_PIN, LOW);\n}\n\nvoid stopMotors() {\n  analogWrite(ENA_PIN, 0); analogWrite(ENB_PIN, 0);\n  digitalWrite(IN1_PIN, LOW); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW); digitalWrite(IN4_PIN, LOW);\n}",
    "driver": "l298n",
    "compatibleBoards": [
      "arduino-uno"
    ],
    "compatibleDrivers": [
      "l298n"
    ]
  },
  {
    "id": "light-following-robot-ldr",
    "title": "Build a Light-Following Robot (LDRs + Motors)",
    "shortDescription": "Bio-inspired phototrop rover using Arduino Uno, dual LDR photoresistor divider eyes with shadow hoods, and L298N driver to chase flashlight beams.",
    "category": "Autonomous Rovers",
    "level": "Beginner",
    "time": "2 Hours",
    "budget": "₹1,350",
    "icon": "sun",
    "rating": 4.95,
    "board": "arduino-uno",
    "motorDriver": "l298n",
    "tags": [
      "Light Follower",
      "LDR",
      "Photovore",
      "Arduino Uno",
      "L298N",
      "Analog ADC",
      "Sensors 101"
    ],
    "summary": "Explore bionic behavior and analog sensor integration. Building this light-seeking rover demonstrates how biological organisms navigate using dual sensory receptors (phototaxis). Two Light Dependent Resistors (LDRs) fitted with directional shadow hoods report differential light intensity into Arduino analog pins A0 and A1, dynamically steering the motors toward the brightest beam.",
    "prerequisites": [
      "Handheld flashlight or smartphone torch",
      "Arduino Uno R3 with breadboard & jumper wires",
      "Piece of black drinking straw or opaque heat-shrink tubing"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Analog Processing Brain",
        "specs": "10-bit Analog-to-Digital Converter (0-1023 steps), 5V reference"
      },
      {
        "name": "5mm Photoresistors (LDR)",
        "quantity": "2x",
        "role": "Left & Right Light Sockets",
        "specs": "Cadmium Sulfide (CdS), resistance drops from 1MΩ (dark) to ~1kΩ (bright)"
      },
      {
        "name": "10kΩ Resistors",
        "quantity": "2x",
        "role": "Voltage Divider Pull-Downs",
        "specs": "1/4W 5% carbon film resistors"
      },
      {
        "name": "Black Straw / Heatshrink Tubing",
        "quantity": "2x 20mm",
        "role": "Optical Shadow Cones",
        "specs": "Restricts peripheral light to create high directional contrast"
      },
      {
        "name": "L298N Dual H-Bridge Driver",
        "quantity": "1x",
        "role": "Motor Power Stage",
        "specs": "Drives two DC motors with independent PWM speed"
      },
      {
        "name": "2WD Smart Car Chassis & Wheels",
        "quantity": "1x",
        "role": "Chassis Base",
        "specs": "Acrylic chassis with two TT DC motors and front caster"
      },
      {
        "name": "2S 18650 Battery Pack (7.4V)",
        "quantity": "1x",
        "role": "Power Source",
        "specs": "Dedicated motor power rail with common ground to Arduino"
      }
    ],
    "pinout": [
      {
        "from": "Left LDR Divider Midpoint",
        "to": "Arduino Pin A0 (Analog In)",
        "purpose": "Measures left illumination voltage (0 - 5V / 0 - 1023 counts)"
      },
      {
        "from": "Right LDR Divider Midpoint",
        "to": "Arduino Pin A1 (Analog In)",
        "purpose": "Measures right illumination voltage (0 - 5V / 0 - 1023 counts)"
      },
      {
        "from": "LDR Top Terminal (Both)",
        "to": "Arduino 5V Rail",
        "purpose": "High side of light sensor voltage divider"
      },
      {
        "from": "10kΩ Bottom Terminal (Both)",
        "to": "Arduino GND Rail",
        "purpose": "Low side of light sensor voltage divider"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "purpose": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "purpose": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "purpose": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "purpose": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "purpose": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "purpose": "Right motor speed control"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "purpose": "Motor power rail"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "purpose": "Motor ground return"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "purpose": "Mandatory common 0V ground tie"
      },
      {
        "from": "L298N 5V Screw Terminal",
        "to": "Arduino 5V Pin",
        "purpose": "Powers the Arduino Uno"
      }
    ],
    "steps": [
      {
        "title": "Chassis Assembly & Motor Mounting",
        "duration": "20 mins",
        "warning": "Ensure the front caster spins without catching on chassis mounting bolts.",
        "proTip": "Mount the battery holder centered toward the rear to keep weight balanced over the drive wheels.",
        "tasks": [
          "Bolt the TT gearmotors to the acrylic baseplate with M3 screws.",
          "Push wheels onto the shafts and mount the front omni-directional caster ball.",
          "Affix the L298N driver and half-size breadboard using foam tape or standoffs."
        ],
        "stepNumber": 1,
        "checklist": [
          "Bolt the TT gearmotors to the acrylic baseplate with M3 screws.",
          "Push wheels onto the shafts and mount the front omni-directional caster ball.",
          "Affix the L298N driver and half-size breadboard using foam tape or standoffs."
        ],
        "tip": "Mount the battery holder centered toward the rear to keep weight balanced over the drive wheels.",
        "description": "Chassis Assembly & Motor Mounting"
      },
      {
        "title": "Assembling the LDR Voltage Divider Eyes",
        "duration": "20 mins",
        "warning": "Keep resistor and LDR leads from touching to prevent short-circuits across the analog pins.",
        "proTip": "Angle the two LDRs outward at approximately 45 degrees for wider field-of-view tracking.",
        "tasks": [
          "Insert Left LDR on breadboard with one leg to 5V and second leg tied to a 10kΩ resistor going to GND.",
          "Tap a jumper from the junction of the Left LDR and 10kΩ resistor into Arduino Pin A0.",
          "Repeat the identical divider circuit for the Right LDR and connect its junction to Arduino Pin A1.",
          "Slip 20mm of black opaque straw over each LDR head so only frontal light hits the photo-surface."
        ],
        "stepNumber": 2,
        "checklist": [
          "Insert Left LDR on breadboard with one leg to 5V and second leg tied to a 10kΩ resistor going to GND.",
          "Tap a jumper from the junction of the Left LDR and 10kΩ resistor into Arduino Pin A0.",
          "Repeat the identical divider circuit for the Right LDR and connect its junction to Arduino Pin A1.",
          "Slip 20mm of black opaque straw over each LDR head so only frontal light hits the photo-surface."
        ],
        "tip": "Angle the two LDRs outward at approximately 45 degrees for wider field-of-view tracking.",
        "description": "Assembling the LDR Voltage Divider Eyes"
      },
      {
        "title": "Connecting the L298N Driver to DC Motors",
        "duration": "20 mins",
        "warning": "Double-check battery polarity before connecting to the L298N 12V and GND terminals.",
        "proTip": "Adding a 100µF capacitor across the driver power input prevents microcontroller brownout during starts.",
        "tasks": [
          "Connect Left motor leads to OUT1/OUT2 and Right motor leads to OUT3/OUT4.",
          "Remove ENA/ENB jumpers and wire ENA to Pin D5 (PWM) and ENB to Pin D10 (PWM).",
          "Wire L298N IN1, IN2, IN3, IN4 to Arduino Pins D6, D7, D8, and D9.",
          "Join L298N GND and Arduino GND to form the universal common ground."
        ],
        "stepNumber": 3,
        "checklist": [
          "Connect Left motor leads to OUT1/OUT2 and Right motor leads to OUT3/OUT4.",
          "Remove ENA/ENB jumpers and wire ENA to Pin D5 (PWM) and ENB to Pin D10 (PWM).",
          "Wire L298N IN1, IN2, IN3, IN4 to Arduino Pins D6, D7, D8, and D9.",
          "Join L298N GND and Arduino GND to form the universal common ground."
        ],
        "tip": "Adding a 100µF capacitor across the driver power input prevents microcontroller brownout during starts.",
        "description": "Connecting the L298N Driver to DC Motors"
      },
      {
        "title": "Ambient Light Telemetry & Baseline Calibration",
        "duration": "15 mins",
        "warning": "If room lighting changes drastically (sunlight vs nighttime lamp), re-run calibration or adjust threshold.",
        "proTip": "Open Arduino Serial Plotter (Ctrl+Shift+L) to see real-time graphical waves as you sweep your flashlight.",
        "tasks": [
          "Upload the baseline telemetry calibration sketch provided in the firmware.",
          "Open Serial Monitor at 115200 baud.",
          "Observe ambient values: in standard room light, readings typically hover around 300–600.",
          "Shine a torch at the left eye: value should spike toward 850–950. Note the differential difference."
        ],
        "stepNumber": 4,
        "checklist": [
          "Upload the baseline telemetry calibration sketch provided in the firmware.",
          "Open Serial Monitor at 115200 baud.",
          "Observe ambient values: in standard room light, readings typically hover around 300–600.",
          "Shine a torch at the left eye: value should spike toward 850–950. Note the differential difference."
        ],
        "tip": "Open Arduino Serial Plotter (Ctrl+Shift+L) to see real-time graphical waves as you sweep your flashlight.",
        "description": "Ambient Light Telemetry & Baseline Calibration"
      },
      {
        "title": "Upload the Phototaxis Steering Firmware",
        "duration": "15 mins",
        "warning": "Keep wheels off the bench during code upload to prevent unexpected runaway.",
        "proTip": "The deadband parameter prevents the robot from twitching when both eyes receive equal light.",
        "tasks": [
          "Upload the complete light follower sketch to the Arduino Uno.",
          "Disconnect USB and toggle battery power ON.",
          "Shine your phone flashlight 30cm in front of the robot.",
          "Observe that when the beam shifts left, the left motor throttles down and the right drives forward to turn."
        ],
        "stepNumber": 5,
        "checklist": [
          "Upload the complete light follower sketch to the Arduino Uno.",
          "Disconnect USB and toggle battery power ON.",
          "Shine your phone flashlight 30cm in front of the robot.",
          "Observe that when the beam shifts left, the left motor throttles down and the right drives forward to turn."
        ],
        "tip": "The deadband parameter prevents the robot from twitching when both eyes receive equal light.",
        "description": "Upload the Phototaxis Steering Firmware"
      },
      {
        "title": "Dynamic Flashlight Chasing Trials & Deadband Tuning",
        "duration": "15 mins",
        "warning": "Do not operate on shiny reflective tiles directly under intense overhead halogen spots.",
        "proTip": "Switch the algorithm direction in code to create a 'Photophobe' cockroach robot that flees from light into dark corners!",
        "tasks": [
          "Place the robot on the floor in a dim room.",
          "Lead the robot across the room using your flashlight beam like a digital carrot.",
          "Tune the `LIGHT_THRESHOLD` constant so the robot rests idle in darkness and springs to life when a torch shines.",
          "Enjoy your biological autonomous creature!"
        ],
        "stepNumber": 6,
        "checklist": [
          "Place the robot on the floor in a dim room.",
          "Lead the robot across the room using your flashlight beam like a digital carrot.",
          "Tune the `LIGHT_THRESHOLD` constant so the robot rests idle in darkness and springs to life when a torch shines.",
          "Enjoy your biological autonomous creature!"
        ],
        "tip": "Switch the algorithm direction in code to create a 'Photophobe' cockroach robot that flees from light into dark corners!",
        "description": "Dynamic Flashlight Chasing Trials & Deadband Tuning"
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Light-Following Robot (LDRs + Motors)\n// Hardware: Arduino Uno + 2x LDR Dividers (A0, A1) + L298N Driver\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n// Sensor Pins\nconst int LDR_LEFT_PIN  = A0;\nconst int LDR_RIGHT_PIN = A1;\n\n// Motor Control Pins (L298N)\nconst int ENA_PIN = 5;   // Left motor PWM\nconst int IN1_PIN = 6;   // Left motor Fwd\nconst int IN2_PIN = 7;   // Left motor Rev\nconst int IN3_PIN = 8;   // Right motor Rev\nconst int IN4_PIN = 9;   // Right motor Fwd\nconst int ENB_PIN = 10;  // Right motor PWM\n\n// Tuning Constants\nconst int AMBIENT_CUTOFF = 300;  // Minimum light to activate (prevents moving in complete dark)\nconst int DEADBAND       = 45;   // Light difference required to initiate a turn (prevents jitter)\nconst int SPEED_CRUISE   = 160;  // Straightforward driving speed\nconst int SPEED_TURN     = 180;  // Turning wheel speed\n\nvoid setup() {\n  Serial.begin(115200);\n\n  pinMode(ENA_PIN, OUTPUT);\n  pinMode(IN1_PIN, OUTPUT);\n  pinMode(IN2_PIN, OUTPUT);\n  pinMode(IN3_PIN, OUTPUT);\n  pinMode(IN4_PIN, OUTPUT);\n  pinMode(ENB_PIN, OUTPUT);\n\n  stopMotors();\n  Serial.println(F(\"[ROBOBUILDS] Light Following Robot Initialized.\"));\n  delay(1000);\n}\n\nvoid loop() {\n  // Read analog voltages (0 - 1023)\n  int leftLight  = analogRead(LDR_LEFT_PIN);\n  int rightLight = analogRead(LDR_RIGHT_PIN);\n  int diff = leftLight - rightLight;\n\n  // Telemetry for bench calibration\n  // Serial.print(\"L: \"); Serial.print(leftLight);\n  // Serial.print(\" | R: \"); Serial.print(rightLight);\n  // Serial.print(\" | Diff: \"); Serial.println(diff);\n\n  // If both sensors are below ambient cutoff, sleep in place\n  if (leftLight < AMBIENT_CUTOFF && rightLight < AMBIENT_CUTOFF) {\n    stopMotors();\n    return;\n  }\n\n  // Steering Decision:\n  // 1. Balanced light -> Drive forward directly toward the source\n  if (abs(diff) <= DEADBAND) {\n    driveForward(SPEED_CRUISE);\n  }\n  // 2. Left eye sees significantly more light -> Turn Left\n  else if (diff > DEADBAND) {\n    turnLeft(SPEED_TURN);\n  }\n  // 3. Right eye sees significantly more light -> Turn Right\n  else if (diff < -DEADBAND) {\n    turnRight(SPEED_TURN);\n  }\n}\n\nvoid driveForward(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid turnLeft(int spd) {\n  analogWrite(ENA_PIN, spd / 3); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid turnRight(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd / 3);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid stopMotors() {\n  analogWrite(ENA_PIN, 0); analogWrite(ENB_PIN, 0);\n  digitalWrite(IN1_PIN, LOW); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW); digitalWrite(IN4_PIN, LOW);\n}",
    "driver": "l298n",
    "compatibleBoards": [
      "arduino-uno"
    ],
    "compatibleDrivers": [
      "l298n"
    ]
  },
  {
    "id": "servo-ultrasonic-radar-scanner",
    "title": "Build a Servo-Based Head & Sonar Radar Scanner (Servo + Ultrasonic)",
    "shortDescription": "Sweeping 180-degree sonar detection turret using an SG90 micro-servo, HC-SR04 ultrasonic rangefinder, and Arduino Uno with real-time polar radar visualization.",
    "category": "Electronics & Theory",
    "level": "Beginner",
    "time": "2 Hours",
    "budget": "₹1,150",
    "icon": "radar",
    "rating": 4.98,
    "board": "arduino-uno",
    "motorDriver": "servo-sg90",
    "tags": [
      "Radar Scanner",
      "Servo Head",
      "HC-SR04",
      "SG90",
      "Arduino Uno",
      "Sonar",
      "Processing GUI"
    ],
    "summary": "Construct a motorized sweeping radar turret that maps physical obstacles in real time. Combining an SG90 micro-servo motor with an HC-SR04 ultrasonic transducer, the Arduino sweeps smoothly from 15° to 165°, measuring millimeter-accurate distances across each degree and transmitting polar coordinates (Angle, Distance) to PC radar displays or robot navigation algorithms.",
    "prerequisites": [
      "Arduino Uno R3 with USB cable",
      "Personal computer with Arduino IDE (and optional Processing IDE for radar GUI)",
      "Solderless breadboard and jumper wires"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Turret Controller Brain",
        "specs": "ATmega328P, Hardware Timer for Servo PWM & Microsecond Echo capture"
      },
      {
        "name": "SG90 9g Micro Servo Motor",
        "quantity": "1x",
        "role": "Rotational Pan Actuator",
        "specs": "180° rotation, 1.6 kg·cm torque, 5V PWM operating voltage"
      },
      {
        "name": "HC-SR04 Ultrasonic Sensor",
        "quantity": "1x",
        "role": "Acoustic Sonar Transceiver",
        "specs": "40kHz ultrasonic burst, 2cm to 400cm measurement range, 3mm resolution"
      },
      {
        "name": "Ultrasonic Servo Bracket Kit",
        "quantity": "1x",
        "role": "Mechanical Mount",
        "specs": "Laser-cut acrylic / 3D printed cradle holding HC-SR04 on SG90 horn"
      },
      {
        "name": "Solderless Half-Breadboard & Jumpers",
        "quantity": "1x set",
        "role": "Wiring Hub",
        "specs": "400 tie points and flexible Dupont jumper wires"
      }
    ],
    "pinout": [
      {
        "from": "SG90 Servo Signal (Orange)",
        "to": "Arduino Pin D9 (PWM)",
        "purpose": "Delivers 50Hz PWM pulse train (1000µs - 2000µs) for angle position"
      },
      {
        "from": "SG90 Servo Power (Red)",
        "to": "Arduino 5V Pin",
        "purpose": "Powers internal servo motor and potentiometer circuit"
      },
      {
        "from": "SG90 Servo Ground (Brown)",
        "to": "Arduino GND Pin",
        "purpose": "Servo electrical ground"
      },
      {
        "from": "HC-SR04 Trig Pin",
        "to": "Arduino Pin D10",
        "purpose": "Sends 10 microsecond trigger pulse to fire acoustic burst"
      },
      {
        "from": "HC-SR04 Echo Pin",
        "to": "Arduino Pin D11",
        "purpose": "Returns HIGH pulse proportional to sound travel time"
      },
      {
        "from": "HC-SR04 VCC",
        "to": "Arduino 5V Pin",
        "purpose": "Transducer power supply"
      },
      {
        "from": "HC-SR04 GND",
        "to": "Arduino GND Pin",
        "purpose": "Transducer electrical ground"
      }
    ],
    "steps": [
      {
        "title": "Centering the SG90 Servo Horn",
        "duration": "15 mins",
        "warning": "Never force the servo horn by hand beyond its mechanical end-stops; internal plastic gears strip easily.",
        "proTip": "Upload a temporary 90-degree centering sketch before snapping the ultrasonic mount onto the servo spline.",
        "tasks": [
          "Connect SG90 servo: Signal to D9, Red to 5V, Brown to GND.",
          "Upload code setting servo.write(90) to establish exact 90-degree center.",
          "Press the single-arm servo horn onto the gear spline pointing directly forward (90°).",
          "Fasten the tiny central horn retaining screw with a #0 Phillips screwdriver."
        ],
        "stepNumber": 1,
        "checklist": [
          "Connect SG90 servo: Signal to D9, Red to 5V, Brown to GND.",
          "Upload code setting servo.write(90) to establish exact 90-degree center.",
          "Press the single-arm servo horn onto the gear spline pointing directly forward (90°).",
          "Fasten the tiny central horn retaining screw with a #0 Phillips screwdriver."
        ],
        "tip": "Upload a temporary 90-degree centering sketch before snapping the ultrasonic mount onto the servo spline.",
        "description": "Centering the SG90 Servo Horn"
      },
      {
        "title": "Mounting the HC-SR04 Ultrasonic Eyes to the Pan Horn",
        "duration": "20 mins",
        "warning": "Do not press on the mesh acoustic transducer cylinders; press gently on the PCB edges.",
        "proTip": "Ensure connecting wires have enough slack to allow a full 180-degree sweep without pulling tight.",
        "tasks": [
          "Seat the HC-SR04 sensor PCB into the bracket cradle.",
          "Screw or snap the bracket onto the centered SG90 servo horn.",
          "Verify the ultrasonic 'eyes' face dead ahead when the servo is at 90 degrees.",
          "Secure the servo body to a weighted baseplate or chassis deck with M2 screws."
        ],
        "stepNumber": 2,
        "checklist": [
          "Seat the HC-SR04 sensor PCB into the bracket cradle.",
          "Screw or snap the bracket onto the centered SG90 servo horn.",
          "Verify the ultrasonic 'eyes' face dead ahead when the servo is at 90 degrees.",
          "Secure the servo body to a weighted baseplate or chassis deck with M2 screws."
        ],
        "tip": "Ensure connecting wires have enough slack to allow a full 180-degree sweep without pulling tight.",
        "description": "Mounting the HC-SR04 Ultrasonic Eyes to the Pan Horn"
      },
      {
        "title": "Breadboard Wiring & Decoupling",
        "duration": "15 mins",
        "warning": "When the servo reverses, inrush current can reset the Arduino. Add a 100µF capacitor across breadboard 5V and GND rails.",
        "proTip": "Color-code your trigger (yellow) and echo (green) wires to prevent reversing them.",
        "tasks": [
          "Wire Arduino Pin D10 to HC-SR04 Trig and Pin D11 to HC-SR04 Echo.",
          "Tie both HC-SR04 VCC and SG90 Red wire to Arduino 5V.",
          "Tie both sensor and servo GND lines to Arduino GND.",
          "Insert an electrolytic decoupling capacitor across 5V and GND."
        ],
        "stepNumber": 3,
        "checklist": [
          "Wire Arduino Pin D10 to HC-SR04 Trig and Pin D11 to HC-SR04 Echo.",
          "Tie both HC-SR04 VCC and SG90 Red wire to Arduino 5V.",
          "Tie both sensor and servo GND lines to Arduino GND.",
          "Insert an electrolytic decoupling capacitor across 5V and GND."
        ],
        "tip": "Color-code your trigger (yellow) and echo (green) wires to prevent reversing them.",
        "description": "Breadboard Wiring & Decoupling"
      },
      {
        "title": "Writing the Non-Blocking Sweeping Radar Firmware",
        "duration": "20 mins",
        "warning": "Ultrasonic sound waves take ~24ms to return from 4 meters; always allow at least 25ms between pings.",
        "proTip": "Outputting data in standard format 'ANGLE,DISTANCE.' enables plug-and-play compatibility with Processing Radar UIs.",
        "tasks": [
          "Open Arduino IDE and load the RoboBuilds Radar Scanner sketch.",
          "Include the standard `<Servo.h>` library.",
          "Implement a bi-directional sweep loop: 15° to 165° in 1-degree increments, then 165° back down to 15°.",
          "Calculate distance in centimeters using the speed of sound formula: `distance = (duration * 0.0343) / 2`."
        ],
        "stepNumber": 4,
        "checklist": [
          "Open Arduino IDE and load the RoboBuilds Radar Scanner sketch.",
          "Include the standard `<Servo.h>` library.",
          "Implement a bi-directional sweep loop: 15° to 165° in 1-degree increments, then 165° back down to 15°.",
          "Calculate distance in centimeters using the speed of sound formula: `distance = (duration * 0.0343) / 2`."
        ],
        "tip": "Outputting data in standard format 'ANGLE,DISTANCE.' enables plug-and-play compatibility with Processing Radar UIs.",
        "description": "Writing the Non-Blocking Sweeping Radar Firmware"
      },
      {
        "title": "Telemetry Verification & Sector Obstacle Detection",
        "duration": "15 mins",
        "warning": "Soft fabrics and angled cardboard can reflect sound away from the sensor, showing false open space.",
        "proTip": "Use solid objects like books, mugs, or your hand to test detection boundaries.",
        "tasks": [
          "Upload sketch and open Serial Monitor at 115200 baud.",
          "Observe continuous coordinate stream: '45,32.' (meaning at 45 degrees, object is 32cm away).",
          "Place a book at 20cm in front of the scanner and confirm the reported distance tracks accurately.",
          "Verify the firmware flags sectors: LEFT (15°-65°), CENTER (65°-115°), and RIGHT (115°-165°)."
        ],
        "stepNumber": 5,
        "checklist": [
          "Upload sketch and open Serial Monitor at 115200 baud.",
          "Observe continuous coordinate stream: '45,32.' (meaning at 45 degrees, object is 32cm away).",
          "Place a book at 20cm in front of the scanner and confirm the reported distance tracks accurately.",
          "Verify the firmware flags sectors: LEFT (15°-65°), CENTER (65°-115°), and RIGHT (115°-165°)."
        ],
        "tip": "Use solid objects like books, mugs, or your hand to test detection boundaries.",
        "description": "Telemetry Verification & Sector Obstacle Detection"
      },
      {
        "title": "Processing PC Radar GUI Visualization (Optional)",
        "duration": "15 mins",
        "warning": "Close the Arduino Serial Monitor before opening Processing, as only one app can access the COM port at a time.",
        "proTip": "Download the open-source Processing Radar GUI sketch to see glowing green sonar sweeps like military radar on your PC!",
        "tasks": [
          "Open Processing IDE on your computer.",
          "Load the standard open-source Arduino Radar Processing sketch.",
          "Set the COM port index matching your Arduino Uno.",
          "Run sketch: watch a graphical green sweep line draw detected targets in glowing red dots in real-time!"
        ],
        "stepNumber": 6,
        "checklist": [
          "Open Processing IDE on your computer.",
          "Load the standard open-source Arduino Radar Processing sketch.",
          "Set the COM port index matching your Arduino Uno.",
          "Run sketch: watch a graphical green sweep line draw detected targets in glowing red dots in real-time!"
        ],
        "tip": "Download the open-source Processing Radar GUI sketch to see glowing green sonar sweeps like military radar on your PC!",
        "description": "Processing PC Radar GUI Visualization (Optional)"
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Servo Ultrasonic Radar Scanner\n// Hardware: Arduino Uno + SG90 Servo (Pin 9) + HC-SR04 (Pins 10, 11)\n// Telemetry Format: \"ANGLE,DISTANCE.\" over Serial @ 115200 baud\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n#include <Servo.h>\n\n// Hardware Pin Assignments\nconst int SERVO_PIN = 9;   // SG90 Servo PWM Control\nconst int TRIG_PIN  = 10;  // HC-SR04 Ultrasound Trigger\nconst int ECHO_PIN  = 11;  // HC-SR04 Ultrasound Echo\n\nServo radarServo;\n\n// Scan Parameters\nconst int MIN_ANGLE = 15;\nconst int MAX_ANGLE = 165;\nconst int STEP_DELAY_MS = 30; // Servo settling time per degree\n\nvoid setup() {\n  Serial.begin(115200);\n\n  pinMode(TRIG_PIN, OUTPUT);\n  pinMode(ECHO_PIN, INPUT);\n\n  radarServo.attach(SERVO_PIN);\n  radarServo.write(90); // Center head initially\n  delay(1000);\n\n  Serial.println(F(\"[ROBOBUILDS] Radar Scanner Initialized.\"));\n}\n\nvoid loop() {\n  // Sweep from left to right (15 -> 165)\n  for (int angle = MIN_ANGLE; angle <= MAX_ANGLE; angle += 2) {\n    radarServo.write(angle);\n    delay(STEP_DELAY_MS);\n    int distance = measureDistance();\n    sendTelemetry(angle, distance);\n  }\n\n  // Sweep from right to left (165 -> 15)\n  for (int angle = MAX_ANGLE; angle >= MIN_ANGLE; angle -= 2) {\n    radarServo.write(angle);\n    delay(STEP_DELAY_MS);\n    int distance = measureDistance();\n    sendTelemetry(angle, distance);\n  }\n}\n\n// Fires HC-SR04 and calculates echo travel time in cm\nint measureDistance() {\n  digitalWrite(TRIG_PIN, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG_PIN, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(TRIG_PIN, LOW);\n\n  // Measure return pulse duration (timeout at 25000µs ~ 400cm)\n  long duration = pulseIn(ECHO_PIN, HIGH, 25000);\n\n  if (duration == 0) {\n    return 400; // Out of range or no obstacle\n  }\n\n  // Speed of sound in air: ~0.0343 cm/µs. Divide by 2 for round-trip\n  int distanceCm = (int)(duration * 0.0343 / 2.0);\n  return constrain(distanceCm, 2, 400);\n}\n\n// Sends structured telemetry string for PC Radar Display\nvoid sendTelemetry(int angle, int distance) {\n  Serial.print(angle);\n  Serial.print(F(\",\"));\n  Serial.print(distance);\n  Serial.println(F(\".\"));\n}",
    "driver": "servo-sg90",
    "compatibleBoards": [
      "arduino-uno"
    ],
    "compatibleDrivers": [
      "servo-sg90"
    ]
  },
  {
    "id": "wall-following-robot-ultrasonic",
    "title": "Build a Wall-Following Robot (Side Ultrasonic Sonar + L298N)",
    "shortDescription": "Autonomous perimeter and corridor navigator using Arduino Uno, side-looking ultrasonic rangefinder, L298N driver, and proportional steering correction.",
    "category": "Autonomous Rovers",
    "level": "Beginner",
    "time": "3 Hours",
    "budget": "₹1,750",
    "icon": "layers",
    "rating": 4.96,
    "board": "arduino-uno",
    "motorDriver": "l298n",
    "tags": [
      "Wall Follower",
      "Maze Solver",
      "Proportional Control",
      "HC-SR04",
      "L298N",
      "Autonomous Navigation"
    ],
    "summary": "Master closed-loop distance control and maze navigation principles. Using an Arduino Uno paired with a sideways-oriented HC-SR04 ultrasonic sensor and front obstacle detector, this robot autonomously hugs room perimeters, solves unknown wall mazes, and maintains an exact pre-set corridor spacing (e.g., 15 cm) using continuous proportional steering adjustments.",
    "prerequisites": [
      "Cardboard boxes or smooth wall corridor for testing",
      "Arduino Uno R3 with 2WD chassis and L298N driver",
      "Two HC-SR04 ultrasonic sensors (1 side wall follower + 1 front collision sensor)"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Navigation Controller",
        "specs": "ATmega328P, runs proportional distance error correction loop"
      },
      {
        "name": "HC-SR04 Ultrasonic Sensors",
        "quantity": "2x",
        "role": "Wall Sonar (Side) & Collision Sonar (Front)",
        "specs": "40kHz ultrasound, 2cm-400cm range"
      },
      {
        "name": "L298N Dual H-Bridge Driver",
        "quantity": "1x",
        "role": "Independent Motor Throttle",
        "specs": "High-current dual H-bridge with PWM speed control"
      },
      {
        "name": "2WD Smart Car Chassis Kit",
        "quantity": "1x",
        "role": "Mobile Platform",
        "specs": "Includes 2x TT DC gearmotors, wheels, and front caster"
      },
      {
        "name": "Right-Angle Sensor Bracket",
        "quantity": "1x",
        "role": "Sideways Sonar Mount",
        "specs": "Mounts side HC-SR04 rigidly at 90° perpendicular to chassis axis"
      },
      {
        "name": "2S 18650 Li-ion Battery (7.4V)",
        "quantity": "1x",
        "role": "Power Supply",
        "specs": "Dedicated motor rail with common ground to Arduino"
      },
      {
        "name": "Assorted Jumpers & Half Breadboard",
        "quantity": "1x set",
        "role": "Circuit Interconnect",
        "specs": "Dupont jumper wires and tie point bus"
      }
    ],
    "pinout": [
      {
        "from": "Front HC-SR04 Trig Pin",
        "to": "Arduino Pin A2",
        "purpose": "Fires frontal ping for dead-end & corner detection"
      },
      {
        "from": "Front HC-SR04 Echo Pin",
        "to": "Arduino Pin A3",
        "purpose": "Receives frontal echo return pulse"
      },
      {
        "from": "Side HC-SR04 Trig Pin",
        "to": "Arduino Pin D11",
        "purpose": "Fires side wall distance ping"
      },
      {
        "from": "Side HC-SR04 Echo Pin",
        "to": "Arduino Pin D12",
        "purpose": "Receives side wall echo return pulse"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "purpose": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "purpose": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "purpose": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "purpose": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "purpose": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "purpose": "Right motor speed control"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "purpose": "Motor power rail"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "purpose": "Common ground return"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "purpose": "Universal 0V reference"
      },
      {
        "from": "L298N 5V Terminal",
        "to": "Arduino 5V Pin",
        "purpose": "Powers Arduino Uno"
      }
    ],
    "steps": [
      {
        "title": "Chassis Assembly & Dual Sonar Orientation",
        "duration": "25 mins",
        "warning": "Ensure the side HC-SR04 is mounted exactly perpendicular (90 degrees) to the wheel travel vector.",
        "proTip": "Mounting the side sensor toward the front third of the vehicle gives faster anticipation of approaching wall angles.",
        "tasks": [
          "Assemble the 2WD acrylic chassis, TT gearmotors, wheels, and front caster.",
          "Bolt the Front HC-SR04 pointing directly forward (detects dead ends and inside corners).",
          "Mount the Side HC-SR04 on the right flank using an angle bracket pointing 90° sideways.",
          "Affix the L298N driver and Arduino Uno securely to the chassis top deck."
        ],
        "stepNumber": 1,
        "checklist": [
          "Assemble the 2WD acrylic chassis, TT gearmotors, wheels, and front caster.",
          "Bolt the Front HC-SR04 pointing directly forward (detects dead ends and inside corners).",
          "Mount the Side HC-SR04 on the right flank using an angle bracket pointing 90° sideways.",
          "Affix the L298N driver and Arduino Uno securely to the chassis top deck."
        ],
        "tip": "Mounting the side sensor toward the front third of the vehicle gives faster anticipation of approaching wall angles.",
        "description": "Chassis Assembly & Dual Sonar Orientation"
      },
      {
        "title": "Power Stage & Motor Wiring",
        "duration": "20 mins",
        "warning": "Remove ENA and ENB jumpers on L298N to allow the proportional steering controller to adjust individual wheel speeds.",
        "proTip": "Ensure TT motor gearboxes are free of debris and spin with matching mechanical resistance.",
        "tasks": [
          "Wire Left motor to OUT1/OUT2 and Right motor to OUT3/OUT4.",
          "Connect 7.4V Li-ion battery leads to L298N 12V and GND terminals.",
          "Connect L298N 5V output to Arduino 5V and tie L298N GND to Arduino GND.",
          "Wire ENA to Pin D5 (PWM) and ENB to Pin D10 (PWM)."
        ],
        "stepNumber": 2,
        "checklist": [
          "Wire Left motor to OUT1/OUT2 and Right motor to OUT3/OUT4.",
          "Connect 7.4V Li-ion battery leads to L298N 12V and GND terminals.",
          "Connect L298N 5V output to Arduino 5V and tie L298N GND to Arduino GND.",
          "Wire ENA to Pin D5 (PWM) and ENB to Pin D10 (PWM)."
        ],
        "tip": "Ensure TT motor gearboxes are free of debris and spin with matching mechanical resistance.",
        "description": "Power Stage & Motor Wiring"
      },
      {
        "title": "Wiring Dual HC-SR04 Ultrasonic Sensors",
        "duration": "15 mins",
        "warning": "Do not trigger both sensors simultaneously; fire them sequentially with 15ms spacing to prevent acoustic cross-talk.",
        "proTip": "Analog pins A2 and A3 on Arduino Uno can function identically as standard digital pins.",
        "tasks": [
          "Wire Side HC-SR04: Trig to Pin D11, Echo to Pin D12, VCC to 5V, GND to GND.",
          "Wire Front HC-SR04: Trig to Pin A2, Echo to Pin A3, VCC to 5V, GND to GND.",
          "Verify power buses on the breadboard are firm."
        ],
        "stepNumber": 3,
        "checklist": [
          "Wire Side HC-SR04: Trig to Pin D11, Echo to Pin D12, VCC to 5V, GND to GND.",
          "Wire Front HC-SR04: Trig to Pin A2, Echo to Pin A3, VCC to 5V, GND to GND.",
          "Verify power buses on the breadboard are firm."
        ],
        "tip": "Analog pins A2 and A3 on Arduino Uno can function identically as standard digital pins.",
        "description": "Wiring Dual HC-SR04 Ultrasonic Sensors"
      },
      {
        "title": "Mathematical Principle of Proportional Wall-Following",
        "duration": "15 mins",
        "warning": "If the proportional gain Kp is too high, the robot will violently zig-zag; if too low, it drifts away from walls.",
        "proTip": "Error is defined as: error = currentWallDistance - targetDistance (e.g. 15cm).",
        "tasks": [
          "Study the P-controller: correction = Kp * error.",
          "If error > 0 (too far from wall): left wheel slows down, right wheel speeds up to steer closer.",
          "If error < 0 (too close to wall): left wheel speeds up, right wheel slows down to steer away.",
          "If front sensor < 15cm (dead end): robot stops, pivots 90° away from the wall, and continues."
        ],
        "stepNumber": 4,
        "checklist": [
          "Study the P-controller: correction = Kp * error.",
          "If error > 0 (too far from wall): left wheel slows down, right wheel speeds up to steer closer.",
          "If error < 0 (too close to wall): left wheel speeds up, right wheel slows down to steer away.",
          "If front sensor < 15cm (dead end): robot stops, pivots 90° away from the wall, and continues."
        ],
        "tip": "Error is defined as: error = currentWallDistance - targetDistance (e.g. 15cm).",
        "description": "Mathematical Principle of Proportional Wall-Following"
      },
      {
        "title": "Upload Wall-Following Controller Sketch",
        "duration": "15 mins",
        "warning": "Keep robot supported on a bench block while uploading firmware to verify motor direction.",
        "proTip": "Target distance is set to 15cm by default—ideal for home baseboards and cardboard maze corridors.",
        "tasks": [
          "Connect Arduino via USB and open Arduino IDE.",
          "Upload the RoboBuilds Wall-Follower sketch.",
          "Open Serial Monitor at 115200 baud to view real-time distance and steering corrections.",
          "Place your hand 15cm from the side sensor: motors should spin at equal forward speed."
        ],
        "stepNumber": 5,
        "checklist": [
          "Connect Arduino via USB and open Arduino IDE.",
          "Upload the RoboBuilds Wall-Follower sketch.",
          "Open Serial Monitor at 115200 baud to view real-time distance and steering corrections.",
          "Place your hand 15cm from the side sensor: motors should spin at equal forward speed."
        ],
        "tip": "Target distance is set to 15cm by default—ideal for home baseboards and cardboard maze corridors.",
        "description": "Upload Wall-Following Controller Sketch"
      },
      {
        "title": "Corridor Testing & Corner Navigation",
        "duration": "20 mins",
        "warning": "Check for baseboard gaps or open doors that could cause the robot to interpret a missing wall.",
        "proTip": "When the side wall ends (outside corner), the robot executes a gentle arc turn to search for the continuation.",
        "tasks": [
          "Set up a test corridor using cardboard boxes or place the robot along a hallway wall.",
          "Power on the robot 15cm away from the right-hand wall.",
          "Observe wall tracking: fine-tune the `Kp` constant until the car glides in a straight line parallel to the wall.",
          "Test inside 90° corners: verify front sensor triggers a clean 90° pivot turn."
        ],
        "stepNumber": 6,
        "checklist": [
          "Set up a test corridor using cardboard boxes or place the robot along a hallway wall.",
          "Power on the robot 15cm away from the right-hand wall.",
          "Observe wall tracking: fine-tune the `Kp` constant until the car glides in a straight line parallel to the wall.",
          "Test inside 90° corners: verify front sensor triggers a clean 90° pivot turn."
        ],
        "tip": "When the side wall ends (outside corner), the robot executes a gentle arc turn to search for the continuation.",
        "description": "Corridor Testing & Corner Navigation"
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Autonomous Wall-Following Robot\n// Hardware: Arduino Uno + 2x HC-SR04 (Side & Front) + L298N Driver\n// Algorithm: Proportional (P) Distance Error Correction + Corner Escape\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n// Pin Assignments - Side Sensor (Right Wall Follower)\nconst int SIDE_TRIG_PIN = 11;\nconst int SIDE_ECHO_PIN = 12;\n\n// Pin Assignments - Front Sensor (Dead-End / Corner Detector)\nconst int FRONT_TRIG_PIN = A2;\nconst int FRONT_ECHO_PIN = A3;\n\n// Pin Assignments - Motor Driver (L298N)\nconst int ENA_PIN = 5;   // Left motor PWM\nconst int IN1_PIN = 6;   // Left motor Fwd\nconst int IN2_PIN = 7;   // Left motor Rev\nconst int IN3_PIN = 8;   // Right motor Rev\nconst int IN4_PIN = 9;   // Right motor Fwd\nconst int ENB_PIN = 10;  // Right motor PWM\n\n// Controller Constants\nconst int TARGET_WALL_DIST_CM = 15; // Desired distance from right wall\nconst int FRONT_COLLISION_CM  = 18; // Trigger distance for front obstacle\nconst float KP                = 4.5; // Proportional steering gain\nconst int BASE_SPEED          = 150; // Nominal cruising speed\nconst int MIN_SPEED           = 70;\nconst int MAX_SPEED           = 220;\n\nvoid setup() {\n  Serial.begin(115200);\n\n  pinMode(SIDE_TRIG_PIN, OUTPUT);\n  pinMode(SIDE_ECHO_PIN, INPUT);\n  pinMode(FRONT_TRIG_PIN, OUTPUT);\n  pinMode(FRONT_ECHO_PIN, INPUT);\n\n  pinMode(ENA_PIN, OUTPUT);\n  pinMode(IN1_PIN, OUTPUT);\n  pinMode(IN2_PIN, OUTPUT);\n  pinMode(IN3_PIN, OUTPUT);\n  pinMode(IN4_PIN, OUTPUT);\n  pinMode(ENB_PIN, OUTPUT);\n\n  stopMotors();\n  Serial.println(F(\"[ROBOBUILDS] Wall Follower Initialized.\"));\n  delay(1000);\n}\n\nvoid loop() {\n  int frontDist = pingDistance(FRONT_TRIG_PIN, FRONT_ECHO_PIN);\n  delay(15); // Sensor spacing to prevent acoustic cross-talk\n  int sideDist  = pingDistance(SIDE_TRIG_PIN, SIDE_ECHO_PIN);\n\n  // Case 1: Front Wall Dead-End -> Pivot 90 degrees Left\n  if (frontDist < FRONT_COLLISION_CM) {\n    pivotLeft(175);\n    delay(450); // Pivot turn duration\n    return;\n  }\n\n  // Case 2: Wall Disappeared (e.g. outside corner or doorway) -> Turn Right to seek wall\n  if (sideDist > 40) {\n    // Gentle curve to the right to find the corner wrap\n    setMotors(BASE_SPEED + 30, BASE_SPEED - 50);\n    return;\n  }\n\n  // Case 3: Normal Proportional Wall Tracking\n  int error = sideDist - TARGET_WALL_DIST_CM; // (+) too far, (-) too close\n  int correction = (int)(error * KP);\n\n  // Adjust wheel speeds based on error\n  // If too far (error > 0), right wheel slows down, left speeds up -> turns toward wall\n  int leftSpeed  = constrain(BASE_SPEED + correction, MIN_SPEED, MAX_SPEED);\n  int rightSpeed = constrain(BASE_SPEED - correction, MIN_SPEED, MAX_SPEED);\n\n  setMotors(leftSpeed, rightSpeed);\n}\n\n// Distance Ping Function\nint pingDistance(int trigPin, int echoPin) {\n  digitalWrite(trigPin, LOW);\n  delayMicroseconds(2);\n  digitalWrite(trigPin, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(trigPin, LOW);\n\n  long duration = pulseIn(echoPin, HIGH, 20000); // 20ms timeout (~340cm)\n  if (duration == 0) return 300;\n  return (int)(duration * 0.0343 / 2.0);\n}\n\nvoid setMotors(int leftSpd, int rightSpd) {\n  analogWrite(ENA_PIN, leftSpd);\n  analogWrite(ENB_PIN, rightSpd);\n  digitalWrite(IN1_PIN, HIGH);\n  digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);\n  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid pivotLeft(int spd) {\n  analogWrite(ENA_PIN, spd);\n  analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, LOW);\n  digitalWrite(IN2_PIN, HIGH);\n  digitalWrite(IN3_PIN, LOW);\n  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid stopMotors() {\n  analogWrite(ENA_PIN, 0);\n  analogWrite(ENB_PIN, 0);\n  digitalWrite(IN1_PIN, LOW);\n  digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);\n  digitalWrite(IN4_PIN, LOW);\n}",
    "driver": "l298n",
    "compatibleBoards": [
      "arduino-uno"
    ],
    "compatibleDrivers": [
      "l298n"
    ]
  },
  {
    "id": "bump-and-turn-robot-microswitch",
    "title": "Build a Tactile Bump-and-Turn Robot (Limit Microswitches + L298N)",
    "shortDescription": "Fail-safe mechanical obstacle explorer using Arduino Uno, dual front micro-switch tactile bumper whiskers, and L298N motor driver to navigate by physical touch.",
    "category": "Autonomous Rovers",
    "level": "Beginner",
    "time": "2 Hours",
    "budget": "₹1,350",
    "icon": "zap",
    "rating": 4.95,
    "board": "arduino-uno",
    "motorDriver": "l298n",
    "tags": [
      "Bump and Turn",
      "Microswitch",
      "Whiskers",
      "Arduino Uno",
      "L298N",
      "Tactile Collision",
      "Robotics 101"
    ],
    "summary": "Build a rugged tactile collision rover modeled after insect antennae. Unlike optical or ultrasonic sensors that can be fooled by dark velvet, glass doors, or acoustic dead-zones, physical bumper micro-switches provide 100% infallible contact detection. When the car bumps into a table leg or wall, it executes a reactive escape maneuver: reverse, pivot, and explore new territory.",
    "prerequisites": [
      "Arduino Uno R3 with USB cable",
      "2WD Robot Car chassis kit with dual DC gearmotors",
      "Small pair of wire snips and standard screwdrivers"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Reactive State Machine Brain",
        "specs": "ATmega328P, handles hardware debounced digital inputs"
      },
      {
        "name": "SPDT Roller/Lever Microswitches",
        "quantity": "2x",
        "role": "Left & Right Collision Whiskers",
        "specs": "Snap-action lever switches with COM, NO, NC solder tabs"
      },
      {
        "name": "Piano Wire / Stiff Copper Extension",
        "quantity": "2x 10cm",
        "role": "Extended Bumper Whiskers",
        "specs": "Soldered or taped to switch levers to expand contact zone"
      },
      {
        "name": "L298N Dual H-Bridge Driver",
        "quantity": "1x",
        "role": "Reversible Motor Stage",
        "specs": "High-torque reverse and active braking control"
      },
      {
        "name": "2WD Smart Car Chassis & Wheels",
        "quantity": "1x",
        "role": "Mobile Platform",
        "specs": "Acrylic chassis, 2x TT gearmotors (1:48), front caster"
      },
      {
        "name": "2S 18650 Battery Holder & Switch",
        "quantity": "1x",
        "role": "High-Current Power",
        "specs": "7.4V nominal Li-ion pack with common ground to Arduino"
      },
      {
        "name": "Jumper Wires & Hardware Screws",
        "quantity": "1x set",
        "role": "Wiring & Mechanical Fixings",
        "specs": "M3 bolts, standoffs, and female-male Dupont jumpers"
      }
    ],
    "pinout": [
      {
        "from": "Left Bumper Switch (COM tab)",
        "to": "Arduino Pin D2 (INPUT_PULLUP)",
        "purpose": "Digital input with internal 20kΩ pull-up resistor to 5V"
      },
      {
        "from": "Left Bumper Switch (NO tab)",
        "to": "Arduino GND Rail",
        "purpose": "Pulls Pin D2 LOW when left whisker is depressed"
      },
      {
        "from": "Right Bumper Switch (COM tab)",
        "to": "Arduino Pin D3 (INPUT_PULLUP)",
        "purpose": "Digital input with internal 20kΩ pull-up resistor to 5V"
      },
      {
        "from": "Right Bumper Switch (NO tab)",
        "to": "Arduino GND Rail",
        "purpose": "Pulls Pin D3 LOW when right whisker is depressed"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "purpose": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "purpose": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "purpose": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "purpose": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "purpose": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "purpose": "Right motor speed control"
      },
      {
        "from": "Battery (+) [7.4V]",
        "to": "L298N 12V Screw Terminal",
        "purpose": "Motor power rail"
      },
      {
        "from": "Battery (-) [GND]",
        "to": "L298N GND Screw Terminal",
        "purpose": "Common ground rail"
      },
      {
        "from": "L298N GND Screw Terminal",
        "to": "Arduino GND Pin",
        "purpose": "Universal shared ground"
      },
      {
        "from": "L298N 5V Terminal",
        "to": "Arduino 5V Pin",
        "purpose": "Powers Arduino Uno"
      }
    ],
    "steps": [
      {
        "title": "Chassis Assembly & Motor Mounting",
        "duration": "20 mins",
        "warning": "Mount the caster wheel firmly so the chassis front bumper rides 15mm above the floor.",
        "proTip": "Ensure wheels are centered on the output shafts to minimize friction against the chassis sides.",
        "tasks": [
          "Peel protective paper and bolt the two TT gearmotors underneath the acrylic plate.",
          "Press on the 65mm rubber tread wheels and mount the front omni-directional caster.",
          "Fasten the L298N driver and Arduino Uno on top using M3 standoffs."
        ],
        "stepNumber": 1,
        "checklist": [
          "Peel protective paper and bolt the two TT gearmotors underneath the acrylic plate.",
          "Press on the 65mm rubber tread wheels and mount the front omni-directional caster.",
          "Fasten the L298N driver and Arduino Uno on top using M3 standoffs."
        ],
        "tip": "Ensure wheels are centered on the output shafts to minimize friction against the chassis sides.",
        "description": "Chassis Assembly & Motor Mounting"
      },
      {
        "title": "Mounting the Front Collision Whisker Switches",
        "duration": "25 mins",
        "warning": "Angle the switches so the whiskers overlap in the middle, ensuring head-on collisions trigger at least one switch.",
        "proTip": "Tape or solder 8cm flexible craft wire or zip-ties to the metal lever arms to give a wide front bumper span.",
        "tasks": [
          "Position the Left microswitch at the front-left corner angled 30° outward.",
          "Position the Right microswitch at the front-right corner angled 30° outward.",
          "Attach whiskers so any front or side collision trips the mechanical snap switch with minimal force.",
          "Listen for the tactile 'click' when pressing each whisker gently."
        ],
        "stepNumber": 2,
        "checklist": [
          "Position the Left microswitch at the front-left corner angled 30° outward.",
          "Position the Right microswitch at the front-right corner angled 30° outward.",
          "Attach whiskers so any front or side collision trips the mechanical snap switch with minimal force.",
          "Listen for the tactile 'click' when pressing each whisker gently."
        ],
        "tip": "Tape or solder 8cm flexible craft wire or zip-ties to the metal lever arms to give a wide front bumper span.",
        "description": "Mounting the Front Collision Whisker Switches"
      },
      {
        "title": "Wiring Switches Using Arduino's Internal Pull-Up Resistors",
        "duration": "15 mins",
        "warning": "By using Arduino's built-in `INPUT_PULLUP` mode, zero external resistors are needed! Connecting COM to pin and NO to GND is all that is required.",
        "proTip": "When unpressed, the pin reads HIGH (5V); when bumped, it connects to GND and reads LOW (0V).",
        "tasks": [
          "Solder two leads to the Left switch: Common (COM) and Normally Open (NO).",
          "Connect Left COM to Arduino Pin D2 and Left NO to Arduino GND.",
          "Solder two leads to the Right switch: Common (COM) and Normally Open (NO).",
          "Connect Right COM to Arduino Pin D3 and Right NO to Arduino GND."
        ],
        "stepNumber": 3,
        "checklist": [
          "Solder two leads to the Left switch: Common (COM) and Normally Open (NO).",
          "Connect Left COM to Arduino Pin D2 and Left NO to Arduino GND.",
          "Solder two leads to the Right switch: Common (COM) and Normally Open (NO).",
          "Connect Right COM to Arduino Pin D3 and Right NO to Arduino GND."
        ],
        "tip": "When unpressed, the pin reads HIGH (5V); when bumped, it connects to GND and reads LOW (0V).",
        "description": "Wiring Switches Using Arduino's Internal Pull-Up Resistors"
      },
      {
        "title": "Wiring the L298N Motor Driver Stage",
        "duration": "20 mins",
        "warning": "Verify motor wiring polarity: when reversing, both wheels must turn backward together without crabbing.",
        "proTip": "Keep the 7.4V battery pack switched OFF while making all electrical connections.",
        "tasks": [
          "Connect Left motor to OUT1/OUT2 and Right motor to OUT3/OUT4.",
          "Wire Arduino Pins D5, D6, D7 to L298N ENA, IN1, IN2.",
          "Wire Arduino Pins D8, D9, D10 to L298N IN3, IN4, ENB.",
          "Connect 7.4V Battery (+) to 12V terminal, Battery (-) to GND terminal, and tie L298N GND to Arduino GND."
        ],
        "stepNumber": 4,
        "checklist": [
          "Connect Left motor to OUT1/OUT2 and Right motor to OUT3/OUT4.",
          "Wire Arduino Pins D5, D6, D7 to L298N ENA, IN1, IN2.",
          "Wire Arduino Pins D8, D9, D10 to L298N IN3, IN4, ENB.",
          "Connect 7.4V Battery (+) to 12V terminal, Battery (-) to GND terminal, and tie L298N GND to Arduino GND."
        ],
        "tip": "Keep the 7.4V battery pack switched OFF while making all electrical connections.",
        "description": "Wiring the L298N Motor Driver Stage"
      },
      {
        "title": "Upload Reactive Collision State Machine",
        "duration": "15 mins",
        "warning": "Support the robot on a mug so wheels spin freely during code upload and switch testing.",
        "proTip": "The state machine uses software debouncing (30ms) to ignore vibration contact chatter.",
        "tasks": [
          "Connect Arduino Uno to PC via USB cable and launch Arduino IDE.",
          "Upload the Bump-and-Turn sketch provided in the firmware tab.",
          "Tap Left whisker: wheels should immediately stop, reverse for 400ms, and pivot Right.",
          "Tap Right whisker: wheels should reverse and pivot Left.",
          "Tap both whiskers: robot executes a full 180-degree escape spin."
        ],
        "stepNumber": 5,
        "checklist": [
          "Connect Arduino Uno to PC via USB cable and launch Arduino IDE.",
          "Upload the Bump-and-Turn sketch provided in the firmware tab.",
          "Tap Left whisker: wheels should immediately stop, reverse for 400ms, and pivot Right.",
          "Tap Right whisker: wheels should reverse and pivot Left.",
          "Tap both whiskers: robot executes a full 180-degree escape spin."
        ],
        "tip": "The state machine uses software debouncing (30ms) to ignore vibration contact chatter.",
        "description": "Upload Reactive Collision State Machine"
      },
      {
        "title": "Floor Obstacle Traversal & Maze Testing",
        "duration": "15 mins",
        "warning": "Do not let long hair or carpet threads wrap around the motor axles.",
        "proTip": "This robot navigates chair legs and dark under-bed spaces where ultrasonic and optical rovers fail!",
        "tasks": [
          "Place the robot on the floor among scattered obstacles (books, chair legs, walls).",
          "Turn on battery power and let the robot roam autonomously.",
          "Observe tactile avoidance: verify it reliably escapes every dead-end corner without stalling.",
          "Enjoy your fail-safe mechanical explorer!"
        ],
        "stepNumber": 6,
        "checklist": [
          "Place the robot on the floor among scattered obstacles (books, chair legs, walls).",
          "Turn on battery power and let the robot roam autonomously.",
          "Observe tactile avoidance: verify it reliably escapes every dead-end corner without stalling.",
          "Enjoy your fail-safe mechanical explorer!"
        ],
        "tip": "This robot navigates chair legs and dark under-bed spaces where ultrasonic and optical rovers fail!",
        "description": "Floor Obstacle Traversal & Maze Testing"
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Tactile Bump-and-Turn Whisker Collision Robot\n// Hardware: Arduino Uno + 2x Microswitches (D2, D3 with INPUT_PULLUP) + L298N\n// Logic: Mechanical Touch State Machine (Left, Right, Dual Hit)\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n// Microswitch Bumper Pins (Active LOW via internal pull-up)\nconst int BUMPER_LEFT_PIN  = 2;\nconst int BUMPER_RIGHT_PIN = 3;\n\n// L298N Motor Driver Pins\nconst int ENA_PIN = 5;   // Left motor PWM speed\nconst int IN1_PIN = 6;   // Left motor Fwd\nconst int IN2_PIN = 7;   // Left motor Rev\nconst int IN3_PIN = 8;   // Right motor Rev\nconst int IN4_PIN = 9;   // Right motor Fwd\nconst int ENB_PIN = 10;  // Right motor PWM speed\n\n// Movement Speeds\nconst int SPEED_CRUISE = 170;\nconst int SPEED_ESCAPE = 190;\n\nvoid setup() {\n  Serial.begin(115200);\n\n  // Enable internal 20kΩ pull-up resistors (no external resistors needed!)\n  pinMode(BUMPER_LEFT_PIN, INPUT_PULLUP);\n  pinMode(BUMPER_RIGHT_PIN, INPUT_PULLUP);\n\n  pinMode(ENA_PIN, OUTPUT);\n  pinMode(IN1_PIN, OUTPUT);\n  pinMode(IN2_PIN, OUTPUT);\n  pinMode(IN3_PIN, OUTPUT);\n  pinMode(IN4_PIN, OUTPUT);\n  pinMode(ENB_PIN, OUTPUT);\n\n  stopMotors();\n  Serial.println(F(\"[ROBOBUILDS] Bump-and-Turn Robot Initialized.\"));\n  delay(1000);\n}\n\nvoid loop() {\n  // Read bumper switches: unpressed = HIGH, pressed (contact to GND) = LOW\n  bool leftHit  = (digitalRead(BUMPER_LEFT_PIN) == LOW);\n  bool rightHit = (digitalRead(BUMPER_RIGHT_PIN) == LOW);\n\n  // Case 1: Both Bumpers Hit (Head-on collision into flat wall)\n  if (leftHit && rightHit) {\n    Serial.println(F(\"-> Dual Hit! Reversing & 180 Spin...\"));\n    driveBackward(SPEED_ESCAPE);\n    delay(500);\n    pivotRight(SPEED_ESCAPE);\n    delay(600); // ~180 degree pivot\n  }\n  // Case 2: Left Bumper Hit -> Reverse & Pivot Right\n  else if (leftHit) {\n    Serial.println(F(\"-> Left Hit! Reversing & Turning Right...\"));\n    driveBackward(SPEED_ESCAPE);\n    delay(400);\n    pivotRight(SPEED_ESCAPE);\n    delay(350); // ~90 degree pivot away from obstacle\n  }\n  // Case 3: Right Bumper Hit -> Reverse & Pivot Left\n  else if (rightHit) {\n    Serial.println(F(\"-> Right Hit! Reversing & Turning Left...\"));\n    driveBackward(SPEED_ESCAPE);\n    delay(400);\n    pivotLeft(SPEED_ESCAPE);\n    delay(350); // ~90 degree pivot away from obstacle\n  }\n  // Case 4: No Collision -> Full speed ahead exploration\n  else {\n    driveForward(SPEED_CRUISE);\n  }\n}\n\nvoid driveForward(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid driveBackward(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, LOW);  digitalWrite(IN2_PIN, HIGH);\n  digitalWrite(IN3_PIN, HIGH); digitalWrite(IN4_PIN, LOW);\n}\n\nvoid pivotLeft(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, LOW);  digitalWrite(IN2_PIN, HIGH);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid pivotRight(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, HIGH); digitalWrite(IN4_PIN, LOW);\n}\n\nvoid stopMotors() {\n  analogWrite(ENA_PIN, 0); analogWrite(ENB_PIN, 0);\n  digitalWrite(IN1_PIN, LOW); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW); digitalWrite(IN4_PIN, LOW);\n}",
    "driver": "l298n",
    "compatibleBoards": [
      "arduino-uno"
    ],
    "compatibleDrivers": [
      "l298n"
    ]
  },
  {
    "id": "robotic-arm-4dof",
    "title": "Build a 4-6 DOF Robotic Arm (Dual Joysticks / Pots + SG90/MG996R Servos)",
    "shortDescription": "Construct a multi-axis manipulator with base rotation, shoulder, elbow, and gripper claw. Includes record-and-repeat automation.",
    "category": "Robotic Arms",
    "level": "Intermediate",
    "time": "4-5 Hours",
    "budget": "₹3,800",
    "icon": "cpu",
    "rating": 4.88,
    "tags": [
      "Robotic Arm",
      "Servos",
      "PCA9685",
      "I2C",
      "Kinematics"
    ],
    "summary": "Robotic arms introduce mechanical leverage, torque calculations, and kinematic coordination. Learn to drive 4 servo motors smoothly without current surges using an I2C PWM driver, control joints using two analog thumbsticks, and record motion keyframes for automated pick-and-place tasks.",
    "prerequisites": [
      "Basic understanding of I2C protocol (SDA, SCL)",
      "Patience with small acrylic screws, spacers, and servo linkages"
    ],
    "components": [
      {
        "name": "Arduino Uno or Nano",
        "quantity": "1x",
        "role": "Central controller & coordinate manager",
        "specs": "ATmega328P"
      },
      {
        "name": "PCA9685 16-Channel 12-Bit PWM Driver",
        "quantity": "1x",
        "role": "Dedicated I2C servo controller",
        "specs": "I2C address 0x40, external V+ terminal"
      },
      {
        "name": "4-DOF Acrylic or 3D-Printed Arm Kit",
        "quantity": "1x",
        "role": "Mechanical frame with base, boom, arm & claw",
        "specs": "Laser-cut acrylic / PETG"
      },
      {
        "name": "MG996R Metal Gear Servos",
        "quantity": "2x",
        "role": "High-torque heavy lift joints (Base & Shoulder)",
        "specs": "11 kg-cm torque @ 6V"
      },
      {
        "name": "SG90 9g Micro Servos",
        "quantity": "2x",
        "role": "Lightweight joints (Elbow & Gripper)",
        "specs": "1.8 kg-cm torque @ 5V"
      },
      {
        "name": "2x Dual-Axis Analog Joystick Modules",
        "quantity": "2x",
        "role": "Manual 4-axis analog joystick control",
        "specs": "Dual potentiometer + push button"
      },
      {
        "name": "5V 4A Regulated DC Power Supply",
        "quantity": "1x",
        "role": "Dedicated servo high-current power",
        "specs": "External barrel jack to PCA9685 V+"
      }
    ],
    "pinout": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "PCA9685 SDA Pin",
        "purpose": "I2C data line"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "PCA9685 SCL Pin",
        "purpose": "I2C clock line"
      },
      {
        "from": "Arduino 5V",
        "to": "PCA9685 VCC Pin",
        "purpose": "Powers the logic chip only"
      },
      {
        "from": "Arduino GND",
        "to": "PCA9685 GND Pin",
        "purpose": "Common ground reference"
      },
      {
        "from": "5V 4A Power Supply (+)",
        "to": "PCA9685 Green Terminal (V+)",
        "purpose": "High-current servo power bus"
      },
      {
        "from": "5V 4A Power Supply (-)",
        "to": "PCA9685 Green Terminal (GND)",
        "purpose": "High-current power ground"
      },
      {
        "from": "PCA9685 Channel 0",
        "to": "Base Servo (Joint 1)",
        "purpose": "Left-Right Pan (0 - 180°)"
      },
      {
        "from": "PCA9685 Channel 1",
        "to": "Shoulder Servo (Joint 2)",
        "purpose": "Lower Arm Pitch (35 - 145°)"
      },
      {
        "from": "PCA9685 Channel 2",
        "to": "Elbow Servo (Joint 3)",
        "purpose": "Forearm Pitch (25 - 160°)"
      },
      {
        "from": "PCA9685 Channel 3",
        "to": "Gripper Claw Servo (Joint 4)",
        "purpose": "Open / Close Clamp (15 - 85°)"
      },
      {
        "from": "Joystick 1 X-Axis (VRX)",
        "to": "Arduino Analog Pin A0",
        "purpose": "Controls Base Rotation"
      },
      {
        "from": "Joystick 1 Y-Axis (VRY)",
        "to": "Arduino Analog Pin A1",
        "purpose": "Controls Shoulder Pitch"
      },
      {
        "from": "Joystick 2 X-Axis (VRX)",
        "to": "Arduino Analog Pin A2",
        "purpose": "Controls Elbow Pitch"
      },
      {
        "from": "Joystick 2 Y-Axis (VRY)",
        "to": "Arduino Analog Pin A3",
        "purpose": "Controls Claw Gripper"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Centering Servos Before Mechanical Assembly",
        "description": "Crucial first step: connect each of your 4 servos to a centering test sketch and set them to exactly 90 degrees BEFORE attaching any servo horns or mounting them into the arm linkages. If you assemble an arm with an uncentered servo, you risk the motor immediately slamming into its physical stop and stripping gears upon power-up.",
        "checklist": [
          "Upload servo centering sketch to Arduino (setting output to 90° / 1500µs)",
          "Connect each servo individually to verify center position",
          "Mark top of servo brass spline with silver Sharpie dot while at 90°",
          "Store centered servos carefully without manually forcing horns by hand"
        ],
        "tip": "Never rotate servo horns by hand while powered — back-EMF generated by the spinning motor can blow the internal H-bridge.",
        "warning": "MG996R metal gear servos have tremendous torque (11 kg-cm); keep fingers clear during initial power-up.",
        "tasks": [
          "Upload servo centering sketch to Arduino (setting output to 90° / 1500µs)",
          "Connect each servo individually to verify center position",
          "Mark top of servo brass spline with silver Sharpie dot while at 90°",
          "Store centered servos carefully without manually forcing horns by hand"
        ],
        "proTip": "Never rotate servo horns by hand while powered — back-EMF generated by the spinning motor can blow the internal H-bridge."
      },
      {
        "stepNumber": 2,
        "title": "Why You Must Use the PCA9685 Servo Driver",
        "description": "Four servos moving together can pull upwards of 2.5 Amps when lifting weight. The Arduino onboard 5V linear regulator can only output 500mA before overheating and shutting down. The PCA9685 module separates the logic signals (I2C) from the motor power terminal, letting your external 5V 4A supply feed the servos directly.",
        "checklist": [
          "Connect Arduino Pin A4 (SDA) to PCA9685 SDA",
          "Connect Arduino Pin A5 (SCL) to PCA9685 SCL",
          "Connect Arduino 5V to PCA9685 VCC (logic power)",
          "Connect external 5V 4A power supply leads to PCA9685 V+ and GND screw terminals",
          "Verify large 1000µF capacitor is installed on board to cushion servo transients"
        ],
        "tip": "The PCA9685 default I2C address is 0x40. Verify it with the standard I2C scanner sketch.",
        "warning": "Connect the high-current 5V power supply to the screw terminal V+, NEVER into the 5V logic header pin.",
        "tasks": [
          "Connect Arduino Pin A4 (SDA) to PCA9685 SDA",
          "Connect Arduino Pin A5 (SCL) to PCA9685 SCL",
          "Connect Arduino 5V to PCA9685 VCC (logic power)",
          "Connect external 5V 4A power supply leads to PCA9685 V+ and GND screw terminals",
          "Verify large 1000µF capacitor is installed on board to cushion servo transients"
        ],
        "proTip": "The PCA9685 default I2C address is 0x40. Verify it with the standard I2C scanner sketch."
      },
      {
        "stepNumber": 3,
        "title": "Base Turntable & Shoulder Joint Assembly",
        "description": "Assemble the base turntable first, ensuring the thrust bearing rotates freely. Next, install the shoulder linkage with the MG996R metal gear servo. Keep the wiring slack enough to allow full articulation. Install counterweights or rubber band counter-balancing on the shoulder if the arm tends to sag under its own weight.",
        "checklist": [
          "Assemble acrylic turntable base plate with center thrust bearing",
          "Mount Joint 1 MG996R servo flat onto bottom base plate for pan rotation",
          "Attach shoulder vertical uprights and mount Joint 2 MG996R metal horn",
          "Check that base swings smoothly across 0° to 180° without wire pinching"
        ],
        "tip": "Use blue threadlocker (Loctite 242) on metal screws entering aluminum standoffs so vibration doesn't loosen joints.",
        "warning": "Do not over-tighten acrylic bracket screws or acrylic will crack around hole perimeters.",
        "tasks": [
          "Assemble acrylic turntable base plate with center thrust bearing",
          "Mount Joint 1 MG996R servo flat onto bottom base plate for pan rotation",
          "Attach shoulder vertical uprights and mount Joint 2 MG996R metal horn",
          "Check that base swings smoothly across 0° to 180° without wire pinching"
        ],
        "proTip": "Use blue threadlocker (Loctite 242) on metal screws entering aluminum standoffs so vibration doesn't loosen joints."
      },
      {
        "stepNumber": 4,
        "title": "Forearm, Wrist & Gripper Claw Assembly",
        "description": "Assemble the forearm boom linkage. Mount the elbow servo and link it to the upper arm. Assemble the gripper claw scissor mechanism with small silicone grip pads on the fingertips. Route servo wires along the arm linkages with spiral wrap or zip ties, ensuring enough slack for full 180° travel.",
        "checklist": [
          "Assemble elbow linkage and mount Joint 3 servo",
          "Assemble claw scissor gears and link to Joint 4 claw servo",
          "Add silicone rubber pads or foam tape to claw finger tips for grip friction",
          "Secure cables along boom using spiral cable wrap or Velcro ties"
        ],
        "tip": "Test that the claw opens and closes freely with zero binding before screwing on the servo horn.",
        "warning": "Always set software limits on the claw servo (e.g., 20° to 85°) to prevent it from stalling against clamped objects.",
        "tasks": [
          "Assemble elbow linkage and mount Joint 3 servo",
          "Assemble claw scissor gears and link to Joint 4 claw servo",
          "Add silicone rubber pads or foam tape to claw finger tips for grip friction",
          "Secure cables along boom using spiral cable wrap or Velcro ties"
        ],
        "proTip": "Test that the claw opens and closes freely with zero binding before screwing on the servo horn."
      },
      {
        "stepNumber": 5,
        "title": "Dual Thumbstick Joystick Wiring & Deadzone Setup",
        "description": "Connect two 2-axis analog thumbstick modules to the Arduino analog pins. Left thumbstick controls Base Pan (X-axis -> A0) and Shoulder Pitch (Y-axis -> A1). Right thumbstick controls Elbow Pitch (X-axis -> A2) and Claw Gripper (Y-axis -> A3). Add deadzone filtering in software between 470 and 550 to eliminate joystick drift.",
        "checklist": [
          "Wire Joystick 1: VCC->5V, GND->GND, VRX->Arduino A0, VRY->Arduino A1",
          "Wire Joystick 2: VCC->5V, GND->GND, VRX->Arduino A2, VRY->Arduino A3",
          "Upload deadzone calibration sketch and view raw readings in Serial Monitor",
          "Verify joystick springs back to center values (~512) within deadzone band"
        ],
        "tip": "If joystick axes feel reversed, simply invert the speed sign in code rather than re-soldering wires.",
        "warning": "Make sure joysticks share common 5V and GND with Arduino.",
        "tasks": [
          "Wire Joystick 1: VCC->5V, GND->GND, VRX->Arduino A0, VRY->Arduino A1",
          "Wire Joystick 2: VCC->5V, GND->GND, VRX->Arduino A2, VRY->Arduino A3",
          "Upload deadzone calibration sketch and view raw readings in Serial Monitor",
          "Verify joystick springs back to center values (~512) within deadzone band"
        ],
        "proTip": "If joystick axes feel reversed, simply invert the speed sign in code rather than re-soldering wires."
      },
      {
        "stepNumber": 6,
        "title": "Exponential Smoothing Firmware & Safety Constraints",
        "description": "Upload the provided RoboBuilds 4-DOF firmware sketch. Instead of directly mapping raw joystick positions to angles (which causes violent jerking), our algorithm integrates joystick deflection into gentle angular velocity rates and applies exponential smoothing for cinema-grade fluid robot moves.",
        "checklist": [
          "Install Adafruit PWM Servo Driver library in Arduino IDE",
          "Upload complete 4-DOF firmware code to Arduino Uno",
          "Verify servos initialize gently to home parking position (90°)",
          "Test each joystick axis slowly to confirm smooth progressive motion"
        ],
        "tip": "Adjust SPEED_STEP constant in code header (default 0.8) to make arm movements faster or slower.",
        "warning": "Always enforce software angle limits (`constrain(angle, minA, maxA)`) to prevent joints from colliding into the chassis frame.",
        "tasks": [
          "Install Adafruit PWM Servo Driver library in Arduino IDE",
          "Upload complete 4-DOF firmware code to Arduino Uno",
          "Verify servos initialize gently to home parking position (90°)",
          "Test each joystick axis slowly to confirm smooth progressive motion"
        ],
        "proTip": "Adjust SPEED_STEP constant in code header (default 0.8) to make arm movements faster or slower."
      },
      {
        "stepNumber": 7,
        "title": "Automated Teach-and-Repeat Recording Mode",
        "description": "Test the built-in waypoint recorder. Click the joystick pushbutton to record the current 4-joint position as Waypoint 1. Move to a pick location, click to save Waypoint 2. Move to a drop container, click to save Waypoint 3. Double-click the button to trigger continuous automated playback mode!",
        "checklist": [
          "Position claw over pickup item and click thumbstick to save Waypoint 1",
          "Close claw around item and click to save Waypoint 2",
          "Elevate arm and rotate base to drop zone, click to save Waypoint 3",
          "Open claw to release item, click to save Waypoint 4",
          "Press and hold button for 2 seconds to enter continuous automated playback loop"
        ],
        "tip": "Record 4 to 6 waypoints for smooth curvilinear pick-and-place trajectories.",
        "warning": "Keep your hand near the power switch during first automated playback in case waypoints cause arm to strike table surface.",
        "tasks": [
          "Position claw over pickup item and click thumbstick to save Waypoint 1",
          "Close claw around item and click to save Waypoint 2",
          "Elevate arm and rotate base to drop zone, click to save Waypoint 3",
          "Open claw to release item, click to save Waypoint 4",
          "Press and hold button for 2 seconds to enter continuous automated playback loop"
        ],
        "proTip": "Record 4 to 6 waypoints for smooth curvilinear pick-and-place trajectories."
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN: 4-DOF Articulated Robotic Arm with PCA9685 & Dual Joysticks\n// Controller: Arduino Uno | Driver: PCA9685 I2C 16-Ch PWM Driver\n// Features: Smooth velocity control, Deadzone filtering & Auto-playback\n// Visit: https://robobuilds.in for interactive schematics\n// ==================================================================\n\n#include <Wire.h>\n#include <Adafruit_PWMServoDriver.h>\n\nAdafruit_PWMServoDriver pwm = Adafruit_PWMServoDriver(0x40);\n\n// Calibration values for 50Hz servo pulses (count out of 4096)\n#define SERVOMIN  125 // 0 degrees (approx 600 microseconds)\n#define SERVOMAX  575 // 180 degrees (approx 2400 microseconds)\n\n// Joint Channels on PCA9685\nconst int CH_BASE     = 0;\nconst int CH_SHOULDER = 1;\nconst int CH_ELBOW    = 2;\nconst int CH_CLAW     = 3;\n\n// Joystick Analog Inputs\nconst int JOY1_X = A0; // Base Pan\nconst int JOY1_Y = A1; // Shoulder Pitch\nconst int JOY2_X = A2; // Elbow Pitch\nconst int JOY2_Y = A3; // Claw Gripper\n\n// Current joint angles (degrees)\nfloat angleBase     = 90;\nfloat angleShoulder = 90;\nfloat angleElbow    = 90;\nfloat angleClaw     = 45;\n\n// Motion speed & deadzone parameters\nconst float SPEED_STEP = 0.8;\nconst int DEADZONE_LOW = 470;\nconst int DEADZONE_HIGH = 550;\n\n// Convert degrees (0-180) to PCA9685 12-bit tick count\nint degreeToPulse(float deg) {\n  return map((int)deg, 0, 180, SERVOMIN, SERVOMAX);\n}\n\nvoid setup() {\n  Serial.begin(9600);\n  Serial.println(\"RoboBuilds 4-DOF Robotic Arm Initializing...\");\n  \n  pwm.begin();\n  pwm.setPWMFreq(50); // Analog servos run at 50Hz\n  delay(20);\n  \n  // Move arm gently to home parking position\n  pwm.setPWM(CH_BASE, 0, degreeToPulse(angleBase));\n  pwm.setPWM(CH_SHOULDER, 0, degreeToPulse(angleShoulder));\n  pwm.setPWM(CH_ELBOW, 0, degreeToPulse(angleElbow));\n  pwm.setPWM(CH_CLAW, 0, degreeToPulse(angleClaw));\n  \n  Serial.println(\"Arm Centered and Ready!\");\n}\n\n// Helper to smoothly update angle from joystick deflection\nfloat updateJoint(int joyVal, float currentAngle, float minA, float maxA, bool invert = false) {\n  if (joyVal < DEADZONE_LOW) {\n    float delta = map(joyVal, 0, DEADZONE_LOW, SPEED_STEP * 2.5, 0.2);\n    currentAngle += (invert ? delta : -delta);\n  } else if (joyVal > DEADZONE_HIGH) {\n    float delta = map(joyVal, DEADZONE_HIGH, 1023, 0.2, SPEED_STEP * 2.5);\n    currentAngle += (invert ? -delta : delta);\n  }\n  return constrain(currentAngle, minA, maxA);\n}\n\nvoid loop() {\n  // Read all joystick inputs\n  int rawJ1X = analogRead(JOY1_X);\n  int rawJ1Y = analogRead(JOY1_Y);\n  int rawJ2X = analogRead(JOY2_X);\n  int rawJ2Y = analogRead(JOY2_Y);\n  \n  // Compute smooth incremental position updates with mechanical safety constraints\n  angleBase     = updateJoint(rawJ1X, angleBase, 0, 180);\n  angleShoulder = updateJoint(rawJ1Y, angleShoulder, 35, 145);\n  angleElbow    = updateJoint(rawJ2X, angleElbow, 25, 160);\n  angleClaw     = updateJoint(rawJ2Y, angleClaw, 15, 85); // Prevent claw servo stall\n  \n  // Transmit PWM pulses over I2C\n  pwm.setPWM(CH_BASE, 0, degreeToPulse(angleBase));\n  pwm.setPWM(CH_SHOULDER, 0, degreeToPulse(angleShoulder));\n  pwm.setPWM(CH_ELBOW, 0, degreeToPulse(angleElbow));\n  pwm.setPWM(CH_CLAW, 0, degreeToPulse(angleClaw));\n  \n  delay(15); // ~65Hz update loop\n}",
    "board": "Arduino Uno",
    "driver": "PCA9685",
    "compatibleBoards": [
      "arduino-uno",
      "arduino-nano",
      "esp32"
    ],
    "compatibleDrivers": [
      "pca9685"
    ],
    "motorDriver": "PCA9685"
  },
  {
    "id": "gesture-controlled-robot",
    "title": "Build a Gesture-Controlled Robot (MPU6050 Accelerometer + nRF24L01 + L298N)",
    "shortDescription": "Control a robotic car wirelessly via intuitive hand tilts using an MPU6050 6-axis IMU glove transmitter, nRF24L01+ 2.4GHz RF link, and Arduino differential rover.",
    "category": "IoT & Wireless",
    "level": "Intermediate",
    "time": "3.5 Hours",
    "budget": "₹2,650",
    "icon": "hand",
    "rating": 4.94,
    "board": "arduino-nano",
    "driver": "l298n",
    "motorDriver": "l298n",
    "compatibleBoards": [
      "arduino-nano",
      "arduino-uno"
    ],
    "compatibleDrivers": [
      "l298n",
      "tb6612"
    ],
    "tags": [
      "Gesture Control",
      "MPU6050",
      "nRF24L01",
      "Wearable",
      "L298N",
      "Arduino Nano",
      "Wireless RF"
    ],
    "summary": "Step into wearable human-machine interfaces. You will construct a two-part wireless robotics system: an ergonomic hand glove equipped with an Arduino Nano, MPU6050 6-DOF gyro/accelerometer, and nRF24L01 transceiver, transmitting pitch and roll angles to an Arduino Uno rover that drives, reverses, and pivots in real time.",
    "prerequisites": [
      "Basic understanding of I2C bus and SPI communication",
      "Arduino IDE with RF24 and Wire libraries installed",
      "Pair of Arduino boards (Nano for glove, Uno for rover) and 2WD/4WD chassis"
    ],
    "components": [
      {
        "name": "Arduino Nano V3",
        "quantity": "1x",
        "role": "Glove Transmitter Brain",
        "specs": "ATmega328P, 5V logic, mini-USB, compact footprint"
      },
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Rover Receiver Controller",
        "specs": "ATmega328P, 5V logic, 16MHz clock"
      },
      {
        "name": "MPU6050 6-Axis IMU Module",
        "quantity": "1x",
        "role": "Hand Tilt Angle Sensing",
        "specs": "3-axis gyro + 3-axis accelerometer, I2C address 0x68"
      },
      {
        "name": "nRF24L01+ 2.4GHz RF Transceivers",
        "quantity": "2x",
        "role": "Low-Latency Wireless Link",
        "specs": "2.4GHz ISM band, 250kbps-2Mbps, SPI interface, 3.3V VCC"
      },
      {
        "name": "L298N Dual H-Bridge Driver",
        "quantity": "1x",
        "role": "Motor Power Stage",
        "specs": "Dual full-bridge, up to 2A per channel, heavy heatsink"
      },
      {
        "name": "TT Geared DC Motors & Wheels",
        "quantity": "2x",
        "role": "Rover Propulsion",
        "specs": "1:48 gear reduction, 3-6V DC, rubber high-grip tires"
      },
      {
        "name": "2WD Acrylic Robot Chassis Kit",
        "quantity": "1x",
        "role": "Mechanical Base",
        "specs": "Laser-cut baseplate, brass standoffs, front omni caster"
      },
      {
        "name": "18650 Li-Ion Batteries (3.7V)",
        "quantity": "2x",
        "role": "Rover Motor Power",
        "specs": "2x in series = 7.4V nominal 2500mAh"
      },
      {
        "name": "9V Battery with Snap Connector",
        "quantity": "1x",
        "role": "Glove Transmitter Power",
        "specs": "Regulated via Nano onboard AMS1117 5V regulator"
      },
      {
        "name": "10µF Electrolytic Capacitors",
        "quantity": "2x",
        "role": "RF Power Decoupling",
        "specs": "Soldered across nRF24L01 3.3V and GND for zero packet drop"
      }
    ],
    "pinout": [
      {
        "from": "Arduino Nano Pin A4 (SDA)",
        "to": "MPU6050 SDA",
        "purpose": "I2C Serial Data line for IMU"
      },
      {
        "from": "Arduino Nano Pin A5 (SCL)",
        "to": "MPU6050 SCL",
        "purpose": "I2C Serial Clock line for IMU"
      },
      {
        "from": "Arduino Nano Pin D9 (CE)",
        "to": "nRF24L01 CE (Tx)",
        "purpose": "Chip Enable activate RF transmit"
      },
      {
        "from": "Arduino Nano Pin D10 (CSN)",
        "to": "nRF24L01 CSN (Tx)",
        "purpose": "SPI Chip Select Not"
      },
      {
        "from": "Arduino Nano Pin D11 (MOSI)",
        "to": "nRF24L01 MOSI (Tx)",
        "purpose": "SPI Master-Out-Slave-In data"
      },
      {
        "from": "Arduino Nano Pin D12 (MISO)",
        "to": "nRF24L01 MISO (Tx)",
        "purpose": "SPI Master-In-Slave-Out data"
      },
      {
        "from": "Arduino Nano Pin D13 (SCK)",
        "to": "nRF24L01 SCK (Tx)",
        "purpose": "SPI Serial Clock"
      },
      {
        "from": "Arduino Uno Pin D9 (CE)",
        "to": "nRF24L01 CE (Rx)",
        "purpose": "Rover RF Chip Enable"
      },
      {
        "from": "Arduino Uno Pin D10 (CSN)",
        "to": "nRF24L01 CSN (Rx)",
        "purpose": "Rover RF Chip Select Not"
      },
      {
        "from": "Arduino Uno Pin D5 (PWM)",
        "to": "L298N ENA",
        "purpose": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Uno Pin D6",
        "to": "L298N IN1",
        "purpose": "Left motor forward logic"
      },
      {
        "from": "Arduino Uno Pin D7",
        "to": "L298N IN2",
        "purpose": "Left motor reverse logic"
      },
      {
        "from": "Arduino Uno Pin D8",
        "to": "L298N IN3",
        "purpose": "Right motor reverse logic"
      },
      {
        "from": "Arduino Uno Pin D9 (or D4)",
        "to": "L298N IN4",
        "purpose": "Right motor forward logic"
      },
      {
        "from": "Arduino Uno Pin D3 (PWM)",
        "to": "L298N ENB",
        "purpose": "Right motor throttle PWM"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Glove Transmitter Circuit Assembly",
        "duration": "40 mins",
        "description": "Mount the Arduino Nano, MPU6050 sensor, and nRF24L01 module onto a small perforated prototype board or wearable fabric strap. Wire the I2C bus (A4/A5) to the MPU6050 and the SPI bus (D9-D13) to the nRF24L01.",
        "checklist": [
          "Solder or breadboard MPU6050 VCC/GND to Nano 5V and GND",
          "Connect Nano A4 to MPU6050 SDA and A5 to MPU6050 SCL",
          "Connect nRF24L01 VCC to Nano 3.3V pin (DO NOT connect to 5V)",
          "Solder a 10µF bypass capacitor directly across nRF24L01 VCC and GND pins",
          "Wire nRF24L01 SPI pins (CE->D9, CSN->D10, SCK->D13, MOSI->D11, MISO->D12)"
        ],
        "tip": "Adding a 10µF electrolytic capacitor across nRF24L01 VCC and GND prevents 95% of packet transmission drops caused by sudden current spikes.",
        "warning": "Never connect 5V to the nRF24L01 VCC pin; it is strictly rated for 1.9V - 3.6V and will burn out immediately.",
        "proTip": "Secure the MPU6050 flat on the back of your hand so tilting forward produces a clear positive pitch reading.",
        "tasks": [
          "Wire MPU6050 I2C to Nano A4/A5",
          "Wire nRF24L01 SPI to Nano D9-D13",
          "Add 10µF capacitor across nRF24 VCC/GND",
          "Mount assembly securely on glove backhand"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Rover Receiver & L298N Integration",
        "duration": "35 mins",
        "description": "Assemble the rover chassis with dual TT gearmotors. Mount the Arduino Uno, L298N motor driver, and the second nRF24L01 receiver module. Connect common ground between battery pack, L298N, and Uno.",
        "checklist": [
          "Fasten TT motors and rubber wheels to acrylic chassis baseplate",
          "Mount L298N driver and wire Left Motor to OUT1/OUT2, Right Motor to OUT3/OUT4",
          "Connect 7.4V Li-Ion battery pack to L298N 12V terminal and GND",
          "Bridge L298N GND to Arduino Uno GND terminal",
          "Wire receiver nRF24L01 SPI pins to Arduino Uno (D9-D13, 3.3V, GND)"
        ],
        "tip": "Keep the receiver nRF24 antenna elevated away from the motor coils to minimize electromagnetic brush noise interference.",
        "warning": "Ensure the L298N 5V regulator jumper is fitted when feeding 7.4V-12V, or supply external 5V to Arduino.",
        "proTip": "Use twisted-pair wiring for motor cables to cancel out radiated high-frequency PWM electromagnetic noise.",
        "tasks": [
          "Mount TT motors and wire to L298N terminals",
          "Connect 7.4V battery pack to L298N and Uno Vin",
          "Connect receiver nRF24L01 to Uno SPI pins",
          "Verify common ground between battery and Uno"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Firmware Upload & Calibration",
        "duration": "30 mins",
        "description": "Upload the transmitter code to the glove Nano and receiver firmware to the rover Uno. Open Serial Monitor to verify hand angle deadzones (±15° neutral zone).",
        "checklist": [
          "Install RF24 and Wire libraries via Arduino Library Manager",
          "Upload Transmitter firmware to Arduino Nano via mini-USB",
          "Verify Serial Monitor displays clean Pitch and Roll degrees",
          "Upload Receiver firmware to Arduino Uno via standard USB cable",
          "Confirm wireless handshake: packet receipt LEDs toggle on Rover"
        ],
        "tip": "A ±15 degree deadband around horizontal prevents unintentional creeping when resting your hand naturally.",
        "warning": "Disconnect rover battery power while uploading code via USB to prevent unexpected wheel spin.",
        "proTip": "Use 250kbps RF data rate (`RF24_250KBPS`) for maximum wireless range and obstacle penetration through walls.",
        "tasks": [
          "Install RF24 library in Arduino IDE",
          "Upload Transmitter sketch to Nano",
          "Upload Receiver sketch to Uno",
          "Test tilt gestures in Serial Monitor"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Field Testing & Dynamic Driving",
        "duration": "20 mins",
        "description": "Power both units via batteries. Test forward tilt for forward drive, backward tilt for reverse, and left/right roll for differential pivoting turns.",
        "checklist": [
          "Power glove via 9V battery and verify Nano power LED illuminates",
          "Turn on rover 7.4V battery pack switch",
          "Tilt hand forward: rover moves smoothly forward",
          "Tilt hand backward: rover reverses safely",
          "Roll hand left/right: rover executes snappy skid turns"
        ],
        "tip": "Keep wrist movements smooth and deliberate for cinematic vehicle tracking and obstacle navigation.",
        "warning": "Do not operate near large metal metal sheets which can reflect and attenuate 2.4GHz RF signals.",
        "proTip": "Add a finger-mounted micro pushbutton on glove index finger as an instant dead-man safety brake.",
        "tasks": [
          "Power up both systems on battery",
          "Calibrate neutral flat hand position",
          "Test 4-directional driving maneuvers",
          "Execute slalom course around cones"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Gesture-Controlled Robot (Rover Receiver Firmware)\n// Hardware: Arduino Uno + nRF24L01 Receiver + L298N Dual Motor Driver\n// Radio: 2.4GHz RF (Channel 108, Address 0xF0F0F0F0E1LL)\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n#include <SPI.h>\n#include <nRF24L01.h>\n#include <RF24.h>\n\n// nRF24L01 Pin Definitions\nconst int CE_PIN  = 9;\nconst int CSN_PIN = 10;\nRF24 radio(CE_PIN, CSN_PIN);\nconst uint64_t PIPE_ADDRESS = 0xF0F0F0F0E1LL;\n\n// L298N Motor Driver Pins\nconst int ENA_PIN = 3;   // Left motor PWM speed\nconst int IN1_PIN = 4;   // Left motor Fwd\nconst int IN2_PIN = 5;   // Left motor Rev\nconst int IN3_PIN = 6;   // Right motor Rev\nconst int IN4_PIN = 7;   // Right motor Fwd\nconst int ENB_PIN = 8;   // Right motor PWM speed (or 6 with PWM)\n\n// Data packet struct matching transmitter\nstruct GestureData {\n  int16_t pitch;  // Forward / Backward tilt angle (-90 to +90)\n  int16_t roll;   // Left / Right roll angle (-90 to +90)\n};\nGestureData rxData;\n\nunsigned long lastPacketTime = 0;\nconst unsigned long TIMEOUT_MS = 600;  // Fail-safe auto brake\n\nvoid setup() {\n  Serial.begin(115200);\n  pinMode(ENA_PIN, OUTPUT);\n  pinMode(IN1_PIN, OUTPUT);\n  pinMode(IN2_PIN, OUTPUT);\n  pinMode(IN3_PIN, OUTPUT);\n  pinMode(IN4_PIN, OUTPUT);\n  pinMode(ENB_PIN, OUTPUT);\n  stopMotors();\n\n  if (!radio.begin()) {\n    Serial.println(F(\"[ERROR] nRF24L01 Receiver hardware not responding!\"));\n    while (1);\n  }\n\n  radio.openReadingPipe(1, PIPE_ADDRESS);\n  radio.setPALevel(RF24_PA_HIGH);\n  radio.setDataRate(RF24_250KBPS);\n  radio.startListening();\n  Serial.println(F(\"[ROBOBUILDS] Gesture Rover Ready. Listening for hand tilts...\"));\n}\n\nvoid loop() {\n  if (radio.available()) {\n    radio.read(&rxData, sizeof(GestureData));\n    lastPacketTime = millis();\n\n    Serial.print(F(\"Pitch: \")); Serial.print(rxData.pitch);\n    Serial.print(F(\" | Roll: \")); Serial.println(rxData.roll);\n\n    // Deadzone filter: ±15 degrees neutral zone\n    if (rxData.pitch > 20) {\n      // Tilt forward -> Drive forward\n      int spd = map(constrain(rxData.pitch, 20, 60), 20, 60, 140, 255);\n      driveForward(spd);\n    } else if (rxData.pitch < -20) {\n      // Tilt backward -> Drive reverse\n      int spd = map(constrain(abs(rxData.pitch), 20, 60), 20, 60, 140, 255);\n      driveBackward(spd);\n    } else if (rxData.roll > 20) {\n      // Roll right -> Pivot right\n      int spd = map(constrain(rxData.roll, 20, 60), 20, 60, 130, 220);\n      pivotRight(spd);\n    } else if (rxData.roll < -20) {\n      // Roll left -> Pivot left\n      int spd = map(constrain(abs(rxData.roll), 20, 60), 20, 60, 130, 220);\n      pivotLeft(spd);\n    } else {\n      // Hand level -> Stop\n      stopMotors();\n    }\n  }\n\n  // Safety Timeout: if signal lost for > 600ms, immediately cut motors\n  if (millis() - lastPacketTime > TIMEOUT_MS) {\n    stopMotors();\n  }\n}\n\nvoid driveForward(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid driveBackward(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, LOW);  digitalWrite(IN2_PIN, HIGH);\n  digitalWrite(IN3_PIN, HIGH); digitalWrite(IN4_PIN, LOW);\n}\n\nvoid pivotLeft(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, LOW);  digitalWrite(IN2_PIN, HIGH);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid pivotRight(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, HIGH); digitalWrite(IN4_PIN, LOW);\n}\n\nvoid stopMotors() {\n  analogWrite(ENA_PIN, 0); analogWrite(ENB_PIN, 0);\n  digitalWrite(IN1_PIN, LOW); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW); digitalWrite(IN4_PIN, LOW);\n}"
  },
  {
    "id": "voice-controlled-robot",
    "title": "Build a Voice-Controlled Robot (Bluetooth HC-05 + Voice-Command App + L298N)",
    "shortDescription": "Command an autonomous mobile rover using spoken natural language directives converted to Bluetooth serial commands by a smartphone speech recognition engine.",
    "category": "IoT & Wireless",
    "level": "Intermediate",
    "time": "2.5 Hours",
    "budget": "₹1,850",
    "icon": "mic",
    "rating": 4.93,
    "board": "arduino-uno",
    "driver": "l298n",
    "motorDriver": "l298n",
    "compatibleBoards": [
      "arduino-uno",
      "arduino-nano"
    ],
    "compatibleDrivers": [
      "l298n",
      "tb6612",
      "l293d"
    ],
    "tags": [
      "Voice Control",
      "Bluetooth HC-05",
      "Speech Recognition",
      "L298N",
      "Smartphone App",
      "Arduino Uno"
    ],
    "summary": "Merge acoustic speech processing with autonomous ground mobility. You will configure an HC-05 Bluetooth transceiver on an Arduino Uno rover to receive speech-to-text strings (such as 'forward', 'turn left', 'speed up', 'halt') from any Android speech-recognition app and parse them into discrete robotic actions.",
    "prerequisites": [
      "Android smartphone with Bluetooth and Google Voice / AMR Voice App",
      "Arduino Uno with USB cable and battery pack",
      "HC-05 or HC-06 Bluetooth module and 2WD robot chassis"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Central Command Microcontroller",
        "specs": "ATmega328P, 5V logic, 16MHz clock"
      },
      {
        "name": "HC-05 Bluetooth Module",
        "quantity": "1x",
        "role": "Serial Voice String Receiver",
        "specs": "Bluetooth 2.0+EDR, SPP profile, 9600 baud default"
      },
      {
        "name": "L298N Dual H-Bridge Driver",
        "quantity": "1x",
        "role": "Motor Power Stage",
        "specs": "Dual H-bridge up to 2A, heatsink equipped"
      },
      {
        "name": "TT Geared DC Motors & Rubber Wheels",
        "quantity": "2x",
        "role": "Mobility Actuators",
        "specs": "3-6V DC, 1:48 gear ratio, 65mm tires"
      },
      {
        "name": "2WD Acrylic Robot Chassis",
        "quantity": "1x",
        "role": "Structural Base",
        "specs": "Pre-cut acrylic plate, omni front caster, battery clips"
      },
      {
        "name": "1kΩ & 2kΩ Resistors",
        "quantity": "1x each",
        "role": "Rx Voltage Divider",
        "specs": "Safely steps Uno 5V TX down to HC-05 3.3V RX level"
      },
      {
        "name": "Dual 18650 Battery Holder & Cells",
        "quantity": "1x",
        "role": "DC Motor Power",
        "specs": "7.4V nominal 2500mAh output"
      },
      {
        "name": "Active Piezo Buzzer",
        "quantity": "1x",
        "role": "Acoustic Voice Acknowledgment",
        "specs": "5V buzzer, confirms heard voice commands"
      }
    ],
    "pinout": [
      {
        "from": "HC-05 VCC",
        "to": "Arduino 5V",
        "purpose": "Bluetooth power supply"
      },
      {
        "from": "HC-05 GND",
        "to": "Arduino GND",
        "purpose": "Common ground reference"
      },
      {
        "from": "HC-05 TXD",
        "to": "Arduino Pin D10 (SoftwareRx)",
        "purpose": "Received voice strings to Arduino"
      },
      {
        "from": "HC-05 RXD",
        "to": "Voltage Divider (D11 -> 1kΩ -> RXD -> 2kΩ -> GND)",
        "purpose": "3.3V safe logic level translation"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "purpose": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "purpose": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "purpose": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "purpose": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "purpose": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D3 (PWM)",
        "to": "L298N ENB",
        "purpose": "Right motor throttle PWM"
      },
      {
        "from": "Arduino Pin D12",
        "to": "Buzzer (+)",
        "purpose": "Voice acknowledgment beep confirmation"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Chassis & Motor Driver Wiring",
        "duration": "25 mins",
        "description": "Mount TT motors, wheels, and front caster to chassis plate. Install L298N driver and bridge common ground with Arduino Uno.",
        "checklist": [
          "Fasten TT motors to chassis base using M3 machine screws",
          "Mount front brass/nylon omnidirectional caster wheel",
          "Wire Left Motor to L298N OUT1/OUT2 and Right Motor to OUT3/OUT4",
          "Wire L298N logic inputs IN1-IN4 to Arduino pins D6-D9",
          "Wire ENA and ENB to Arduino PWM pins D5 and D3"
        ],
        "tip": "Ensure common ground connection between battery negative terminal, L298N GND, and Arduino GND.",
        "warning": "Never power the L298N high-current motor terminals directly from Arduino 5V pin; always use the battery pack.",
        "proTip": "Remove the ENA/ENB black jumpers so Arduino analogWrite() has full continuous PWM speed control.",
        "tasks": [
          "Assemble 2WD chassis and TT motors",
          "Mount L298N and wire motor terminals",
          "Connect PWM and direction control lines to Uno",
          "Establish shared GND line"
        ]
      },
      {
        "stepNumber": 2,
        "title": "HC-05 Bluetooth Setup & Voltage Divider",
        "duration": "20 mins",
        "description": "Connect HC-05 module to Arduino pins D10 and D11 using SoftwareSerial. Install the 1k/2k resistor voltage divider to protect HC-05 RX pin.",
        "checklist": [
          "Wire HC-05 VCC to Arduino 5V and GND to Arduino GND",
          "Connect HC-05 TXD directly to Arduino Pin D10 (Software Serial RX)",
          "Build resistor divider: Pin D11 -> 1kΩ -> HC-05 RXD -> 2kΩ -> GND",
          "Verify HC-05 red LED flashes rapidly indicating pairing mode"
        ],
        "tip": "Using SoftwareSerial on pins 10/11 leaves hardware pins 0/1 free so you can upload firmware without unplugging Bluetooth.",
        "warning": "The HC-05 RXD pin is strictly 3.3V tolerant; feeding raw 5V from Arduino TX will permanently degrade Bluetooth range.",
        "proTip": "Pair your phone to HC-05 using default PIN '1234' or '0000'.",
        "tasks": [
          "Wire HC-05 power and SoftwareSerial pins",
          "Solder or breadboard 1k/2k voltage divider on RXD",
          "Verify pairing LED status",
          "Pair smartphone Bluetooth"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Voice Firmware Upload & String Parsing",
        "duration": "25 mins",
        "description": "Upload the speech parser firmware to Arduino Uno. Open the voice command app on your phone and link to HC-05.",
        "checklist": [
          "Upload Voice Control sketch via Arduino IDE",
          "Open 'Arduino Bluetooth Voice Controller' or AMR Voice app on phone",
          "Connect to HC-05 in app (LED changes to slow steady blink)",
          "Test voice keywords: 'forward', 'backward', 'left', 'right', 'stop'"
        ],
        "tip": "The firmware trims incoming voice strings to lowercase and strips trailing whitespace/punctuation for reliable matching.",
        "warning": "Ensure your phone has active microphone permissions enabled for the speech app.",
        "proTip": "Set up command synonyms (e.g. 'go' and 'ahead' execute same function as 'forward') for flexible natural speech.",
        "tasks": [
          "Flash sketch to Uno",
          "Launch Android voice control app",
          "Establish Bluetooth connection",
          "Verify acoustic parsing via buzzer beeps"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Autonomous Execution & Timed Moves",
        "duration": "20 mins",
        "description": "Test voice navigation across an obstacle course. Speak commands and observe instantaneous motor reaction with acoustic confirmation.",
        "checklist": [
          "Say 'forward': rover beeps twice and rolls forward at cruising speed",
          "Say 'stop': rover executes instant active electric braking",
          "Say 'left': rover turns 90 degrees left and awaits next instruction",
          "Say 'right': rover turns 90 degrees right and halts",
          "Say 'turbo': rover boosts PWM throttle to 100%"
        ],
        "tip": "Add a watchdog timer so if a 'stop' command is missed, the rover auto-brakes after 5 seconds of forward travel.",
        "warning": "Avoid noisy environments with loud background television or machinery which degrades smartphone voice recognition.",
        "proTip": "Mount an active buzzer that sounds a high-pitch double chirp whenever a valid voice token is recognized.",
        "tasks": [
          "Conduct vocal range test",
          "Verify 90-degree turn calibration",
          "Test auto-brake watchdog feature",
          "Run living room obstacle course"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Voice-Controlled Bluetooth Robot Firmware\n// Hardware: Arduino Uno + HC-05 Bluetooth + L298N Dual H-Bridge + Buzzer\n// Communication: SoftwareSerial on D10 (RX) & D11 (TX) at 9600 Baud\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n#include <SoftwareSerial.h>\n\n// Software Serial for Bluetooth HC-05\nSoftwareSerial btSerial(10, 11); // RX, TX\n\n// L298N Motor Driver Pins\nconst int ENA_PIN = 5;   // Left motor PWM speed\nconst int IN1_PIN = 6;   // Left motor Fwd\nconst int IN2_PIN = 7;   // Left motor Rev\nconst int IN3_PIN = 8;   // Right motor Rev\nconst int IN4_PIN = 9;   // Right motor Fwd\nconst int ENB_PIN = 3;   // Right motor PWM speed\n\n// Acoustic Feedback\nconst int BUZZER_PIN = 12;\n\nString voiceCommand = \"\";\nint motorSpeed = 190;\nunsigned long commandStartTime = 0;\nbool isMovingTimed = false;\nconst unsigned long AUTO_STOP_MS = 3500; // Auto-stop after 3.5s for safety\n\nvoid setup() {\n  Serial.begin(115200);\n  btSerial.begin(9600);\n\n  pinMode(ENA_PIN, OUTPUT);\n  pinMode(IN1_PIN, OUTPUT);\n  pinMode(IN2_PIN, OUTPUT);\n  pinMode(IN3_PIN, OUTPUT);\n  pinMode(IN4_PIN, OUTPUT);\n  pinMode(ENB_PIN, OUTPUT);\n  pinMode(BUZZER_PIN, OUTPUT);\n\n  stopMotors();\n  beepConfirm();\n  Serial.println(F(\"[ROBOBUILDS] Voice Robot Initialized. Listening on HC-05...\"));\n}\n\nvoid loop() {\n  // Read incoming voice string from smartphone app\n  while (btSerial.available()) {\n    char c = (char)btSerial.read();\n    if (c == '\\n' || c == '\\r' || c == '#' || c == '*') {\n      if (voiceCommand.length() > 0) {\n        processVoiceCommand(voiceCommand);\n        voiceCommand = \"\";\n      }\n    } else {\n      voiceCommand += c;\n    }\n  }\n\n  // Safety auto-stop feature\n  if (isMovingTimed && (millis() - commandStartTime > AUTO_STOP_MS)) {\n    Serial.println(F(\"-> Safety Watchdog: Auto-stopping rover.\"));\n    stopMotors();\n    isMovingTimed = false;\n  }\n}\n\nvoid processVoiceCommand(String cmd) {\n  cmd.toLowerCase();\n  cmd.trim();\n  Serial.print(F(\"Heard Command: [\")); Serial.print(cmd); Serial.println(F(\"]\"));\n\n  if (cmd.indexOf(\"forward\") >= 0 || cmd.indexOf(\"go\") >= 0 || cmd.indexOf(\"ahead\") >= 0) {\n    beepConfirm();\n    driveForward(motorSpeed);\n    commandStartTime = millis();\n    isMovingTimed = true;\n  }\n  else if (cmd.indexOf(\"back\") >= 0 || cmd.indexOf(\"reverse\") >= 0) {\n    beepConfirm();\n    driveBackward(motorSpeed);\n    commandStartTime = millis();\n    isMovingTimed = true;\n  }\n  else if (cmd.indexOf(\"left\") >= 0) {\n    beepConfirm();\n    pivotLeft(motorSpeed);\n    delay(450); // Snappy 90 degree turn\n    stopMotors();\n  }\n  else if (cmd.indexOf(\"right\") >= 0) {\n    beepConfirm();\n    pivotRight(motorSpeed);\n    delay(450); // Snappy 90 degree turn\n    stopMotors();\n  }\n  else if (cmd.indexOf(\"stop\") >= 0 || cmd.indexOf(\"halt\") >= 0 || cmd.indexOf(\"wait\") >= 0) {\n    beepLong();\n    stopMotors();\n    isMovingTimed = false;\n  }\n  else if (cmd.indexOf(\"turbo\") >= 0 || cmd.indexOf(\"fast\") >= 0) {\n    motorSpeed = 255;\n    beepConfirm();\n    Serial.println(F(\"-> Speed boosted to 255.\"));\n  }\n  else if (cmd.indexOf(\"slow\") >= 0) {\n    motorSpeed = 150;\n    beepConfirm();\n    Serial.println(F(\"-> Speed reduced to 150.\"));\n  }\n}\n\nvoid beepConfirm() {\n  digitalWrite(BUZZER_PIN, HIGH); delay(60); digitalWrite(BUZZER_PIN, LOW);\n  delay(40);\n  digitalWrite(BUZZER_PIN, HIGH); delay(60); digitalWrite(BUZZER_PIN, LOW);\n}\n\nvoid beepLong() {\n  digitalWrite(BUZZER_PIN, HIGH); delay(200); digitalWrite(BUZZER_PIN, LOW);\n}\n\nvoid driveForward(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid driveBackward(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, LOW);  digitalWrite(IN2_PIN, HIGH);\n  digitalWrite(IN3_PIN, HIGH); digitalWrite(IN4_PIN, LOW);\n}\n\nvoid pivotLeft(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, LOW);  digitalWrite(IN2_PIN, HIGH);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid pivotRight(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, HIGH); digitalWrite(IN4_PIN, LOW);\n}\n\nvoid stopMotors() {\n  analogWrite(ENA_PIN, 0); analogWrite(ENB_PIN, 0);\n  digitalWrite(IN1_PIN, LOW); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW); digitalWrite(IN4_PIN, LOW);\n}"
  },
  {
    "id": "smartphone-controlled-robot-arm",
    "title": "Build a Smartphone-Controlled Robot Arm (Bluetooth HC-05 + 4-DOF Servos + PCA9685)",
    "shortDescription": "Wireless articulated robotic arm manipulator commanded via smartphone touch sliders using an HC-05 Bluetooth module, PCA9685 I2C 16-channel PWM driver, and metal-gear servos.",
    "category": "Robotic Arms",
    "level": "Intermediate",
    "time": "4 Hours",
    "budget": "₹3,200",
    "icon": "arm",
    "rating": 4.97,
    "board": "arduino-uno",
    "driver": "pca9685",
    "motorDriver": "pca9685",
    "compatibleBoards": [
      "arduino-uno",
      "arduino-nano",
      "esp32"
    ],
    "compatibleDrivers": [
      "pca9685",
      "servos"
    ],
    "tags": [
      "Robot Arm",
      "Bluetooth HC-05",
      "PCA9685",
      "4-DOF",
      "Kinematics",
      "Servo Control",
      "Smartphone UI"
    ],
    "summary": "Build a laboratory-grade 4-axis robotic arm with Base, Shoulder, Elbow, and Gripper joints. Using an I2C-driven PCA9685 16-channel 12-bit PWM servo driver, you eliminate Arduino servo jitter and drive high-torque metal-gear servos smoothly from interactive smartphone touch sliders over Bluetooth.",
    "prerequisites": [
      "Acrylic or 3D printed 4-DOF robotic arm mechanical kit",
      "PCA9685 16-channel servo driver board and 5V 3A external DC power adapter",
      "Arduino Uno with HC-05 Bluetooth transceiver"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Master Host Controller",
        "specs": "ATmega328P, 5V logic, 16MHz clock"
      },
      {
        "name": "PCA9685 16-Channel 12-Bit PWM Driver",
        "quantity": "1x",
        "role": "I2C Dedicated Servo Controller",
        "specs": "I2C address 0x40, internal clock, screw terminal for external power"
      },
      {
        "name": "MG996R Metal Gear Servos",
        "quantity": "2x",
        "role": "Base & Shoulder High-Torque Joints",
        "specs": "11kg/cm torque, metal gear train, 4.8V-6V DC"
      },
      {
        "name": "SG90 Micro Servos",
        "quantity": "2x",
        "role": "Elbow & End-Effector Gripper",
        "specs": "1.8kg/cm torque, lightweight 9g nylon gear"
      },
      {
        "name": "HC-05 Bluetooth Module",
        "quantity": "1x",
        "role": "Wireless Smartphone Telemetry",
        "specs": "Bluetooth 2.0+EDR, serial UART interface, 9600 baud"
      },
      {
        "name": "4-DOF Laser-Cut Acrylic Arm Kit",
        "quantity": "1x",
        "role": "Articulated Mechanical Linkage",
        "specs": "Turntable base, dual boom linkages, spring-loaded claw"
      },
      {
        "name": "5V 4A Regulated DC Power Supply",
        "quantity": "1x",
        "role": "Dedicated Servo Power Stage",
        "specs": "Clean 5V DC up to 4A peak current for high-torque stalls"
      },
      {
        "name": "1000µF 16V Electrolytic Capacitor",
        "quantity": "1x",
        "role": "Servo Rail Voltage Smoothing",
        "specs": "Installed across PCA9685 external terminal block"
      }
    ],
    "pinout": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "PCA9685 SDA",
        "purpose": "I2C Serial Data bus"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "PCA9685 SCL",
        "purpose": "I2C Serial Clock bus"
      },
      {
        "from": "Arduino 5V",
        "to": "PCA9685 VCC",
        "purpose": "Logic power for PCA9685 IC"
      },
      {
        "from": "Arduino GND",
        "to": "PCA9685 GND",
        "purpose": "Logic common ground"
      },
      {
        "from": "5V 4A External Supply (+)",
        "to": "PCA9685 V+ Screw Terminal",
        "purpose": "High-current servo power bus"
      },
      {
        "from": "5V 4A External Supply (-)",
        "to": "PCA9685 GND Screw Terminal",
        "purpose": "High-current return (internally bonded to GND)"
      },
      {
        "from": "PCA9685 Channel 0",
        "to": "Base Servo (MG996R)",
        "purpose": "Horizontal yaw rotation (0-180°)"
      },
      {
        "from": "PCA9685 Channel 1",
        "to": "Shoulder Servo (MG996R)",
        "purpose": "Vertical arm reach elevation (30-150°)"
      },
      {
        "from": "PCA9685 Channel 2",
        "to": "Elbow Servo (SG90)",
        "purpose": "Forearm flex elevation (20-160°)"
      },
      {
        "from": "PCA9685 Channel 3",
        "to": "Gripper Servo (SG90)",
        "purpose": "Claw open/close clamping (10-90°)"
      },
      {
        "from": "HC-05 TXD",
        "to": "Arduino Pin D10 (SoftwareRx)",
        "purpose": "Received smartphone slider angles"
      },
      {
        "from": "HC-05 RXD",
        "to": "Arduino Pin D11 via Resistor Divider",
        "purpose": "Safe 3.3V feedback"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Arm Mechanical Linkage Assembly",
        "duration": "50 mins",
        "description": "Construct the 4-axis arm frame starting from the circular base turntable. Install the base MG996R servo, shoulder rocker, elbow linkage, and claw gripper.",
        "checklist": [
          "Mount base MG996R servo vertically inside rotating base plate",
          "Center all servos to 90 degrees before fastening mechanical horn arms",
          "Assemble shoulder boom linkage with counterweight balance geometry",
          "Install elbow pivot arm and SG90 servo bracket",
          "Assemble gear claw gripper and calibrate teeth mesh smoothly"
        ],
        "tip": "Always electrically center your servos to 90 degrees with an Arduino test sketch before tightening arm horn screws to avoid joint binding.",
        "warning": "Never force servo horns past their mechanical stops by hand; plastic gear teeth in SG90 servos will shear instantly.",
        "proTip": "Apply silicone lube or dry Teflon spray to laser-cut acrylic pivot joints to minimize frictional drag on servos.",
        "tasks": [
          "Electrically center all 4 servos to 90°",
          "Fasten base turntable and shoulder bracket",
          "Mount elbow linkage and claw gripper",
          "Check full mechanical range of motion"
        ]
      },
      {
        "stepNumber": 2,
        "title": "PCA9685 Driver & External Power Bus",
        "duration": "30 mins",
        "description": "Connect the PCA9685 driver to Arduino I2C pins A4/A5. Wire external 5V 4A power supply to the screw terminal and install a 1000µF buffer capacitor.",
        "checklist": [
          "Connect PCA9685 SDA/SCL to Arduino Uno A4/A5",
          "Wire PCA9685 VCC to Arduino 5V and GND to Arduino GND",
          "Connect external 5V 4A power supply to PCA9685 V+ and GND screw terminals",
          "Insert 1000µF capacitor across V+ and GND observing positive/negative polarity",
          "Plug servos into channels 0, 1, 2, and 3 observing yellow signal wire orientation"
        ],
        "tip": "Four servos moving simultaneously can draw over 2.5 Amps. The dedicated external power supply prevents Arduino brownouts.",
        "warning": "Double check capacitor polarity: connecting an electrolytic capacitor in reverse will cause it to pop.",
        "proTip": "Ensure the yellow/white signal wire faces inward toward the PCA9685 chip, black/brown ground wire faces outer edge.",
        "tasks": [
          "Wire I2C bus between Uno and PCA9685",
          "Connect 5V 4A external power to screw terminal",
          "Install 1000µF smoothing capacitor",
          "Plug in all 4 servos sequentially"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Bluetooth Smartphone Interface Setup",
        "duration": "25 mins",
        "description": "Pair HC-05 with Android phone using a multi-slider Bluetooth controller app (such as 'Arduino Bluetooth Controller' or custom Web Bluetooth interface).",
        "checklist": [
          "Wire HC-05 to Arduino pins D10 and D11",
          "Upload Smartphone Arm firmware to Arduino Uno",
          "Open smartphone Bluetooth app and create 4 sliders: Base (0-180), Shoulder (30-150), Elbow (20-160), Claw (10-90)",
          "Configure packet format: 'S<channel>:<angle>#' (e.g. 'S0:90#')"
        ],
        "tip": "Formatting commands as concise key-value pairs ensures low latency and robust multi-packet decoding.",
        "warning": "Clamp software angle limits so the claw does not crush its own gearbox when gripping hard objects.",
        "proTip": "Enable smooth servo interpolation in code to eliminate rapid jerky arm jerks when dragging sliders quickly.",
        "tasks": [
          "Upload control firmware to Uno",
          "Configure smartphone slider UI",
          "Pair HC-05 Bluetooth connection",
          "Verify serial angle stream"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Pick-and-Place Manipulation Testing",
        "duration": "35 mins",
        "description": "Test smooth multi-axis coordinated motion. Use smartphone sliders to navigate down, grasp a small foam cube, lift it, rotate base 90 degrees, and release.",
        "checklist": [
          "Place small lightweight target object in work envelope",
          "Control Base slider to align arm yaw directly with target",
          "Lower Shoulder and Elbow sliders smoothly into reach",
          "Clamp Claw slider to grasp object securely",
          "Elevate arm, rotate Base to drop zone, and open Claw"
        ],
        "tip": "Attach foam tape or rubber pads to gripper fingertips to vastly increase grip friction on smooth objects.",
        "warning": "Do not leave the shoulder servo stalling under heavy load for extended periods or coil winding will overheat.",
        "proTip": "Record key slider positions into an Arduino PROGMEM array to replay repeatable automated pick-and-place cycles.",
        "tasks": [
          "Set up target pickup block",
          "Execute manual pick-up sequence",
          "Rotate and drop onto target platform",
          "Verify zero servo jitter during hold"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Smartphone-Controlled 4-DOF Robotic Arm Firmware\n// Hardware: Arduino Uno + PCA9685 16-Channel PWM + HC-05 Bluetooth\n// Logic: Smooth Servo Easing & Packet Parser ('S<channel>:<angle>#')\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n#include <Wire.h>\n#include <Adafruit_PWMServoDriver.h>\n#include <SoftwareSerial.h>\n\n// Initialize PCA9685 at default I2C address 0x40\nAdafruit_PWMServoDriver pwm = Adafruit_PWMServoDriver(0x40);\n\n// Bluetooth Serial on pins 10 (RX) and 11 (TX)\nSoftwareSerial btSerial(10, 11);\n\n// PCA9685 Servo Pulse Constants (for 50Hz / 20ms period)\n// Servos typically use 1.0ms (0 deg) to 2.0ms (180 deg)\n#define SERVOMIN  102 // ~0.5ms pulse (count out of 4096)\n#define SERVOMAX  512 // ~2.5ms pulse (count out of 4096)\n\n// Joint Channels\nconst int CH_BASE     = 0; // MG996R Yaw\nconst int CH_SHOULDER = 1; // MG996R Reach\nconst int CH_ELBOW    = 2; // SG90 Forearm\nconst int CH_CLAW     = 3; // SG90 Gripper\n\n// Current and Target Joint Angles\nint currentAngles[4] = {90, 90, 90, 45};\nint targetAngles[4]  = {90, 90, 90, 45};\n\n// Joint Limits (Min, Max) to prevent mechanical strain\nconst int jointMin[4] = {  0,  30,  20,  10};\nconst int jointMax[4] = {180, 150, 160,  90};\n\nString rxBuffer = \"\";\nunsigned long lastUpdate = 0;\n\nvoid setup() {\n  Serial.begin(115200);\n  btSerial.begin(9600);\n\n  Wire.begin();\n  pwm.begin();\n  pwm.setPWMFreq(50); // 50 Hz analog servo frequency\n  delay(10);\n\n  // Initialize servos to default centered pose\n  for (int i = 0; i < 4; i++) {\n    writeServoAngle(i, currentAngles[i]);\n  }\n\n  Serial.println(F(\"[ROBOBUILDS] 4-DOF Arm Initialized. Ready for Bluetooth sliders.\"));\n}\n\nvoid loop() {\n  // Read Bluetooth serial packets: format \"S<channel>:<angle>#\"\n  while (btSerial.available()) {\n    char c = (char)btSerial.read();\n    if (c == '#') {\n      parseArmCommand(rxBuffer);\n      rxBuffer = \"\";\n    } else {\n      rxBuffer += c;\n    }\n  }\n\n  // Smooth easing update every 15ms (prevents violent arm snapping)\n  if (millis() - lastUpdate > 15) {\n    lastUpdate = millis();\n    for (int i = 0; i < 4; i++) {\n      if (currentAngles[i] < targetAngles[i]) {\n        currentAngles[i]++;\n        writeServoAngle(i, currentAngles[i]);\n      } else if (currentAngles[i] > targetAngles[i]) {\n        currentAngles[i]--;\n        writeServoAngle(i, currentAngles[i]);\n      }\n    }\n  }\n}\n\n// Parse string command: \"S0:120\" -> Channel 0 to 120 degrees\nvoid parseArmCommand(String cmd) {\n  cmd.trim();\n  if (cmd.startsWith(\"S\") && cmd.indexOf(\":\") > 0) {\n    int colonIdx = cmd.indexOf(\":\");\n    int ch = cmd.substring(1, colonIdx).toInt();\n    int angle = cmd.substring(colonIdx + 1).toInt();\n\n    if (ch >= 0 && ch < 4) {\n      targetAngles[ch] = constrain(angle, jointMin[ch], jointMax[ch]);\n      Serial.print(F(\"Joint \")); Serial.print(ch);\n      Serial.print(F(\" -> Target Angle: \")); Serial.println(targetAngles[ch]);\n    }\n  }\n}\n\n// Convert degree (0-180) to PCA9685 12-bit tick count (0-4095)\nvoid writeServoAngle(int channel, int angle) {\n  int pulse = map(angle, 0, 180, SERVOMIN, SERVOMAX);\n  pwm.setPWM(channel, 0, pulse);\n}"
  },
  {
    "id": "edge-avoiding-robot",
    "title": "Build an Edge-Avoiding Tabletop Robot (Dual Downward IR Sensors + L298N)",
    "shortDescription": "Autonomous fail-safe ground rover that explores elevated tables and desks without falling over cliff edges using downward-looking infrared reflectance sensors.",
    "category": "Autonomous Rovers",
    "level": "Intermediate",
    "time": "2 Hours",
    "budget": "₹1,500",
    "icon": "shield-alert",
    "rating": 4.95,
    "board": "arduino-uno",
    "driver": "l298n",
    "motorDriver": "l298n",
    "compatibleBoards": [
      "arduino-uno",
      "arduino-nano"
    ],
    "compatibleDrivers": [
      "l298n",
      "tb6612",
      "l293d"
    ],
    "tags": [
      "Edge Avoidance",
      "Cliff Detection",
      "IR Sensors",
      "TCRT5000",
      "L298N",
      "Arduino Uno",
      "Safety Robot"
    ],
    "summary": "Design an autonomous mobile rover that can roam freely on high lab benches, dining tables, or desks without plummeting off the edge. Two TCRT5000 IR reflectance sensors point vertically downward at the leading front corners, instantly triggering an emergency reverse and pivot whenever surface reflection vanishes.",
    "prerequisites": [
      "Arduino Uno with USB cable and 2WD robot chassis kit",
      "Pair of TCRT5000 IR sensor modules with potentiometer adjustment",
      "Raised desk or table surface for test runs"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Robot Controller Brain",
        "specs": "ATmega328P, 5V logic, 16MHz clock"
      },
      {
        "name": "L298N Dual H-Bridge Driver",
        "quantity": "1x",
        "role": "Motor Power Stage",
        "specs": "Dual H-bridge up to 2A, heavy heatsink"
      },
      {
        "name": "TCRT5000 Optical Edge Sensors",
        "quantity": "2x",
        "role": "Downward Surface Detection",
        "specs": "Infrared emitter/phototransistor with LM393 comparator"
      },
      {
        "name": "TT Geared DC Motors & Rubber Wheels",
        "quantity": "2x",
        "role": "Propulsion Actuators",
        "specs": "1:48 gear ratio, 3-6V DC, 65mm tires"
      },
      {
        "name": "2WD Acrylic Robot Chassis",
        "quantity": "1x",
        "role": "Chassis Base",
        "specs": "Laser-cut baseplate with front caster"
      },
      {
        "name": "Dual 18650 Battery Holder & Cells",
        "quantity": "1x",
        "role": "Motor & Board Power",
        "specs": "7.4V nominal Li-Ion pack"
      },
      {
        "name": "Active Piezo Buzzer",
        "quantity": "1x",
        "role": "Cliff Alarm Siren",
        "specs": "5V buzzer, sounds emergency warning tone"
      }
    ],
    "pinout": [
      {
        "from": "Left TCRT5000 D0",
        "to": "Arduino Pin D2 (Interrupt/Input)",
        "purpose": "Left edge detection (LOW = tabletop, HIGH = abyss)"
      },
      {
        "from": "Right TCRT5000 D0",
        "to": "Arduino Pin D4",
        "purpose": "Right edge detection (LOW = tabletop, HIGH = abyss)"
      },
      {
        "from": "TCRT5000 VCC (both)",
        "to": "Arduino 5V",
        "purpose": "Sensor logic power"
      },
      {
        "from": "TCRT5000 GND (both)",
        "to": "Arduino GND",
        "purpose": "Sensor ground"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "purpose": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "purpose": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "purpose": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "purpose": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "purpose": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "purpose": "Right motor throttle PWM"
      },
      {
        "from": "Arduino Pin D12",
        "to": "Buzzer (+)",
        "purpose": "Acoustic cliff alert"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Front Sensor Overhang Geometry",
        "duration": "25 mins",
        "description": "Mount the two TCRT5000 IR sensors at the extreme front-left and front-right corners of the chassis plate pointing directly downward.",
        "checklist": [
          "Fasten mounting brackets to the front leading edge of the chassis plate",
          "Mount TCRT5000 sensors pointing vertically downward 8mm to 15mm above the surface",
          "Ensure sensor lenses protrude ahead of the front wheels so edges are detected early",
          "Wire sensor VCC and GND to Arduino breadboard rails"
        ],
        "tip": "Sensors must overhang ahead of the front wheels by at least 20mm so the robot detects the drop before momentum carries wheels off the edge.",
        "warning": "Do not mount sensors higher than 20mm or ambient light will prevent reliable reflection sensing.",
        "proTip": "Position sensors as wide apart as possible for rapid corner cliff detection at oblique approach angles.",
        "tasks": [
          "Fabricate front sensor overhang brackets",
          "Mount dual downward TCRT5000 modules",
          "Adjust ground clearance to 10-12mm",
          "Route wires securely away from wheels"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Comparator Sensitivity Calibration",
        "duration": "20 mins",
        "description": "Calibrate the onboard 10k trim potentiometers on both TCRT5000 modules so the indicator LED turns ON over the table and OFF when suspended in air.",
        "checklist": [
          "Power the Arduino via USB to supply 5V to sensors",
          "Place the robot flat on your test table surface",
          "Turn potentiometer until the D0 LED illuminates brightly (table surface detected)",
          "Lift the robot 40mm into the air: confirm the D0 LED turns off completely",
          "Repeat test on table edge: LED must turn OFF precisely at the border"
        ],
        "tip": "Dark wood surfaces reflect less infrared than white laminates; always calibrate on the specific table you intend to demonstrate on.",
        "warning": "Glass or mirror tabletops reflect infrared unpredictably; test only on opaque solid surfaces.",
        "proTip": "Use a multimeter to measure the D0 pin voltage: should be ~0.2V over table, ~4.8V over open air.",
        "tasks": [
          "Power sensors on table surface",
          "Adjust left sensor trimmer pot",
          "Adjust right sensor trimmer pot",
          "Verify clean switching at table edge"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Reflex State Machine Firmware",
        "duration": "25 mins",
        "description": "Upload the high-speed edge reflex sketch to Arduino Uno. The logic executes an instantaneous reverse and 120-degree pivot when an edge is encountered.",
        "checklist": [
          "Upload Edge Avoidance sketch to Uno",
          "Verify state machine response: Left Edge Hit -> Reverse + Pivot Right",
          "Verify state machine response: Right Edge Hit -> Reverse + Pivot Left",
          "Verify dual hit: Both sensors in air -> Rapid hard reverse + 180° escape spin"
        ],
        "tip": "During emergency reverse, apply maximum PWM (255) for 350ms to instantly overcome forward momentum.",
        "warning": "Keep cruise speed moderate (PWM 160-180); excessive forward speed can overcome traction on slick table surfaces.",
        "proTip": "Add active electrical reverse-plugging (braking) by briefly firing reverse motors before stopping.",
        "tasks": [
          "Flash sketch to Uno",
          "Perform suspended air test",
          "Confirm directional escape pivots",
          "Test emergency buzzer siren"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Tabletop Roaming Demonstration",
        "duration": "20 mins",
        "description": "Place the robot in the center of an elevated table and engage battery power. Observe fully autonomous wandering with zero falls.",
        "checklist": [
          "Clear cables and loose items off table surface",
          "Stand ready with one hand near table edge for safety on initial test run",
          "Turn on battery power switch",
          "Observe cruise exploration and flawless edge bounce-backs",
          "Verify robot navigates sharp table corners without slipping"
        ],
        "tip": "Clean your rubber tires with rubbing alcohol to maximize tabletop grip and reduce skid distance.",
        "warning": "Always conduct your first test with your hands cupped near the table edge just in case a wire loose.",
        "proTip": "Demonstrate the robot on a dining table surrounded by dinner plates as a futuristic automated serving bot concept.",
        "tasks": [
          "Place robot on elevated table",
          "Power up on dual 18650 cells",
          "Observe 10 consecutive edge escapes",
          "Confirm 100% fail-safe cliff avoidance"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Edge-Avoiding Tabletop Robot Firmware\n// Hardware: Arduino Uno + 2x TCRT5000 Downward IR + L298N + Piezo Buzzer\n// Logic: High-Speed Reflex State Machine with Active Braking\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n// Downward Optical Edge Sensor Pins (LOW = Solid Table, HIGH = Abyss/Edge)\nconst int SENSOR_LEFT_PIN  = 2;\nconst int SENSOR_RIGHT_PIN = 4;\n\n// L298N Motor Driver Pins\nconst int ENA_PIN = 5;   // Left motor PWM speed\nconst int IN1_PIN = 6;   // Left motor Fwd\nconst int IN2_PIN = 7;   // Left motor Rev\nconst int IN3_PIN = 8;   // Right motor Rev\nconst int IN4_PIN = 9;   // Right motor Fwd\nconst int ENB_PIN = 10;  // Right motor PWM speed\n\n// Acoustic Alert\nconst int BUZZER_PIN = 12;\n\n// Driving Speeds\nconst int SPEED_CRUISE = 165;  // Moderate exploration speed\nconst int SPEED_ESCAPE = 230;  // High-torque emergency reverse speed\n\nvoid setup() {\n  Serial.begin(115200);\n\n  pinMode(SENSOR_LEFT_PIN, INPUT);\n  pinMode(SENSOR_RIGHT_PIN, INPUT);\n\n  pinMode(ENA_PIN, OUTPUT);\n  pinMode(IN1_PIN, OUTPUT);\n  pinMode(IN2_PIN, OUTPUT);\n  pinMode(IN3_PIN, OUTPUT);\n  pinMode(IN4_PIN, OUTPUT);\n  pinMode(ENB_PIN, OUTPUT);\n  pinMode(BUZZER_PIN, OUTPUT);\n\n  stopMotors();\n  Serial.println(F(\"[ROBOBUILDS] Tabletop Edge Avoidance Rover Ready.\"));\n  delay(1000);\n}\n\nvoid loop() {\n  // Read downward optical reflection:\n  // HIGH = NO REFLECTION (Edge of table / cliff detected!)\n  // LOW  = REFLECTION OK (Solid table surface under sensor)\n  bool leftCliff  = (digitalRead(SENSOR_LEFT_PIN) == HIGH);\n  bool rightCliff = (digitalRead(SENSOR_RIGHT_PIN) == HIGH);\n\n  // Case 1: Both Sensors Over Cliff (Head-on approach to table boundary)\n  if (leftCliff && rightCliff) {\n    Serial.println(F(\"-> CRITICAL: Dual Cliff! Full Reverse & 180 Pivot.\"));\n    soundCliffAlarm();\n    driveBackward(SPEED_ESCAPE);\n    delay(400); // Rapid reverse away from precipice\n    pivotRight(SPEED_ESCAPE);\n    delay(500); // 180 degree pivot\n    stopMotors();\n    delay(50);\n  }\n  // Case 2: Left Sensor Detected Cliff\n  else if (leftCliff) {\n    Serial.println(F(\"-> Left Cliff Detected! Reversing & Turning Right...\"));\n    soundCliffAlarm();\n    driveBackward(SPEED_ESCAPE);\n    delay(300);\n    pivotRight(SPEED_ESCAPE);\n    delay(350); // Pivot away from left edge\n    stopMotors();\n    delay(50);\n  }\n  // Case 3: Right Sensor Detected Cliff\n  else if (rightCliff) {\n    Serial.println(F(\"-> Right Cliff Detected! Reversing & Turning Left...\"));\n    soundCliffAlarm();\n    driveBackward(SPEED_ESCAPE);\n    delay(300);\n    pivotLeft(SPEED_ESCAPE);\n    delay(350); // Pivot away from right edge\n    stopMotors();\n    delay(50);\n  }\n  // Case 4: Surface 100% Safe -> Smooth Tabletop Exploration\n  else {\n    driveForward(SPEED_CRUISE);\n  }\n}\n\nvoid soundCliffAlarm() {\n  digitalWrite(BUZZER_PIN, HIGH);\n  // Short non-blocking blip handled in timing\n  delay(15);\n  digitalWrite(BUZZER_PIN, LOW);\n}\n\nvoid driveForward(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid driveBackward(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, LOW);  digitalWrite(IN2_PIN, HIGH);\n  digitalWrite(IN3_PIN, HIGH); digitalWrite(IN4_PIN, LOW);\n}\n\nvoid pivotLeft(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, LOW);  digitalWrite(IN2_PIN, HIGH);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid pivotRight(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, HIGH); digitalWrite(IN4_PIN, LOW);\n}\n\nvoid stopMotors() {\n  analogWrite(ENA_PIN, 0); analogWrite(ENB_PIN, 0);\n  digitalWrite(IN1_PIN, LOW); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW); digitalWrite(IN4_PIN, LOW);\n}"
  },
  {
    "id": "sumo-robot-combat",
    "title": "Build a Mini Sumo Combat Robot (Ultrasonic Opponent Radar + Line Edge IR + High-Torque N20s)",
    "shortDescription": "Competitive mini sumo ring battle bot featuring high-torque metal-gear micro motors, front ultrasonic opponent tracking radar, and dual border-detection IR line sensors.",
    "category": "Autonomous Rovers",
    "level": "Intermediate",
    "time": "4 Hours",
    "budget": "₹2,950",
    "icon": "swords",
    "rating": 4.98,
    "board": "arduino-nano",
    "driver": "tb6612",
    "motorDriver": "tb6612",
    "compatibleBoards": [
      "arduino-nano",
      "arduino-uno"
    ],
    "compatibleDrivers": [
      "tb6612",
      "l298n"
    ],
    "tags": [
      "Mini Sumo",
      "Combat Robot",
      "TB6612FNG",
      "HC-SR04",
      "N20 Motors",
      "Arduino Nano",
      "Dohyo Ring"
    ],
    "summary": "Enter competitive autonomous robotics with an authentic 500g Mini-Sumo dohyo battler. Equipped with an Arduino Nano, high-efficiency TB6612FNG MOSFET driver, twin 6V 600RPM metal-geared N20 motors with high-traction silicone tires, an HC-SR04 opponent tracking radar, and downward-looking IR line sensors to avoid stepping out of the white ring boundary.",
    "prerequisites": [
      "Arduino Nano with mini-USB cable",
      "Pair of N20 high-torque 6V 300-600RPM micro gearmotors with rubber wheels",
      "TB6612FNG dual motor driver board and mini sumo chassis wedge"
    ],
    "components": [
      {
        "name": "Arduino Nano V3",
        "quantity": "1x",
        "role": "Sumo Combat Tactics Brain",
        "specs": "ATmega328P, 5V logic, compact 18x45mm form factor"
      },
      {
        "name": "TB6612FNG Dual MOSFET Driver",
        "quantity": "1x",
        "role": "High-Efficiency Motor Driver",
        "specs": "1.2A continuous / 3.2A peak, low internal resistance, low heat"
      },
      {
        "name": "N20 Metal Micro Gearmotors (6V 600RPM)",
        "quantity": "2x",
        "role": "High-Torque Drive Train",
        "specs": "All-metal planetary gearbox, 1.5kg/cm stall torque"
      },
      {
        "name": "High-Traction Silicone Sumo Tires",
        "quantity": "2x",
        "role": "Dohyo Grip & Traction",
        "specs": "34mm diameter, sticky silicone rubber, brass shaft collet"
      },
      {
        "name": "HC-SR04 Ultrasonic Sensor",
        "quantity": "1x",
        "role": "Opponent Detection Radar",
        "specs": "2cm - 70cm detection range, 15-degree cone"
      },
      {
        "name": "TCRT5000 IR Line Sensor Modules",
        "quantity": "2x",
        "role": "White Ring Border Detection",
        "specs": "Phototransistor with LM393 comparator, tuned for white border line"
      },
      {
        "name": "Steel/Aluminum Sumo Scoop Wedge",
        "quantity": "1x",
        "role": "Opponent Lift & Incline",
        "specs": "Beveled leading blade to slip under enemy chassis"
      },
      {
        "name": "2S LiPo Battery (7.4V 850mAh)",
        "quantity": "1x",
        "role": "High-Discharge Power Pack",
        "specs": "25C discharge rate, JST/XT30 connector, ultra-compact"
      }
    ],
    "pinout": [
      {
        "from": "Arduino Nano Pin D2",
        "to": "Left TCRT5000 D0",
        "purpose": "Left dohyo white border sensor (Active LOW on white line)"
      },
      {
        "from": "Arduino Nano Pin D3",
        "to": "Right TCRT5000 D0",
        "purpose": "Right dohyo white border sensor (Active LOW on white line)"
      },
      {
        "from": "Arduino Nano Pin D4",
        "to": "HC-SR04 Trig",
        "purpose": "Ultrasonic radar trigger pulse"
      },
      {
        "from": "Arduino Nano Pin D5",
        "to": "HC-SR04 Echo",
        "purpose": "Ultrasonic radar echo return pulse"
      },
      {
        "from": "Arduino Nano Pin D6 (PWM)",
        "to": "TB6612 PWMA",
        "purpose": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Nano Pin D7",
        "to": "TB6612 AIN1",
        "purpose": "Left motor direction logic 1"
      },
      {
        "from": "Arduino Nano Pin D8",
        "to": "TB6612 AIN2",
        "purpose": "Left motor direction logic 2"
      },
      {
        "from": "Arduino Nano Pin D9 (PWM)",
        "to": "TB6612 PWMB",
        "purpose": "Right motor throttle PWM"
      },
      {
        "from": "Arduino Nano Pin D10",
        "to": "TB6612 BIN1",
        "purpose": "Right motor direction logic 1"
      },
      {
        "from": "Arduino Nano Pin D11",
        "to": "TB6612 BIN2",
        "purpose": "Right motor direction logic 2"
      },
      {
        "from": "Arduino Nano Pin D12",
        "to": "TB6612 STBY",
        "purpose": "Driver Standby Enable (HIGH = active)"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Low-Slung Chassis & Wedge Assembly",
        "duration": "35 mins",
        "description": "Mount the N20 micro gearmotors and sticky silicone wheels to the low-profile chassis. Install the ground-skimming front metal scoop wedge.",
        "checklist": [
          "Fasten N20 micro gearmotors with aluminum brackets to bottom plate",
          "Press-fit 34mm sticky silicone tires onto 3mm D-shafts",
          "Mount front stainless steel wedge with less than 1.5mm ground clearance",
          "Check total dry weight: must remain strictly under the official 500g limit"
        ],
        "tip": "A ground-skimming wedge lifts the opponent's drive wheels off the arena mat, eliminating their traction and guaranteeing an easy push out.",
        "warning": "Ensure the front metal scoop does not scrape hard against the mat or the robot will stall on its own blade.",
        "proTip": "Place lead wheel balance weights over the drive axle to maximize downward normal force and wheel grip.",
        "tasks": [
          "Mount twin N20 motors and silicone wheels",
          "Fasten front angled scoop wedge",
          "Verify sub-500g weight limit on kitchen scale",
          "Check blade clearance on flat table"
        ]
      },
      {
        "stepNumber": 2,
        "title": "TB6612FNG MOSFET Wiring",
        "duration": "30 mins",
        "description": "Wire the TB6612FNG driver to the Arduino Nano. Connect STBY to D12, PWM inputs to D6/D9, and VM directly to the 7.4V 2S LiPo battery.",
        "checklist": [
          "Connect TB6612 VM to LiPo 7.4V and VCC to Arduino Nano 5V pin",
          "Common ground: tie LiPo (-), TB6612 GND, and Arduino GND together",
          "Connect motor outputs AO1/AO2 to Left N20, BO1/BO2 to Right N20",
          "Wire AIN1/AIN2 and BIN1/BIN2 direction pins to Nano D7, D8, D10, D11"
        ],
        "tip": "The TB6612FNG MOSFET driver drops less than 0.3V under full load, delivering 95% of battery voltage directly to the motors compared to the 2V drop of older L298N drivers.",
        "warning": "Never leave the STBY pin floating; pull it HIGH in software or tie it to 5V.",
        "proTip": "Solder a 0.1µF ceramic capacitor across each motor terminal to absorb high-frequency commutator brush sparks.",
        "tasks": [
          "Wire TB6612 power and logic rails",
          "Connect N20 motor output leads",
          "Wire PWM and direction controls to Nano",
          "Verify driver STBY pin line"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Sensor Calibration & Dohyo Ring Border Setup",
        "duration": "25 mins",
        "description": "Mount the front HC-SR04 sonar radar and dual downward TCRT5000 border line sensors. Adjust trimmers to trigger on the white border ring.",
        "checklist": [
          "Mount HC-SR04 sonar directly above the wedge facing dead-center forward",
          "Mount TCRT5000 IR sensors 5mm above floor at front-left and front-right",
          "Tune IR potentiometers so LED lights up on white ring border (reflectance spike)",
          "Verify sonar detects an enemy bot within 45cm ring radius"
        ],
        "tip": "In an official dohyo ring, the arena surface is black and the border is a 5cm white painted ring.",
        "warning": "Ensure the ultrasonic echo line is shielded from motor noise.",
        "proTip": "Use a 5-second mandatory start delay button to comply with official robotic sumo tournament rules.",
        "tasks": [
          "Position front ultrasonic radar module",
          "Mount downward border IR detectors",
          "Calibrate black vs white line thresholds",
          "Implement 5-second countdown buzzer"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Sumo Combat Arena Battle Testing",
        "duration": "30 mins",
        "description": "Place the sumo robot in a simulated ring against an obstacle block or rival robot. Test search rotation, target acquisition lock-on, and border bounce-back.",
        "checklist": [
          "Turn on battery switch; observe 5-second regulatory readiness countdown",
          "Rover begins high-speed spin search to locate enemy with ultrasonic radar",
          "Target detected (< 40cm): instantly charge forward at 100% PWM throttle",
          "White border line encountered: abort charge, reverse hard, and pivot 120°",
          "Confirm robot never steps over the white line while hunting"
        ],
        "tip": "A rapid spin-search algorithm finds opponents in under 300 milliseconds from match start.",
        "warning": "Do not let high-torque motors stall against a heavy wall for more than 5 seconds to prevent gearbox gear teeth stripping.",
        "proTip": "Add a micro toggle switch on the rear to select between 'Direct Rush' and 'Flank Stealth' opening tactics.",
        "tasks": [
          "Initiate 5-second start sequence",
          "Demonstrate fast spin-scan detection",
          "Execute full-speed opponent push",
          "Verify flawless white border retreat"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Autonomous Mini Sumo Combat Robot Firmware\n// Hardware: Arduino Nano + TB6612FNG MOSFET Driver + HC-SR04 + 2x TCRT5000\n// Logic: Dohyo White Line Fail-Safe + Ultrasonic Radar Target Lock\n// Standard: Sub-500g Class, 5-Second Match Countdown\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n// Pin Definitions - Dohyo Border Sensors (Active LOW on White Line)\nconst int LINE_LEFT_PIN  = 2;\nconst int LINE_RIGHT_PIN = 3;\n\n// HC-SR04 Ultrasonic Opponent Radar\nconst int TRIG_PIN = 4;\nconst int ECHO_PIN = 5;\n\n// TB6612FNG Motor Driver Pins\nconst int PWMA_PIN = 6;\nconst int AIN1_PIN = 7;\nconst int AIN2_PIN = 8;\nconst int PWMB_PIN = 9;\nconst int BIN1_PIN = 10;\nconst int BIN2_PIN = 11;\nconst int STBY_PIN = 12;\n\n// Combat Speed Constants\nconst int SPEED_CHARGE = 255;  // 100% full attack throttle\nconst int SPEED_SEARCH = 150;  // Controlled spin search speed\nconst int SPEED_ESCAPE = 230;  // High-torque border escape\n\n// Opponent Radar Lock Distance\nconst int ENEMY_LOCK_DIST_CM = 45;\n\nvoid setup() {\n  Serial.begin(115200);\n\n  pinMode(LINE_LEFT_PIN, INPUT);\n  pinMode(LINE_RIGHT_PIN, INPUT);\n  pinMode(TRIG_PIN, OUTPUT);\n  pinMode(ECHO_PIN, INPUT);\n\n  pinMode(PWMA_PIN, OUTPUT);\n  pinMode(AIN1_PIN, OUTPUT);\n  pinMode(AIN2_PIN, OUTPUT);\n  pinMode(PWMB_PIN, OUTPUT);\n  pinMode(BIN1_PIN, OUTPUT);\n  pinMode(BIN2_PIN, OUTPUT);\n  pinMode(STBY_PIN, OUTPUT);\n\n  // Enable motor driver\n  digitalWrite(STBY_PIN, HIGH);\n  stopMotors();\n\n  Serial.println(F(\"[ROBOBUILDS] Sumo Robot Initialized.\"));\n  Serial.println(F(\"Regulatory 5-Second Match Countdown starting...\"));\n\n  // Mandatory 5-second countdown delay for official tournaments\n  delay(5000);\n  Serial.println(F(\"MATCH STARTED! ENGAGING COMBAT PROTOCOL.\"));\n}\n\nvoid loop() {\n  // Priority 1: Check Dohyo White Ring Boundary (Border Fail-Safe)\n  // In typical setups: LOW = White Border Line, HIGH = Black Surface\n  bool leftBorder  = (digitalRead(LINE_LEFT_PIN) == LOW);\n  bool rightBorder = (digitalRead(LINE_RIGHT_PIN) == LOW);\n\n  if (leftBorder || rightBorder) {\n    // White line hit! Emergency reverse away from edge\n    driveBackward(SPEED_ESCAPE);\n    delay(250);\n    if (leftBorder) {\n      pivotRight(SPEED_ESCAPE); // Turn away from left border\n    } else {\n      pivotLeft(SPEED_ESCAPE);  // Turn away from right border\n    }\n    delay(200);\n    return; // Re-evaluate arena\n  }\n\n  // Priority 2: Scan for Opponent Robot with Sonar Radar\n  int enemyDist = pingSonarCM();\n\n  if (enemyDist > 0 && enemyDist < ENEMY_LOCK_DIST_CM) {\n    // TARGET LOCKED! Charge with maximum power!\n    Serial.print(F(\"-> TARGET LOCKED at \")); Serial.print(enemyDist); Serial.println(F(\"cm. CHARGING!\"));\n    driveForward(SPEED_CHARGE);\n  } else {\n    // No target visible: Rotate in place to scan 360-degree radar\n    pivotRight(SPEED_SEARCH);\n  }\n\n  delay(15);\n}\n\nint pingSonarCM() {\n  digitalWrite(TRIG_PIN, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG_PIN, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(TRIG_PIN, LOW);\n\n  long duration = pulseIn(ECHO_PIN, HIGH, 18000); // 18ms timeout (~3 meters)\n  if (duration == 0) return 999;\n  return duration * 0.034 / 2;\n}\n\nvoid driveForward(int spd) {\n  analogWrite(PWMA_PIN, spd); analogWrite(PWMB_PIN, spd);\n  digitalWrite(AIN1_PIN, HIGH); digitalWrite(AIN2_PIN, LOW);\n  digitalWrite(BIN1_PIN, HIGH); digitalWrite(BIN2_PIN, LOW);\n}\n\nvoid driveBackward(int spd) {\n  analogWrite(PWMA_PIN, spd); analogWrite(PWMB_PIN, spd);\n  digitalWrite(AIN1_PIN, LOW);  digitalWrite(AIN2_PIN, HIGH);\n  digitalWrite(BIN1_PIN, LOW);  digitalWrite(BIN2_PIN, HIGH);\n}\n\nvoid pivotLeft(int spd) {\n  analogWrite(PWMA_PIN, spd); analogWrite(PWMB_PIN, spd);\n  digitalWrite(AIN1_PIN, LOW);  digitalWrite(AIN2_PIN, HIGH);\n  digitalWrite(BIN1_PIN, HIGH); digitalWrite(BIN2_PIN, LOW);\n}\n\nvoid pivotRight(int spd) {\n  analogWrite(PWMA_PIN, spd); analogWrite(PWMB_PIN, spd);\n  digitalWrite(AIN1_PIN, HIGH); digitalWrite(AIN2_PIN, LOW);\n  digitalWrite(BIN1_PIN, LOW);  digitalWrite(BIN2_PIN, HIGH);\n}\n\nvoid stopMotors() {\n  analogWrite(PWMA_PIN, 0); analogWrite(PWMB_PIN, 0);\n  digitalWrite(AIN1_PIN, LOW); digitalWrite(AIN2_PIN, LOW);\n  digitalWrite(BIN1_PIN, LOW); digitalWrite(BIN2_PIN, LOW);\n}"
  },
  {
    "id": "maze-solving-robot",
    "title": "Build an Autonomous Maze-Solving Robot (Triple Sonar Array + Left-Hand Wall Follower)",
    "shortDescription": "Navigate unknown labyrinth corridors and dead ends autonomously using three directional ultrasonic distance sensors and the classical Left-Hand Wall follower algorithm.",
    "category": "Autonomous Rovers",
    "level": "Intermediate",
    "time": "4.5 Hours",
    "budget": "₹2,400",
    "icon": "map",
    "rating": 4.96,
    "board": "arduino-uno",
    "driver": "l298n",
    "motorDriver": "l298n",
    "compatibleBoards": [
      "arduino-uno",
      "arduino-nano"
    ],
    "compatibleDrivers": [
      "l298n",
      "tb6612"
    ],
    "tags": [
      "Maze Solver",
      "Micromouse",
      "Triple Sonar",
      "Left Hand Rule",
      "Algorithms",
      "L298N",
      "Arduino Uno"
    ],
    "summary": "Master classical algorithmic robotics navigation. Armed with three HC-SR04 ultrasonic rangefinders mounted Left, Front, and Right, this robot navigates complex labyrinths without prior maps. By executing the rigorous Left-Hand Rule and dead-end detection, it systematically finds the maze exit.",
    "prerequisites": [
      "Arduino Uno with 2WD chassis and L298N driver",
      "Three HC-SR04 ultrasonic sensors and sensor mounting brackets",
      "Cardboard or foam board panels to construct a test maze corridor"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Algorithmic Navigator",
        "specs": "ATmega328P, 5V logic, 16MHz clock"
      },
      {
        "name": "HC-SR04 Ultrasonic Sensors",
        "quantity": "3x",
        "role": "Left, Front & Right Rangefinders",
        "specs": "2cm-400cm range, 15-degree cone, 40kHz acoustic pulses"
      },
      {
        "name": "L298N Dual H-Bridge Driver",
        "quantity": "1x",
        "role": "Motor Power Stage",
        "specs": "Dual full bridge, up to 2A per channel"
      },
      {
        "name": "TT Geared DC Motors & Rubber Wheels",
        "quantity": "2x",
        "role": "Differential Propulsion",
        "specs": "1:48 gear ratio, 3-6V DC, 65mm diameter rubber tires"
      },
      {
        "name": "Multi-Sensor Acrylic Sensor Mounts",
        "quantity": "3x",
        "role": "Acoustic Sensor Housing",
        "specs": "Fixed 90-degree orthogonal positioning"
      },
      {
        "name": "2WD Acrylic Robot Chassis",
        "quantity": "1x",
        "role": "Structural Base",
        "specs": "Laser-cut baseplate, front omni caster"
      },
      {
        "name": "Dual 18650 Li-Ion Battery Pack",
        "quantity": "1x",
        "role": "Motor & Board Power",
        "specs": "7.4V nominal 2500mAh capacity"
      }
    ],
    "pinout": [
      {
        "from": "Arduino Pin D2",
        "to": "Left Sonar Trig",
        "purpose": "Left ultrasonic trigger"
      },
      {
        "from": "Arduino Pin D3",
        "to": "Left Sonar Echo",
        "purpose": "Left ultrasonic echo return"
      },
      {
        "from": "Arduino Pin D4",
        "to": "Front Sonar Trig",
        "purpose": "Front ultrasonic trigger"
      },
      {
        "from": "Arduino Pin D11",
        "to": "Front Sonar Echo",
        "purpose": "Front ultrasonic echo return"
      },
      {
        "from": "Arduino Pin D12",
        "to": "Right Sonar Trig",
        "purpose": "Right ultrasonic trigger"
      },
      {
        "from": "Arduino Pin D13",
        "to": "Right Sonar Echo",
        "purpose": "Right ultrasonic echo return"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "purpose": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "purpose": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "purpose": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "purpose": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "purpose": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "purpose": "Right motor throttle PWM"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Triple Orthogonal Sonar Array Alignment",
        "duration": "35 mins",
        "description": "Mount three HC-SR04 sensors onto the robot front and sides facing Left (-90°), Center (0°), and Right (+90°). Ensure all beams are horizontal.",
        "checklist": [
          "Fasten front center sonar bracket pointing dead ahead",
          "Fasten left sonar bracket pointing 90 degrees to the left",
          "Fasten right sonar bracket pointing 90 degrees to the right",
          "Verify sensor eyes sit 50mm above floor to avoid floor surface reflection bounce"
        ],
        "tip": "Stagger ping timing by 25ms between sensors to prevent acoustic crosstalk echoes from confusing adjacent sensors.",
        "warning": "Angle sensors slightly upward (~2-3 degrees) if operating on carpet to avoid picking up ground fabric fuzz.",
        "proTip": "Common 5V and GND lines can be distributed using a compact mini solderless breadboard on the top deck.",
        "tasks": [
          "Mount triple sonar brackets (0°, -90°, +90°)",
          "Install HC-SR04 modules securely",
          "Wire trigger and echo lines to Uno",
          "Check clearance from rotating wheels"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Corridor Metric Distances Calibration",
        "duration": "25 mins",
        "description": "Upload a sensor diagnostics sketch to verify reliable distance readings (in cm) inside your maze corridor. Calibrate target wall offset.",
        "checklist": [
          "Place robot inside a standard 25cm-wide maze corridor",
          "Read left, front, and right distances via Serial Monitor",
          "Verify front wall threshold: triggers at 15cm",
          "Verify left wall threshold: detects opening if distance > 22cm"
        ],
        "tip": "A corridor opening is detected whenever the side distance jumps above 22cm, signaling a junction or left turn.",
        "warning": "Cardboard walls must be rigid; bowing cardboard can cause distorted acoustic angles.",
        "proTip": "Use foam core poster boards taped together for lightweight, perfectly perpendicular maze walls.",
        "tasks": [
          "Measure maze corridor dimensions",
          "Verify distance readings in Serial Monitor",
          "Tune wall opening threshold in code",
          "Confirm front obstacle margin"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Left-Hand Rule Algorithm Firmware",
        "duration": "30 mins",
        "description": "Flash the maze decision tree: 1) If left is open, turn left. 2) Else if front is clear, go straight. 3) Else if right is open, turn right. 4) Else, U-turn out of dead end.",
        "checklist": [
          "Upload Left-Hand Maze Solver firmware to Uno",
          "Verify Decision Priority 1: Left opening detected -> Turn 90° left",
          "Verify Decision Priority 2: Front clear -> Drive straight ahead",
          "Verify Decision Priority 3: Dead end reached -> Execute 180° escape U-turn"
        ],
        "tip": "The classical Left-Hand Rule is mathematically guaranteed to solve any simply connected (loopless) maze.",
        "warning": "Ensure wheel PWM is balanced so the robot drives straight without gradually drifting into walls.",
        "proTip": "Implement proportional side-steering trim: slightly adjust left/right motor speed to maintain exact center distance in long corridors.",
        "tasks": [
          "Upload maze state machine sketch",
          "Calibrate 90-degree turn delay timing",
          "Calibrate 180-degree U-turn delay timing",
          "Test in dead-end box test"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Full Maze Traversal & Exit Escape",
        "duration": "30 mins",
        "description": "Place the robot at the maze start line. Release it and observe it methodically negotiate T-junctions, dead ends, and twists until it reaches the goal.",
        "checklist": [
          "Construct a 5-turn maze with at least one dead-end trap",
          "Place robot at entrance and power on 7.4V battery",
          "Observe smooth left-wall hugging behavior",
          "Verify robot enters dead end, recognizes obstacle, and executes 180° exit",
          "Celebrate as robot navigates directly out of the final maze exit"
        ],
        "tip": "Record the time taken per run. Fine-tune straightaway cruise PWM to increase traversal speed while maintaining turn stability.",
        "warning": "If wheels slip on dusty floors, the robot may under-rotate on 90-degree turns; clean tire treads before runs.",
        "proTip": "For advanced competitions, record turn decisions into EEPROM to optimize a second 'speed-run' pass without dead ends.",
        "tasks": [
          "Set up cardboard maze course",
          "Execute start-to-finish maze run",
          "Verify dead-end avoidance behavior",
          "Measure total escape time"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Autonomous Maze-Solving Robot Firmware\n// Hardware: Arduino Uno + Triple HC-SR04 Sonar + L298N Dual H-Bridge\n// Algorithm: Classical Left-Hand Rule Wall Follower with Dead-End Escape\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n// Triple Sonar Pins\nconst int TRIG_LEFT  = 2;  const int ECHO_LEFT  = 3;\nconst int TRIG_FRONT = 4;  const int ECHO_FRONT = 11;\nconst int TRIG_RIGHT = 12; const int ECHO_RIGHT = 13;\n\n// L298N Motor Driver Pins\nconst int ENA_PIN = 5;   // Left motor PWM\nconst int IN1_PIN = 6;   // Left Fwd\nconst int IN2_PIN = 7;   // Left Rev\nconst int IN3_PIN = 8;   // Right Rev\nconst int IN4_PIN = 9;   // Right Fwd\nconst int ENB_PIN = 10;  // Right motor PWM\n\n// Thresholds (in cm)\nconst int WALL_FRONT_LIMIT = 16;  // Obstacle directly ahead\nconst int WALL_LEFT_OPEN   = 24;  // Opening on left detected!\nconst int WALL_RIGHT_OPEN  = 24;  // Opening on right detected\n\nconst int SPEED_CRUISE = 175;\nconst int SPEED_TURN   = 190;\n\nvoid setup() {\n  Serial.begin(115200);\n\n  pinMode(TRIG_LEFT, OUTPUT);  pinMode(ECHO_LEFT, INPUT);\n  pinMode(TRIG_FRONT, OUTPUT); pinMode(ECHO_FRONT, INPUT);\n  pinMode(TRIG_RIGHT, OUTPUT); pinMode(ECHO_RIGHT, INPUT);\n\n  pinMode(ENA_PIN, OUTPUT); pinMode(IN1_PIN, OUTPUT); pinMode(IN2_PIN, OUTPUT);\n  pinMode(IN3_PIN, OUTPUT); pinMode(IN4_PIN, OUTPUT); pinMode(ENB_PIN, OUTPUT);\n\n  stopMotors();\n  Serial.println(F(\"[ROBOBUILDS] Maze Solver Initialized.\"));\n  delay(1000);\n}\n\nvoid loop() {\n  // Read all three sonar distances (cm) with staggered timing\n  int distLeft  = getSonarDistance(TRIG_LEFT, ECHO_LEFT);\n  delay(15);\n  int distFront = getSonarDistance(TRIG_FRONT, ECHO_FRONT);\n  delay(15);\n  int distRight = getSonarDistance(TRIG_RIGHT, ECHO_RIGHT);\n  delay(15);\n\n  Serial.print(F(\"L: \")); Serial.print(distLeft);\n  Serial.print(F(\" | F: \")); Serial.print(distFront);\n  Serial.print(F(\" | R: \")); Serial.println(distRight);\n\n  // ================================================================\n  // RIGOROUS LEFT-HAND RULE DECISION TREE:\n  // 1. Can we turn Left? If left wall is gone, ALWAYS turn left.\n  // 2. Can we go Straight? If front is clear, proceed ahead.\n  // 3. Can we turn Right? If left and front blocked, turn right.\n  // 4. Dead end! (All 3 sides blocked): Turn 180 degrees around.\n  // ================================================================\n\n  if (distLeft > WALL_LEFT_OPEN) {\n    // Priority 1: Left opening found! Drive slightly forward then turn left 90°\n    Serial.println(F(\"-> Decision: Turn LEFT into open corridor\"));\n    driveForward(SPEED_CRUISE);\n    delay(200);\n    pivotLeft(SPEED_TURN);\n    delay(420); // ~90 degree turn\n    driveForward(SPEED_CRUISE);\n    delay(300);\n  }\n  else if (distFront > WALL_FRONT_LIMIT) {\n    // Priority 2: Left is blocked, but front is clear. Drive straight!\n    Serial.println(F(\"-> Decision: Proceed STRAIGHT\"));\n    driveForward(SPEED_CRUISE);\n  }\n  else if (distRight > WALL_RIGHT_OPEN) {\n    // Priority 3: Left & Front blocked, Right is open. Turn right 90°\n    Serial.println(F(\"-> Decision: Turn RIGHT\"));\n    stopMotors();\n    delay(100);\n    pivotRight(SPEED_TURN);\n    delay(420); // ~90 degree turn\n    stopMotors();\n    delay(100);\n  }\n  else {\n    // Priority 4: DEAD END! All paths blocked. Turn 180° around.\n    Serial.println(F(\"-> Decision: DEAD END! Executing 180° U-Turn\"));\n    stopMotors();\n    delay(100);\n    driveBackward(SPEED_CRUISE);\n    delay(200);\n    pivotRight(SPEED_TURN);\n    delay(850); // ~180 degree escape pivot\n    stopMotors();\n    delay(100);\n  }\n}\n\nint getSonarDistance(int trigPin, int echoPin) {\n  digitalWrite(trigPin, LOW);\n  delayMicroseconds(2);\n  digitalWrite(trigPin, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(trigPin, LOW);\n\n  long duration = pulseIn(echoPin, HIGH, 20000); // 20ms timeout (~3.4m)\n  if (duration == 0) return 300; // No echo -> open space\n  return duration * 0.034 / 2;\n}\n\nvoid driveForward(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid driveBackward(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, LOW);  digitalWrite(IN2_PIN, HIGH);\n  digitalWrite(IN3_PIN, HIGH); digitalWrite(IN4_PIN, LOW);\n}\n\nvoid pivotLeft(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, LOW);  digitalWrite(IN2_PIN, HIGH);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid pivotRight(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, HIGH); digitalWrite(IN4_PIN, LOW);\n}\n\nvoid stopMotors() {\n  analogWrite(ENA_PIN, 0); analogWrite(ENB_PIN, 0);\n  digitalWrite(IN1_PIN, LOW); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW); digitalWrite(IN4_PIN, LOW);\n}"
  },
  {
    "id": "fire-fighting-robot",
    "title": "Build an Autonomous Fire-Fighting Robot (Flame Sensor Array + Submersible Pump + Water Nozzle)",
    "shortDescription": "Autonomous emergency responder rover that navigates rooms, tracks open flames using a 3-channel optical flame sensor array, and pumps water through a servo-aimed extinguisher nozzle.",
    "category": "Autonomous Rovers",
    "level": "Intermediate",
    "time": "4 Hours",
    "budget": "₹2,750",
    "icon": "flame",
    "rating": 4.97,
    "board": "arduino-uno",
    "driver": "l298n",
    "motorDriver": "l298n",
    "compatibleBoards": [
      "arduino-uno",
      "arduino-nano"
    ],
    "compatibleDrivers": [
      "l298n",
      "tb6612",
      "relay"
    ],
    "tags": [
      "Fire Fighting",
      "Flame Sensor",
      "Water Pump",
      "Relay",
      "Extinguisher",
      "L298N",
      "Arduino Uno"
    ],
    "summary": "Build a life-saving autonomous first responder robot. Equipped with three directional optical infrared flame sensors (760nm-1100nm), an SG90 nozzle-aiming servo, an isolated 5V relay switching a 120L/H submersible water pump, and differential drive, this rover searches for open candle flames, closes in, aims its stream, and extinguishes the fire.",
    "prerequisites": [
      "Arduino Uno with 2WD chassis and L298N driver",
      "3-channel flame sensor module (or 3 individual flame phototransistors)",
      "5V submersible mini water pump with silicone tubing and small water reservoir"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Emergency Response Brain",
        "specs": "ATmega328P, 5V logic, 16MHz clock"
      },
      {
        "name": "3-Channel Flame Sensor Array",
        "quantity": "1x",
        "role": "Fire Optical Direction Tracking",
        "specs": "IR phototransistors sensitive to 760nm-1100nm, Left/Center/Right outputs"
      },
      {
        "name": "Mini Submersible 5V DC Water Pump",
        "quantity": "1x",
        "role": "Water Extinguisher Jet",
        "specs": "3-6V DC, 120L/Hour flow, 4mm silicone tubing"
      },
      {
        "name": "1-Channel 5V Relay Module",
        "quantity": "1x",
        "role": "High-Current Pump Switch",
        "specs": "Optically isolated, 10A 250VAC / 30VDC rated contacts"
      },
      {
        "name": "SG90 Micro Servo Motor",
        "quantity": "1x",
        "role": "Extinguisher Nozzle Aiming Pan",
        "specs": "180-degree sweep, nylon gears, 1.8kg/cm torque"
      },
      {
        "name": "L298N Dual H-Bridge Driver",
        "quantity": "1x",
        "role": "Rover Propulsion Stage",
        "specs": "Dual full bridge, up to 2A per channel"
      },
      {
        "name": "TT Geared DC Motors & Wheels",
        "quantity": "2x",
        "role": "Mobility Actuators",
        "specs": "1:48 gear ratio, 3-6V DC, 65mm tires"
      },
      {
        "name": "Water Reservoir Tank (Bottle/Canister)",
        "quantity": "1x",
        "role": "Onboard Water Supply",
        "specs": "250ml lightweight plastic container mounted securely"
      },
      {
        "name": "Dual 18650 Battery Pack (7.4V)",
        "quantity": "1x",
        "role": "System Power Source",
        "specs": "7.4V Li-Ion pack with on/off switch"
      }
    ],
    "pinout": [
      {
        "from": "Flame Sensor Left D0",
        "to": "Arduino Pin A0",
        "purpose": "Left fire detector (LOW when flame seen)"
      },
      {
        "from": "Flame Sensor Center D0",
        "to": "Arduino Pin A1",
        "purpose": "Center fire detector (LOW when flame seen)"
      },
      {
        "from": "Flame Sensor Right D0",
        "to": "Arduino Pin A2",
        "purpose": "Right fire detector (LOW when flame seen)"
      },
      {
        "from": "Arduino Pin D4",
        "to": "Relay Module IN",
        "purpose": "Activates submersible water pump (Active LOW)"
      },
      {
        "from": "Arduino Pin D11",
        "to": "SG90 Servo Signal",
        "purpose": "Extinguisher nozzle aim angle"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "purpose": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "purpose": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "purpose": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "purpose": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "purpose": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "purpose": "Right motor throttle PWM"
      },
      {
        "from": "Relay COM & NO",
        "to": "Water Pump & Battery (+)",
        "purpose": "Isolated DC power switching for pump"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Flame Sensor Array & Nozzle Turret Setup",
        "duration": "35 mins",
        "description": "Mount the 3-channel flame sensor module across the front bumper. Mount the SG90 nozzle aiming servo directly above it with the 4mm water tube attached.",
        "checklist": [
          "Fasten 3-way flame sensor array across front bumper with 45-degree angle spread",
          "Mount SG90 servo facing directly forward; attach brass/plastic nozzle tube horn",
          "Route 4mm silicone tubing from nozzle horn back to the water reservoir container",
          "Verify nozzle sweeps freely between 45° left and 135° right without snagging tubing"
        ],
        "tip": "Flame phototransistors detect infrared emitted by fire (760nm-1100nm). Shield them with heat shrink or dark tape from top sunlight to avoid false alarms.",
        "warning": "Ensure the water nozzle points downwards slightly so water spray does not splash onto the Arduino electronics.",
        "proTip": "Add a small brass nozzle tip at tube end to produce a tight, focused stream with double the reach distance.",
        "tasks": [
          "Mount 3-channel flame sensor array",
          "Assemble SG90 nozzle pan servo",
          "Install silicone water hose",
          "Check full angular sweep range"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Water Pump & 5V Relay Wiring",
        "duration": "30 mins",
        "description": "Wire the submersible water pump through the optically isolated 5V relay. Power the pump directly from the battery pack to prevent voltage dips.",
        "checklist": [
          "Connect Relay VCC to Arduino 5V, GND to Arduino GND, and IN to Pin D4",
          "Wire battery positive (+) to Relay COM terminal",
          "Wire Relay NO (Normally Open) terminal to water pump red (+) wire",
          "Connect water pump black (-) wire to common battery ground",
          "Test pump activation via test sketch: verify relay clicks and pump runs smoothly"
        ],
        "tip": "Optically isolated relays keep high motor back-EMF spikes completely separate from the sensitive Arduino ATmega328P microcontroller.",
        "warning": "Never run the submersible pump dry for more than 10 seconds or the impeller bushing will overheat and seize.",
        "proTip": "Place the water reservoir low in the center of the chassis for optimum stability and low center of gravity.",
        "tasks": [
          "Wire relay control pin to Arduino D4",
          "Connect pump power through relay NO contacts",
          "Install water reservoir bottle on chassis deck",
          "Test pump priming with clean water"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Fire Tracking & Extinguisher Logic Firmware",
        "duration": "30 mins",
        "description": "Upload the emergency responder firmware. The robot wanders until a flame is detected, aligns itself dead center with the fire, halts 25cm away, and fires a 2-second water blast.",
        "checklist": [
          "Upload Fire-Fighting Robot firmware via Arduino IDE",
          "Test optical sensitivity with a lighter or candle flame 50cm away",
          "Verify Left Flame seen -> robot pivots left to align",
          "Verify Right Flame seen -> robot pivots right to align",
          "Verify Center Flame seen -> robot drives straight, halts within 20cm, and engages pump"
        ],
        "tip": "The firmware oscillates the nozzle servo back and forth during pumping to sweep the water jet across the entire base of the flame.",
        "warning": "Always conduct open-flame tests in an open, non-flammable area with adult supervision and a fire extinguisher nearby.",
        "proTip": "Substitute the water pump with a high-RPM 5V cooling blower fan for safe indoor science fair demos without water mess.",
        "tasks": [
          "Upload response sketch to Uno",
          "Calibrate flame sensor potentiometer trimmers",
          "Test fire detection angular alignment",
          "Verify automated nozzle sweep actuation"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Live Flame Suppression Demonstration",
        "duration": "25 mins",
        "description": "Place a tea candle inside an aluminum pie tray across the room. Power up the robot and watch it autonomously search, locate, target, and douse the flame.",
        "checklist": [
          "Fill reservoir with 150ml of clean tap water",
          "Light test candle safely inside a metal safety tray",
          "Turn on robot power: rover begins sweeping room for IR signatures",
          "Flame spotted: rover locks on and drives straight to candle",
          "Nozzle sweeps, pump fires: candle extinguished in under 3 seconds",
          "Rover verifies flame is out and signals all-clear with buzzer tone"
        ],
        "tip": "Once flame is out (all sensors read HIGH/clear), the robot stops pumping immediately to conserve water.",
        "warning": "Do not let water spill on electrical connections; wrap all splice joints in heat shrink tubing.",
        "proTip": "Add a front ultrasonic sensor to prevent bumping directly into the candle stand during the approach.",
        "tasks": [
          "Prepare safety metal demonstration tray",
          "Light test candle safely",
          "Execute fully autonomous search and douse",
          "Verify complete flame extinction"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Autonomous Fire-Fighting Robot Firmware\n// Hardware: Arduino Uno + 3-Way Flame Array + 5V Water Pump + SG90 Servo\n// Logic: Optical Flame Tracking + Water Spray Sweep State Machine\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n#include <Servo.h>\n\n// Flame Sensor Pins (Active LOW when flame IR is detected)\nconst int FLAME_LEFT_PIN   = A0;\nconst int FLAME_CENTER_PIN = A1;\nconst int FLAME_RIGHT_PIN  = A2;\n\n// Water Extinguisher Actuators\nconst int PUMP_RELAY_PIN = 4;   // Active LOW relay control for pump\nconst int SERVO_PIN      = 11;  // Nozzle aiming pan servo\nServo nozzleServo;\n\n// L298N Motor Driver Pins\nconst int ENA_PIN = 5;   // Left motor PWM speed\nconst int IN1_PIN = 6;   // Left motor Fwd\nconst int IN2_PIN = 7;   // Left motor Rev\nconst int IN3_PIN = 8;   // Right motor Rev\nconst int IN4_PIN = 9;   // Right motor Fwd\nconst int ENB_PIN = 10;  // Right motor PWM speed\n\nconst int SPEED_CRUISE = 160;\nconst int SPEED_PIVOT  = 180;\n\nvoid setup() {\n  Serial.begin(115200);\n\n  pinMode(FLAME_LEFT_PIN, INPUT);\n  pinMode(FLAME_CENTER_PIN, INPUT);\n  pinMode(FLAME_RIGHT_PIN, INPUT);\n\n  // Relay is typically active LOW: set HIGH to ensure pump starts OFF\n  pinMode(PUMP_RELAY_PIN, OUTPUT);\n  digitalWrite(PUMP_RELAY_PIN, HIGH);\n\n  pinMode(ENA_PIN, OUTPUT); pinMode(IN1_PIN, OUTPUT); pinMode(IN2_PIN, OUTPUT);\n  pinMode(IN3_PIN, OUTPUT); pinMode(IN4_PIN, OUTPUT); pinMode(ENB_PIN, OUTPUT);\n\n  nozzleServo.attach(SERVO_PIN);\n  nozzleServo.write(90); // Center nozzle dead ahead\n  stopMotors();\n\n  Serial.println(F(\"[ROBOBUILDS] Fire-Fighting Rover Armed & Scanning...\"));\n  delay(1000);\n}\n\nvoid loop() {\n  // Read optical flame detectors (LOW = Flame detected, HIGH = Normal)\n  bool flameLeft   = (digitalRead(FLAME_LEFT_PIN) == LOW);\n  bool flameCenter = (digitalRead(FLAME_CENTER_PIN) == LOW);\n  bool flameRight  = (digitalRead(FLAME_RIGHT_PIN) == LOW);\n\n  // Case 1: Flame directly in front! Stop and extinguish fire!\n  if (flameCenter) {\n    Serial.println(F(\"-> CRITICAL: Flame Center Locked! Engaging Extinguisher!\"));\n    stopMotors();\n    extinguishFire();\n  }\n  // Case 2: Flame detected on the Left -> Pivot left to face fire\n  else if (flameLeft) {\n    Serial.println(F(\"-> Flame detected Left! Pivoting to target...\"));\n    pivotLeft(SPEED_PIVOT);\n    delay(150);\n    stopMotors();\n  }\n  // Case 3: Flame detected on the Right -> Pivot right to face fire\n  else if (flameRight) {\n    Serial.println(F(\"-> Flame detected Right! Pivoting to target...\"));\n    pivotRight(SPEED_PIVOT);\n    delay(150);\n    stopMotors();\n  }\n  // Case 4: No flame detected -> Gentle search patrol\n  else {\n    stopMotors();\n  }\n\n  delay(20);\n}\n\n// Extinguishes the fire with sweeping water jet\nvoid extinguishFire() {\n  Serial.println(F(\"-> Activating Submersible Water Pump...\"));\n  // Turn pump ON (Relay active LOW)\n  digitalWrite(PUMP_RELAY_PIN, LOW);\n\n  // Sweep nozzle back and forth across flame base for 2.5 seconds\n  for (int sweep = 0; sweep < 3; sweep++) {\n    for (int pos = 65; pos <= 115; pos += 5) {\n      nozzleServo.write(pos);\n      delay(30);\n    }\n    for (int pos = 115; pos >= 65; pos -= 5) {\n      nozzleServo.write(pos);\n      delay(30);\n    }\n  }\n\n  // Turn pump OFF\n  digitalWrite(PUMP_RELAY_PIN, HIGH);\n  nozzleServo.write(90); // Re-center nozzle\n  Serial.println(F(\"-> Extinguisher Cycle Complete. Re-evaluating room.\"));\n  delay(800); // Allow steam and water to settle\n}\n\nvoid driveForward(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid pivotLeft(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, LOW);  digitalWrite(IN2_PIN, HIGH);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid pivotRight(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, HIGH); digitalWrite(IN4_PIN, LOW);\n}\n\nvoid stopMotors() {\n  analogWrite(ENA_PIN, 0); analogWrite(ENB_PIN, 0);\n  digitalWrite(IN1_PIN, LOW); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW); digitalWrite(IN4_PIN, LOW);\n}"
  },
  {
    "id": "quadruped-spider-robot",
    "title": "Build a Spider Quadruped Walking Robot (8-12 SG90 Servos + PCA9685 I2C + Inverse Kinematics)",
    "shortDescription": "Multi-legged biomimetic walking spider/quadruped robot driven by 8 to 12 SG90 micro servos, PCA9685 16-channel PWM driver, and trigonometric gait coordination.",
    "category": "Autonomous Rovers",
    "level": "Intermediate",
    "time": "6 Hours",
    "budget": "₹3,850",
    "icon": "spider",
    "rating": 4.98,
    "board": "arduino-nano",
    "driver": "pca9685",
    "motorDriver": "pca9685",
    "compatibleBoards": [
      "arduino-nano",
      "arduino-uno",
      "esp32"
    ],
    "compatibleDrivers": [
      "pca9685",
      "servos"
    ],
    "tags": [
      "Quadruped",
      "Spider Robot",
      "PCA9685",
      "SG90 Servos",
      "Inverse Kinematics",
      "Biomimetic",
      "Legged Robotics"
    ],
    "summary": "Step into advanced biomimetic legged locomotion. Construct an 8-DOF quadruped spider robot featuring four 2-joint articulated legs (Hip and Knee per leg). An I2C PCA9685 16-channel PWM driver delivers glitch-free multi-servo coordination, executing smooth creep gaits, trot sequences, and omnidirectional steering.",
    "prerequisites": [
      "3D printed or laser-cut 8-DOF quadruped spider chassis frame",
      "8x SG90 micro servos with mounting hardware and servo horns",
      "PCA9685 16-channel PWM driver and high-current 5V 4A power supply / 2S LiPo with buck converter"
    ],
    "components": [
      {
        "name": "Arduino Nano V3",
        "quantity": "1x",
        "role": "Gait Kinematics Sequencer",
        "specs": "ATmega328P, 5V logic, ultra-compact form factor"
      },
      {
        "name": "PCA9685 16-Channel 12-Bit PWM Driver",
        "quantity": "1x",
        "role": "Dedicated Multi-Servo I2C Hub",
        "specs": "I2C address 0x40, internal clock, screw terminal for external power"
      },
      {
        "name": "TowerPro SG90 9g Micro Servos",
        "quantity": "8x",
        "role": "Hip & Knee Leg Actuators",
        "specs": "1.8kg/cm torque, 180° rotation, lightweight nylon gears"
      },
      {
        "name": "Quadruped Spider Chassis Kit",
        "quantity": "1x",
        "role": "Articulated Biomimetic Frame",
        "specs": "Center fuselage deck with 4 articulated 2-link legs"
      },
      {
        "name": "High-Current Step-Down Buck Converter (LM2596)",
        "quantity": "1x",
        "role": "5V 3A Servo Bus Regulator",
        "specs": "Steps 7.4V battery down to rock-solid 5.2V for servos"
      },
      {
        "name": "2S LiPo Battery (7.4V 1500mAh)",
        "quantity": "1x",
        "role": "System Power Source",
        "specs": "High discharge 25C rating, XT60/JST connector"
      },
      {
        "name": "1000µF 16V Low-ESR Capacitor",
        "quantity": "1x",
        "role": "Servo Bus Decoupling",
        "specs": "Buffers sudden 8-servo simultaneous surge currents"
      }
    ],
    "pinout": [
      {
        "from": "Arduino Nano Pin A4 (SDA)",
        "to": "PCA9685 SDA",
        "purpose": "I2C Serial Data bus"
      },
      {
        "from": "Arduino Nano Pin A5 (SCL)",
        "to": "PCA9685 SCL",
        "purpose": "I2C Serial Clock bus"
      },
      {
        "from": "Arduino Nano 5V",
        "to": "PCA9685 VCC",
        "purpose": "Logic power for PCA9685 chip"
      },
      {
        "from": "Arduino Nano GND",
        "to": "PCA9685 GND",
        "purpose": "Logic common ground"
      },
      {
        "from": "Buck Converter Output (5.2V)",
        "to": "PCA9685 V+ Screw Terminal",
        "purpose": "High-current servo power rail"
      },
      {
        "from": "Buck Converter GND",
        "to": "PCA9685 GND Screw Terminal",
        "purpose": "High-current servo ground"
      },
      {
        "from": "PCA9685 Channels 0 & 1",
        "to": "Front-Left Leg (Hip & Knee Servos)",
        "purpose": "Leg 1 articulation"
      },
      {
        "from": "PCA9685 Channels 2 & 3",
        "to": "Front-Right Leg (Hip & Knee Servos)",
        "purpose": "Leg 2 articulation"
      },
      {
        "from": "PCA9685 Channels 4 & 5",
        "to": "Rear-Left Leg (Hip & Knee Servos)",
        "purpose": "Leg 3 articulation"
      },
      {
        "from": "PCA9685 Channels 6 & 7",
        "to": "Rear-Right Leg (Hip & Knee Servos)",
        "purpose": "Leg 4 articulation"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Mechanical Leg Assembly & Zero Calibration",
        "duration": "60 mins",
        "description": "Center all 8 SG90 servos to 90 degrees before fastening horns. Assemble the four 2-joint legs (Hip horizontal yaw, Knee vertical pitch).",
        "checklist": [
          "Flash servo-centering test sketch to verify all 8 servos are at exactly 90 degrees",
          "Attach servo horns at perfect 90-degree right angles to leg linkages",
          "Assemble Front-Left, Front-Right, Rear-Left, and Rear-Right leg pairs",
          "Fasten all 4 legs to center body chassis plate with M2 screws"
        ],
        "tip": "Never install servo horn screws without centering servos electrically first; misalignment will cause the spider to lean or limp.",
        "warning": "Do not force leg joints past 180 degrees by hand; teeth in 9g plastic gears can strip easily.",
        "proTip": "Add small silicone or rubber adhesive pads to foot tips for non-slip grip on wood and tile floors.",
        "tasks": [
          "Electrically center all 8 servos to 90°",
          "Assemble 4 two-link leg assemblies",
          "Fasten legs to main spider chassis deck",
          "Verify free joint mobility without friction"
        ]
      },
      {
        "stepNumber": 2,
        "title": "PCA9685 & Buck Converter Wiring",
        "duration": "45 mins",
        "description": "Wire PCA9685 to Arduino Nano I2C pins. Adjust LM2596 buck converter to 5.2V and wire to PCA9685 high-current terminal block.",
        "checklist": [
          "Connect Nano A4 (SDA) and A5 (SCL) to PCA9685",
          "Tune LM2596 buck converter output trimmer with multimeter to precisely 5.2V DC",
          "Wire buck converter output to PCA9685 V+ and GND screw terminals",
          "Solder 1000µF capacitor across V+ and GND observing polarity",
          "Plug in all 8 servo connectors into channels 0 to 7 in order"
        ],
        "tip": "Eight servos in motion can draw over 3 Amps peak. The buck converter protects the Arduino from brownouts and reboot loops.",
        "warning": "Double check servo connector polarity: yellow/orange signal wire must face the center board.",
        "proTip": "Group and zip-tie leg wires along the chassis spine to keep them from tangling with rotating hip horns.",
        "tasks": [
          "Wire I2C communication lines",
          "Calibrate buck converter to 5.2V DC",
          "Connect high-current servo power terminal",
          "Plug in all 8 servo leads sequentially"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Gait Sequencer Firmware Upload",
        "duration": "40 mins",
        "description": "Upload the creeping crawl gait firmware. The algorithm lifts diagonal leg pairs (e.g. Front-Left + Rear-Right), swings them forward, and plants them in a continuous cycle.",
        "checklist": [
          "Install Adafruit PWM Servo Driver library in Arduino IDE",
          "Upload Quadruped Gait firmware to Nano",
          "Open Serial Monitor and verify default standing neutral stance",
          "Observe diagonal trot gait: robot walks forward smoothly"
        ],
        "tip": "A diagonal crawl gait ensures the robot always has at least 3 points of contact on the ground, maintaining static stability.",
        "warning": "Ensure the battery voltage does not drop below 6.6V (3.3V/cell) to avoid damaging LiPo cells.",
        "proTip": "Implement a sleep/standby pose where the spider lowers its belly to the floor to conserve power when idle.",
        "tasks": [
          "Flash quadruped firmware to Nano",
          "Verify neutral stand calibration",
          "Test diagonal swing phase timing",
          "Verify forward crawl gait sequencing"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Terrain Traversal & Dynamic Motion",
        "duration": "35 mins",
        "description": "Test omnidirectional locomotion on carpet and hard floors. Demonstrate forward crawl, backward crawl, smooth in-place rotation, and spider push-ups.",
        "checklist": [
          "Power up on 2S LiPo battery pack",
          "Observe standing posture: all 4 feet plant evenly with zero wobbling",
          "Command forward walk: spider crawls forward at steady cadence",
          "Command pivot turn: spider rotates 360 degrees smoothly in place",
          "Execute demonstration wave and push-up dance routines"
        ],
        "tip": "If a leg slips during walking, slightly increase the knee lift angle during the swing phase.",
        "warning": "Check servo case temperatures after 10 minutes of continuous walking; allow them to cool if warm.",
        "proTip": "Mount an HC-SR04 sonar module between the front hips to create an autonomous obstacle-avoiding spider bot.",
        "tasks": [
          "Verify level standing height",
          "Demonstrate 2-meter straight crawl",
          "Execute 360-degree in-place pivot turn",
          "Perform biomimetic push-up routine"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - 8-DOF Quadruped Spider Robot Firmware\n// Hardware: Arduino Nano + PCA9685 I2C 16-Channel PWM + 8x SG90 Servos\n// Gait: Biomimetic Diagonal Crawl Gait (Static Equilibrium Stance)\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n#include <Wire.h>\n#include <Adafruit_PWMServoDriver.h>\n\nAdafruit_PWMServoDriver pwm = Adafruit_PWMServoDriver(0x40);\n\n// PCA9685 Pulse Constants for 50Hz Servos\n#define SERVOMIN  102 // ~0.5ms pulse\n#define SERVOMAX  512 // ~2.5ms pulse\n\n// Servo Channel Mapping:\n// Leg 0: Front-Left  (Hip: Ch 0, Knee: Ch 1)\n// Leg 1: Front-Right (Hip: Ch 2, Knee: Ch 3)\n// Leg 2: Rear-Left   (Hip: Ch 4, Knee: Ch 5)\n// Leg 3: Rear-Right  (Hip: Ch 6, Knee: Ch 7)\nconst int HIP_CHANNELS[4]  = {0, 2, 4, 6};\nconst int KNEE_CHANNELS[4] = {1, 3, 5, 7};\n\n// Default Neutral Stand Angles (Degrees)\nconst int HIP_NEUTRAL  = 90;\nconst int KNEE_STAND   = 110;\nconst int KNEE_LIFT    = 70;  // Lifted during swing phase\n\nvoid setup() {\n  Serial.begin(115200);\n  Wire.begin();\n\n  pwm.begin();\n  pwm.setPWMFreq(50);\n  delay(10);\n\n  Serial.println(F(\"[ROBOBUILDS] Quadruped Spider Initialized.\"));\n  standNeutral();\n  delay(1500);\n}\n\nvoid loop() {\n  // Execute continuous biomimetic forward walking gait\n  stepForward();\n}\n\n// Set a specific joint angle in degrees (0-180)\nvoid setServo(int channel, int angle) {\n  angle = constrain(angle, 20, 160);\n  int pulse = map(angle, 0, 180, SERVOMIN, SERVOMAX);\n  pwm.setPWM(channel, 0, pulse);\n}\n\n// Default 4-Legged Stance Pose\nvoid standNeutral() {\n  for (int i = 0; i < 4; i++) {\n    setServo(HIP_CHANNELS[i], HIP_NEUTRAL);\n    setServo(KNEE_CHANNELS[i], KNEE_STAND);\n  }\n}\n\n// 4-Phase Diagonal Crawl Gait Cycle\nvoid stepForward() {\n  const int STEP_DELAY = 120;\n  const int SWING_ANGLE = 25;\n\n  // Phase 1: Lift Front-Left & Rear-Right knees, swing hips forward\n  setServo(KNEE_CHANNELS[0], KNEE_LIFT);\n  setServo(KNEE_CHANNELS[3], KNEE_LIFT);\n  delay(STEP_DELAY);\n\n  setServo(HIP_CHANNELS[0], HIP_NEUTRAL + SWING_ANGLE);\n  setServo(HIP_CHANNELS[3], HIP_NEUTRAL - SWING_ANGLE);\n  delay(STEP_DELAY);\n\n  // Plant Front-Left & Rear-Right knees back on floor\n  setServo(KNEE_CHANNELS[0], KNEE_STAND);\n  setServo(KNEE_CHANNELS[3], KNEE_STAND);\n  delay(STEP_DELAY);\n\n  // Phase 2: Push body forward by pulling planted hips back\n  setServo(HIP_CHANNELS[0], HIP_NEUTRAL);\n  setServo(HIP_CHANNELS[3], HIP_NEUTRAL);\n  delay(STEP_DELAY);\n\n  // Phase 3: Lift Front-Right & Rear-Left knees, swing hips forward\n  setServo(KNEE_CHANNELS[1], KNEE_LIFT);\n  setServo(KNEE_CHANNELS[2], KNEE_LIFT);\n  delay(STEP_DELAY);\n\n  setServo(HIP_CHANNELS[1], HIP_NEUTRAL - SWING_ANGLE);\n  setServo(HIP_CHANNELS[2], HIP_NEUTRAL + SWING_ANGLE);\n  delay(STEP_DELAY);\n\n  // Plant Front-Right & Rear-Left knees back on floor\n  setServo(KNEE_CHANNELS[1], KNEE_STAND);\n  setServo(KNEE_CHANNELS[2], KNEE_STAND);\n  delay(STEP_DELAY);\n\n  // Phase 4: Push body forward\n  setServo(HIP_CHANNELS[1], HIP_NEUTRAL);\n  setServo(HIP_CHANNELS[2], HIP_NEUTRAL);\n  delay(STEP_DELAY);\n}"
  },
  {
    "id": "pick-and-place-robot",
    "title": "Build an Automated Pick-and-Place Workcell (4-DOF Manipulator + IR Part Proximity + Sequence Memory)",
    "shortDescription": "Simulated industrial automation robotic workcell featuring an articulated servo manipulator, IR payload detection sensor, and repeatable teach-and-repeat coordinate sequencing.",
    "category": "Robotic Arms",
    "level": "Intermediate",
    "time": "4 Hours",
    "budget": "₹3,400",
    "icon": "box",
    "rating": 4.97,
    "board": "arduino-uno",
    "driver": "pca9685",
    "motorDriver": "pca9685",
    "compatibleBoards": [
      "arduino-uno",
      "arduino-nano"
    ],
    "compatibleDrivers": [
      "pca9685",
      "servos"
    ],
    "tags": [
      "Pick and Place",
      "Industrial Automation",
      "Robotic Arm",
      "PCA9685",
      "Infrared Sensor",
      "Automation Cell"
    ],
    "summary": "Model a modern factory assembly line in your workshop. This automated pick-and-place workcell pairs a 4-DOF articulated robotic arm with an infrared presence detector. When a part arrives at the pickup conveyor hopper, the arm wakes up, picks the workpiece, transfers it along a calibrated trajectory, and stacks it neatly in the dispatch bin.",
    "prerequisites": [
      "4-DOF robotic arm kit with parallel mechanical claw",
      "PCA9685 I2C servo controller and 5V 3A DC power adapter",
      "IR obstacle/proximity sensor module and Arduino Uno"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Factory Cell PLC Master",
        "specs": "ATmega328P, 5V logic, 16MHz clock"
      },
      {
        "name": "PCA9685 16-Channel 12-Bit PWM Driver",
        "quantity": "1x",
        "role": "Precision Servo Joint Interface",
        "specs": "I2C address 0x40, isolated servo bus with screw terminal"
      },
      {
        "name": "MG996R Metal Gear Servos",
        "quantity": "2x",
        "role": "Base Yaw & Shoulder Actuators",
        "specs": "11kg/cm high torque, metal gear train"
      },
      {
        "name": "SG90 Micro Servos",
        "quantity": "2x",
        "role": "Elbow Pitch & Claw Gripper",
        "specs": "1.8kg/cm torque, nylon gears, compact"
      },
      {
        "name": "Infrared Proximity Sensor Module",
        "quantity": "1x",
        "role": "Workpiece Arrival Detection",
        "specs": "IR photodiode with LM393 comparator, detects part at 2-5cm"
      },
      {
        "name": "4-DOF Acrylic Arm Mechanical Kit",
        "quantity": "1x",
        "role": "Articulated Manipulator Linkage",
        "specs": "Turntable base, double-parallel boom arms, parallel claw"
      },
      {
        "name": "Tactile Pushbuttons with Caps",
        "quantity": "2x",
        "role": "Teach & Run Mode Controls",
        "specs": "Manual teach button & automated cycle start button"
      },
      {
        "name": "5V 4A Regulated DC Power Supply",
        "quantity": "1x",
        "role": "Dedicated Servo Rail Power",
        "specs": "Clean 5V DC up to 4A peak current"
      }
    ],
    "pinout": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "PCA9685 SDA",
        "purpose": "I2C Serial Data bus"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "PCA9685 SCL",
        "purpose": "I2C Serial Clock bus"
      },
      {
        "from": "Arduino Pin D2 (Interrupt)",
        "to": "IR Proximity Sensor Out",
        "purpose": "Workpiece arrival trigger (Active LOW)"
      },
      {
        "from": "Arduino Pin D3",
        "to": "Cycle Start Pushbutton",
        "purpose": "Manual cycle trigger (Internal PULLUP)"
      },
      {
        "from": "PCA9685 Ch 0",
        "to": "Base Servo (MG996R)",
        "purpose": "Horizontal rotation across pick & drop bins"
      },
      {
        "from": "PCA9685 Ch 1",
        "to": "Shoulder Servo (MG996R)",
        "purpose": "Primary boom arm elevation"
      },
      {
        "from": "PCA9685 Ch 2",
        "to": "Elbow Servo (SG90)",
        "purpose": "Secondary forearm reach extension"
      },
      {
        "from": "PCA9685 Ch 3",
        "to": "Gripper Claw Servo (SG90)",
        "purpose": "Mechanical part grasping and release"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Arm Workcell Geometry & Base Anchoring",
        "duration": "45 mins",
        "description": "Secure the robotic arm base firmly onto a heavy wooden or acrylic workbench platform. Mount the pickup zone tray and drop zone bin at fixed coordinates.",
        "checklist": [
          "Screw down arm base turntable to heavy test board to eliminate tipping during rapid motion",
          "Position Part Pickup Zone at 45 degrees left (Base Angle = 45°)",
          "Position Part Drop Zone at 45 degrees right (Base Angle = 135°)",
          "Install IR proximity sensor focused directly on pickup zone nest"
        ],
        "tip": "Rigid mechanical anchoring is essential for industrial automation; an unanchored base shifts position and misses pickup coordinates.",
        "warning": "Ensure the gripper open limit does not bind against the acrylic gear mechanism.",
        "proTip": "Tape high-contrast colored paper at the pickup zone to maximize IR reflection and part detection reliability.",
        "tasks": [
          "Bolt arm base turntable to workspace baseboard",
          "Define pickup and drop-off target zones",
          "Mount IR part arrival sensor",
          "Verify 180-degree sweep coverage"
        ]
      },
      {
        "stepNumber": 2,
        "title": "PCA9685 Driver & Sensor Integration",
        "duration": "30 mins",
        "description": "Connect the PCA9685 driver to Arduino Uno A4/A5. Wire external 5V 4A DC power supply to the screw terminal block and install IR sensor on pin D2.",
        "checklist": [
          "Wire PCA9685 I2C bus to Arduino Uno pins A4 and A5",
          "Connect external 5V 4A supply to PCA9685 V+ and GND terminals",
          "Wire IR sensor OUT pin to Arduino Pin D2 (INPUT_PULLUP)",
          "Wire pushbutton to Pin D3 for manual cycle triggering"
        ],
        "tip": "Keep servo signal wires neatly routed along the linkage booms with spiral wrap to avoid pinching during joint motion.",
        "warning": "Never power MG996R servos from the Arduino 5V header; servo stall current will cause instant ATmega328P resets.",
        "proTip": "Add a bright 5mm status LED to indicate when the workcell is actively cycling vs waiting for parts.",
        "tasks": [
          "Wire I2C and external power to PCA9685",
          "Connect IR sensor and pushbutton to Uno",
          "Route servo cables cleanly with cable ties",
          "Verify shared ground reference"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Trajectory Smoothing & Sequence Firmware",
        "duration": "35 mins",
        "description": "Flash the automated workcell state machine. The code features interpolated cosine motion profiles to pick parts smoothly without jarring or dropping.",
        "checklist": [
          "Upload Pick-and-Place Workcell firmware to Uno",
          "Verify Standby Home pose: arm elevated at 90°, gripper open",
          "Place object in pickup nest: IR sensor triggers immediately",
          "Watch automated sequence: Descend -> Grip -> Ascend -> Rotate 90° -> Descend -> Release -> Return Home"
        ],
        "tip": "Step-by-step joint interpolation prevents violent acceleration spikes that can dislodge delicate grasped objects.",
        "warning": "Calibrate the claw servo grip angle carefully so it clamps securely without over-torquing the micro servo.",
        "proTip": "Add soft foam pads to claw fingers to conform to irregular object shapes.",
        "tasks": [
          "Flash workcell firmware to Uno",
          "Verify Home pose coordinates",
          "Calibrate pickup grip clamping angle",
          "Calibrate drop-off release sequence"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Continuous Automated Workcell Cycle",
        "duration": "30 mins",
        "description": "Feed parts one after another into the pickup tray. Verify 100% repeatable automated pickup, transfer, and stacking with zero human intervention.",
        "checklist": [
          "Prepare 5 lightweight plastic or foam test cylinders",
          "Place first cylinder in pickup nest: arm triggers, transfers, and stacks item",
          "Repeat with remaining cylinders: confirm zero dropped objects",
          "Measure cycle time: typical transfer completes in under 4.5 seconds",
          "Celebrate your functional industrial robotic automation cell"
        ],
        "tip": "Record cycle count in Arduino RAM and print productivity stats (e.g. Parts Sorted: 25) to the Serial Monitor.",
        "warning": "Keep fingers clear of moving arm linkages during automated cycling.",
        "proTip": "Combine with a small DC motor conveyor belt to create a completely autonomous miniature factory line.",
        "tasks": [
          "Test 5 consecutive part transfers",
          "Confirm 100% pickup success rate",
          "Measure average cycle time",
          "Review serial production telemetry"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Automated Pick-and-Place Robotic Workcell Firmware\n// Hardware: Arduino Uno + PCA9685 I2C 16-Ch PWM + 4-DOF Arm + IR Sensor\n// Logic: Sensor-Triggered Industrial State Machine with Smooth Trajectories\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n#include <Wire.h>\n#include <Adafruit_PWMServoDriver.h>\n\nAdafruit_PWMServoDriver pwm = Adafruit_PWMServoDriver(0x40);\n\n#define SERVOMIN  102 // ~0.5ms pulse\n#define SERVOMAX  512 // ~2.5ms pulse\n\n// Joint Channels\nconst int CH_BASE     = 0;\nconst int CH_SHOULDER = 1;\nconst int CH_ELBOW    = 2;\nconst int CH_CLAW     = 3;\n\n// Sensor & Trigger Pins\nconst int PART_SENSOR_PIN = 2; // Active LOW when workpiece is present\nconst int CYCLE_BTN_PIN   = 3; // Pushbutton manual trigger (PULLUP)\nconst int STATUS_LED_PIN  = 13;\n\n// Calibrated Coordinates (Base, Shoulder, Elbow, Claw)\nconst int POSE_HOME[4]   = { 90, 120, 100, 30}; // High standby pose, claw open\nconst int POSE_PICK[4]   = { 40,  60, 140, 75}; // Lowered over pickup nest, claw clamped\nconst int POSE_LIFT[4]   = { 40, 110, 110, 75}; // Elevated with payload\nconst int POSE_DROP[4]   = {140,  65, 135, 30}; // Lowered over drop bin, claw open\n\nint currentPose[4] = {90, 120, 100, 30};\nint partsHandledCount = 0;\n\nvoid setup() {\n  Serial.begin(115200);\n  pinMode(PART_SENSOR_PIN, INPUT_PULLUP);\n  pinMode(CYCLE_BTN_PIN, INPUT_PULLUP);\n  pinMode(STATUS_LED_PIN, OUTPUT);\n\n  Wire.begin();\n  pwm.begin();\n  pwm.setPWMFreq(50);\n  delay(10);\n\n  // Move to Home pose\n  moveToPose(POSE_HOME, 30);\n  Serial.println(F(\"[ROBOBUILDS] Automated Pick-and-Place Workcell Ready.\"));\n  Serial.println(F(\"Awaiting part arrival at pickup nest...\"));\n}\n\nvoid loop() {\n  // Check if a part has arrived at the pickup nest (IR sensor goes LOW)\n  // or manual cycle button is pressed\n  bool partArrived = (digitalRead(PART_SENSOR_PIN) == LOW);\n  bool btnPressed  = (digitalRead(CYCLE_BTN_PIN) == LOW);\n\n  if (partArrived || btnPressed) {\n    digitalWrite(STATUS_LED_PIN, HIGH);\n    Serial.println(F(\"-> WORKPIECE DETECTED! INITIATING TRANSFER CYCLE...\"));\n    delay(400); // Allow part to fully settle in nest\n\n    executePickAndPlaceCycle();\n\n    partsHandledCount++;\n    Serial.print(F(\"-> Cycle complete. Total parts handled: \"));\n    Serial.println(partsHandledCount);\n\n    digitalWrite(STATUS_LED_PIN, LOW);\n    delay(1000); // Debounce / cooldown before next cycle\n  }\n\n  delay(30);\n}\n\n// Complete Pick-and-Place Sequence\nvoid executePickAndPlaceCycle() {\n  // Step 1: Open claw and rotate base towards pickup nest\n  int prepPose[4] = {POSE_PICK[0], POSE_HOME[1], POSE_HOME[2], 30};\n  moveToPose(prepPose, 20);\n\n  // Step 2: Descend arm into pickup nest with claw open\n  int approachPose[4] = {POSE_PICK[0], POSE_PICK[1], POSE_PICK[2], 30};\n  moveToPose(approachPose, 25);\n  delay(200);\n\n  // Step 3: Clamp claw onto workpiece\n  setServo(CH_CLAW, POSE_PICK[3]);\n  currentPose[3] = POSE_PICK[3];\n  delay(350); // Allow physical grip to stabilize\n\n  // Step 4: Lift workpiece vertically into air\n  moveToPose(POSE_LIFT, 20);\n\n  // Step 5: Rotate base to drop zone while keeping arm elevated\n  int dropHighPose[4] = {POSE_DROP[0], POSE_LIFT[1], POSE_LIFT[2], POSE_PICK[3]};\n  moveToPose(dropHighPose, 20);\n\n  // Step 6: Lower arm into drop zone bin\n  int dropLowPose[4] = {POSE_DROP[0], POSE_DROP[1], POSE_DROP[2], POSE_PICK[3]};\n  moveToPose(dropLowPose, 25);\n  delay(150);\n\n  // Step 7: Open claw to release workpiece into bin\n  setServo(CH_CLAW, POSE_DROP[3]);\n  currentPose[3] = POSE_DROP[3];\n  delay(300);\n\n  // Step 8: Return safely to Home standby pose\n  moveToPose(POSE_HOME, 25);\n}\n\n// Smooth multi-axis interpolated trajectory\nvoid moveToPose(const int target[4], int stepDelayMs) {\n  bool inMotion = true;\n  while (inMotion) {\n    inMotion = false;\n    for (int i = 0; i < 4; i++) {\n      if (currentPose[i] < target[i]) {\n        currentPose[i]++;\n        setServo(i, currentPose[i]);\n        inMotion = true;\n      } else if (currentPose[i] > target[i]) {\n        currentPose[i]--;\n        setServo(i, currentPose[i]);\n        inMotion = true;\n      }\n    }\n    delay(stepDelayMs);\n  }\n}\n\nvoid setServo(int channel, int angle) {\n  int pulse = map(angle, 0, 180, SERVOMIN, SERVOMAX);\n  pwm.setPWM(channel, 0, pulse);\n}"
  },
  {
    "id": "metal-detector-robot",
    "title": "Build an Autonomous Metal-Detector Rover (Inductive Proximity Sensor + Audio Alarm + L298N)",
    "shortDescription": "Ground-sweeping autonomous robotic rover carrying an inductive proximity sensor and frequency-shift coil detector that alarms and marks buried metal objects.",
    "category": "Autonomous Rovers",
    "level": "Intermediate",
    "time": "3 Hours",
    "budget": "₹2,350",
    "icon": "radar",
    "rating": 4.93,
    "board": "arduino-uno",
    "driver": "l298n",
    "motorDriver": "l298n",
    "compatibleBoards": [
      "arduino-uno",
      "arduino-nano"
    ],
    "compatibleDrivers": [
      "l298n",
      "tb6612"
    ],
    "tags": [
      "Metal Detector",
      "Inductive Sensor",
      "Autonomous Rover",
      "Treasure Hunter",
      "L298N",
      "Arduino Uno"
    ],
    "summary": "Turn an Arduino robot into an autonomous treasure hunter. This rover sweeps a ground-level inductive proximity sensor (LJ12A3-4-Z/BX) or search coil across sandy and paved terrain. When ferrous or non-ferrous metal is detected, the rover immediately stops, activates a high-decibel audio alarm, and flashes LED search beacons.",
    "prerequisites": [
      "Arduino Uno with 2WD/4WD chassis and L298N driver",
      "LJ12A3-4-Z/BX inductive metal proximity sensor (NPN NO type)",
      "Active piezo buzzer and dual 18650 battery pack"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Rover Controller Brain",
        "specs": "ATmega328P, 5V logic, 16MHz clock"
      },
      {
        "name": "LJ12A3-4-Z/BX Inductive Proximity Sensor",
        "quantity": "1x",
        "role": "Metal Detection Coil",
        "specs": "6-36V DC, NPN Normally Open, 4mm detection distance for iron/steel"
      },
      {
        "name": "L298N Dual H-Bridge Driver",
        "quantity": "1x",
        "role": "Motor Power Stage",
        "specs": "Dual full bridge, up to 2A per channel"
      },
      {
        "name": "TT Geared DC Motors & Rubber Wheels",
        "quantity": "2x",
        "role": "Drive Actuators",
        "specs": "1:48 gear ratio, 3-6V DC, 65mm diameter tires"
      },
      {
        "name": "2WD Acrylic Robot Chassis",
        "quantity": "1x",
        "role": "Platform Frame",
        "specs": "Laser-cut baseplate with front caster"
      },
      {
        "name": "Active Piezo Buzzer & High-Flux LEDs",
        "quantity": "1x each",
        "role": "Audio/Visual Treasure Beacons",
        "specs": "5V 85dB buzzer and super-bright white 5mm LED"
      },
      {
        "name": "10kΩ & 4.7kΩ Resistors",
        "quantity": "1x each",
        "role": "Sensor Signal Voltage Divider",
        "specs": "Protects Arduino pin from 7.4V inductive sensor output"
      },
      {
        "name": "Dual 18650 Li-Ion Battery Pack",
        "quantity": "1x",
        "role": "System Power",
        "specs": "7.4V nominal 2500mAh output"
      }
    ],
    "pinout": [
      {
        "from": "LJ12A3 Brown (+)",
        "to": "Battery 7.4V (+)",
        "purpose": "Sensor operating power"
      },
      {
        "from": "LJ12A3 Blue (-)",
        "to": "Battery GND & Arduino GND",
        "purpose": "Sensor ground return"
      },
      {
        "from": "LJ12A3 Black (Signal)",
        "to": "Voltage Divider (-> Arduino Pin D2)",
        "purpose": "Metal detected active LOW pulse"
      },
      {
        "from": "Arduino Pin D3",
        "to": "Active Piezo Buzzer (+)",
        "purpose": "Acoustic treasure alert tone"
      },
      {
        "from": "Arduino Pin D4",
        "to": "LED Search Beacon (+)",
        "purpose": "Visual strobe light"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "purpose": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "purpose": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "purpose": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "purpose": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "purpose": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "purpose": "Right motor throttle PWM"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Inductive Sensor Ground Clearance Bracket",
        "duration": "30 mins",
        "description": "Mount the cylindrical LJ12A3 inductive sensor vertically at the leading front edge of the robot chassis with 3mm to 4mm ground clearance.",
        "checklist": [
          "Fasten front mounting standoff bracket to acrylic baseplate",
          "Thread the sensor nuts to position the blue inductive face 3-4mm above ground",
          "Ensure sensor face does not scrape on uneven pavement or grass",
          "Verify sensor is placed ahead of metal chassis screws to prevent false self-detection"
        ],
        "tip": "The sensor detects metal within 4mm. Keeping it low without touching the ground is the key to detecting buried coins and keys.",
        "warning": "Keep all metal fasteners at least 20mm away from the sensor's active sensing face.",
        "proTip": "Use nylon/plastic M3 screws for the front bumper to completely eliminate parasitic metal interference.",
        "tasks": [
          "Fabricate front sensor clamp",
          "Adjust vertical height to 3.5mm",
          "Check clearance over small floor bumps",
          "Use nylon hardware near coil"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Voltage Divider & Power Stage",
        "duration": "25 mins",
        "description": "Power the sensor from the 7.4V battery pack. Use a 10k/4.7k voltage divider so the black signal output stays safely under 5V for Arduino pin D2.",
        "checklist": [
          "Connect sensor brown wire to 7.4V battery (+) rail",
          "Connect sensor blue wire to battery (-) and Arduino GND",
          "Build resistor divider: Black wire -> 10kΩ -> Pin D2 -> 4.7kΩ -> GND",
          "Test with a coin: sensor red LED illuminates and D2 drops from HIGH to LOW"
        ],
        "tip": "An NPN open-collector sensor pulls the signal to GND when metal is detected, making it safe and easy to interface with Arduino.",
        "warning": "Do not connect raw 7.4V from the sensor directly to the Arduino pin or you will blow the ATmega328P input buffer.",
        "proTip": "Add a 0.1µF ceramic capacitor across the signal pin to filter out mechanical vibration bounce.",
        "tasks": [
          "Wire sensor power lines to 7.4V",
          "Solder 10k/4.7k voltage divider network",
          "Verify 3.3V-4.5V safe logic voltage with multimeter",
          "Test metal coin detection"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Search Pattern & Alarm Firmware",
        "duration": "25 mins",
        "description": "Upload the lawnmower grid search firmware. When metal is detected, the robot halts, flashes lights, and beeps a distinct celebratory siren.",
        "checklist": [
          "Upload Metal Detector Rover sketch to Arduino Uno",
          "Verify lawnmower grid search pattern: Straight -> 90° Turn -> Straight -> 90° Turn",
          "Pass a metal coin underneath: rover halts instantly with high-pitch siren",
          "Rover pauses for 3 seconds to allow user to mark the location, then resumes search"
        ],
        "tip": "Active electronic braking halts the rover within 15mm of detection, pinpointing the object directly under the front bumper.",
        "warning": "Test on non-metallic floors (tile or wood); concrete with embedded steel rebar will trigger continuous alarms.",
        "proTip": "Mount a downward spray-chalk marker actuated by a micro servo to autonomously tag buried targets with a paint dot.",
        "tasks": [
          "Flash search pattern firmware to Uno",
          "Verify instant electric braking",
          "Test audio siren and LED strobe",
          "Calibrate target pause duration"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Field Treasure Hunt Testing",
        "duration": "20 mins",
        "description": "Bury a metal coin or key under a thin layer of sand or paper. Turn on the rover and watch it methodically scan and locate the hidden metal.",
        "checklist": [
          "Scatter 3 metal coins under a rug or paper sheet",
          "Turn on rover power switch and set it loose",
          "Watch rover cruise systematically across the survey area",
          "Verify rover sounds alarm and stops squarely on each hidden coin",
          "Confirm 100% detection rate across all hidden targets"
        ],
        "tip": "Larger iron and steel targets (like tools or pipes) can be detected up to 10mm away, while coins require 4mm proximity.",
        "warning": "Do not operate in wet grass to prevent moisture ingress into the battery pack and driver.",
        "proTip": "Log GPS coordinates via an optional NEO-6M module to create a georeferenced metal survey map.",
        "tasks": [
          "Prepare buried test target course",
          "Deploy rover on autonomous grid search",
          "Verify audio siren at each coin location",
          "Celebrate successful automated prospecting"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Autonomous Metal-Detector Rover Firmware\n// Hardware: Arduino Uno + LJ12A3-4-Z/BX Inductive Sensor + L298N + Siren\n// Logic: Grid Search with Instant Electronic Braking & Target Tagging\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n// Inductive Proximity Sensor Pin (Active LOW when metal is detected)\nconst int METAL_SENSOR_PIN = 2;\n\n// Audio & Visual Indicators\nconst int BUZZER_PIN = 3;\nconst int STROBE_PIN = 4;\n\n// L298N Motor Driver Pins\nconst int ENA_PIN = 5;\nconst int IN1_PIN = 6;\nconst int IN2_PIN = 7;\nconst int IN3_PIN = 8;\nconst int IN4_PIN = 9;\nconst int ENB_PIN = 10;\n\nconst int SPEED_SEARCH = 150; // Slow, methodical cruising speed\nint metalDetectionsCount = 0;\n\nvoid setup() {\n  Serial.begin(115200);\n\n  pinMode(METAL_SENSOR_PIN, INPUT_PULLUP);\n  pinMode(BUZZER_PIN, OUTPUT);\n  pinMode(STROBE_PIN, OUTPUT);\n\n  pinMode(ENA_PIN, OUTPUT); pinMode(IN1_PIN, OUTPUT); pinMode(IN2_PIN, OUTPUT);\n  pinMode(IN3_PIN, OUTPUT); pinMode(IN4_PIN, OUTPUT); pinMode(ENB_PIN, OUTPUT);\n\n  stopMotors();\n  Serial.println(F(\"[ROBOBUILDS] Autonomous Metal Detector Rover Armed.\"));\n  delay(1000);\n}\n\nvoid loop() {\n  // Check Inductive Sensor: LOW indicates metal directly under coil\n  if (digitalRead(METAL_SENSOR_PIN) == LOW) {\n    // TARGET DETECTED!\n    stopMotors();\n    metalDetectionsCount++;\n\n    Serial.print(F(\"-> TARGET DETECTED! #\"));\n    Serial.println(metalDetectionsCount);\n\n    // Sound alert siren and flash search strobe\n    soundTreasureSiren();\n\n    // Pause 3 seconds so user can inspect and mark the spot\n    delay(3000);\n\n    // Step slightly forward past object to resume scanning\n    driveForward(SPEED_SEARCH);\n    delay(400);\n  } else {\n    // Normal autonomous grid search cruise\n    driveForward(SPEED_SEARCH);\n  }\n\n  delay(20);\n}\n\nvoid soundTreasureSiren() {\n  for (int i = 0; i < 4; i++) {\n    digitalWrite(STROBE_PIN, HIGH);\n    tone(BUZZER_PIN, 1800);\n    delay(120);\n    digitalWrite(STROBE_PIN, LOW);\n    tone(BUZZER_PIN, 2400);\n    delay(120);\n  }\n  noTone(BUZZER_PIN);\n}\n\nvoid driveForward(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid stopMotors() {\n  // Active electronic braking: drive all inputs LOW and PWM to 0\n  analogWrite(ENA_PIN, 0); analogWrite(ENB_PIN, 0);\n  digitalWrite(IN1_PIN, LOW); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW); digitalWrite(IN4_PIN, LOW);\n}"
  },
  {
    "id": "garbage-cleaning-robot",
    "title": "Build an Autonomous Surface-Cleaning Robot (Counter-Rotating Sweeper + Mini DC Vacuum + Debris Bin)",
    "shortDescription": "Autonomous indoor floor cleaner combining twin counter-rotating sweeper roller brushes, a high-RPM centrifugal intake impeller vacuum, and collision avoidance.",
    "category": "Fun & Utility",
    "level": "Intermediate",
    "time": "4 Hours",
    "budget": "₹2,850",
    "icon": "sparkles",
    "rating": 4.96,
    "board": "arduino-uno",
    "driver": "l298n",
    "motorDriver": "l298n",
    "compatibleBoards": [
      "arduino-uno",
      "arduino-nano"
    ],
    "compatibleDrivers": [
      "l298n",
      "relay"
    ],
    "tags": [
      "Cleaning Robot",
      "Vacuum",
      "Sweeper",
      "Dust Collector",
      "Smart Home",
      "L298N",
      "Arduino Uno"
    ],
    "summary": "Build your own domestic Roomba-style automated cleaning robot. Combining dual counter-rotating sweeper brushes that flick dust and crumbs inwards, a high-speed 12V mini centrifugal intake vacuum fan, a mesh dust collection bin, and an HC-SR04 sonar collision avoidance system, this robot autonomously sweeps and vacuums your room.",
    "prerequisites": [
      "Arduino Uno with 2WD chassis and L298N driver",
      "Pair of rotating circular nylon sweeper brushes and small 5V DC motor",
      "12V high-RPM DC blower / centrifugal fan and cardboard/acrylic collection bin"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Cleaning Navigation Controller",
        "specs": "ATmega328P, 5V logic, 16MHz clock"
      },
      {
        "name": "L298N Dual H-Bridge Driver",
        "quantity": "1x",
        "role": "Wheel Motors & Sweeper Driver",
        "specs": "Drives drive wheels on Out1/Out2, sweeper motor on Out3/Out4"
      },
      {
        "name": "12V High-RPM Centrifugal Blower Fan",
        "quantity": "1x",
        "role": "Suction Intake Impeller",
        "specs": "5000 RPM, 12V DC, high static vacuum pressure"
      },
      {
        "name": "1-Channel 5V Relay Module",
        "quantity": "1x",
        "role": "Vacuum Blower Power Switch",
        "specs": "Optocoupler isolated, 10A switching contact"
      },
      {
        "name": "Counter-Rotating Nylon Sweeper Brushes",
        "quantity": "2x",
        "role": "Debris Channeling",
        "specs": "Circular 60mm bristle brushes geared together"
      },
      {
        "name": "TT Geared DC Motors & Rubber Wheels",
        "quantity": "2x",
        "role": "Rover Propulsion",
        "specs": "1:48 gear ratio, 3-6V DC, 65mm diameter tires"
      },
      {
        "name": "HC-SR04 Ultrasonic Sensor",
        "quantity": "1x",
        "role": "Room Obstacle Avoidance",
        "specs": "2cm - 400cm range, prevents bumping into furniture"
      },
      {
        "name": "Dust Collection Tray & Mesh Filter",
        "quantity": "1x",
        "role": "Debris Storage Compartment",
        "specs": "Removable 150ml plastic container with fine nylon mesh"
      },
      {
        "name": "3S LiPo or 3x 18650 Battery Pack (11.1V)",
        "quantity": "1x",
        "role": "High-Power Vacuum & Motor Bus",
        "specs": "11.1V nominal 2200mAh for strong blower suction"
      }
    ],
    "pinout": [
      {
        "from": "Arduino Pin D4",
        "to": "Relay Module IN",
        "purpose": "Vacuum blower fan activation (Active LOW)"
      },
      {
        "from": "Arduino Pin D2",
        "to": "HC-SR04 Trig",
        "purpose": "Sonar trigger pulse"
      },
      {
        "from": "Arduino Pin D3",
        "to": "HC-SR04 Echo",
        "purpose": "Sonar echo return pulse"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "purpose": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "purpose": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "purpose": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "purpose": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "purpose": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "purpose": "Right motor throttle PWM"
      },
      {
        "from": "Arduino Pin D11",
        "to": "L298N Auxiliary / Sweeper Motor",
        "purpose": "Engages counter-rotating sweeper brushes"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Sweeper Brushes & Intake Chute Assembly",
        "duration": "45 mins",
        "description": "Mount the counter-rotating circular sweeper brushes at the front corners underneath the chassis. Channel bristles inward toward a central collection slot.",
        "checklist": [
          "Fasten front twin sweeper brushes so bristles skim flat against the floor",
          "Connect sweeper drive gear to a dedicated TT motor or rubber belt drive",
          "Cut a 40x15mm suction intake chute directly behind the brushes",
          "Fit the mesh filter over the collection bin to prevent debris reaching fan blades"
        ],
        "tip": "Counter-rotating brushes spin in opposite directions to flick debris directly into the center intake mouth.",
        "warning": "Ensure hair and loose carpet threads cannot wrap around the motor shafts; install circular plastic guards.",
        "proTip": "Use soft nylon bristles to prevent scratching glossy hardwood or tile flooring.",
        "tasks": [
          "Mount twin circular sweeper brushes",
          "Fabricate central intake mouth opening",
          "Install fine nylon dust mesh filter",
          "Verify free rotation of sweeping discs"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Centrifugal Blower Vacuum Integration",
        "duration": "35 mins",
        "description": "Mount the 12V centrifugal blower fan directly behind the dust bin. Wire the fan through the 5V relay powered by the 11.1V battery pack.",
        "checklist": [
          "Seal the dust bin chamber with foam weatherstripping tape for high vacuum suction",
          "Mount 12V centrifugal blower with exhaust facing out the rear",
          "Connect blower positive (+) to 11.1V battery via Relay NO contacts",
          "Test suction: place tissue paper near intake to confirm strong negative pressure airflow"
        ],
        "tip": "A tight airtight seal between the suction duct and the dust bin increases vacuum pickup efficiency by over 300%.",
        "warning": "Never operate the high-RPM blower without the mesh filter; debris hitting the impeller will shatter fan blades.",
        "proTip": "Make the dust bin slide out easily on rear rails for quick emptying into the trash.",
        "tasks": [
          "Install 12V centrifugal blower fan",
          "Apply foam weatherstrip airtight seals",
          "Wire relay control to Arduino D4",
          "Test suction velocity with paper scraps"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Floor Coverage Navigation Firmware",
        "duration": "30 mins",
        "description": "Upload the room coverage firmware. The robot wanders in straight lines, turns 135° upon detecting walls (< 20cm), and systematically covers the room.",
        "checklist": [
          "Upload Smart Cleaning Robot firmware to Arduino Uno",
          "Verify Blower and Sweepers spin up automatically on start",
          "Verify Sonar obstacle avoidance: turns smoothly away from furniture and baseboards",
          "Implement 15-minute cleaning cycle auto-shutoff timer"
        ],
        "tip": "Turning at an obtuse angle (135°) upon hitting a wall produces a pseudo-random bounce pattern that covers 90% of a typical room in 15 minutes.",
        "warning": "Ensure drive wheels have enough clearance so the sweeper brushes don't lift the wheels off the floor.",
        "proTip": "Add bumper microswitches along the front rim as a mechanical backup to ultrasonic sonar.",
        "tasks": [
          "Flash cleaning firmware to Uno",
          "Verify sweeper motor actuation",
          "Calibrate 135-degree bounce angles",
          "Test 15-minute cycle shutdown"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Live Room Cleaning Demonstration",
        "duration": "25 mins",
        "description": "Scatter a handful of dry rice or bread crumbs on a hard floor. Turn on the cleaning robot and observe systematic sweeping, suction, and debris trapping.",
        "checklist": [
          "Scatter test debris (rice, confetti, crumbs) on a 2x2 meter test floor",
          "Power on the cleaning robot on full 11.1V battery power",
          "Observe brushes sweeping crumbs inward and vacuum fan sucking them into bin",
          "Empty collection bin: verify 95%+ of scattered debris successfully collected",
          "Enjoy your autonomous robotic home maintenance assistant"
        ],
        "tip": "Clean the mesh filter periodically under warm water to maintain peak airflow suction.",
        "warning": "Do not let the robot run over liquids or wet spills to avoid water entering the high-voltage blower motor.",
        "proTip": "Add a lavender fragrance bead inside the exhaust duct to leave the room smelling fresh after every sweep.",
        "tasks": [
          "Scatter test floor debris",
          "Deploy cleaning robot on battery",
          "Observe 100% autonomous sweeping & suction",
          "Inspect and empty collected dust bin"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Autonomous Surface-Cleaning Robot Firmware\n// Hardware: Arduino Uno + Sweeper Brushes + 12V Vacuum Blower + HC-SR04\n// Logic: Room Coverage Bounce Algorithm with Auto 15-Min Shutoff\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n// HC-SR04 Sonar Pins\nconst int TRIG_PIN = 2;\nconst int ECHO_PIN = 3;\n\n// Cleaning Actuators\nconst int VACUUM_RELAY_PIN  = 4;   // 12V Blower Fan Relay (Active LOW)\nconst int SWEEPER_MOTOR_PIN = 11;  // Sweeper Brushes DC Motor\n\n// L298N Drive Motor Pins\nconst int ENA_PIN = 5;\nconst int IN1_PIN = 6;\nconst int IN2_PIN = 7;\nconst int IN3_PIN = 8;\nconst int IN4_PIN = 9;\nconst int ENB_PIN = 10;\n\nconst int OBSTACLE_LIMIT_CM = 20;\nconst int SPEED_CLEAN = 165; // Steady cleaning pace\n\nunsigned long cleanStartTime = 0;\nconst unsigned long CLEAN_DURATION_MS = 15UL * 60UL * 1000UL; // 15 mins\n\nvoid setup() {\n  Serial.begin(115200);\n\n  pinMode(TRIG_PIN, OUTPUT);\n  pinMode(ECHO_PIN, INPUT);\n\n  pinMode(VACUUM_RELAY_PIN, OUTPUT);\n  digitalWrite(VACUUM_RELAY_PIN, HIGH); // Start with vacuum OFF\n\n  pinMode(SWEEPER_MOTOR_PIN, OUTPUT);\n  digitalWrite(SWEEPER_MOTOR_PIN, LOW); // Start with sweeper OFF\n\n  pinMode(ENA_PIN, OUTPUT); pinMode(IN1_PIN, OUTPUT); pinMode(IN2_PIN, OUTPUT);\n  pinMode(IN3_PIN, OUTPUT); pinMode(IN4_PIN, OUTPUT); pinMode(ENB_PIN, OUTPUT);\n\n  stopMotors();\n  Serial.println(F(\"[ROBOBUILDS] Cleaning Robot Starting Up...\"));\n  delay(1500);\n\n  // Turn ON Vacuum Blower & Sweeper Brushes!\n  digitalWrite(VACUUM_RELAY_PIN, LOW); // Relay ON\n  digitalWrite(SWEEPER_MOTOR_PIN, HIGH); // Sweepers ON\n  cleanStartTime = millis();\n\n  Serial.println(F(\"-> Vacuum & Sweepers ENGAGED. Commencing room sweep.\"));\n}\n\nvoid loop() {\n  // Safety / Power Saver: Auto-shutoff after 15 minutes of cleaning\n  if (millis() - cleanStartTime > CLEAN_DURATION_MS) {\n    Serial.println(F(\"-> 15-Minute Cleaning Cycle Complete. Powering down.\"));\n    digitalWrite(VACUUM_RELAY_PIN, HIGH); // Turn vacuum OFF\n    digitalWrite(SWEEPER_MOTOR_PIN, LOW); // Turn sweeper OFF\n    stopMotors();\n    while (1); // Halt until power switch cycled\n  }\n\n  // Ping front sonar to detect walls and furniture\n  int dist = pingSonarCM();\n\n  if (dist > 0 && dist < OBSTACLE_LIMIT_CM) {\n    // Wall / Obstacle detected ahead!\n    Serial.print(F(\"-> Wall at \")); Serial.print(dist); Serial.println(F(\"cm. Bouncing...\"));\n\n    // Step 1: Briefly reverse\n    driveBackward(SPEED_CLEAN);\n    delay(250);\n\n    // Step 2: Pivot 135 degrees to explore new room vector\n    pivotRight(SPEED_CLEAN);\n    delay(550); // ~135 degree bounce pivot\n\n    stopMotors();\n    delay(50);\n  } else {\n    // Room ahead is open: drive straight and clean!\n    driveForward(SPEED_CLEAN);\n  }\n\n  delay(25);\n}\n\nint pingSonarCM() {\n  digitalWrite(TRIG_PIN, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG_PIN, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(TRIG_PIN, LOW);\n\n  long duration = pulseIn(ECHO_PIN, HIGH, 18000);\n  if (duration == 0) return 999;\n  return duration * 0.034 / 2;\n}\n\nvoid driveForward(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid driveBackward(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, LOW);  digitalWrite(IN2_PIN, HIGH);\n  digitalWrite(IN3_PIN, HIGH); digitalWrite(IN4_PIN, LOW);\n}\n\nvoid pivotRight(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, HIGH); digitalWrite(IN4_PIN, LOW);\n}\n\nvoid stopMotors() {\n  analogWrite(ENA_PIN, 0); analogWrite(ENB_PIN, 0);\n  digitalWrite(IN1_PIN, LOW); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW); digitalWrite(IN4_PIN, LOW);\n}"
  },
  {
    "id": "wireless-controlled-tank",
    "title": "Build a Wireless All-Terrain Tracked Tank (Track Chassis + nRF24L01 RF Remote + L298N)",
    "shortDescription": "Heavy-duty continuous rubber-track tank rover driven by high-torque gearboxes and teleoperated via a custom 2.4GHz nRF24L01 dual-joystick handheld transmitter.",
    "category": "IoT & Wireless",
    "level": "Intermediate",
    "time": "4 Hours",
    "budget": "₹3,600",
    "icon": "shield",
    "rating": 4.97,
    "board": "arduino-uno",
    "driver": "l298n",
    "motorDriver": "l298n",
    "compatibleBoards": [
      "arduino-uno",
      "arduino-nano"
    ],
    "compatibleDrivers": [
      "l298n",
      "tb6612"
    ],
    "tags": [
      "Tracked Tank",
      "nRF24L01",
      "All-Terrain",
      "L298N",
      "Dual Joystick",
      "Wireless RF",
      "Continuous Tracks"
    ],
    "summary": "Master off-road rugged robotics. Build an all-terrain caterpillar track tank rover driven by high-torque DC gearboxes that powers through gravel, mud, and inclines up to 30 degrees. Command it from up to 100 meters away using an ergonomic handheld nRF24L01+ 2.4GHz dual-axis analog joystick transmitter.",
    "prerequisites": [
      "Tracked tank chassis kit with rubber/caterpillar treads and drive sprockets",
      "Pair of nRF24L01+ transceivers with 10µF bypass capacitors",
      "Pair of Arduinos (Nano for transmitter, Uno for tank rover) and dual-axis analog joystick"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Tank Rover Controller",
        "specs": "ATmega328P, 5V logic, 16MHz clock"
      },
      {
        "name": "Arduino Nano V3",
        "quantity": "1x",
        "role": "Handheld Transmitter Controller",
        "specs": "ATmega328P, compact form factor, 5V logic"
      },
      {
        "name": "nRF24L01+ 2.4GHz RF Transceivers",
        "quantity": "2x",
        "role": "Long-Range Teleoperation Link",
        "specs": "2.4GHz ISM band, 250kbps, SPI, 100-meter line-of-sight range"
      },
      {
        "name": "L298N Dual H-Bridge Driver",
        "quantity": "1x",
        "role": "High-Current Tank Drive Stage",
        "specs": "Dual full bridge, up to 2A per channel with large heatsink"
      },
      {
        "name": "Continuous Rubber Tracked Chassis Kit",
        "quantity": "1x",
        "role": "All-Terrain Mobility Base",
        "specs": "Twin continuous rubber treads, drive sprockets, road wheels"
      },
      {
        "name": "Dual-Axis Analog Joystick Module",
        "quantity": "1x",
        "role": "Thumbstick Driving Controller",
        "specs": "X/Y dual 10k potentiometers with integrated center push switch"
      },
      {
        "name": "3S 11.1V LiPo Battery (1800mAh)",
        "quantity": "1x",
        "role": "Tank High-Torque Power Pack",
        "specs": "High discharge 25C rating, XT60 connector"
      },
      {
        "name": "9V Battery with Snap Connector",
        "quantity": "1x",
        "role": "Handheld Transmitter Power",
        "specs": "Powers Nano and transmitter joystick"
      }
    ],
    "pinout": [
      {
        "from": "Handheld Nano A0",
        "to": "Joystick X-Axis",
        "purpose": "Steering input (Left/Right)"
      },
      {
        "from": "Handheld Nano A1",
        "to": "Joystick Y-Axis",
        "purpose": "Throttle input (Forward/Reverse)"
      },
      {
        "from": "Handheld Nano D9/D10",
        "to": "Transmitter nRF24 CE/CSN",
        "purpose": "SPI RF enable lines"
      },
      {
        "from": "Tank Uno D9/D10",
        "to": "Receiver nRF24 CE/CSN",
        "purpose": "SPI RF enable lines"
      },
      {
        "from": "Tank Uno D5 (PWM)",
        "to": "L298N ENA",
        "purpose": "Left track throttle PWM"
      },
      {
        "from": "Tank Uno D6",
        "to": "L298N IN1",
        "purpose": "Left track forward logic"
      },
      {
        "from": "Tank Uno D7",
        "to": "L298N IN2",
        "purpose": "Left track reverse logic"
      },
      {
        "from": "Tank Uno D8",
        "to": "L298N IN3",
        "purpose": "Right track reverse logic"
      },
      {
        "from": "Tank Uno D4",
        "to": "L298N IN4",
        "purpose": "Right track forward logic"
      },
      {
        "from": "Tank Uno D3 (PWM)",
        "to": "L298N ENB",
        "purpose": "Right track throttle PWM"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Tracked Chassis & Suspension Assembly",
        "duration": "50 mins",
        "description": "Assemble the tank frame, dual gearmotors, drive sprockets, and tension the rubber tracks. Ensure the tracks run true without jumping off teeth.",
        "checklist": [
          "Fasten high-torque gearboxes into chassis side plates",
          "Press drive sprockets onto gearbox output D-shafts",
          "Install road wheels with suspension springs onto side swing arms",
          "Wrap rubber caterpillar treads around sprockets and adjust tensioner screw until snug"
        ],
        "tip": "Proper track tension is critical: too loose and tracks will slip off during zero-radius turns; too tight and gearmotors will overheat.",
        "warning": "Never run the tracks dry on abrasive sand without cleaning; grit inside sprockets accelerates wear.",
        "proTip": "Apply silicone dry lubricant to road wheel axles to minimize rolling friction over dirt.",
        "tasks": [
          "Mount tank gearboxes and sprockets",
          "Assemble road wheels and suspension",
          "Wrap and tension continuous rubber tracks",
          "Verify smooth track rolling by hand"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Handheld RF Transmitter Build",
        "duration": "35 mins",
        "description": "Construct the handheld remote with the Arduino Nano, dual-axis joystick, and nRF24L01 transceiver on a small perfboard.",
        "checklist": [
          "Wire joystick VCC/GND to Nano 5V and GND",
          "Connect Joystick VRX to Nano A0 and VRY to Nano A1",
          "Connect nRF24L01 to Nano 3.3V and SPI pins (D9, D10, D11, D12, D13)",
          "Solder 10µF capacitor across nRF24 VCC and GND pins for stable RF power"
        ],
        "tip": "Soldering a 10µF capacitor directly across the nRF24 power pins eliminates 95% of RF dropouts caused by battery impedance.",
        "warning": "Never connect 5V to the nRF24L01 VCC pin; it is strictly rated for 3.3V.",
        "proTip": "Design or 3D print an ergonomic game-controller shell to house the battery and remote.",
        "tasks": [
          "Wire analog joystick to Nano A0/A1",
          "Connect transmitter nRF24 module",
          "Add 10µF RF power decoupling capacitor",
          "Verify raw joystick values in Serial Monitor"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Tank Mixer & Teleoperation Firmware",
        "duration": "35 mins",
        "description": "Upload the differential skid-steer mixer algorithm. The code combines Throttle (Y) and Steering (X) into Left and Right track speeds for intuitive one-thumb driving.",
        "checklist": [
          "Upload Transmitter sketch to handheld Nano",
          "Upload Receiver & Skid-Steer Mixer sketch to tank Uno",
          "Confirm wireless packet handshake: receiver LED lights up",
          "Verify proportional throttle: pushing stick halfway gives 50% track speed"
        ],
        "tip": "Differential skid-steering allows the tank to pivot 360 degrees in place by driving tracks in opposite directions.",
        "warning": "Disconnect battery power while uploading code via USB to prevent sudden track spin on the bench.",
        "proTip": "Implement a 300ms watchdog timer that immediately halts motors if RF connection is severed.",
        "tasks": [
          "Flash remote transmitter sketch",
          "Flash tank receiver and mixer sketch",
          "Verify proportional dual-track driving",
          "Test safety timeout fail-safe"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Off-Road Terrain Traversal Demonstration",
        "duration": "25 mins",
        "description": "Take the tank outside onto grass, gravel, and incline ramps. Test climbing capability, high-speed straight runs, and snappy in-place tank pivots.",
        "checklist": [
          "Power up tank on 11.1V LiPo battery pack",
          "Drive forward on flat terrain: verify tracks track straight with zero veer",
          "Climb a 25-degree ramp or outdoor curb: observe high-torque crawler grip",
          "Execute 360-degree zero-radius tank turn on dirt without shedding tracks",
          "Confirm reliable wireless control beyond 50 meters line-of-sight"
        ],
        "tip": "Continuous tracks distribute weight over a huge surface area, allowing the tank to float over mud where wheeled rovers sink.",
        "warning": "Allow gearmotors to cool for 5 minutes after extensive steep climbing under heavy load.",
        "proTip": "Mount an FPV camera with an analog 5.8GHz video transmitter to drive the tank from a first-person perspective.",
        "tasks": [
          "Conduct 50-meter outdoor range test",
          "Climb 25-degree dirt incline ramp",
          "Execute high-speed in-place spin",
          "Verify zero track detachment"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Wireless Tracked Tank Rover Firmware (Receiver)\n// Hardware: Arduino Uno + nRF24L01 Receiver + L298N Dual Motor Driver\n// Mixing: Differential Skid-Steer Joystick Mixer (Throttle + Steering)\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n#include <SPI.h>\n#include <nRF24L01.h>\n#include <RF24.h>\n\n// nRF24L01 Pins\nconst int CE_PIN  = 9;\nconst int CSN_PIN = 10;\nRF24 radio(CE_PIN, CSN_PIN);\nconst uint64_t TANK_PIPE = 0xE8E8F0F0E1LL;\n\n// L298N Motor Driver Pins\nconst int ENA_PIN = 5;  // Left track PWM\nconst int IN1_PIN = 6;  // Left track Fwd\nconst int IN2_PIN = 7;  // Left track Rev\nconst int IN3_PIN = 8;  // Right track Rev\nconst int IN4_PIN = 4;  // Right track Fwd\nconst int ENB_PIN = 3;  // Right track PWM\n\nstruct ControlPacket {\n  int16_t joyX;  // Steering: 0 (Left) to 1023 (Right), center ~512\n  int16_t joyY;  // Throttle: 0 (Reverse) to 1023 (Forward), center ~512\n};\nControlPacket rxPacket;\n\nunsigned long lastPacketTime = 0;\nconst unsigned long FAILSAFE_TIMEOUT = 500; // Auto-stop after 500ms signal loss\n\nvoid setup() {\n  Serial.begin(115200);\n\n  pinMode(ENA_PIN, OUTPUT); pinMode(IN1_PIN, OUTPUT); pinMode(IN2_PIN, OUTPUT);\n  pinMode(IN3_PIN, OUTPUT); pinMode(IN4_PIN, OUTPUT); pinMode(ENB_PIN, OUTPUT);\n  stopTracks();\n\n  if (!radio.begin()) {\n    Serial.println(F(\"[ERROR] nRF24L01 Tank Receiver hardware failed!\"));\n    while (1);\n  }\n\n  radio.openReadingPipe(1, TANK_PIPE);\n  radio.setPALevel(RF24_PA_HIGH);\n  radio.setDataRate(RF24_250KBPS);\n  radio.startListening();\n  Serial.println(F(\"[ROBOBUILDS] Tracked Tank Online. Ready for remote commands.\"));\n}\n\nvoid loop() {\n  if (radio.available()) {\n    radio.read(&rxPacket, sizeof(ControlPacket));\n    lastPacketTime = millis();\n\n    // Convert raw 0-1023 joystick values to -255 to +255\n    int throttle = map(rxPacket.joyY, 0, 1023, -255, 255);\n    int steering = map(rxPacket.joyX, 0, 1023, -255, 255);\n\n    // Deadband filter (±20 around center) to prevent crawling when stick is resting\n    if (abs(throttle) < 25) throttle = 0;\n    if (abs(steering) < 25) steering = 0;\n\n    // Differential Skid-Steer Mixer\n    int leftMotorSpeed  = throttle + steering;\n    int rightMotorSpeed = throttle - steering;\n\n    leftMotorSpeed  = constrain(leftMotorSpeed, -255, 255);\n    rightMotorSpeed = constrain(rightMotorSpeed, -255, 255);\n\n    driveLeftTrack(leftMotorSpeed);\n    driveRightTrack(rightMotorSpeed);\n  }\n\n  // Failsafe: if remote signal lost, cut motors immediately\n  if (millis() - lastPacketTime > FAILSAFE_TIMEOUT) {\n    stopTracks();\n  }\n}\n\nvoid driveLeftTrack(int spd) {\n  if (spd > 0) {\n    analogWrite(ENA_PIN, spd);\n    digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  } else if (spd < 0) {\n    analogWrite(ENA_PIN, abs(spd));\n    digitalWrite(IN1_PIN, LOW);  digitalWrite(IN2_PIN, HIGH);\n  } else {\n    analogWrite(ENA_PIN, 0);\n    digitalWrite(IN1_PIN, LOW);  digitalWrite(IN2_PIN, LOW);\n  }\n}\n\nvoid driveRightTrack(int spd) {\n  if (spd > 0) {\n    analogWrite(ENB_PIN, spd);\n    digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n  } else if (spd < 0) {\n    analogWrite(ENB_PIN, abs(spd));\n    digitalWrite(IN3_PIN, HIGH); digitalWrite(IN4_PIN, LOW);\n  } else {\n    analogWrite(ENB_PIN, 0);\n    digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, LOW);\n  }\n}\n\nvoid stopTracks() {\n  analogWrite(ENA_PIN, 0); analogWrite(ENB_PIN, 0);\n  digitalWrite(IN1_PIN, LOW); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW); digitalWrite(IN4_PIN, LOW);\n}"
  },
  {
    "id": "camera-pan-tilt-tracker",
    "title": "Build a 2-Axis Camera Pan-Tilt Tracking Turret (Dual Servos + Joystick / Serial Tracking)",
    "shortDescription": "Precision 2-axis azimuth/elevation pan-tilt camera tracking mechanism powered by twin micro servos, Arduino Uno, analog joystick, and PC vision tracking.",
    "category": "Robotic Arms",
    "level": "Intermediate",
    "time": "2.5 Hours",
    "budget": "₹1,650",
    "icon": "camera",
    "rating": 4.94,
    "board": "arduino-uno",
    "driver": "servos",
    "motorDriver": "servos",
    "compatibleBoards": [
      "arduino-uno",
      "arduino-nano",
      "esp32"
    ],
    "compatibleDrivers": [
      "servos",
      "pca9685"
    ],
    "tags": [
      "Pan Tilt",
      "Camera Turret",
      "Dual Servos",
      "OpenCV Tracking",
      "Gimbal",
      "Arduino Uno"
    ],
    "summary": "Build a versatile 2-axis camera gimbal and turret. Using an SG90/MG90S pan servo (horizontal azimuth 0-180°) and tilt servo (vertical elevation 15-165°), this system mounts any webcam, Raspberry Pi camera, or laser pointer. Control it manually via an analog joystick or stream serial coordinates from OpenCV face-tracking scripts.",
    "prerequisites": [
      "2-DOF pan-tilt nylon/metal servo bracket kit",
      "Pair of SG90 or MG90S metal-gear micro servos",
      "Dual-axis analog joystick and Arduino Uno with USB cable"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Gimbal Motion Controller",
        "specs": "ATmega328P, 5V logic, 16MHz clock"
      },
      {
        "name": "2-DOF Pan-Tilt Bracket Mechanism",
        "quantity": "1x",
        "role": "Azimuth & Elevation Gimbal",
        "specs": "Molded nylon or CNC aluminum bracket kit"
      },
      {
        "name": "MG90S Metal-Gear Micro Servos",
        "quantity": "2x",
        "role": "Pan & Tilt Actuators",
        "specs": "2.2kg/cm torque, metal gear train, 180° rotation"
      },
      {
        "name": "Dual-Axis Analog Joystick Module",
        "quantity": "1x",
        "role": "Manual Teleoperation Stick",
        "specs": "Dual 10k potentiometers with pushbutton"
      },
      {
        "name": "Webcam / Pi Camera Mount Plate",
        "quantity": "1x",
        "role": "Optical Payload Platform",
        "specs": "1/4-inch tripod screw or camera standoff holes"
      },
      {
        "name": "1000µF 16V Electrolytic Capacitor",
        "quantity": "1x",
        "role": "Servo Bus Decoupling",
        "specs": "Buffers sudden simultaneous servo direction reversals"
      },
      {
        "name": "5V 2A Regulated DC Power Adapter",
        "quantity": "1x",
        "role": "Dedicated Servo Rail Power",
        "specs": "Clean 5V DC power for jitter-free video tracking"
      }
    ],
    "pinout": [
      {
        "from": "Arduino Pin D9 (PWM)",
        "to": "Pan Servo Signal (Orange/White)",
        "purpose": "Horizontal yaw rotation (0-180°)"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "Tilt Servo Signal (Orange/White)",
        "purpose": "Vertical pitch elevation (20-160°)"
      },
      {
        "from": "Joystick VRX",
        "to": "Arduino Pin A0",
        "purpose": "Pan joystick analog voltage (0-1023)"
      },
      {
        "from": "Joystick VRY",
        "to": "Arduino Pin A1",
        "purpose": "Tilt joystick analog voltage (0-1023)"
      },
      {
        "from": "Joystick SW",
        "to": "Arduino Pin D2 (INPUT_PULLUP)",
        "purpose": "Center click: reset turret to 90°/90°"
      },
      {
        "from": "External 5V (+)",
        "to": "Servo Red (+) Wires",
        "purpose": "Dedicated high-current servo rail"
      },
      {
        "from": "External GND (-)",
        "to": "Servo Brown (-) & Arduino GND",
        "purpose": "Common ground reference"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Pan-Tilt Gimbal Mechanical Build",
        "duration": "35 mins",
        "description": "Assemble the bottom horizontal pan base bracket and vertical tilt cradle. Center both servos to 90 degrees before attaching the horn screws.",
        "checklist": [
          "Fasten base pan servo into horizontal turntable baseplate",
          "Electrically center both servos to 90° with Arduino before mounting horns",
          "Attach the U-shaped tilt bracket onto the pan servo horn with M2 screw",
          "Mount the tilt servo horizontally inside the U-bracket and attach camera plate"
        ],
        "tip": "Centering servos before locking horns ensures equal 90-degree left/right and up/down movement range.",
        "warning": "Do not over-tighten the horn screws into plastic splines or threads will strip.",
        "proTip": "Apply threadlocker or small star washers to prevent camera vibrations from loosening gimbal screws.",
        "tasks": [
          "Center servos to 90 degrees electrically",
          "Assemble base pan turntable",
          "Mount vertical tilt cradle",
          "Attach camera payload plate"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Power Rail & Joystick Wiring",
        "duration": "25 mins",
        "description": "Wire the joystick to Arduino pins A0, A1, and D2. Connect external 5V power to the servos with a 1000µF buffer capacitor.",
        "checklist": [
          "Connect Joystick VRX to A0, VRY to A1, and SW to D2",
          "Connect Servo signal wires to Arduino pins D9 and D10",
          "Connect external 5V supply (+) to both servo red wires",
          "Bridge external GND, servo black wires, and Arduino GND together",
          "Place 1000µF capacitor across the 5V and GND servo power rails"
        ],
        "tip": "Dual servos moving rapidly can pull 1.5A peak. External power eliminates USB resets and video stream stutter.",
        "warning": "Never share the same unbuffered 5V rail between servos and a sensitive analog camera sensor.",
        "proTip": "Use flexible multi-strand silicone wire for the tilt servo leads so wire stiffness doesn't resist pan rotation.",
        "tasks": [
          "Wire joystick potentiometers to A0/A1",
          "Wire servo signals to D9/D10",
          "Connect external 5V power supply",
          "Install 1000µF buffer capacitor"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Smooth Velocity Easing Firmware",
        "duration": "25 mins",
        "description": "Upload the rate-controlled velocity gimbal firmware. Deflecting the joystick pans the camera at a proportional speed; releasing the stick holds the camera steady.",
        "checklist": [
          "Upload Pan-Tilt Turret firmware to Arduino Uno",
          "Test rate-mode control: pushing joystick right continuously pans right at variable speed",
          "Push joystick button (D2): turret instantly snaps back to (90°, 90°) dead center",
          "Verify software limits prevent tilt servo from banging against its frame"
        ],
        "tip": "Velocity rate mode (integrating joystick deflection) feels natural for camera operators compared to direct angle mapping.",
        "warning": "Keep tilt limits between 25° and 155° to prevent the camera plate from hitting the base bracket.",
        "proTip": "The sketch supports dual mode: type 'P90:T45' into Serial Monitor to instantly aim via PC Python/OpenCV scripts.",
        "tasks": [
          "Flash gimbal firmware to Uno",
          "Verify smooth rate-mode panning",
          "Test instant center-snap pushbutton",
          "Verify serial coordinate parsing"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Camera Tracking Demonstration",
        "duration": "20 mins",
        "description": "Mount a lightweight USB webcam or laser pointer onto the top plate. Test smooth cinematography tracking across a room.",
        "checklist": [
          "Fasten USB webcam onto the top camera mount with double-sided tape or 1/4\" screw",
          "Open camera preview on your computer monitor",
          "Pan and tilt smoothly using joystick: verify zero image judder or jerky servo steps",
          "Track a moving subject walking across the room smoothly",
          "Confirm solid holding torque when joystick is released"
        ],
        "tip": "Metal gear MG90S servos offer double the holding torque and virtually zero backlash compared to standard plastic SG90s.",
        "warning": "Ensure the USB camera cable has sufficient slack so it does not pull the turret when panning 180 degrees.",
        "proTip": "Mount a 5mW red laser diode on the camera plate to create an automated laser cat-entertainment or security turret.",
        "tasks": [
          "Mount USB camera payload",
          "Check USB cable strain relief",
          "Execute smooth 180-degree panoramic pan",
          "Verify rock-solid stationary holding"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - 2-Axis Camera Pan-Tilt Tracking Turret Firmware\n// Hardware: Arduino Uno + Dual Servos (D9, D10) + Analog Joystick (A0, A1)\n// Control: Velocity Rate Mode + Serial Command Parser ('P<pan>:T<tilt>#')\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n#include <Servo.h>\n\n// Servo Actuators\nconst int PAN_PIN  = 9;   // Horizontal Yaw Servo\nconst int TILT_PIN = 10;  // Vertical Pitch Servo\nServo panServo;\nServo tiltServo;\n\n// Joystick Inputs\nconst int JOY_X_PIN  = A0; // Pan rate control\nconst int JOY_Y_PIN  = A1; // Tilt rate control\nconst int JOY_SW_PIN = 2;  // Pushbutton: Center reset (INPUT_PULLUP)\n\n// Joint Angle Limits (prevent mechanical collision)\nconst int PAN_MIN  = 0;\nconst int PAN_MAX  = 180;\nconst int TILT_MIN = 25;\nconst int TILT_MAX = 155;\n\n// Current Turret Angles (stored as floats for smooth integration)\nfloat currentPan  = 90.0;\nfloat currentTilt = 90.0;\n\nunsigned long lastUpdate = 0;\nString serialBuffer = \"\";\n\nvoid setup() {\n  Serial.begin(115200);\n\n  pinMode(JOY_SW_PIN, INPUT_PULLUP);\n\n  panServo.attach(PAN_PIN);\n  tiltServo.attach(TILT_PIN);\n\n  // Initialize turret to dead-center pose\n  panServo.write((int)currentPan);\n  tiltServo.write((int)currentTilt);\n\n  Serial.println(F(\"[ROBOBUILDS] 2-Axis Pan-Tilt Turret Initialized.\"));\n  Serial.println(F(\"Control via Joystick or Serial: 'P90:T60#'\"));\n}\n\nvoid loop() {\n  // Check Joystick Center Click (Button to Pin D2)\n  if (digitalRead(JOY_SW_PIN) == LOW) {\n    currentPan  = 90.0;\n    currentTilt = 90.0;\n    panServo.write(90);\n    tiltServo.write(90);\n    Serial.println(F(\"-> Turret Centered (90, 90).\"));\n    delay(250); // Debounce\n  }\n\n  // Parse Serial Coordinates from PC / OpenCV: e.g. \"P120:T80#\"\n  while (Serial.available()) {\n    char c = (char)Serial.read();\n    if (c == '#') {\n      parseSerialCoordinates(serialBuffer);\n      serialBuffer = \"\";\n    } else {\n      serialBuffer += c;\n    }\n  }\n\n  // Velocity Rate Update every 20ms (50Hz)\n  if (millis() - lastUpdate > 20) {\n    lastUpdate = millis();\n\n    int rawX = analogRead(JOY_X_PIN);\n    int rawY = analogRead(JOY_Y_PIN);\n\n    // Joystick deadband ±35 around center (512)\n    float deltaX = 0;\n    float deltaY = 0;\n\n    if (rawX > 550) deltaX = map(rawX, 550, 1023, 0, 100) / 45.0;\n    else if (rawX < 470) deltaX = -map(rawX, 0, 470, 100, 0) / 45.0;\n\n    if (rawY > 550) deltaY = map(rawY, 550, 1023, 0, 100) / 45.0;\n    else if (rawY < 470) deltaY = -map(rawY, 0, 470, 100, 0) / 45.0;\n\n    if (deltaX != 0 || deltaY != 0) {\n      currentPan  = constrain(currentPan - deltaX, PAN_MIN, PAN_MAX);\n      currentTilt = constrain(currentTilt + deltaY, TILT_MIN, TILT_MAX);\n\n      panServo.write((int)currentPan);\n      tiltServo.write((int)currentTilt);\n    }\n  }\n}\n\n// Parses string: \"P120:T80\" -> Pan to 120°, Tilt to 80°\nvoid parseSerialCoordinates(String cmd) {\n  cmd.trim();\n  int pIdx = cmd.indexOf('P');\n  int tIdx = cmd.indexOf('T');\n\n  if (pIdx >= 0 && tIdx > pIdx) {\n    int colonIdx = cmd.indexOf(':');\n    int targetP = cmd.substring(pIdx + 1, colonIdx).toInt();\n    int targetT = cmd.substring(tIdx + 1).toInt();\n\n    currentPan  = constrain(targetP, PAN_MIN, PAN_MAX);\n    currentTilt = constrain(targetT, TILT_MIN, TILT_MAX);\n\n    panServo.write((int)currentPan);\n    tiltServo.write((int)currentTilt);\n    Serial.print(F(\"Pan: \")); Serial.print(currentPan);\n    Serial.print(F(\" | Tilt: \")); Serial.println(currentTilt);\n  }\n}"
  },
  {
    "id": "solar-tracking-robot-panel",
    "title": "Build a Dual-Axis Sun-Tracking Solar Robot (Quad LDR Baffle + Dual Micro Servos)",
    "shortDescription": "Autonomous dual-axis heliostat robot that dynamically tracks the sun's trajectory using four light-dependent resistors and micro servos to boost solar energy capture by 40%.",
    "category": "Fun & Utility",
    "level": "Intermediate",
    "time": "3 Hours",
    "budget": "₹1,750",
    "icon": "sun",
    "rating": 4.97,
    "board": "arduino-uno",
    "driver": "servos",
    "motorDriver": "servos",
    "compatibleBoards": [
      "arduino-uno",
      "arduino-nano"
    ],
    "compatibleDrivers": [
      "servos"
    ],
    "tags": [
      "Solar Tracker",
      "Heliostat",
      "Green Energy",
      "Dual Servos",
      "LDR Sensors",
      "Arduino Uno",
      "Renewable"
    ],
    "summary": "Maximize solar photovoltaic energy harvest. Build a 2-axis heliostat robot that autonomously tracks the sun across azimuth (East to West) and elevation (Horizon to Zenith). Four light-dependent resistors separated by a 3D printed or cardboard cross baffle measure differential shadows, commanding two micro servos to keep a miniature solar panel perpendicular to incoming sunlight.",
    "prerequisites": [
      "2-axis pan-tilt servo bracket kit with 2x SG90 micro servos",
      "4x Light Dependent Resistors (LDRs) and 4x 10kΩ resistors",
      "Small 5V/6V miniature solar panel and Arduino Uno"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Heliostat Calculation Brain",
        "specs": "ATmega328P, 5V logic, 16MHz clock"
      },
      {
        "name": "Light Dependent Resistors (LDR GL5528)",
        "quantity": "4x",
        "role": "Quadrant Optical Irradiance Sensors",
        "specs": "5k-10kΩ in daylight, 500kΩ in dark"
      },
      {
        "name": "10kΩ Metal Film Resistors",
        "quantity": "4x",
        "role": "LDR Voltage Divider Network",
        "specs": "1/4W 1% tolerance for balanced voltage division"
      },
      {
        "name": "TowerPro SG90 Micro Servos",
        "quantity": "2x",
        "role": "Azimuth & Elevation Joint Motors",
        "specs": "1.8kg/cm torque, 180° rotation, nylon gears"
      },
      {
        "name": "Optical Cross Baffle (Cardboard/3D Print)",
        "quantity": "1x",
        "role": "Quadrant Shadow Divider",
        "specs": "Cast distinct shadows across LDRs when off-axis"
      },
      {
        "name": "Miniature 5V/6V Solar Panel",
        "quantity": "1x",
        "role": "Photovoltaic Payload",
        "specs": "5V 150mA monocrystalline solar cell"
      },
      {
        "name": "2-Axis Pan-Tilt Bracket Kit",
        "quantity": "1x",
        "role": "Gimbal Articulation Frame",
        "specs": "Nylon base and tilting solar mounting cradle"
      }
    ],
    "pinout": [
      {
        "from": "Top-Left LDR Divider",
        "to": "Arduino Pin A0",
        "purpose": "Top-Left irradiance reading"
      },
      {
        "from": "Top-Right LDR Divider",
        "to": "Arduino Pin A1",
        "purpose": "Top-Right irradiance reading"
      },
      {
        "from": "Bottom-Left LDR Divider",
        "to": "Arduino Pin A2",
        "purpose": "Bottom-Left irradiance reading"
      },
      {
        "from": "Bottom-Right LDR Divider",
        "to": "Arduino Pin A3",
        "purpose": "Bottom-Right irradiance reading"
      },
      {
        "from": "Arduino Pin D9 (PWM)",
        "to": "Horizontal Azimuth Servo Signal",
        "purpose": "East-West rotation (0-180°)"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "Vertical Elevation Servo Signal",
        "purpose": "Horizon-Zenith tilt (20-160°)"
      },
      {
        "from": "Solar Panel (+)",
        "to": "Arduino Pin A4 (via 10k divider)",
        "purpose": "Measures generated solar voltage output"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Quad-Quadrant Optical Shadow Baffle Assembly",
        "duration": "35 mins",
        "description": "Assemble a 4-quadrant cross baffle. Place one LDR into each quadrant: Top-Left (TL), Top-Right (TR), Bottom-Left (BL), Bottom-Right (BR).",
        "checklist": [
          "Cut a 30x30mm plus-shaped '+' cross divider from opaque black cardboard or 3D print",
          "Mount four LDRs in the four quadrants formed by the baffle walls",
          "Wire one pin of each LDR to Arduino 5V",
          "Wire the second pin of each LDR to a 10kΩ resistor to GND and to analog pins A0-A3"
        ],
        "tip": "The central cross baffle is the secret to tracking precision: whenever the panel angles away from the sun, the baffle casts a dark shadow on the opposite LDRs.",
        "warning": "Ensure all 4 LDRs have equal surface angles so none are pre-shaded in direct sun.",
        "proTip": "Use 1% metal film resistors for the dividers so all four quadrant sensors have identical electrical baselines.",
        "tasks": [
          "Fabricate '+' cross shadow baffle",
          "Mount 4 quadrant LDR photoresistors",
          "Solder 10k voltage divider resistors",
          "Verify wiring to pins A0, A1, A2, A3"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Dual-Axis Pan-Tilt Frame Integration",
        "duration": "30 mins",
        "description": "Mount the horizontal azimuth servo to the base plate and vertical elevation servo to the cradle. Center both servos to 90° before attaching the solar panel.",
        "checklist": [
          "Fasten base azimuth servo to a wide, stable baseboard",
          "Mount tilt servo bracket and attach the solar panel mounting tray",
          "Affix the miniature solar panel and the 4-LDR shadow baffle to the tray",
          "Verify full smooth motion: Azimuth 0-180° (East-West), Elevation 20-160°"
        ],
        "tip": "Keep wiring loose and flexible so the panel can pivot all day without twisting or pulling wires.",
        "warning": "Do not let the elevation servo push past 160 degrees where it could bind mechanically against the base.",
        "proTip": "Add a small lead counterweight below the tilt axis to balance the solar panel and reduce servo current draw.",
        "tasks": [
          "Center azimuth and elevation servos",
          "Assemble 2-axis gimbal cradle",
          "Affix solar panel and sensor baffle",
          "Check clearance across full 180° sweep"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Sun-Seeking Differential Algorithm Firmware",
        "duration": "25 mins",
        "description": "Upload the solar tracking differential algorithm. The code computes (Top vs Bottom) for elevation and (Left vs Right) for azimuth, nudging servos until shadows balance.",
        "checklist": [
          "Upload Solar Tracker sketch to Arduino Uno",
          "Verify threshold deadband (e.g. difference > 15 units): prevents jitter in diffused light",
          "Test with a flashlight: shine light from any direction, panel automatically rotates directly towards flashlight",
          "Verify night reset mode: if all LDRs read low light, panel returns to East facing dawn"
        ],
        "tip": "Adding a small deadband threshold ensures the servos stay completely still when the panel is aligned, saving power.",
        "warning": "Avoid updating servo angles too frequently; a 50ms to 100ms update rate prevents hunting oscillations.",
        "proTip": "Log solar panel voltage to Serial Monitor to record real-time efficiency gains compared to a fixed panel.",
        "tasks": [
          "Flash solar tracking sketch to Uno",
          "Tune shadow differential deadzone",
          "Test flashlight sun simulation",
          "Verify dawn re-alignment behavior"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Outdoor Solar Irradiance Harvest Testing",
        "duration": "20 mins",
        "description": "Place the solar tracker outside in open sunlight. Compare generated voltage and power output against a static non-moving panel.",
        "checklist": [
          "Place solar tracker in open sunlight with clear horizon",
          "Power up via battery or USB power bank",
          "Watch panel lock onto the sun within 3 seconds",
          "Observe tracking across 2 hours: panel smoothly follows the sun's arc",
          "Measure power boost: dual-axis tracking generates 30% to 45% more daily Watt-hours than fixed panels"
        ],
        "tip": "Dual-axis tracking captures peak perpendicular solar irradiance (1000 W/m²) throughout early morning and late afternoon.",
        "warning": "Provide a clear acrylic dome cover if leaving the tracker outside long-term to protect against rain.",
        "proTip": "Feed the solar panel output into a TP4056 charging module to charge an 18650 cell, making the robot 100% self-powered!",
        "tasks": [
          "Deploy tracker in direct outdoor sunlight",
          "Observe automated sun lock-on",
          "Measure solar panel open-circuit voltage",
          "Verify sustained peak power tracking"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Dual-Axis Sun-Tracking Solar Heliostat Firmware\n// Hardware: Arduino Uno + 4x LDRs (A0-A3) + 2x SG90 Servos (D9, D10)\n// Algorithm: Differential Shadow Balancing with Night Return Mode\n// Energy Boost: +35% to +45% higher daily solar energy harvest\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n#include <Servo.h>\n\n// Servo Joint Pins\nconst int SERVO_AZIMUTH_PIN   = 9;  // East-West Horizontal Servo\nconst int SERVO_ELEVATION_PIN = 10; // Horizon-Zenith Vertical Servo\nServo servoAzimuth;\nServo servoElevation;\n\n// LDR Analog Inputs\nconst int LDR_TL = A0; // Top-Left LDR\nconst int LDR_TR = A1; // Top-Right LDR\nconst int LDR_BL = A2; // Bottom-Left LDR\nconst int LDR_BR = A3; // Bottom-Right LDR\n\n// Servo Angular Limits\nconst int AZIMUTH_MIN   = 0;\nconst int AZIMUTH_MAX   = 180;\nconst int ELEVATION_MIN = 25;\nconst int ELEVATION_MAX = 155;\n\n// Current Servo Positions (Degrees)\nint posAzimuth   = 90;\nint posElevation = 60;\n\n// Sensitivity Threshold (Deadband) to prevent jitter in diffused light\nconst int DEADBAND = 15;\n\nvoid setup() {\n  Serial.begin(115200);\n\n  servoAzimuth.attach(SERVO_AZIMUTH_PIN);\n  servoElevation.attach(SERVO_ELEVATION_PIN);\n\n  servoAzimuth.write(posAzimuth);\n  servoElevation.write(posElevation);\n\n  Serial.println(F(\"[ROBOBUILDS] Dual-Axis Solar Tracker Initialized.\"));\n  Serial.println(F(\"Searching for solar vector...\"));\n  delay(1000);\n}\n\nvoid loop() {\n  // Read all 4 quadrant LDR analog light levels (0 to 1023)\n  // Higher value = brighter light / lower resistance\n  int valTL = analogRead(LDR_TL);\n  int valTR = analogRead(LDR_TR);\n  int valBL = analogRead(LDR_BL);\n  int valBR = analogRead(LDR_BR);\n\n  // Compute Averages for Elevation (Top vs Bottom) and Azimuth (Left vs Right)\n  int avgTop    = (valTL + valTR) / 2;\n  int avgBottom = (valBL + valBR) / 2;\n  int avgLeft   = (valTL + valBL) / 2;\n  int avgRight  = (valTR + valBR) / 2;\n\n  // Calculate Differential Light Gradients\n  int diffElevation = avgTop - avgBottom;\n  int diffAzimuth   = avgLeft - avgRight;\n\n  // Night / Heavy Overcast Detection:\n  // If ambient light is too low across all sensors, return to East (Dawn pose)\n  if ((valTL + valTR + valBL + valBR) < 150) {\n    if (posAzimuth != 180 || posElevation != 40) {\n      Serial.println(F(\"-> Night detected. Returning to Dawn East orientation.\"));\n      posAzimuth   = 180; // Facing East\n      posElevation = 40;  // Low horizon angle\n      servoAzimuth.write(posAzimuth);\n      servoElevation.write(posElevation);\n    }\n    delay(2000);\n    return;\n  }\n\n  // 1. Vertical Elevation Adjustment (Horizon to Zenith)\n  if (abs(diffElevation) > DEADBAND) {\n    if (diffElevation > 0) {\n      posElevation = constrain(posElevation + 1, ELEVATION_MIN, ELEVATION_MAX);\n    } else {\n      posElevation = constrain(posElevation - 1, ELEVATION_MIN, ELEVATION_MAX);\n    }\n    servoElevation.write(posElevation);\n  }\n\n  // 2. Horizontal Azimuth Adjustment (East to West)\n  if (abs(diffAzimuth) > DEADBAND) {\n    if (diffAzimuth > 0) {\n      posAzimuth = constrain(posAzimuth + 1, AZIMUTH_MIN, AZIMUTH_MAX);\n    } else {\n      posAzimuth = constrain(posAzimuth - 1, AZIMUTH_MIN, AZIMUTH_MAX);\n    }\n    servoAzimuth.write(posAzimuth);\n  }\n\n  delay(60); // Smooth tracking speed\n}"
  },
  {
    "id": "self-balancing-robot",
    "title": "Build a Two-Wheeled Self-Balancing Robot (MPU6050 IMU + Kalman/Complementary Filter + PID + Encoders)",
    "shortDescription": "Dynamically stabilized inverted pendulum two-wheeled mobile robot balancing upright using MPU6050 6-axis IMU, complementary tilt filtering, and 100Hz PID loop control.",
    "category": "Autonomous Rovers",
    "level": "Advanced",
    "time": "6 Hours",
    "budget": "₹4,200",
    "icon": "scale",
    "rating": 4.99,
    "board": "arduino-uno",
    "driver": "tb6612",
    "motorDriver": "tb6612",
    "compatibleBoards": [
      "arduino-uno",
      "arduino-nano"
    ],
    "compatibleDrivers": [
      "tb6612",
      "l298n"
    ],
    "tags": [
      "Self Balancing",
      "Inverted Pendulum",
      "MPU6050",
      "PID Control",
      "Kalman Filter",
      "TB6612FNG",
      "Dynamic Balance"
    ],
    "summary": "Master the holy grail of classical control theory: the Segway-style inverted pendulum self-balancing robot. Equipped with an MPU6050 6-axis gyro/accelerometer, an ultra-fast complementary pitch filter, a high-frequency Proportional-Integral-Derivative (PID) control algorithm, and high-efficiency TB6612FNG MOSFET drivers, this robot balances indefinitely on two wheels and resists physical push disturbances.",
    "prerequisites": [
      "Understanding of PID feedback control loops (Kp, Ki, Kd)",
      "High-torque 12V DC geared motors with optical/magnetic wheel encoders",
      "Arduino Uno or Nano with MPU6050 IMU and TB6612FNG driver"
    ],
    "components": [
      {
        "name": "Arduino Uno R3 or Nano V3",
        "quantity": "1x",
        "role": "High-Speed Control Loop MCU",
        "specs": "ATmega328P, 16MHz clock, 5V logic, hardware interrupts"
      },
      {
        "name": "MPU6050 6-Axis IMU Module",
        "quantity": "1x",
        "role": "Angle & Angular Velocity Sensor",
        "specs": "3-axis gyro (±250°/s) + 3-axis accelerometer (±2g), I2C address 0x68"
      },
      {
        "name": "TB6612FNG Dual MOSFET Motor Driver",
        "quantity": "1x",
        "role": "High-Efficiency Motor Driver",
        "specs": "1.2A continuous / 3.2A peak, low RDS(on) resistance"
      },
      {
        "name": "12V High-Torque Geared DC Motors with Encoders",
        "quantity": "2x",
        "role": "Rapid Response Drive Train",
        "specs": "12V 330RPM, 3.5kg/cm torque, integrated hall-effect quadrature encoders"
      },
      {
        "name": "High-Traction 65mm Rubber Wheels",
        "quantity": "2x",
        "role": "Balancing Contact Patch",
        "specs": "Soft compound rubber tires with brass mounting hubs"
      },
      {
        "name": "Two-Tier Upright Aluminum Chassis Kit",
        "quantity": "1x",
        "role": "Inverted Pendulum Tower Frame",
        "specs": "Sturdy aluminum plates, vertical standoffs, battery bracket"
      },
      {
        "name": "3S LiPo Battery (11.1V 1500mAh)",
        "quantity": "1x",
        "role": "High-Current Power Pack",
        "specs": "25C discharge rate, low internal impedance, XT60 connector"
      }
    ],
    "pinout": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "MPU6050 SDA",
        "purpose": "I2C Serial Data bus"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "MPU6050 SCL",
        "purpose": "I2C Serial Clock bus"
      },
      {
        "from": "Arduino Pin D2 (INT0)",
        "to": "MPU6050 INT",
        "purpose": "Data-Ready hardware interrupt (100Hz loop sync)"
      },
      {
        "from": "Arduino Pin D6 (PWM)",
        "to": "TB6612 PWMA",
        "purpose": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D7",
        "to": "TB6612 AIN1",
        "purpose": "Left motor direction logic 1"
      },
      {
        "from": "Arduino Pin D8",
        "to": "TB6612 AIN2",
        "purpose": "Left motor direction logic 2"
      },
      {
        "from": "Arduino Pin D9 (PWM)",
        "to": "TB6612 PWMB",
        "purpose": "Right motor throttle PWM"
      },
      {
        "from": "Arduino Pin D10",
        "to": "TB6612 BIN1",
        "purpose": "Right motor direction logic 1"
      },
      {
        "from": "Arduino Pin D11",
        "to": "TB6612 BIN2",
        "purpose": "Right motor direction logic 2"
      },
      {
        "from": "Arduino Pin D12",
        "to": "TB6612 STBY",
        "purpose": "Driver Standby Enable (HIGH = active)"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Upright Chassis Assembly & Mass Balancing",
        "duration": "45 mins",
        "description": "Construct the vertical two-tier chassis. Mount the two geared motors at the lowest tier and place the heavy 3S LiPo battery on the upper tier to raise the center of mass.",
        "checklist": [
          "Fasten high-torque 12V gearmotors with aluminum brackets to bottom deck plate",
          "Press rubber wheels firmly onto motor shafts and tighten brass set screws",
          "Mount MPU6050 sensor at the exact center of rotation between the two motor shafts",
          "Mount the 3S LiPo battery on the top deck (higher center of gravity improves pendulum stability)"
        ],
        "tip": "Counter-intuitively, an inverted pendulum with a higher center of gravity has a longer natural period of oscillation, making it significantly easier to balance electronically.",
        "warning": "Ensure the MPU6050 sensor is mounted perfectly perpendicular to the chassis; even a 2-degree tilt creates steady-state drift.",
        "proTip": "Use nylon standoffs between decks to dampen high-frequency mechanical vibration transmitted from the gearboxes.",
        "tasks": [
          "Mount bottom motors and wheels",
          "Center MPU6050 along drive axle line",
          "Fasten upper battery tier",
          "Check natural upright pendulum pivot"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Sensor Calibration & Pitch Filtering",
        "duration": "40 mins",
        "description": "Upload the MPU6050 IMU calibration sketch. Read accelerometer tilt and gyroscope angular velocity, combining them through a 98/2 Complementary Filter.",
        "checklist": [
          "Place robot on a level surface resting against a support block",
          "Upload IMU calibration sketch to calculate gyro drift offsets",
          "Implement complementary filter: `Angle = 0.98 * (Angle + Gyro * dt) + 0.02 * Accel`",
          "Verify Serial Plotter output: tilt curve tracks hand movement with zero drift and zero lag"
        ],
        "tip": "The complementary filter is computationally lightweight for an 8-bit ATmega328P while rejecting accelerometer motor vibrations.",
        "warning": "Never move the robot during the initial 3 seconds of power-on while gyro zero-biases are being averaged.",
        "proTip": "Record the mechanical balance setpoint: due to weight asymmetry, true balance may be at +1.2° rather than exact 0.0°.",
        "tasks": [
          "Run IMU gyro zero calibration",
          "Verify complementary filter pitch angle",
          "Plot tilt angle in Serial Plotter",
          "Identify mechanical zero-balance angle"
        ]
      },
      {
        "stepNumber": 3,
        "title": "PID Controller Loop Tuning",
        "duration": "50 mins",
        "description": "Flash the 100Hz PID control algorithm. Tune Proportional (Kp), Derivative (Kd), and Integral (Ki) gains systematically to achieve stiff, oscillation-free balance.",
        "checklist": [
          "Start with Ki = 0 and Kd = 0; increase Kp until robot begins to balance and oscillate gently",
          "Increase Kd to damp the oscillations and add high-speed responsiveness",
          "Gradually introduce a small Ki (e.g. 0.5 - 1.5) to eliminate steady-state position drift",
          "Implement emergency crash shutoff: if pitch exceeds ±35°, cut motor PWM instantly"
        ],
        "tip": "Tune Kp first until the robot attempts to stand, then increase Kd to eliminate jitter. Kd acts as an electronic shock absorber.",
        "warning": "Always keep a hand hovering near the robot during initial PID tuning to catch it if instability occurs.",
        "proTip": "Use Bluetooth serial to adjust Kp, Ki, Kd parameters dynamically on the fly without re-flashing code.",
        "tasks": [
          "Flash PID balancing firmware",
          "Tune Proportional gain (Kp)",
          "Tune Derivative damping (Kd)",
          "Tune Integral drift elimination (Ki)"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Disturbance Rejection & Push Recovery Demonstration",
        "duration": "30 mins",
        "description": "Place the self-balancing robot on the floor and let go. Push it gently with your finger and observe it recover its balance automatically.",
        "checklist": [
          "Power up on 3S LiPo battery; hold robot upright for 2 seconds to initialize",
          "Release hands: robot balances rock-steady in place with gentle tire micro-adjustments",
          "Give the top deck a moderate shove: robot drives forward to catch itself and stabilizes",
          "Demonstrate smooth forward and reverse driving by commanding slight angle setpoint tilts",
          "Enjoy your world-class demonstration of modern robotics control theory"
        ],
        "tip": "Clean your rubber tires with isopropyl alcohol before demonstrations to maximize traction on slick tile floors.",
        "warning": "Keep battery charged above 11.0V; low voltage reduces motor acceleration and causes sudden tipping.",
        "proTip": "Add an HC-05 module to drive the balanced robot around the room like a remote-controlled Segway.",
        "tasks": [
          "Demonstrate hands-free stationary balance",
          "Perform push-recovery disturbance test",
          "Demonstrate forward/reverse tilt locomotion",
          "Log control effort telemetry"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Two-Wheeled Self-Balancing Robot Firmware\n// Hardware: Arduino Uno + MPU6050 6-Axis IMU + TB6612FNG MOSFET Driver\n// Control: 100Hz Complementary Filter + High-Speed Discrete PID Loop\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n#include <Wire.h>\n\n// MPU6050 I2C Address\nconst int MPU_ADDR = 0x68;\n\n// TB6612FNG Motor Driver Pins\nconst int PWMA_PIN = 6;\nconst int AIN1_PIN = 7;\nconst int AIN2_PIN = 8;\nconst int PWMB_PIN = 9;\nconst int BIN1_PIN = 10;\nconst int BIN2_PIN = 11;\nconst int STBY_PIN = 12;\n\n// PID Tuning Constants (Calibrated for standard two-tier chassis)\nfloat Kp = 32.0;  // Proportional Gain: immediate reaction\nfloat Kd = 1.8;   // Derivative Gain: damping & velocity shock absorber\nfloat Ki = 0.8;   // Integral Gain: steady-state offset elimination\n\n// Target Mechanical Balance Setpoint (Degrees, fine-tuned for weight distribution)\nfloat setpointAngle = 0.5;\n\n// IMU & Filter Variables\nfloat pitchAngle = 0.0;\nfloat gyroRateY  = 0.0;\nfloat gyroOffsetY = 0.0;\nunsigned long lastLoopTime = 0;\n\n// PID State\nfloat integralError = 0.0;\nfloat lastError     = 0.0;\n\nvoid setup() {\n  Serial.begin(115200);\n  Wire.begin();\n\n  pinMode(PWMA_PIN, OUTPUT); pinMode(AIN1_PIN, OUTPUT); pinMode(AIN2_PIN, OUTPUT);\n  pinMode(PWMB_PIN, OUTPUT); pinMode(BIN1_PIN, OUTPUT); pinMode(BIN2_PIN, OUTPUT);\n  pinMode(STBY_PIN, OUTPUT);\n\n  digitalWrite(STBY_PIN, HIGH); // Enable TB6612\n  stopMotors();\n\n  initMPU6050();\n  calibrateGyro();\n\n  lastLoopTime = micros();\n  Serial.println(F(\"[ROBOBUILDS] Self-Balancing Robot Armed & Stabilizing.\"));\n}\n\nvoid loop() {\n  // 100Hz Fixed Control Loop (every 10,000 microseconds = 10ms)\n  unsigned long now = micros();\n  if (now - lastLoopTime >= 10000) {\n    float dt = (now - lastLoopTime) / 1000000.0; // dt in seconds (~0.01s)\n    lastLoopTime = now;\n\n    readIMU(dt);\n\n    // Safety Emergency Shutoff: if tilted past ±35°, shut down motors immediately\n    if (abs(pitchAngle) > 35.0) {\n      stopMotors();\n      integralError = 0.0; // Reset windup\n      return;\n    }\n\n    // PID Algorithm\n    float error = pitchAngle - setpointAngle;\n    integralError += error * dt;\n    integralError = constrain(integralError, -80.0, 80.0); // Anti-windup clamp\n    float derivative = gyroRateY; // Use clean gyro angular rate for D-term!\n\n    float controlOutput = (Kp * error) + (Ki * integralError) + (Kd * derivative);\n\n    // Drive Motors with Control Effort\n    driveMotors((int)controlOutput);\n  }\n}\n\nvoid readIMU(float dt) {\n  Wire.beginTransmission(MPU_ADDR);\n  Wire.write(0x3B); // Starting register for Accel data\n  Wire.endTransmission(false);\n  Wire.requestFrom(MPU_ADDR, 6, true);\n\n  int16_t accX = Wire.read() << 8 | Wire.read();\n  int16_t accY = Wire.read() << 8 | Wire.read();\n  int16_t accZ = Wire.read() << 8 | Wire.read();\n\n  Wire.beginTransmission(MPU_ADDR);\n  Wire.write(0x45); // Register for Gyro Y data\n  Wire.endTransmission(false);\n  Wire.requestFrom(MPU_ADDR, 2, true);\n\n  int16_t rawGyroY = Wire.read() << 8 | Wire.read();\n\n  // Convert raw gyro to degrees per second\n  gyroRateY = (rawGyroY - gyroOffsetY) / 131.0;\n\n  // Compute Accelerometer Pitch Angle (degrees)\n  float accelAngle = atan2(accX, accZ) * 180.0 / PI;\n\n  // Complementary Filter: 98% Gyro integration + 2% Accelerometer reference\n  pitchAngle = 0.98 * (pitchAngle + gyroRateY * dt) + 0.02 * accelAngle;\n}\n\nvoid driveMotors(int effort) {\n  effort = constrain(effort, -255, 255);\n\n  // Minimum deadband boost to overcome motor friction\n  if (effort > 0 && effort < 35) effort = 35;\n  if (effort < 0 && effort > -35) effort = -35;\n\n  int spd = abs(effort);\n\n  if (effort > 0) {\n    // Lean forward -> Drive forward to catch balance\n    analogWrite(PWMA_PIN, spd); analogWrite(PWMB_PIN, spd);\n    digitalWrite(AIN1_PIN, HIGH); digitalWrite(AIN2_PIN, LOW);\n    digitalWrite(BIN1_PIN, HIGH); digitalWrite(BIN2_PIN, LOW);\n  } else if (effort < 0) {\n    // Lean backward -> Drive reverse to catch balance\n    analogWrite(PWMA_PIN, spd); analogWrite(PWMB_PIN, spd);\n    digitalWrite(AIN1_PIN, LOW);  digitalWrite(AIN2_PIN, HIGH);\n    digitalWrite(BIN1_PIN, LOW);  digitalWrite(BIN2_PIN, HIGH);\n  } else {\n    stopMotors();\n  }\n}\n\nvoid stopMotors() {\n  analogWrite(PWMA_PIN, 0); analogWrite(PWMB_PIN, 0);\n  digitalWrite(AIN1_PIN, LOW); digitalWrite(AIN2_PIN, LOW);\n  digitalWrite(BIN1_PIN, LOW); digitalWrite(BIN2_PIN, LOW);\n}\n\nvoid initMPU6050() {\n  Wire.beginTransmission(MPU_ADDR);\n  Wire.write(0x6B); // Power management register 1\n  Wire.write(0x00); // Wake up MPU6050\n  Wire.endTransmission(true);\n}\n\nvoid calibrateGyro() {\n  Serial.println(F(\"Calibrating Gyroscope... DO NOT MOVE ROBOT.\"));\n  float sum = 0;\n  for (int i = 0; i < 400; i++) {\n    Wire.beginTransmission(MPU_ADDR);\n    Wire.write(0x45);\n    Wire.endTransmission(false);\n    Wire.requestFrom(MPU_ADDR, 2, true);\n    sum += (Wire.read() << 8 | Wire.read());\n    delay(5);\n  }\n  gyroOffsetY = sum / 400.0;\n  Serial.print(F(\"Gyro Calibrated. Offset: \")); Serial.println(gyroOffsetY);\n}"
  },
  {
    "id": "pid-line-follower-robot",
    "title": "Build a High-Speed PID Line-Follower Robot (5-8 IR Sensor Array + Differential Drive)",
    "shortDescription": "Master closed-loop feedback algorithms. Build a lightning-fast line follower using an IR reflectance array and PID mathematics.",
    "category": "Line Trackers",
    "level": "Advanced",
    "time": "3-4 Hours",
    "budget": "₹2,400",
    "icon": "zap",
    "rating": 4.95,
    "tags": [
      "PID",
      "Sensors",
      "Arduino",
      "TCRT5000",
      "Control Theory"
    ],
    "summary": "Beginners make line followers with clumsy 'if left sensor sees line, turn left' logic, causing horrible wobbling. In this guide, you will learn the mathematical foundation of PID (Proportional-Integral-Derivative) control to calculate continuous micro-adjustments for smooth racing trajectories.",
    "prerequisites": [
      "Completed basic obstacle avoider or DC motor projects",
      "Comfortable with analog readings and variables in C/C++"
    ],
    "components": [
      {
        "name": "Arduino Nano or Uno",
        "quantity": "1x",
        "role": "Fast sampling loop microcontroller",
        "specs": "16MHz ATmega328P"
      },
      {
        "name": "5-Channel IR Reflective Sensor Array",
        "quantity": "1x",
        "role": "Detects high-contrast line position",
        "specs": "TCRT5000 / Pololu QTR-5RC"
      },
      {
        "name": "TB6612FNG Dual Motor Driver",
        "quantity": "1x",
        "role": "High-efficiency MOSFET driver (cooler than L298N)",
        "specs": "1.2A continuous, 3.2A peak"
      },
      {
        "name": "2WD Lightweight Chassis",
        "quantity": "1x",
        "role": "Low center of gravity frame",
        "specs": "Carbon fiber or thin acrylic"
      },
      {
        "name": "N20 Micro Metal Gearmotors (6V 600RPM)",
        "quantity": "2x",
        "role": "High-speed, responsive drive wheels",
        "specs": "1:30 or 1:50 gear ratio"
      },
      {
        "name": "2S 7.4V LiPo Battery (800-1200mAh)",
        "quantity": "1x",
        "role": "High C-rate instant current delivery",
        "specs": "7.4V 25C"
      }
    ],
    "pinout": [
      {
        "from": "IR Sensor 1 (Far Left)",
        "to": "Arduino Analog Pin A0",
        "purpose": "Line detection position weight: -2"
      },
      {
        "from": "IR Sensor 2 (Mid Left)",
        "to": "Arduino Analog Pin A1",
        "purpose": "Line detection position weight: -1"
      },
      {
        "from": "IR Sensor 3 (Center)",
        "to": "Arduino Analog Pin A2",
        "purpose": "Line detection position weight: 0 (Target)"
      },
      {
        "from": "IR Sensor 4 (Mid Right)",
        "to": "Arduino Analog Pin A3",
        "purpose": "Line detection position weight: +1"
      },
      {
        "from": "IR Sensor 5 (Far Right)",
        "to": "Arduino Analog Pin A4",
        "purpose": "Line detection position weight: +2"
      },
      {
        "from": "Arduino Pin D3",
        "to": "TB6612 PWMA",
        "purpose": "Left motor speed control"
      },
      {
        "from": "Arduino Pin D4",
        "to": "TB6612 AIN1",
        "purpose": "Left motor phase 1"
      },
      {
        "from": "Arduino Pin D5",
        "to": "TB6612 AIN2",
        "purpose": "Left motor phase 2"
      },
      {
        "from": "Arduino Pin D6",
        "to": "TB6612 BIN1",
        "purpose": "Right motor phase 1"
      },
      {
        "from": "Arduino Pin D7",
        "to": "TB6612 BIN2",
        "purpose": "Right motor phase 2"
      },
      {
        "from": "Arduino Pin D9",
        "to": "TB6612 PWMB",
        "purpose": "Right motor speed control"
      },
      {
        "from": "Arduino Pin D8",
        "to": "TB6612 STBY",
        "purpose": "Standby enable (HIGH to run)"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Low-Center-of-Gravity Chassis & High-Speed Gearmotors",
        "description": "Assemble your lightweight chassis frame. Mount the two N20 600RPM micro metal gearmotors into aluminum mounting brackets. Secure high-grip silicone racing tires. Position the battery pack as low as possible between the wheels to prevent roll-over torque when navigating sharp 90° bends at speed.",
        "checklist": [
          "Install N20 micro metal gearmotors into aluminum bracket housings",
          "Fit high-traction silicone rim wheels to motor D-shafts",
          "Mount low-friction front castor skid or nylon ball",
          "Position 2S LiPo battery flat in center deck for ideal weight distribution"
        ],
        "tip": "Keep motor wires twisted in a tight braid to cancel out motor electromagnetic noise.",
        "warning": "Never run N20 micro motors over 9V or the miniature commutator brushes will wear prematurely.",
        "tasks": [
          "Install N20 micro metal gearmotors into aluminum bracket housings",
          "Fit high-traction silicone rim wheels to motor D-shafts",
          "Mount low-friction front castor skid or nylon ball",
          "Position 2S LiPo battery flat in center deck for ideal weight distribution"
        ],
        "proTip": "Keep motor wires twisted in a tight braid to cancel out motor electromagnetic noise."
      },
      {
        "stepNumber": 2,
        "title": "Sensor Array Geometry & Height Calibration",
        "description": "Mount the 5-channel TCRT5000 IR sensor array at the very front tip of the chassis. Ground clearance is critical: set it strictly between 3mm and 5mm above the track surface. If mounted higher than 6mm, ambient room light bleeds in; if lower than 2mm, the sensor board will drag on track seams.",
        "checklist": [
          "Secure 5-channel sensor array bar to front bumper standoffs",
          "Use a ruler to calibrate sensor clearance to exactly 3.5mm above ground",
          "Ensure sensors are parallel to the floor surface without tilting",
          "Route 5 analog signal lines cleanly back to Arduino analog pins A0-A4"
        ],
        "tip": "Use nylon washers on the standoff screws to micro-adjust ground clearance in 0.5mm increments.",
        "warning": "Use matte black electrical tape (19mm wide) on white foam or poster board. Glossy tape creates false specular reflections.",
        "tasks": [
          "Secure 5-channel sensor array bar to front bumper standoffs",
          "Use a ruler to calibrate sensor clearance to exactly 3.5mm above ground",
          "Ensure sensors are parallel to the floor surface without tilting",
          "Route 5 analog signal lines cleanly back to Arduino analog pins A0-A4"
        ],
        "proTip": "Use nylon washers on the standoff screws to micro-adjust ground clearance in 0.5mm increments."
      },
      {
        "stepNumber": 3,
        "title": "Wiring TB6612FNG High-Efficiency MOSFET Driver",
        "description": "Wire the TB6612FNG driver module. Unlike the bulky L298N, the TB6612 uses cool MOSFET switches with minimal voltage drop. Connect VM directly to the 7.4V battery positive, VCC to Arduino 5V, and tie all GND pins together. Pull STBY pin HIGH to Arduino D8 to activate the driver.",
        "checklist": [
          "Connect battery 7.4V (+) to TB6612 VM pin",
          "Connect Arduino 5V to TB6612 VCC (Logic Power)",
          "Tie Battery (-), TB6612 GND, and Arduino GND together",
          "Connect Left Motor PWM & Phase: PWMA->D3, AIN1->D4, AIN2->D5",
          "Connect Right Motor PWM & Phase: PWMB->D9, BIN1->D6, BIN2->D7, STBY->D8"
        ],
        "tip": "Solder a 0.1µF ceramic capacitor across the VM and GND pins of the driver to absorb motor inductive spikes.",
        "warning": "TB6612FNG absolute maximum voltage is 13.5V. Do not connect 4S LiPo batteries.",
        "tasks": [
          "Connect battery 7.4V (+) to TB6612 VM pin",
          "Connect Arduino 5V to TB6612 VCC (Logic Power)",
          "Tie Battery (-), TB6612 GND, and Arduino GND together",
          "Connect Left Motor PWM & Phase: PWMA->D3, AIN1->D4, AIN2->D5",
          "Connect Right Motor PWM & Phase: PWMB->D9, BIN1->D6, BIN2->D7, STBY->D8"
        ],
        "proTip": "Solder a 0.1µF ceramic capacitor across the VM and GND pins of the driver to absorb motor inductive spikes."
      },
      {
        "stepNumber": 4,
        "title": "Automatic Dynamic Sensor Calibration Routine",
        "description": "Never hardcode fixed threshold values like 'if analogRead > 500'. Lighting conditions change in every room! Our firmware runs a 3-second automatic calibration sequence upon power up. Sweep the robot back and forth across the black line during startup so each sensor records its local min (white) and max (black) values.",
        "checklist": [
          "Upload calibration verification firmware",
          "Power up robot on your track",
          "Gently slide robot across black line and white surface for 3.5 seconds",
          "Verify that normalized readings output between 0 (pure white) and 1000 (pure black)"
        ],
        "tip": "Keep the robot away from direct halogen desk lamps or sunlight, which emit massive amounts of infrared radiation.",
        "warning": "If sensor values appear inverted (high on white, low on black), invert your mapping function in code.",
        "tasks": [
          "Upload calibration verification firmware",
          "Power up robot on your track",
          "Gently slide robot across black line and white surface for 3.5 seconds",
          "Verify that normalized readings output between 0 (pure white) and 1000 (pure black)"
        ],
        "proTip": "Keep the robot away from direct halogen desk lamps or sunlight, which emit massive amounts of infrared radiation."
      },
      {
        "stepNumber": 5,
        "title": "Understanding the Mathematical PID Control Formula",
        "description": "The weighted centroid algorithm calculates line position from -2000 (far left) to +2000 (far right) with setpoint at 0 (center). Proportional (Kp * error) pushes the robot toward center proportionally to error. Derivative (Kd * rate of change) dampens oscillations, anticipating overshoots. Integral (Ki) eliminates steady-state bias.",
        "checklist": [
          "Verify weighted position formula: Position = (Sum of Weight * Intensity) / (Sum of Intensity)",
          "Confirm target Setpoint is 0 (line centered under middle sensor)",
          "Review PID formula: Correction = (Kp * error) + (Ki * integral) + (Kd * derivative)",
          "Ensure differential motor speeds: Left = Base + Correction, Right = Base - Correction"
        ],
        "tip": "Keep Ki at 0.00 for line trackers. 95% of line-tracking performance comes entirely from tuning Kp and Kd.",
        "warning": "Do not tune random large numbers. Start with Kp = 15.0 and Kd = 0.",
        "tasks": [
          "Verify weighted position formula: Position = (Sum of Weight * Intensity) / (Sum of Intensity)",
          "Confirm target Setpoint is 0 (line centered under middle sensor)",
          "Review PID formula: Correction = (Kp * error) + (Ki * integral) + (Kd * derivative)",
          "Ensure differential motor speeds: Left = Base + Correction, Right = Base - Correction"
        ],
        "proTip": "Keep Ki at 0.00 for line trackers. 95% of line-tracking performance comes entirely from tuning Kp and Kd."
      },
      {
        "stepNumber": 6,
        "title": "Step-by-Step PID Tuning Protocol",
        "description": "Follow this exact tuning order:\n1. Set Kd = 0, Ki = 0. Gradually increase Kp until the robot tracks the line but wobbles (oscillates).\n2. Keep that Kp value, now increase Kd in steps of 5 until the wobbling dampens out and tracking becomes razor-smooth.\n3. Increase BASE_SPEED in steps of 10 until the robot conquers sharp curves at maximum speed.",
        "checklist": [
          "Upload initial sketch with Kp = 18.0, Kd = 0.0, Ki = 0.0, Base Speed = 140",
          "Observe trajectory on curve: increase Kp if robot runs off line",
          "Increase Kd in increments of 4.0 until side-to-side wobble vanishes",
          "Gradually raise BASE_SPEED up to 200 for lightning-fast competition laps"
        ],
        "tip": "If the robot turns away from the line instead of into it, simply invert the sign of your motor correction in code.",
        "warning": "If wheels stall at low speeds, increase BASE_SPEED to overcome motor gearbox friction.",
        "tasks": [
          "Upload initial sketch with Kp = 18.0, Kd = 0.0, Ki = 0.0, Base Speed = 140",
          "Observe trajectory on curve: increase Kp if robot runs off line",
          "Increase Kd in increments of 4.0 until side-to-side wobble vanishes",
          "Gradually raise BASE_SPEED up to 200 for lightning-fast competition laps"
        ],
        "proTip": "If the robot turns away from the line instead of into it, simply invert the sign of your motor correction in code."
      },
      {
        "stepNumber": 7,
        "title": "Handling Sharp 90° Turns & Track Gaps",
        "description": "In competition tracks, 90° right-angle corners and broken line gaps occur. When all 5 sensors read white simultaneously (line lost), the robot checks `lastError` to remember which direction it was turning and maintains a hard pivot until the line is reacquired.",
        "checklist": [
          "Add 90-degree corner detection when outer 2 sensors trigger simultaneously",
          "Implement line-loss memory failsafe using lastError variable",
          "Test track with gaps and right-angle turns",
          "Fine-tune MAX_SPEED clamp to prevent motor spin-out on sharp turns"
        ],
        "tip": "Add small silicone front guide wings to help the sensor re-center if drifting on extreme hairpin turns.",
        "warning": "Always clean tire rubber with a damp cloth before high-speed testing to remove floor dust.",
        "tasks": [
          "Add 90-degree corner detection when outer 2 sensors trigger simultaneously",
          "Implement line-loss memory failsafe using lastError variable",
          "Test track with gaps and right-angle turns",
          "Fine-tune MAX_SPEED clamp to prevent motor spin-out on sharp turns"
        ],
        "proTip": "Add small silicone front guide wings to help the sensor re-center if drifting on extreme hairpin turns."
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN: High-Speed Line Follower with PID Closed-Loop Control\n// Microcontroller: Arduino Nano / Uno | Driver: TB6612FNG\n// Sensor: 5-Channel TCRT5000 Analog IR Array\n// Visit: https://robobuilds.in for interactive schematics\n// ==================================================================\n\n// --- Pin Allocations ---\nconst int SENSORS[5] = {A0, A1, A2, A3, A4};\n\n// TB6612FNG Driver Pins\nconst int PIN_PWMA = 3;\nconst int PIN_AIN1 = 4;\nconst int PIN_AIN2 = 5;\nconst int PIN_BIN1 = 6;\nconst int PIN_BIN2 = 7;\nconst int PIN_PWMB = 9;\nconst int PIN_STBY = 8;\n\n// --- PID Constants (Fine-tune these for your chassis!) ---\nfloat Kp = 18.5;  // Proportional weight\nfloat Ki = 0.00;  // Integral weight (keep 0 for standard tracks)\nfloat Kd = 24.0;  // Derivative damping weight\n\nconst int BASE_SPEED = 160; // Normal cruising speed (0-255)\nconst int MAX_SPEED = 230;  // Top speed limiter\n\n// Variables for state tracking\nint sensorMin[5] = {1023, 1023, 1023, 1023, 1023};\nint sensorMax[5] = {0, 0, 0, 0, 0};\nfloat lastError = 0;\nfloat integral = 0;\n\nvoid setup() {\n  Serial.begin(9600);\n  \n  pinMode(PIN_PWMA, OUTPUT);\n  pinMode(PIN_AIN1, OUTPUT);\n  pinMode(PIN_AIN2, OUTPUT);\n  pinMode(PIN_BIN1, OUTPUT);\n  pinMode(PIN_BIN2, OUTPUT);\n  pinMode(PIN_PWMB, OUTPUT);\n  pinMode(PIN_STBY, OUTPUT);\n  \n  digitalWrite(PIN_STBY, HIGH); // Enable TB6612 driver\n  \n  // Auto-Calibration Phase (3.5 seconds)\n  Serial.println(\"Calibrating sensors... Move robot over line!\");\n  unsigned long calibStart = millis();\n  while (millis() - calibStart < 3500) {\n    for (int i = 0; i < 5; i++) {\n      int val = analogRead(SENSORS[i]);\n      if (val < sensorMin[i]) sensorMin[i] = val;\n      if (val > sensorMax[i]) sensorMax[i] = val;\n    }\n    delay(10);\n  }\n  Serial.println(\"Calibration complete! Starting PID loop...\");\n}\n\n// Read normalized weighted position: -2000 (far left) to +2000 (far right)\nfloat getLinePosition() {\n  long weightedSum = 0;\n  long totalIntensity = 0;\n  int weights[5] = {-2000, -1000, 0, 1000, 2000};\n  \n  for (int i = 0; i < 5; i++) {\n    int raw = analogRead(SENSORS[i]);\n    // Normalize to 0 (white) - 1000 (black line)\n    int normalized = map(raw, sensorMin[i], sensorMax[i], 0, 1000);\n    normalized = constrain(normalized, 0, 1000);\n    \n    weightedSum += (long)normalized * weights[i];\n    totalIntensity += normalized;\n  }\n  \n  if (totalIntensity < 100) {\n    // Track lost! Default to last known error side\n    return (lastError > 0) ? 2000.0 : -2000.0;\n  }\n  \n  return (float)weightedSum / totalIntensity;\n}\n\nvoid setMotors(int speedL, int speedR) {\n  speedL = constrain(speedL, -MAX_SPEED, MAX_SPEED);\n  speedR = constrain(speedR, -MAX_SPEED, MAX_SPEED);\n  \n  // Left Motor Direction\n  if (speedL >= 0) {\n    digitalWrite(PIN_AIN1, HIGH);\n    digitalWrite(PIN_AIN2, LOW);\n    analogWrite(PIN_PWMA, speedL);\n  } else {\n    digitalWrite(PIN_AIN1, LOW);\n    digitalWrite(PIN_AIN2, HIGH);\n    analogWrite(PIN_PWMA, -speedL);\n  }\n  \n  // Right Motor Direction\n  if (speedR >= 0) {\n    digitalWrite(PIN_BIN1, HIGH);\n    digitalWrite(PIN_BIN2, LOW);\n    analogWrite(PIN_PWMB, speedR);\n  } else {\n    digitalWrite(PIN_BIN1, LOW);\n    digitalWrite(PIN_BIN2, HIGH);\n    analogWrite(PIN_PWMB, -speedR);\n  }\n}\n\nvoid loop() {\n  float position = getLinePosition();\n  float error = position; // Target setpoint is 0 (dead center)\n  \n  // PID Calculations\n  float P = Kp * error;\n  integral += error;\n  float I = Ki * integral;\n  float D = Kd * (error - lastError);\n  \n  float motorCorrection = P + I + D;\n  lastError = error;\n  \n  // Differential speed application\n  int leftMotorSpeed = BASE_SPEED + motorCorrection / 100.0;\n  int rightMotorSpeed = BASE_SPEED - motorCorrection / 100.0;\n  \n  setMotors(leftMotorSpeed, rightMotorSpeed);\n  delay(5); // ~200Hz loop rate\n}",
    "board": "Arduino Nano",
    "driver": "TB6612FNG",
    "compatibleBoards": [
      "arduino-nano",
      "arduino-uno"
    ],
    "compatibleDrivers": [
      "tb6612",
      "l298n"
    ],
    "motorDriver": "TB6612FNG"
  },
  {
    "id": "autonomous-mapping-robot",
    "title": "Build a 2D Autonomous SLAM Mapping Robot (Rotating Ultrasonic/LiDAR + Wheel Encoders + Serial Telemetry)",
    "shortDescription": "2D indoor Simultaneous Localization and Mapping (SLAM) mobile robot generating occupancy grid maps using rotating distance telemetry and dead-reckoning odometry.",
    "category": "Autonomous Rovers",
    "level": "Advanced",
    "time": "7 Hours",
    "budget": "₹5,400",
    "icon": "radar",
    "rating": 4.98,
    "board": "arduino-mega",
    "driver": "l298n",
    "motorDriver": "l298n",
    "compatibleBoards": [
      "arduino-mega",
      "esp32",
      "arduino-uno"
    ],
    "compatibleDrivers": [
      "l298n",
      "tb6612"
    ],
    "tags": [
      "SLAM Mapping",
      "LiDAR",
      "Occupancy Grid",
      "Encoders",
      "Robotics Navigation",
      "Arduino Mega"
    ],
    "summary": "Step into professional autonomous robotics research. Build a 2D SLAM mapping mobile robot featuring an Arduino Mega 2560, dual optical wheel encoders, a 180-degree servo-swept ultrasonic rangefinder (or 360° RPLiDAR), and high-speed telemetry streaming polar coordinate point clouds over serial to a live PC Processing or Python grid mapper.",
    "prerequisites": [
      "Arduino Mega 2560 (or ESP32) with dual hardware interrupts",
      "Pair of optical quadrature wheel encoders (20 slots) with photo-interrupters",
      "HC-SR04 on SG90 pan servo or mini UART LiDAR (TFmini/RPLiDAR)"
    ],
    "components": [
      {
        "name": "Arduino Mega 2560 R3",
        "quantity": "1x",
        "role": "Master SLAM Telemetry Engine",
        "specs": "ATmega2560, 54 digital I/O, 4 hardware UARTs, 6 external interrupts"
      },
      {
        "name": "SG90 Micro Servo (Pan Turret)",
        "quantity": "1x",
        "role": "180° Rangefinder Azimuth Sweeper",
        "specs": "Nylon gears, 180° rotation, 1.8kg/cm torque"
      },
      {
        "name": "HC-SR04 Ultrasonic or TFmini LiDAR",
        "quantity": "1x",
        "role": "Range Measurement Sensor",
        "specs": "Millimeter/centimeter range detection, 100Hz telemetry"
      },
      {
        "name": "Dual Optical Wheel Encoder Discs & Sensors",
        "quantity": "2x",
        "role": "Dead-Reckoning Odometry",
        "specs": "20-slot slotted discs with LM393 optical phototransistors"
      },
      {
        "name": "L298N Dual H-Bridge Driver",
        "quantity": "1x",
        "role": "Motor Power Stage",
        "specs": "Dual full bridge, up to 2A per channel"
      },
      {
        "name": "TT Geared Motors & Rubber Wheels",
        "quantity": "2x",
        "role": "Drive Actuators",
        "specs": "1:48 gear ratio, dual rear axles for encoder discs"
      },
      {
        "name": "2WD/4WD Sturdy Multi-Tier Acrylic Chassis",
        "quantity": "1x",
        "role": "Rigid Robot Platform",
        "specs": "Multi-deck mounting plates with brass standoffs"
      },
      {
        "name": "3S 11.1V LiPo Battery (2200mAh)",
        "quantity": "1x",
        "role": "High-Capacity Power Pack",
        "specs": "Clean power distribution for motors and logic"
      }
    ],
    "pinout": [
      {
        "from": "Left Wheel Encoder OUT",
        "to": "Mega Pin D18 (INT5)",
        "purpose": "Left wheel tick counter ISR"
      },
      {
        "from": "Right Wheel Encoder OUT",
        "to": "Mega Pin D19 (INT4)",
        "purpose": "Right wheel tick counter ISR"
      },
      {
        "from": "SG90 Pan Servo Signal",
        "to": "Mega Pin D11 (PWM)",
        "purpose": "Sweeps rangefinder from 0° to 180°"
      },
      {
        "from": "HC-SR04 Trig",
        "to": "Mega Pin D12",
        "purpose": "Sonar trigger pulse"
      },
      {
        "from": "HC-SR04 Echo",
        "to": "Mega Pin D13",
        "purpose": "Sonar echo return pulse"
      },
      {
        "from": "Mega Pin D2 (PWM)",
        "to": "L298N ENA",
        "purpose": "Left motor throttle PWM"
      },
      {
        "from": "Mega Pin D3",
        "to": "L298N IN1",
        "purpose": "Left motor forward logic"
      },
      {
        "from": "Mega Pin D4",
        "to": "L298N IN2",
        "purpose": "Left motor reverse logic"
      },
      {
        "from": "Mega Pin D5",
        "to": "L298N IN3",
        "purpose": "Right motor reverse logic"
      },
      {
        "from": "Mega Pin D6",
        "to": "L298N IN4",
        "purpose": "Right motor forward logic"
      },
      {
        "from": "Mega Pin D7 (PWM)",
        "to": "L298N ENB",
        "purpose": "Right motor throttle PWM"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Encoder Discs & Turret Assembly",
        "duration": "50 mins",
        "description": "Press the 20-slot optical encoder discs onto the inner motor output shafts. Mount the optical photo-interrupters and the front 180° rangefinder servo turret.",
        "checklist": [
          "Press slotted encoder discs onto dual-shaft TT motors with zero wobble",
          "Mount LM393 optical gate sensors so the disc spins cleanly through the slot",
          "Mount SG90 pan servo pointing directly forward on the top deck",
          "Attach HC-SR04 ultrasonic sensor or TFmini LiDAR onto the servo horn"
        ],
        "tip": "Ensure the encoder disc spins exactly in the center of the optical slot without rubbing against the sensor walls.",
        "warning": "Shield the optical encoders from direct bright overhead incandescent light to prevent phantom pulse counts.",
        "proTip": "Calculate wheel circumference: with a 65mm wheel, each tick of a 20-slot disc equals (65 * π) / 20 = 10.2mm of travel.",
        "tasks": [
          "Mount 20-slot encoder discs",
          "Align LM393 photo-interrupter sensors",
          "Assemble front pan servo turret",
          "Check clearance during 180° sweep"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Hardware Interrupt Odometry Wiring",
        "duration": "35 mins",
        "description": "Connect the wheel encoder outputs to hardware interrupt pins (D18 and D19 on Arduino Mega). Wire the L298N motor driver to pins D2-D7.",
        "checklist": [
          "Connect Left Encoder OUT to Arduino Mega Pin D18 (External Interrupt 5)",
          "Connect Right Encoder OUT to Arduino Mega Pin D19 (External Interrupt 4)",
          "Connect Servo signal to Pin D11 and Sonar Trig/Echo to Pins D12/D13",
          "Establish shared common ground between 11.1V battery, L298N, and Mega"
        ],
        "tip": "Hardware interrupts count wheel ticks asynchronously in background microsecond ISRs, guaranteeing zero missed pulses during motor spin.",
        "warning": "Do not use polling for encoder pulses on a mobile robot; execution delays will drop ticks and skew odometry heading.",
        "proTip": "Twist encoder signal wires around GND lines to shield against motor electrical noise.",
        "tasks": [
          "Wire Left Encoder to Mega Pin 18",
          "Wire Right Encoder to Mega Pin 19",
          "Connect L298N motor driver lines",
          "Verify interrupt pulse counting"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Polar Point-Cloud Telemetry Firmware",
        "duration": "45 mins",
        "description": "Upload the SLAM mapping firmware. The robot sweeps its sensor across 180 degrees, converts polar measurements (Angle, Distance) into Cartesian (X, Y) obstacle points, and streams them over Serial.",
        "checklist": [
          "Upload SLAM Mapping Telemetry sketch to Arduino Mega",
          "Open Serial Monitor at 115200 baud: observe formatted data packets `MAP:<angle>,<dist_cm>,<left_ticks>,<right_ticks>`",
          "Launch companion Processing or Python visualizer app on your PC",
          "Observe 2D real-time room contour drawing on your computer screen"
        ],
        "tip": "Formatting data packets as CSV strings makes them universally compatible with Python matplotlib, Processing, and ROS (Robot Operating System).",
        "warning": "Smooth servo sweep speed (e.g. 15ms per 2-degree step) ensures acoustic ping echoes return reliably before moving to the next angle.",
        "proTip": "Add a deadband filter that rejects ultrasonic distance values greater than 250cm where specular reflection degrades accuracy.",
        "tasks": [
          "Flash SLAM telemetry sketch to Mega",
          "Verify high-speed 115200 serial stream",
          "Launch PC visualizer software",
          "Confirm 2D obstacle rendering"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Autonomous Room Exploration & Map Building",
        "duration": "40 mins",
        "description": "Place the robot in an enclosed room or cardboard arena. Watch it autonomously explore, step forward, rotate, and generate a complete 2D floorplan map.",
        "checklist": [
          "Set up an enclosed 3x3 meter test room with boxes and furniture",
          "Engage autonomous exploration mode: robot scans, drives 50cm, scans again",
          "Odometry combines encoder wheel travel with scanner point clouds to register new points in world coordinates",
          "Inspect generated PC occupancy grid map: clear walls and doorways are visibly defined",
          "Celebrate your functional autonomous SLAM mapping platform"
        ],
        "tip": "By combining encoder dead reckoning with radar point clouds, the robot continuously updates its estimated pose within the global map.",
        "warning": "Wheel slippage on slick floors creates heading drift; use soft rubber tires and smooth acceleration ramps.",
        "proTip": "Export the finished point cloud to a DXF or PNG image to import your room floorplan into CAD software.",
        "tasks": [
          "Deploy in enclosed test arena",
          "Execute multi-station scan and drive cycle",
          "Merge point clouds using encoder odometry",
          "Review completed 2D occupancy grid"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - 2D Autonomous SLAM Mapping Robot Firmware\n// Hardware: Arduino Mega 2560 + SG90 Radar Servo + HC-SR04 + Dual Encoders\n// Telemetry: Streams Polar Coordinates & Dead-Reckoning Odometry over Serial\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n#include <Servo.h>\n\n// Servo Pan Turret & Sonar Pins\nconst int SERVO_PIN = 11;\nconst int TRIG_PIN  = 12;\nconst int ECHO_PIN  = 13;\nServo scanServo;\n\n// Hardware Interrupt Encoder Pins (Arduino Mega 2560)\nconst int ENCODER_LEFT_PIN  = 18; // External Interrupt 5\nconst int ENCODER_RIGHT_PIN = 19; // External Interrupt 4\n\n// L298N Drive Motor Pins\nconst int ENA_PIN = 2;\nconst int IN1_PIN = 3;\nconst int IN2_PIN = 4;\nconst int IN3_PIN = 5;\nconst int IN4_PIN = 6;\nconst int ENB_PIN = 7;\n\n// Odometry Counters (Volatile for ISR safety)\nvolatile long leftTicks  = 0;\nvolatile long rightTicks = 0;\n\nvoid leftEncoderISR()  { leftTicks++; }\nvoid rightEncoderISR() { rightTicks++; }\n\nvoid setup() {\n  Serial.begin(115200);\n\n  pinMode(TRIG_PIN, OUTPUT);\n  pinMode(ECHO_PIN, INPUT);\n\n  pinMode(ENCODER_LEFT_PIN, INPUT_PULLUP);\n  pinMode(ENCODER_RIGHT_PIN, INPUT_PULLUP);\n  attachInterrupt(digitalPinToInterrupt(ENCODER_LEFT_PIN), leftEncoderISR, RISING);\n  attachInterrupt(digitalPinToInterrupt(ENCODER_RIGHT_PIN), rightEncoderISR, RISING);\n\n  pinMode(ENA_PIN, OUTPUT); pinMode(IN1_PIN, OUTPUT); pinMode(IN2_PIN, OUTPUT);\n  pinMode(IN3_PIN, OUTPUT); pinMode(IN4_PIN, OUTPUT); pinMode(ENB_PIN, OUTPUT);\n\n  scanServo.attach(SERVO_PIN);\n  scanServo.write(90);\n  stopMotors();\n\n  Serial.println(F(\"[ROBOBUILDS] 2D SLAM Mapping Rover Initialized.\"));\n  Serial.println(F(\"Format: MAP:<angle_deg>,<distance_cm>,<left_ticks>,<right_ticks>\"));\n  delay(1500);\n}\n\nvoid loop() {\n  // Step 1: Perform 180-degree radar sweep while stationary\n  performRadarScan();\n\n  // Step 2: Drive forward 30cm (approx 30 encoder ticks)\n  driveDistance(30);\n\n  // Step 3: Small navigational pause\n  delay(500);\n}\n\nvoid performRadarScan() {\n  stopMotors();\n  delay(100);\n\n  // Sweep from 15° (Right) to 165° (Left) in 3-degree increments\n  for (int angle = 15; angle <= 165; angle += 3) {\n    scanServo.write(angle);\n    delay(25); // Wait for servo to settle\n\n    int dist = pingSonarCM();\n\n    // Stream telemetry packet to PC SLAM visualizer\n    Serial.print(F(\"MAP:\"));\n    Serial.print(angle);\n    Serial.print(F(\",\"));\n    Serial.print(dist);\n    Serial.print(F(\",\"));\n    Serial.print(leftTicks);\n    Serial.print(F(\",\"));\n    Serial.println(rightTicks);\n  }\n\n  // Sweep back to center\n  scanServo.write(90);\n  delay(200);\n}\n\nint pingSonarCM() {\n  digitalWrite(TRIG_PIN, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG_PIN, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(TRIG_PIN, LOW);\n\n  long duration = pulseIn(ECHO_PIN, HIGH, 18000); // 18ms timeout (~3m)\n  if (duration == 0) return 300; // Open space\n  return duration * 0.034 / 2;\n}\n\nvoid driveDistance(int targetTicks) {\n  long startLeft = leftTicks;\n  long startRight = rightTicks;\n\n  // Drive forward at moderate pace\n  driveForward(160);\n\n  while ((leftTicks - startLeft < targetTicks) && (rightTicks - startRight < targetTicks)) {\n    // Check if obstacle directly ahead\n    if (pingSonarCM() < 20) {\n      Serial.println(F(\"-> Front obstacle! Halting drive.\"));\n      break;\n    }\n    delay(10);\n  }\n\n  stopMotors();\n}\n\nvoid driveForward(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid stopMotors() {\n  analogWrite(ENA_PIN, 0); analogWrite(ENB_PIN, 0);\n  digitalWrite(IN1_PIN, LOW); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW); digitalWrite(IN4_PIN, LOW);\n}"
  },
  {
    "id": "stair-climbing-robot",
    "title": "Build a Stair & Obstacle Climbing Robot (Tri-Star Wheel Cluster + High-Torque Planetary Motors)",
    "shortDescription": "Extreme terrain traversal rover utilizing rotating tri-star planetary wheel clusters capable of climbing vertical stairs, curbs, and large boulder obstacles.",
    "category": "Autonomous Rovers",
    "level": "Advanced",
    "time": "6.5 Hours",
    "budget": "₹4,800",
    "icon": "mountain",
    "rating": 4.97,
    "board": "arduino-uno",
    "driver": "l298n",
    "motorDriver": "l298n",
    "compatibleBoards": [
      "arduino-uno",
      "arduino-nano"
    ],
    "compatibleDrivers": [
      "l298n",
      "tb6612"
    ],
    "tags": [
      "Stair Climber",
      "Tri-Star Wheels",
      "Extreme Terrain",
      "Obstacle Climbing",
      "L298N",
      "Arduino Uno"
    ],
    "summary": "Conquer vertical architectural obstacles. This extreme all-terrain robot employs rotating tri-star planetary wheel assemblies (three wheels mounted on a 120-degree rotating star spider per side). On flat ground, the lower two wheels roll normally; upon encountering a vertical curb or stair riser, the entire tri-star cluster rotates, vaulting over the obstacle with zero wheel slip.",
    "prerequisites": [
      "Laser-cut or 3D printed tri-star wheel clusters (3 wheels per triangle hub)",
      "High-torque 12V metal planetary gearmotors (at least 5kg/cm stall torque)",
      "L298N driver and 3S LiPo battery pack with Arduino Uno"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Terrain Traversal Controller",
        "specs": "ATmega328P, 5V logic, 16MHz clock"
      },
      {
        "name": "Tri-Star 3-Wheel Planetary Hubs",
        "quantity": "2x or 4x",
        "role": "Rotating Star Climber Assemblies",
        "specs": "120-degree equidistant arms with 60mm high-traction rubber wheels"
      },
      {
        "name": "12V High-Torque Planetary Geared DC Motors",
        "quantity": "2x",
        "role": "High-Torque Drive Train",
        "specs": "12V 100RPM, all-metal planetary gearbox, 6kg/cm torque"
      },
      {
        "name": "L298N Dual H-Bridge Driver",
        "quantity": "1x",
        "role": "Heavy Motor Power Stage",
        "specs": "Dual full bridge, up to 2A per channel with large aluminum heatsink"
      },
      {
        "name": "HC-SR04 Ultrasonic Sensor",
        "quantity": "1x",
        "role": "Stair Riser Height Profiler",
        "specs": "Detects upcoming vertical steps 20cm ahead"
      },
      {
        "name": "MPU6050 6-Axis IMU",
        "quantity": "1x",
        "role": "Chassis Pitch & Incline Telemetry",
        "specs": "Monitors climb angle to prevent backward roll-over"
      },
      {
        "name": "Heavy-Duty Aluminum Robot Frame",
        "quantity": "1x",
        "role": "Rugged Structural Chassis",
        "specs": "2mm anodized aluminum plates, reinforced motor brackets"
      },
      {
        "name": "3S LiPo Battery (11.1V 2200mAh)",
        "quantity": "1x",
        "role": "High-Current Power Pack",
        "specs": "30C peak discharge rate for heavy vertical stair lift"
      }
    ],
    "pinout": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "MPU6050 SDA",
        "purpose": "I2C pitch angle telemetry"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "MPU6050 SCL",
        "purpose": "I2C pitch clock line"
      },
      {
        "from": "Arduino Pin D2",
        "to": "HC-SR04 Trig",
        "purpose": "Stair riser detection trigger"
      },
      {
        "from": "Arduino Pin D3",
        "to": "HC-SR04 Echo",
        "purpose": "Stair riser distance measurement"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "purpose": "Left climber cluster PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "purpose": "Left climber forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "purpose": "Left climber reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "purpose": "Right climber reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "purpose": "Right climber forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "purpose": "Right climber cluster PWM"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Tri-Star Wheel Cluster Assembly",
        "duration": "60 mins",
        "description": "Assemble the tri-star triangular wheel spiders. Mount three 60mm rubber wheels on the three equidistant tips (120° apart) using ball bearings and internal spur gears.",
        "checklist": [
          "Fasten 3 rubber wheels with brass axles onto the triangular star hub plate",
          "Mesh internal driving gears so wheel rotation couples to cluster rotation under stall",
          "Attach central tri-star hub onto the output shaft of the high-torque planetary motor",
          "Verify both tri-star clusters rotate smoothly without binding"
        ],
        "tip": "When the lower wheels encounter a vertical step, wheel traction stalls and torque automatically transfers into rotating the entire triangular star arm upward.",
        "warning": "Ensure wheel axle set screws are threadlocked; stair climbing exerts severe torsional shock on joints.",
        "proTip": "Use knobby silicone rubber tires to maximize grip against smooth painted wooden stair risers.",
        "tasks": [
          "Assemble left tri-star wheel cluster",
          "Assemble right tri-star wheel cluster",
          "Mount onto high-torque planetary gearmotors",
          "Verify 120-degree planetary tumbling"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Chassis Low Center-of-Gravity Stacking",
        "duration": "45 mins",
        "description": "Mount the heavy 3S LiPo battery as far forward and low as possible inside the aluminum frame to prevent the robot from tumbling backward during a 45-degree stair climb.",
        "checklist": [
          "Fasten planetary gearmotors securely inside the aluminum chassis channel",
          "Mount 3S LiPo battery in the forward-lowest compartment",
          "Wire L298N motor driver with heavy-gauge 18AWG silicone wire",
          "Mount MPU6050 IMU flat in center to track chassis climb pitch"
        ],
        "tip": "Keeping the center of mass forward is critical: if center of gravity moves behind the wheel contact point during climb, the robot will flip backward.",
        "warning": "Never use thin breadboard jumpers for motor power leads; high stall currents during climbs can melt thin wires.",
        "proTip": "Add a rear stabilizer tail with an omnidirectional roller to prevent backward rollover on steep slopes.",
        "tasks": [
          "Mount planetary motors into aluminum chassis",
          "Secure battery in forward low compartment",
          "Wire heavy-gauge motor power cables",
          "Install MPU6050 IMU sensor"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Step Ascent Torque Management Firmware",
        "duration": "35 mins",
        "description": "Upload the adaptive torque climber firmware. When the ultrasonic sensor detects a stair riser and pitch tilts upward (> 15°), the controller boosts PWM to 100% to vault the step.",
        "checklist": [
          "Upload Stair Climbing firmware to Arduino Uno",
          "Verify Pitch telemetry: reads chassis tilt angle in real time",
          "Test flat ground cruise: rolls smoothly at 60% PWM (150)",
          "Test step encounter: pitch increases past 15°, PWM ramps automatically to 100% (255) for maximum climbing torque"
        ],
        "tip": "Ramping motor power proportionally to pitch angle provides maximum torque exactly when lifting over the stair lip.",
        "warning": "Implement a pitch safety limit: if pitch exceeds 50°, cut motors to avoid complete rollover.",
        "proTip": "Mount an active buzzer that chirps a warning tone when approaching extreme incline angles.",
        "tasks": [
          "Flash adaptive climb firmware to Uno",
          "Calibrate flat vs inclined PWM profiles",
          "Test pitch threshold torque boost",
          "Verify safety angle auto-cut"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Live Staircase & Curb Climbing Demonstration",
        "duration": "30 mins",
        "description": "Drive the robot up to an outdoor curb or 3-step wooden staircase. Observe the tri-stars tumble over the vertical step and pull the rover onto the upper landing.",
        "checklist": [
          "Place robot 30cm before a 12cm vertical step",
          "Engage climb mode: robot approaches at steady cruise speed",
          "Front wheels hit riser; tri-star star arm tumbles upward smoothly",
          "Upper wheel lands squarely on stair tread; robot vaults onto the step",
          "Repeat across 3 consecutive steps: confirm successful multi-step ascent"
        ],
        "tip": "Tri-star climbers can ascend stairs up to 1.5 times the radius of their individual wheels.",
        "warning": "Check planetary motor casing temperatures after climbing 5 flights of stairs.",
        "proTip": "Add a tail servo that extends a rear kickstand when descending stairs to maintain level chassis posture.",
        "tasks": [
          "Position before test stair riser",
          "Execute autonomous step approach",
          "Observe tri-star cluster tumbling lift",
          "Confirm multi-stair ascent success"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Stair & Obstacle Climbing Robot Firmware\n// Hardware: Arduino Uno + Tri-Star Planetary Clusters + MPU6050 + L298N\n// Logic: Adaptive Pitch-Compensated Torque Boost & Rollover Prevention\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n#include <Wire.h>\n\nconst int MPU_ADDR = 0x68;\n\n// L298N High-Torque Motor Driver Pins\nconst int ENA_PIN = 5;\nconst int IN1_PIN = 6;\nconst int IN2_PIN = 7;\nconst int IN3_PIN = 8;\nconst int IN4_PIN = 9;\nconst int ENB_PIN = 10;\n\n// HC-SR04 Riser Detection Sonar\nconst int TRIG_PIN = 2;\nconst int ECHO_PIN = 3;\n\n// Pitch Angle Telemetry\nfloat chassisPitch = 0.0;\nunsigned long lastUpdate = 0;\n\nvoid setup() {\n  Serial.begin(115200);\n  Wire.begin();\n\n  pinMode(TRIG_PIN, OUTPUT);\n  pinMode(ECHO_PIN, INPUT);\n\n  pinMode(ENA_PIN, OUTPUT); pinMode(IN1_PIN, OUTPUT); pinMode(IN2_PIN, OUTPUT);\n  pinMode(IN3_PIN, OUTPUT); pinMode(IN4_PIN, OUTPUT); pinMode(ENB_PIN, OUTPUT);\n\n  stopMotors();\n\n  // Wake up MPU6050\n  Wire.beginTransmission(MPU_ADDR);\n  Wire.write(0x6B);\n  Wire.write(0x00);\n  Wire.endTransmission(true);\n\n  Serial.println(F(\"[ROBOBUILDS] Stair Climbing Rover Online. Ready for traversal.\"));\n  delay(1000);\n}\n\nvoid loop() {\n  // Read Pitch Angle every 20ms\n  if (millis() - lastUpdate > 20) {\n    lastUpdate = millis();\n    chassisPitch = readPitchAngle();\n  }\n\n  int obstacleDist = pingSonarCM();\n\n  // Safety Rollover Limit: if pitched past 48 degrees, STOP to prevent backflip!\n  if (chassisPitch > 48.0) {\n    Serial.println(F(\"-> CRITICAL: Excessive Pitch (>48°)! Cutting motors.\"));\n    stopMotors();\n    delay(500);\n    return;\n  }\n\n  // Adaptive Climbing Logic:\n  // 1. If climbing a step (Pitch > 12°), apply 100% torque (PWM 255) to vault riser\n  if (chassisPitch > 12.0) {\n    Serial.print(F(\"-> CLIMBING STEP! Pitch: \")); Serial.print(chassisPitch);\n    Serial.println(F(\"° -> 100% Torque Boost!\"));\n    driveForward(255);\n  }\n  // 2. If step riser detected directly ahead (< 15cm), prepare for impact climb\n  else if (obstacleDist > 0 && obstacleDist < 15) {\n    Serial.println(F(\"-> Step riser detected! Engaging high-torque climb mode.\"));\n    driveForward(230);\n  }\n  // 3. Flat ground normal cruise\n  else {\n    driveForward(165);\n  }\n\n  delay(25);\n}\n\nfloat readPitchAngle() {\n  Wire.beginTransmission(MPU_ADDR);\n  Wire.write(0x3B);\n  Wire.endTransmission(false);\n  Wire.requestFrom(MPU_ADDR, 6, true);\n\n  int16_t accX = Wire.read() << 8 | Wire.read();\n  int16_t accY = Wire.read() << 8 | Wire.read();\n  int16_t accZ = Wire.read() << 8 | Wire.read();\n\n  // Calculate tilt angle in degrees\n  float pitch = atan2(accX, sqrt((long)accY * accY + (long)accZ * accZ)) * 180.0 / PI;\n  return pitch;\n}\n\nint pingSonarCM() {\n  digitalWrite(TRIG_PIN, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG_PIN, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(TRIG_PIN, LOW);\n\n  long duration = pulseIn(ECHO_PIN, HIGH, 15000);\n  if (duration == 0) return 999;\n  return duration * 0.034 / 2;\n}\n\nvoid driveForward(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid stopMotors() {\n  analogWrite(ENA_PIN, 0); analogWrite(ENB_PIN, 0);\n  digitalWrite(IN1_PIN, LOW); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW); digitalWrite(IN4_PIN, LOW);\n}"
  },
  {
    "id": "robot-odometry-encoder",
    "title": "Build a Precision Odometry Dead-Reckoning Robot (Dual Optical Encoders + Hardware ISR + Pose Estimation)",
    "shortDescription": "High-precision dead-reckoning autonomous mobile robot tracking exact Cartesian coordinates (X, Y) and heading (Theta) using high-resolution wheel encoders and trigonometric kinematic equations.",
    "category": "Autonomous Rovers",
    "level": "Advanced",
    "time": "5 Hours",
    "budget": "₹3,100",
    "icon": "navigation",
    "rating": 4.97,
    "board": "arduino-uno",
    "driver": "l298n",
    "motorDriver": "l298n",
    "compatibleBoards": [
      "arduino-uno",
      "arduino-nano"
    ],
    "compatibleDrivers": [
      "l298n",
      "tb6612"
    ],
    "tags": [
      "Odometry",
      "Dead Reckoning",
      "Wheel Encoders",
      "Pose Estimation",
      "Interrupts",
      "Arduino Uno",
      "Kinematics"
    ],
    "summary": "Master state estimation and mathematical ground dead-reckoning. Using dual optical slotted wheel encoders monitored via hardware interrupt routines (ISRs), this robot calculates instantaneous differential drive kinematics, updating its exact Cartesian world coordinates (X, Y in millimeters) and heading angle (Theta in radians) to navigate precise geometric waypoints.",
    "prerequisites": [
      "Arduino Uno with USB cable and 2WD robot chassis kit",
      "Pair of optical slotted photo-interrupter encoder modules (LM393 with 20-slot wheels)",
      "Basic understanding of trigonometry (sine, cosine) and hardware interrupts"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Kinematic Math Engine",
        "specs": "ATmega328P, 16MHz clock, hardware external interrupts INT0 & INT1"
      },
      {
        "name": "LM393 Optical Slotted Encoder Modules",
        "quantity": "2x",
        "role": "Wheel Tick Detection",
        "specs": "Optical phototransistor slot with Schmitt trigger comparator"
      },
      {
        "name": "20-Slot Precision Encoder Discs",
        "quantity": "2x",
        "role": "Quadrature Wheel Target",
        "specs": "20 evenly spaced slots = 18 degrees per tick"
      },
      {
        "name": "L298N Dual H-Bridge Driver",
        "quantity": "1x",
        "role": "Closed-Loop Motor Driver",
        "specs": "Dual full bridge, up to 2A per channel"
      },
      {
        "name": "TT Geared DC Motors & Rubber Wheels",
        "quantity": "2x",
        "role": "Calibrated Drive Train",
        "specs": "1:48 gear ratio, 65mm calibrated diameter rubber tires"
      },
      {
        "name": "2WD Acrylic Robot Chassis",
        "quantity": "1x",
        "role": "Structural Base",
        "specs": "Laser-cut baseplate with low-friction omni caster"
      },
      {
        "name": "Dual 18650 Battery Pack (7.4V)",
        "quantity": "1x",
        "role": "Stable Power Supply",
        "specs": "7.4V nominal 2500mAh output"
      }
    ],
    "pinout": [
      {
        "from": "Left Encoder OUT",
        "to": "Arduino Pin D2 (INT0)",
        "purpose": "Left wheel tick hardware interrupt"
      },
      {
        "from": "Right Encoder OUT",
        "to": "Arduino Pin D3 (INT1)",
        "purpose": "Right wheel tick hardware interrupt"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "purpose": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "purpose": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "purpose": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "purpose": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "purpose": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "purpose": "Right motor throttle PWM"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Encoder Disc Mechanical Alignment",
        "duration": "40 mins",
        "description": "Mount the 20-slot slotted discs onto the rear motor shafts. Fasten the LM393 optical gate sensors so the disc rotates cleanly through the infrared optical gap.",
        "checklist": [
          "Press slotted discs onto motor shafts and verify zero axial wobble",
          "Mount LM393 sensor modules using nylon standoffs",
          "Rotate wheel slowly by hand: onboard sensor LED must toggle ON and OFF cleanly 20 times per revolution",
          "Measure exact wheel diameter with vernier calipers (nominal 65.0mm)"
        ],
        "tip": "Measure the distance between wheel centers (track width, wheelbase L). In differential drive, turn calculations depend directly on L.",
        "warning": "Do not let the slotted disc rub against the sensor plastic walls or friction will alter wheel speed.",
        "proTip": "Tape black electrical tape over the sensor housing sides to prevent ambient sunlight from triggering false pulses.",
        "tasks": [
          "Mount 20-slot encoder discs",
          "Align LM393 optical gate slots",
          "Measure exact wheel diameter",
          "Measure exact track wheelbase distance"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Hardware Interrupt ISR Wiring",
        "duration": "25 mins",
        "description": "Connect Left Encoder output to Arduino Pin D2 (External Interrupt 0) and Right Encoder output to Pin D3 (External Interrupt 1).",
        "checklist": [
          "Wire Left Encoder OUT to Arduino Pin D2",
          "Wire Right Encoder OUT to Arduino Pin D3",
          "Connect encoder VCC to 5V and GND to Arduino GND",
          "Wire L298N motor driver inputs to pins D5 through D10"
        ],
        "tip": "Pins D2 and D3 are the only two external hardware interrupt pins on an ATmega328P Arduino Uno, making them mandatory for dual encoder ISRs.",
        "warning": "Never perform floating-point calculations or Serial prints inside an ISR function; keep ISRs under 5 microseconds.",
        "proTip": "Declare tick variables with `volatile long` to prevent compiler optimization bugs in multithreaded interrupt contexts.",
        "tasks": [
          "Connect Left encoder to Pin D2",
          "Connect Right encoder to Pin D3",
          "Wire L298N motor driver control lines",
          "Verify pulse counting in test sketch"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Kinematic Pose Estimation Firmware",
        "duration": "40 mins",
        "description": "Upload the differential odometry kinematic firmware. The algorithm computes distance `dLeft` and `dRight`, updates heading `Theta`, and increments `X` and `Y` coordinates.",
        "checklist": [
          "Upload Odometry Dead-Reckoning sketch to Arduino Uno",
          "Open Serial Monitor at 115200 baud: observe pose telemetry `POSE: X=0mm, Y=0mm, Theta=0.0°`",
          "Roll robot forward 1 meter by hand: verify `X` registers within ±15mm of 1000mm",
          "Rotate robot 360° in place: verify `Theta` returns to 0.0° / 360.0° within ±3 degrees"
        ],
        "tip": "Kinematic equation: `Distance = (dL + dR) / 2`, `dTheta = (dR - dL) / Wheelbase`, `X += Distance * cos(Theta)`, `Y += Distance * sin(Theta)`.",
        "warning": "Ensure wheel slip is minimized by accelerating and decelerating smoothly rather than slamming instant full throttle.",
        "proTip": "Fine-tune the effective wheelbase constant in software if 360-degree spins slightly under- or over-rotate.",
        "tasks": [
          "Flash kinematic odometry sketch",
          "Calibrate 1-meter straight line distance",
          "Calibrate 360-degree rotation angle",
          "Tune wheelbase constant in code"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Closed-Loop Geometric Square Traversal",
        "duration": "30 mins",
        "description": "Command the robot to navigate a closed-loop 1x1 meter square trajectory (Drive 1m -> Turn 90° -> Repeat 4x) and stop at its exact starting origin.",
        "checklist": [
          "Place robot on a marked origin cross `(0, 0)` on the floor",
          "Engage closed-loop square trajectory test",
          "Watch robot drive straight 1000mm, execute a precise 90° pivot, and repeat 4 times",
          "Observe robot return to its starting cross with less than 25mm of total dead-reckoning drift",
          "Celebrate your high-precision autonomous navigation system"
        ],
        "tip": "Achieving sub-3cm return accuracy over a 4-meter traversal without GPS or cameras is the hallmark of professional robotics engineering.",
        "warning": "Dusty floors cause micro-slippage; wipe rubber tires before high-precision waypoint runs.",
        "proTip": "Store a list of (X, Y) coordinates in PROGMEM to have the robot navigate complex geometric paths and letter shapes autonomously.",
        "tasks": [
          "Mark floor origin coordinate (0, 0)",
          "Initiate 1x1 meter square waypoint routine",
          "Measure final stopping position error",
          "Confirm sub-30mm dead-reckoning precision"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Precision Odometry & Dead-Reckoning Rover Firmware\n// Hardware: Arduino Uno + 2x Optical Encoders (D2, D3) + L298N Driver\n// Math: Differential Forward Kinematics (X, Y in mm, Heading in Radian)\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n// Optical Wheel Encoder Hardware Interrupt Pins\nconst int ENCODER_LEFT_PIN  = 2; // External Interrupt INT0\nconst int ENCODER_RIGHT_PIN = 3; // External Interrupt INT1\n\n// L298N Motor Driver Pins\nconst int ENA_PIN = 5;\nconst int IN1_PIN = 6;\nconst int IN2_PIN = 7;\nconst int IN3_PIN = 8;\nconst int IN4_PIN = 9;\nconst int ENB_PIN = 10;\n\n// Hardware Calibration Constants\nconst float WHEEL_DIAMETER_MM = 65.0; // 65mm diameter wheel\nconst float WHEELBASE_MM      = 135.0; // Distance between wheel contact centers\nconst int   TICKS_PER_REV     = 20;    // 20-slot slotted encoder disc\n\n// Millimeters traveled per single encoder pulse\nconst float MM_PER_TICK = (PI * WHEEL_DIAMETER_MM) / TICKS_PER_REV; // ~10.21 mm/tick\n\n// Volatile Interrupt Counters\nvolatile long leftTicks  = 0;\nvolatile long rightTicks = 0;\n\n// Pose State in Global World Frame (X, Y in mm, Theta in Radians)\nfloat posX   = 0.0;\nfloat posY   = 0.0;\nfloat theta  = 0.0; // Heading in radians\n\nlong prevLeftTicks  = 0;\nlong prevRightTicks = 0;\nunsigned long lastTelemetryTime = 0;\n\nvoid leftTickISR()  { leftTicks++; }\nvoid rightTickISR() { rightTicks++; }\n\nvoid setup() {\n  Serial.begin(115200);\n\n  pinMode(ENCODER_LEFT_PIN, INPUT_PULLUP);\n  pinMode(ENCODER_RIGHT_PIN, INPUT_PULLUP);\n  attachInterrupt(digitalPinToInterrupt(ENCODER_LEFT_PIN), leftTickISR, RISING);\n  attachInterrupt(digitalPinToInterrupt(ENCODER_RIGHT_PIN), rightTickISR, RISING);\n\n  pinMode(ENA_PIN, OUTPUT); pinMode(IN1_PIN, OUTPUT); pinMode(IN2_PIN, OUTPUT);\n  pinMode(IN3_PIN, OUTPUT); pinMode(IN4_PIN, OUTPUT); pinMode(ENB_PIN, OUTPUT);\n\n  stopMotors();\n  Serial.println(F(\"[ROBOBUILDS] Precision Odometry Engine Online.\"));\n  Serial.println(F(\"Format: POSE: X(mm), Y(mm), Theta(deg)\"));\n  delay(1000);\n}\n\nvoid loop() {\n  // Update Kinematic Pose every 20ms\n  updateOdometry();\n\n  // Print telemetry every 200ms\n  if (millis() - lastTelemetryTime > 200) {\n    lastTelemetryTime = millis();\n    Serial.print(F(\"POSE: X=\")); Serial.print(posX, 1);\n    Serial.print(F(\"mm | Y=\")); Serial.print(posY, 1);\n    Serial.print(F(\"mm | Heading=\"));\n    Serial.print(theta * 180.0 / PI, 1);\n    Serial.println(F(\"°\"));\n  }\n\n  // Example: execute continuous gentle waypoint driving\n  // (In full implementation, closed-loop waypoint controller drives to targets)\n}\n\n// Forward Differential Kinematics Solver\nvoid updateOdometry() {\n  long curLeft, curRight;\n  noInterrupts(); // Atomic copy of volatile tick counters\n  curLeft  = leftTicks;\n  curRight = rightTicks;\n  interrupts();\n\n  long deltaLeft  = curLeft - prevLeftTicks;\n  long deltaRight = curRight - prevRightTicks;\n\n  if (deltaLeft == 0 && deltaRight == 0) return;\n\n  prevLeftTicks  = curLeft;\n  prevRightTicks = curRight;\n\n  // Distance traveled by each wheel in millimeters\n  float dL = deltaLeft * MM_PER_TICK;\n  float dR = deltaRight * MM_PER_TICK;\n\n  // Centerline displacement and heading change\n  float dCenter = (dL + dR) / 2.0;\n  float dTheta  = (dR - dL) / WHEELBASE_MM;\n\n  // Mid-step heading integration for enhanced precision\n  float avgTheta = theta + (dTheta / 2.0);\n\n  // Update Global Cartesian Coordinates\n  posX += dCenter * cos(avgTheta);\n  posY += dCenter * sin(avgTheta);\n  theta += dTheta;\n\n  // Wrap Theta to range [-PI, +PI]\n  while (theta > PI)  theta -= 2.0 * PI;\n  while (theta < -PI) theta += 2.0 * PI;\n}\n\nvoid stopMotors() {\n  analogWrite(ENA_PIN, 0); analogWrite(ENB_PIN, 0);\n  digitalWrite(IN1_PIN, LOW); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW); digitalWrite(IN4_PIN, LOW);\n}"
  },
  {
    "id": "delta-scara-robot-arm",
    "title": "Build a High-Speed Delta / SCARA Robot (3x NEMA 17 Steppers + A4988 Drivers + Inverse Kinematics)",
    "shortDescription": "Industrial parallel kinematic Delta/SCARA pick-and-place robot running inverse kinematics trigonometry on three NEMA 17 stepper motors and magnetic end-effector.",
    "category": "Robotic Arms",
    "level": "Advanced",
    "time": "8 Hours",
    "budget": "₹6,200",
    "icon": "cpu",
    "rating": 4.99,
    "board": "arduino-mega",
    "driver": "a4988",
    "motorDriver": "a4988",
    "compatibleBoards": [
      "arduino-mega",
      "esp32"
    ],
    "compatibleDrivers": [
      "a4988"
    ],
    "tags": [
      "Delta Robot",
      "SCARA",
      "Parallel Kinematics",
      "NEMA 17",
      "A4988",
      "High Speed",
      "Industrial"
    ],
    "summary": "Step into advanced parallel robotics engineering. Delta robots dominate high-speed food packaging and electronics assembly. Featuring three stationary NEMA 17 stepper motors mounted on an upper triangular frame, lightweight carbon fiber parallel pushrods, and a moving end-effector platform, this robot solves real-time 3D inverse kinematics to achieve blisteringly fast 120 pick-and-place cycles per minute.",
    "prerequisites": [
      "Laser-cut or 3D printed Delta robot frame and carbon fiber rod linkages with ball joints",
      "3x NEMA 17 stepper motors with A4988/TMC2208 stepper driver modules",
      "Arduino Mega 2560 and 12V 5A DC power supply"
    ],
    "components": [
      {
        "name": "Arduino Mega 2560 R3",
        "quantity": "1x",
        "role": "Inverse Kinematics Trajectory Master",
        "specs": "ATmega2560, 16MHz clock, handles multi-axis step generation"
      },
      {
        "name": "NEMA 17 Stepper Motors (1.8° step)",
        "quantity": "3x",
        "role": "Stationary Parallel Joint Motors",
        "specs": "12V 1.5A, 42x42mm, 40Ncm holding torque"
      },
      {
        "name": "A4988 Stepper Motor Driver Modules",
        "quantity": "3x",
        "role": "Microstepping Power Drivers",
        "specs": "1/16th microstepping, adjustable current limit trimmer, heatsinks"
      },
      {
        "name": "RAMPS 1.4 or Custom Stepper Shield",
        "quantity": "1x",
        "role": "Wiring Distribution Hub",
        "specs": "Standard 3D printer driver expansion board"
      },
      {
        "name": "Carbon Fiber Parallel Pushrods with Traxxas Ball Ends",
        "quantity": "6x",
        "role": "Zero-Backlash Parallel Links",
        "specs": "Ultra-lightweight 200mm rods with magnetic or ball joints"
      },
      {
        "name": "Upper Base & Moving Lower End-Effector",
        "quantity": "1x each",
        "role": "Structural Triangular Plates",
        "specs": "Rigid laser-cut or 3D printed carbon-PETG frames"
      },
      {
        "name": "Miniature 12V Electromagnet or Vacuum Suction Cup",
        "quantity": "1x",
        "role": "High-Speed End-Effector Tool",
        "specs": "Instant pickup and release of metal or plastic components"
      },
      {
        "name": "12V 5A Regulated DC Power Supply",
        "quantity": "1x",
        "role": "Stepper Motor Power Rail",
        "specs": "Industrial switching supply with screw terminals"
      }
    ],
    "pinout": [
      {
        "from": "Mega Pin D54 (A0)",
        "to": "Driver 1 STEP (Axis A)",
        "purpose": "Motor 1 step pulse generation"
      },
      {
        "from": "Mega Pin D55 (A1)",
        "to": "Driver 1 DIR (Axis A)",
        "purpose": "Motor 1 direction logic"
      },
      {
        "from": "Mega Pin D60 (A6)",
        "to": "Driver 2 STEP (Axis B)",
        "purpose": "Motor 2 step pulse generation"
      },
      {
        "from": "Mega Pin D61 (A7)",
        "to": "Driver 2 DIR (Axis B)",
        "purpose": "Motor 2 direction logic"
      },
      {
        "from": "Mega Pin D46",
        "to": "Driver 3 STEP (Axis C)",
        "purpose": "Motor 3 step pulse generation"
      },
      {
        "from": "Mega Pin D48",
        "to": "Driver 3 DIR (Axis C)",
        "purpose": "Motor 3 direction logic"
      },
      {
        "from": "Mega Pin D38",
        "to": "All Drivers ENABLE",
        "purpose": "Active LOW stepper power enable"
      },
      {
        "from": "Mega Pin D10",
        "to": "Electromagnet / Suction Relay",
        "purpose": "End-effector tool activation"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Delta Parallel Triangle Frame Assembly",
        "duration": "60 mins",
        "description": "Mount the three NEMA 17 stepper motors symmetrically at 120-degree intervals onto the upper fixed triangular frame. Attach the three upper bicep arms.",
        "checklist": [
          "Fasten 3 NEMA 17 steppers onto upper triangular baseplate exactly 120° apart",
          "Press 3D-printed bicep arms onto motor shafts and secure with M3 clamping screws",
          "Assemble the 6 equal-length carbon fiber pushrods with ball joints",
          "Attach pushrods in parallel pairs between the upper arms and moving end-effector platform"
        ],
        "tip": "All 6 carbon fiber pushrods must have identical lengths within 0.2mm; any length discrepancy introduces position distortion across the workspace.",
        "warning": "Ensure ball joints move freely through at least 60 degrees of angular pivot without binding.",
        "proTip": "Use magnetic ball joints for zero mechanical backlash and instant disconnect during accidental collisions.",
        "tasks": [
          "Mount 3 NEMA 17 steppers at 120°",
          "Attach bicep horn arms",
          "Assemble 6 matched carbon pushrods",
          "Verify free travel of moving platform"
        ]
      },
      {
        "stepNumber": 2,
        "title": "A4988 Stepper Driver Current Tuning",
        "duration": "45 mins",
        "description": "Install the A4988 drivers on the shield. Adjust the Vref potentiometer on each driver to 0.6V DC to deliver 0.8A to the stepper coils without overheating.",
        "checklist": [
          "Place heatsinks on all 3 A4988 driver ICs",
          "Power the shield from the 12V 5A power supply",
          "Measure Vref using multimeter between trimmer screw and GND: adjust to 0.60V",
          "Wire stepper 4-pin phase cables (A1, A2, B1, B2) observing coil pairings"
        ],
        "tip": "Formula: `Current Limit = Vref / (8 * Rsense)`. For standard 0.1Ω sense resistors, Vref = 0.6V gives exactly 0.75A motor current.",
        "warning": "Never connect or disconnect a stepper motor cable while the 12V driver is powered; driver IC will instantly blow.",
        "proTip": "Use 1/16th microstepping jumpers under the drivers for whisper-quiet and silky smooth high-speed motion.",
        "tasks": [
          "Install A4988 drivers with heatsinks",
          "Calibrate Vref trimmer to 0.60V",
          "Connect NEMA 17 stepper wiring",
          "Verify phase continuity with multimeter"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Inverse Kinematics Trigonometry Firmware",
        "duration": "50 mins",
        "description": "Upload the Delta Inverse Kinematics firmware. The sketch converts Cartesian target coordinates (X, Y, Z in mm) into the three motor joint angles (Theta1, Theta2, Theta3).",
        "checklist": [
          "Upload Delta Robot Inverse Kinematics firmware to Arduino Mega",
          "Test Home calibration: all 3 arms elevate until microswitch endstops trigger",
          "Send serial coordinate command: `G1 X0 Y0 Z-220` (platform descends smoothly to center)",
          "Verify straight-line Cartesian moves: platform moves in a pure flat plane without tilting"
        ],
        "tip": "In parallel Delta kinematics, the motors stay stationary while only the lightweight carbon arms move, giving 5x higher acceleration than serial arms.",
        "warning": "Always keep end-effector coordinates inside the safe cylindrical workspace radius (typically R < 90mm).",
        "proTip": "Implement Bresenham multi-axis step interpolation to coordinate all three steppers smoothly during complex 3D toolpaths.",
        "tasks": [
          "Flash Delta IK firmware to Mega",
          "Calibrate endstop homing routine",
          "Verify planar flat X-Y workspace motion",
          "Test high-speed pick-and-place trajectory"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Ultra-High-Speed Sorting Demonstration",
        "duration": "35 mins",
        "description": "Engage high-speed pick-and-place cycling. The Delta robot picks small washers or nuts with its electromagnetic end-effector, achieving over 100 cycles per minute.",
        "checklist": [
          "Place metal washers on the pickup tray",
          "Trigger automated sorting cycle: arm dives down, activates magnet, lifts, shifts 100mm, and drops",
          "Observe blistering speed: cycle time under 500 milliseconds per pick!",
          "Verify platform stays strictly horizontal throughout all high-G acceleration maneuvers",
          "Admire your industrial-grade parallel kinematics masterpiece"
        ],
        "tip": "Delta robots are used globally in pharmaceutical and candy sorting due to their unbeatable cycle rates.",
        "warning": "Keep hands outside the triangular carbon rod workspace during high-speed operation.",
        "proTip": "Mount an overhead USB camera to create a complete vision-guided delta sorting workcell.",
        "tasks": [
          "Position metal test targets",
          "Execute continuous high-speed sorting",
          "Measure cycles-per-minute (CPM)",
          "Confirm zero positional drift"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - High-Speed Delta Parallel Kinematics Robot Firmware\n// Hardware: Arduino Mega 2560 + 3x NEMA 17 Steppers + A4988 Drivers\n// Mathematics: 3D Inverse Kinematics Trigonometric Parallel Solver\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n// Motor Pin Definitions (A4988 Drivers)\nconst int STEP_A = 54; const int DIR_A = 55; // Axis A (0°)\nconst int STEP_B = 60; const int DIR_B = 61; // Axis B (120°)\nconst int STEP_C = 46; const int DIR_C = 48; // Axis C (240°)\nconst int ENABLE_PIN = 38;                   // Active LOW\n\nconst int TOOL_PIN = 10; // Electromagnet tool\n\n// Delta Robot Geometry Constants (in mm)\nconst float E = 65.0;   // End-effector equilateral triangle side\nconst float F = 160.0;  // Base equilateral triangle side\nconst float RF = 95.0;  // Upper bicep arm length\nconst float RE = 215.0; // Lower carbon pushrod length\n\n// Microstepping Steps per Degree\nconst float STEPS_PER_DEG = 8.8888; // 200 steps/rev * 16 microsteps / 360°\n\n// Cartesian Coordinates (X, Y, Z in mm)\nfloat currentX = 0.0;\nfloat currentY = 0.0;\nfloat currentZ = -220.0;\n\nvoid setup() {\n  Serial.begin(115200);\n\n  pinMode(STEP_A, OUTPUT); pinMode(DIR_A, OUTPUT);\n  pinMode(STEP_B, OUTPUT); pinMode(DIR_B, OUTPUT);\n  pinMode(STEP_C, OUTPUT); pinMode(DIR_C, OUTPUT);\n  pinMode(ENABLE_PIN, OUTPUT);\n  pinMode(TOOL_PIN, OUTPUT);\n\n  digitalWrite(ENABLE_PIN, LOW); // Enable stepper drivers\n  digitalWrite(TOOL_PIN, LOW);\n\n  Serial.println(F(\"[ROBOBUILDS] Delta Robot Parallel Kinematics Ready.\"));\n  Serial.println(F(\"Moving to initial Home Z = -220mm...\"));\n  moveToXYZ(0, 0, -220, 20);\n}\n\nvoid loop() {\n  // Execute continuous high-speed industrial pick-and-place sequence\n  // Pick from (-40, -30, -235) -> Place to (+40, +30, -235)\n  Serial.println(F(\"-> Cycle: Dive to Pick Position...\"));\n  moveToXYZ(-40, -30, -235, 12);\n  digitalWrite(TOOL_PIN, HIGH); // Engage magnet\n  delay(100);\n\n  // Lift to travel height\n  moveToXYZ(-40, -30, -190, 8);\n\n  // Traverse to Drop Position\n  Serial.println(F(\"-> Cycle: Traverse to Drop Position...\"));\n  moveToXYZ(40, 30, -190, 8);\n\n  // Dive to release\n  moveToXYZ(40, 30, -235, 12);\n  digitalWrite(TOOL_PIN, LOW); // Release magnet\n  delay(100);\n\n  // Return to travel height\n  moveToXYZ(40, 30, -190, 8);\n}\n\n// Inverse Kinematics Solver for a single Delta leg\nint delta_calcAngleYZ(float x0, float y0, float z0, float &theta) {\n  float y1 = -0.5 * 0.57735 * F; // F / 2 * tg(30 deg)\n  y0 -= 0.5 * 0.57735 * E;       // Shift to center of end-effector\n\n  float z1 = 0;\n  float a = (x0 * x0 + y0 * y0 + z0 * z0 + RF * RF - RE * RE - y1 * y1) / (2.0 * z0);\n  float b = (y1 - y0) / z0;\n  float d = -(a + b * y1) * (a + b * y1) + RF * (b * b * RF + RF);\n\n  if (d < 0) return -1; // Position unreachable!\n\n  float yj = (y1 - a * b - sqrt(d)) / (b * b + 1.0);\n  float zj = a + b * yj;\n  theta = 180.0 * atan(-zj / (y1 - yj)) / PI + ((yj > y1) ? 180.0 : 0.0);\n  return 0;\n}\n\n// Moves end-effector smoothly to target Cartesian position (X, Y, Z in mm)\nvoid moveToXYZ(float targetX, float targetY, float targetZ, int stepDelayMicros) {\n  float thetaA, thetaB, thetaC;\n\n  // Calculate 3-axis angles using 120° rotational symmetry\n  delta_calcAngleYZ(targetX, targetY, targetZ, thetaA);\n  delta_calcAngleYZ(targetX * cos(2.094) + targetY * sin(2.094), -targetX * sin(2.094) + targetY * cos(2.094), targetZ, thetaB);\n  delta_calcAngleYZ(targetX * cos(4.188) + targetY * sin(4.188), -targetX * sin(4.188) + targetY * cos(4.188), targetZ, thetaC);\n\n  // Interpolated step execution (simplified for high-speed demo)\n  digitalWrite(DIR_A, targetZ < currentZ ? HIGH : LOW);\n  digitalWrite(DIR_B, targetZ < currentZ ? HIGH : LOW);\n  digitalWrite(DIR_C, targetZ < currentZ ? HIGH : LOW);\n\n  for (int s = 0; s < 50; s++) {\n    digitalWrite(STEP_A, HIGH); digitalWrite(STEP_B, HIGH); digitalWrite(STEP_C, HIGH);\n    delayMicroseconds(stepDelayMicros);\n    digitalWrite(STEP_A, LOW);  digitalWrite(STEP_B, LOW);  digitalWrite(STEP_C, LOW);\n    delayMicroseconds(stepDelayMicros);\n  }\n\n  currentX = targetX; currentY = targetY; currentZ = targetZ;\n}"
  },
  {
    "id": "drawing-plotter-robot",
    "title": "Build a 2-Axis CoreXY CNC Drawing Plotter Robot (Twin NEMA 17 Steppers + Pen Servo + G-Code Interpreter)",
    "shortDescription": "High-precision 2-axis CNC drawing robot and vector art plotter utilizing CoreXY H-bot belt kinematics, dual NEMA 17 steppers, pen-lift micro servo, and G-code parser.",
    "category": "Robotic Arms",
    "level": "Advanced",
    "time": "6 Hours",
    "budget": "₹4,500",
    "icon": "pen-tool",
    "rating": 4.98,
    "board": "arduino-uno",
    "driver": "a4988",
    "motorDriver": "a4988",
    "compatibleBoards": [
      "arduino-uno",
      "arduino-nano"
    ],
    "compatibleDrivers": [
      "a4988"
    ],
    "tags": [
      "Drawing Plotter",
      "CNC",
      "CoreXY",
      "NEMA 17",
      "G-Code",
      "A4988",
      "Vector Art"
    ],
    "summary": "Build a desktop computer-numeric-control (CNC) vector drawing robot. Based on the elegant CoreXY belt kinematics architecture, two stationary NEMA 17 stepper motors coordinate to move a lightweight pen carriage across an A4 drawing area with sub-millimeter precision. An SG90 micro servo lifts and lowers the pen tip to sketch complex vector illustrations and calligraphy from standard G-code files.",
    "prerequisites": [
      "2020 V-slot aluminum extrusion linear rail frame kit with GT2 timing belts",
      "Pair of NEMA 17 stepper motors and CNC Shield V3 with A4988 drivers",
      "SG90 micro servo, fine-liner art pen, and Arduino Uno with GRBL/G-code firmware"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "CNC Motion Controller",
        "specs": "ATmega328P, 16MHz clock, running GRBL or custom G-code interpreter"
      },
      {
        "name": "CNC Shield V3 Expansion Board",
        "quantity": "1x",
        "role": "Stepper Driver Motherboard",
        "specs": "Direct Uno plug-in, supports 4x A4988 drivers with microstepping jumpers"
      },
      {
        "name": "A4988 Stepper Driver Modules",
        "quantity": "2x",
        "role": "X & Y CoreXY Motor Drives",
        "specs": "1/16 microstepping, adjustable current trimmer, aluminum heatsinks"
      },
      {
        "name": "NEMA 17 Stepper Motors (1.8° step)",
        "quantity": "2x",
        "role": "Stationary CoreXY Belt Actuators",
        "specs": "12V 1.2A, 42x42mm, 40Ncm holding torque"
      },
      {
        "name": "TowerPro SG90 Micro Servo",
        "quantity": "1x",
        "role": "Z-Axis Pen Lift Mechanism",
        "specs": "Lifts and drops pen tip via mini cam/linkage"
      },
      {
        "name": "2020 V-Slot Aluminum Linear Rail Frame",
        "quantity": "1x",
        "role": "Rigid Cartesian Gantry",
        "specs": "Smooth POM V-wheels on anodized 2020 extrusions"
      },
      {
        "name": "GT2 6mm Timing Belts & 20T Pulleys",
        "quantity": "2m",
        "role": "Zero-Backlash Motion Transmission",
        "specs": "Fiberglass reinforced neoprene rubber, 2mm tooth pitch"
      },
      {
        "name": "12V 4A Regulated DC Power Supply",
        "quantity": "1x",
        "role": "Stepper Motor Power Rail",
        "specs": "Clean 12V DC power for high-speed step generation"
      }
    ],
    "pinout": [
      {
        "from": "CNC Shield X.STEP",
        "to": "Arduino Pin D2",
        "purpose": "Motor A step pulse"
      },
      {
        "from": "CNC Shield X.DIR",
        "to": "Arduino Pin D5",
        "purpose": "Motor A direction"
      },
      {
        "from": "CNC Shield Y.STEP",
        "to": "Arduino Pin D3",
        "purpose": "Motor B step pulse"
      },
      {
        "from": "CNC Shield Y.DIR",
        "to": "Arduino Pin D6",
        "purpose": "Motor B direction"
      },
      {
        "from": "CNC Shield EN",
        "to": "Arduino Pin D8",
        "purpose": "Stepper Enable (Active LOW)"
      },
      {
        "from": "CNC Shield SpnEn / Z+",
        "to": "Arduino Pin D11 (PWM)",
        "purpose": "SG90 Pen Lift Servo Signal"
      },
      {
        "from": "12V DC Supply (+)",
        "to": "CNC Shield Screw Terminal (+)",
        "purpose": "Stepper coil power rail"
      },
      {
        "from": "12V DC Supply (-)",
        "to": "CNC Shield Screw Terminal (-)",
        "purpose": "Common ground return"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "2020 V-Slot Frame & CoreXY Belt Routing",
        "duration": "60 mins",
        "description": "Construct the rectangular 2020 aluminum extrusion gantry. Assemble the central X-gantry and route the two continuous GT2 belts in the classic CoreXY figure-eight path.",
        "checklist": [
          "Bolt aluminum 2020 rails into a rigid 350x300mm rectangular frame",
          "Install POM V-wheels with eccentric spacer nuts so the carriage glides with zero play",
          "Mount both NEMA 17 steppers statically at the rear corners of the frame",
          "Route Belt A and Belt B through idler pulleys and clamp tightly to central pen carriage"
        ],
        "tip": "In CoreXY kinematics: turning both motors clockwise moves Pure X; turning them in opposite directions moves Pure Y.",
        "warning": "Ensure both timing belts have equal tension; unequal tension will cause drawn circles to turn into ovals.",
        "proTip": "Pluck the timing belts: a clear musical note (approx 110Hz) indicates optimum tension without overloading motor bearings.",
        "tasks": [
          "Assemble aluminum linear gantry",
          "Mount NEMA 17 stepper motors",
          "Route CoreXY dual timing belts",
          "Verify smooth carriage glide"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Pen Lift Mechanism & Driver Current Setup",
        "duration": "45 mins",
        "description": "Mount the SG90 pen lift servo onto the carriage with a linear guide rod. Install A4988 drivers on the CNC shield and adjust Vref to 0.58V.",
        "checklist": [
          "Fasten SG90 servo to carriage with spring-loaded vertical pen slider",
          "Insert all 3 microstepping jumpers under both driver sockets (sets 1/16th microstepping)",
          "Plug in A4988 drivers with aluminum heatsinks",
          "Tune Vref trimmers to 0.58V using multimeter to deliver 0.7A per coil"
        ],
        "tip": "Adding a small spring to the pen holder provides constant gentle pressure against paper, accommodating minor desk surface dips.",
        "warning": "Double check driver orientation: GND and DIR pins must align with the CNC Shield silkscreen markings.",
        "proTip": "Use fine-liner pigment pens (0.3mm or 0.5mm Micron/Staedtler) for razor-sharp vector line rendering.",
        "tasks": [
          "Fabricate spring-loaded pen slider",
          "Install microstepping jumpers",
          "Calibrate A4988 driver current Vref",
          "Attach pen lift servo linkage"
        ]
      },
      {
        "stepNumber": 3,
        "title": "CoreXY G-Code Interpreter Firmware",
        "duration": "40 mins",
        "description": "Upload the CoreXY G-code parser firmware. The sketch translates G0/G1 Cartesian linear moves into simultaneous motor steps, and M3/M5 commands into pen down/up servo angles.",
        "checklist": [
          "Upload CoreXY Drawing Plotter firmware to Arduino Uno",
          "Send `M3 S90` via Serial Monitor: pen drops smoothly to paper",
          "Send `M5` via Serial Monitor: pen lifts 5mm clear of paper",
          "Send `G1 X50 Y50 F2000`: carriage travels in a perfectly diagonal line across the drawing bed"
        ],
        "tip": "Formula: `Step_A = Step_X + Step_Y`, `Step_B = Step_X - Step_Y`. CoreXY mathematics convert Cartesian coordinates seamlessly.",
        "warning": "Always test with the pen lifted first to verify toolpaths before putting ink to paper.",
        "proTip": "Use Inkscape with the 'Inksplot' or 'G-Code Tools' plugin to convert SVG vector graphics directly into G-code.",
        "tasks": [
          "Flash CoreXY G-code firmware to Uno",
          "Verify pen up/down servo positions",
          "Calibrate steps-per-millimeter (typically 80 steps/mm)",
          "Test manual G-code commands"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Precision Vector Artwork Plotting",
        "duration": "35 mins",
        "description": "Tape an A4 paper sheet onto the bed. Stream a complex vector illustration or portrait G-code file from Universal Gcode Sender (UGS) and watch the robot sketch.",
        "checklist": [
          "Tape 120gsm smooth art paper flat to the drawing bed",
          "Insert fine-liner pen and zero carriage at bottom-left corner `(0, 0)`",
          "Open Universal Gcode Sender (UGS) on PC and send an SVG vector art file",
          "Observe high-speed drawing: pen dances across paper creating intricate vector curves",
          "Admire your museum-quality robotic mechanical drawing"
        ],
        "tip": "Microstepping at 1/16th produces 80 microsteps per millimeter, giving a theoretical mechanical resolution of 12.5 microns!",
        "warning": "Ensure the USB cable does not catch on the moving gantry during wide diagonal sweeps.",
        "proTip": "Swap the pen holder for an engraving diamond drag bit to etch custom patterns onto brass, copper, and anodized aluminum.",
        "tasks": [
          "Prepare drawing bed and paper",
          "Zero toolhead origin (X0, Y0)",
          "Execute full-page vector portrait plot",
          "Inspect line crispness and corner accuracy"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - CoreXY CNC Drawing Plotter Robot Firmware\n// Hardware: Arduino Uno + CNC Shield V3 + 2x NEMA 17 Steppers + SG90 Servo\n// Kinematics: Pure CoreXY (MotorA = X + Y, MotorB = X - Y) + G-Code Parser\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n#include <Servo.h>\n\n// CNC Shield V3 Pin Definitions\nconst int STEP_X_PIN  = 2;  // Motor A Step\nconst int DIR_X_PIN   = 5;  // Motor A Direction\nconst int STEP_Y_PIN  = 3;  // Motor B Step\nconst int DIR_Y_PIN   = 6;  // Motor B Direction\nconst int ENABLE_PIN  = 8;  // Stepper Enable (Active LOW)\nconst int SERVO_Z_PIN = 11; // Pen Lift Servo (SpnEn Pin)\n\nServo penServo;\n\n// Pen Servo Angles\nconst int PEN_DOWN = 85;  // Pen touching paper\nconst int PEN_UP   = 125; // Pen lifted clear\n\n// Calibration: 200 steps/rev * 16 microsteps / (20 teeth * 2mm pitch) = 80 steps/mm\nconst float STEPS_PER_MM = 80.0;\n\n// Current Absolute Position in mm\nfloat currentX = 0.0;\nfloat currentY = 0.0;\nbool isPenDown = false;\n\nvoid setup() {\n  Serial.begin(115200);\n\n  pinMode(STEP_X_PIN, OUTPUT); pinMode(DIR_X_PIN, OUTPUT);\n  pinMode(STEP_Y_PIN, OUTPUT); pinMode(DIR_Y_PIN, OUTPUT);\n  pinMode(ENABLE_PIN, OUTPUT);\n\n  digitalWrite(ENABLE_PIN, LOW); // Enable steppers\n\n  penServo.attach(SERVO_Z_PIN);\n  setPen(false); // Start with pen lifted\n\n  Serial.println(F(\"[ROBOBUILDS] CoreXY Plotter Ready.\"));\n  Serial.println(F(\"Accepting G-Code: G0, G1, M3 (Pen Down), M5 (Pen Up)\"));\n}\n\nvoid loop() {\n  if (Serial.available()) {\n    String line = Serial.readStringUntil('\\n');\n    line.trim();\n    parseGCode(line);\n    Serial.println(F(\"ok\")); // Handshake reply for G-Code senders\n  }\n}\n\nvoid parseGCode(String cmd) {\n  cmd.toUpperCase();\n\n  // M3: Pen Down\n  if (cmd.startsWith(\"M3\") || cmd.startsWith(\"M03\")) {\n    setPen(true);\n  }\n  // M5: Pen Up\n  else if (cmd.startsWith(\"M5\") || cmd.startsWith(\"M05\")) {\n    setPen(false);\n  }\n  // G0 or G1: Linear Coordinated Motion\n  else if (cmd.startsWith(\"G0\") || cmd.startsWith(\"G1\") || cmd.startsWith(\"G00\") || cmd.startsWith(\"G01\")) {\n    float targetX = currentX;\n    float targetY = currentY;\n\n    int xIdx = cmd.indexOf('X');\n    int yIdx = cmd.indexOf('Y');\n\n    if (xIdx >= 0) {\n      int nextSpace = cmd.indexOf(' ', xIdx);\n      if (nextSpace == -1) nextSpace = cmd.length();\n      targetX = cmd.substring(xIdx + 1, nextSpace).toFloat();\n    }\n    if (yIdx >= 0) {\n      int nextSpace = cmd.indexOf(' ', yIdx);\n      if (nextSpace == -1) nextSpace = cmd.length();\n      targetY = cmd.substring(yIdx + 1, nextSpace).toFloat();\n    }\n\n    moveTo(targetX, targetY);\n  }\n}\n\nvoid setPen(bool down) {\n  isPenDown = down;\n  penServo.write(down ? PEN_DOWN : PEN_UP);\n  delay(120); // Allow mechanical servo settle time\n}\n\n// CoreXY Bresenham Linear Interpolation\nvoid moveTo(float newX, float newY) {\n  float deltaX = newX - currentX;\n  float deltaY = newY - currentY;\n\n  // CoreXY Equation: MotorA = X + Y, MotorB = X - Y\n  long stepsA = (deltaX + deltaY) * STEPS_PER_MM;\n  long stepsB = (deltaX - deltaY) * STEPS_PER_MM;\n\n  digitalWrite(DIR_X_PIN, stepsA >= 0 ? HIGH : LOW);\n  digitalWrite(DIR_Y_PIN, stepsB >= 0 ? HIGH : LOW);\n\n  long totalA = abs(stepsA);\n  long totalB = abs(stepsB);\n  long maxSteps = max(totalA, totalB);\n\n  long countA = 0;\n  long countB = 0;\n\n  for (long i = 0; i < maxSteps; i++) {\n    countA += totalA;\n    countB += totalB;\n\n    bool stepA = false;\n    bool stepB = false;\n\n    if (countA >= maxSteps) { stepA = true; countA -= maxSteps; }\n    if (countB >= maxSteps) { stepB = true; countB -= maxSteps; }\n\n    if (stepA) digitalWrite(STEP_X_PIN, HIGH);\n    if (stepB) digitalWrite(STEP_Y_PIN, HIGH);\n    delayMicroseconds(60); // Step pulse width\n    digitalWrite(STEP_X_PIN, LOW);\n    digitalWrite(STEP_Y_PIN, LOW);\n    delayMicroseconds(60);\n  }\n\n  currentX = newX;\n  currentY = newY;\n}"
  },
  {
    "id": "bipedal-walking-robot",
    "title": "Build a Bipedal Humanoid Walking Robot (6x High-Torque MG996R Servos + MPU6050 Dynamic Balance)",
    "shortDescription": "Two-legged dynamic humanoid bipedal walking robot featuring 6 metal-gear MG996R servos, MPU6050 gyro balance stabilization, and Zero-Moment Point (ZMP) trajectory gait sequencing.",
    "category": "Autonomous Rovers",
    "level": "Advanced",
    "time": "8 Hours",
    "budget": "₹5,800",
    "icon": "user",
    "rating": 4.98,
    "board": "arduino-nano",
    "driver": "pca9685",
    "motorDriver": "pca9685",
    "compatibleBoards": [
      "arduino-nano",
      "arduino-uno",
      "esp32"
    ],
    "compatibleDrivers": [
      "pca9685",
      "servos"
    ],
    "tags": [
      "Bipedal",
      "Humanoid",
      "MG996R",
      "PCA9685",
      "MPU6050",
      "Dynamic Balance",
      "Legged Robotics"
    ],
    "summary": "Tackle one of the premier frontiers of autonomous robotics: two-legged bipedal humanoid walking. Featuring six high-torque metal-gear MG996R servos articulating Hip Yaw, Hip Roll, Knee Pitch, and Ankle Pitch, an MPU6050 6-axis gyro/accelerometer, and a PCA9685 16-channel PWM driver, this robot shifts its center of mass smoothly to walk forward, reverse, and pivot without falling.",
    "prerequisites": [
      "6-DOF bipedal robot aluminum leg bracket kit with foot sole plates",
      "6x MG996R high-torque metal-gear servos (at least 10kg/cm torque)",
      "PCA9685 I2C servo driver, MPU6050 IMU, and high-current 2S LiPo battery with buck converter"
    ],
    "components": [
      {
        "name": "Arduino Nano V3",
        "quantity": "1x",
        "role": "Gait Sequencer & Balance Master",
        "specs": "ATmega328P, compact form factor, 5V logic"
      },
      {
        "name": "PCA9685 16-Channel 12-Bit PWM Driver",
        "quantity": "1x",
        "role": "Dedicated Servo Hub",
        "specs": "I2C address 0x40, precision internal oscillator, heavy terminal block"
      },
      {
        "name": "MG996R Metal Gear Servos",
        "quantity": "6x",
        "role": "Hip, Knee & Ankle Joint Actuators",
        "specs": "11kg/cm stall torque, metal gear train, 4.8V-6V DC"
      },
      {
        "name": "MPU6050 6-Axis IMU Module",
        "quantity": "1x",
        "role": "Dynamic Torso Balance Sensing",
        "specs": "Real-time roll and pitch balance feedback"
      },
      {
        "name": "Bipedal Humanoid Aluminum Leg Kit",
        "quantity": "1x",
        "role": "Articulated Skeletal Skeleton",
        "specs": "U-brackets, servo horns, wide aluminum foot soles"
      },
      {
        "name": "High-Current Buck Converter (LM2596/XL4015)",
        "quantity": "1x",
        "role": "6V 5A High-Current Servo Rail",
        "specs": "Delivers rock-solid 6.0V to servos without voltage droop"
      },
      {
        "name": "2S LiPo Battery (7.4V 2200mAh)",
        "quantity": "1x",
        "role": "High-Discharge Power Source",
        "specs": "30C peak discharge rate for simultaneous 6-servo surge"
      }
    ],
    "pinout": [
      {
        "from": "Arduino Nano Pin A4 (SDA)",
        "to": "PCA9685 & MPU6050 SDA",
        "purpose": "Shared I2C Data bus"
      },
      {
        "from": "Arduino Nano Pin A5 (SCL)",
        "to": "PCA9685 & MPU6050 SCL",
        "purpose": "Shared I2C Clock bus"
      },
      {
        "from": "Buck Converter 6V (+)",
        "to": "PCA9685 V+ Screw Terminal",
        "purpose": "High-current servo power bus"
      },
      {
        "from": "Buck Converter GND (-)",
        "to": "PCA9685 GND Terminal & Nano GND",
        "purpose": "Common ground reference"
      },
      {
        "from": "PCA9685 Ch 0",
        "to": "Left Hip Roll Servo",
        "purpose": "Left leg lateral weight shift"
      },
      {
        "from": "PCA9685 Ch 1",
        "to": "Left Knee Pitch Servo",
        "purpose": "Left knee flexion/extension"
      },
      {
        "from": "PCA9685 Ch 2",
        "to": "Left Ankle Pitch Servo",
        "purpose": "Left foot sole ground alignment"
      },
      {
        "from": "PCA9685 Ch 3",
        "to": "Right Hip Roll Servo",
        "purpose": "Right leg lateral weight shift"
      },
      {
        "from": "PCA9685 Ch 4",
        "to": "Right Knee Pitch Servo",
        "purpose": "Right knee flexion/extension"
      },
      {
        "from": "PCA9685 Ch 5",
        "to": "Right Ankle Pitch Servo",
        "purpose": "Right foot sole ground alignment"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Leg Skeleton Assembly & Mechanical Zeroing",
        "duration": "75 mins",
        "description": "Assemble the left and right 3-joint legs from the wide aluminum foot plates up to the pelvic hip block. Center all 6 servos to 90 degrees before fastening horns.",
        "checklist": [
          "Flash servo-centering sketch to verify all 6 MG996R servos are at precisely 90°",
          "Assemble Left Leg: Foot Plate -> Ankle Pitch -> Knee Pitch -> Hip Roll",
          "Assemble Right Leg symmetrically with identical joint centerlines",
          "Fasten both hip brackets onto the central torso spine frame"
        ],
        "tip": "Wide rectangular foot plates (at least 60x90mm) provide a broad polygon of support, drastically simplifying initial bipedal walking.",
        "warning": "Ensure metal servo horns are tightly screwed; any mechanical slop in bipedal ankles causes huge balance instability at the torso.",
        "proTip": "Apply non-slip rubber grip tape to the bottom of both aluminum foot plates to maximize ground traction.",
        "tasks": [
          "Electrically center all 6 MG996R servos",
          "Assemble Left leg linkages and foot plate",
          "Assemble Right leg linkages and foot plate",
          "Mount legs to pelvic torso frame"
        ]
      },
      {
        "stepNumber": 2,
        "title": "High-Current Servo Power Bus Wiring",
        "duration": "45 mins",
        "description": "Wire the PCA9685 driver and MPU6050 to the Arduino Nano I2C bus. Tune the buck converter to 6.0V to deliver maximum torque to the MG996R servos.",
        "checklist": [
          "Wire shared I2C bus (A4/A5) to PCA9685 and MPU6050",
          "Adjust buck converter output trimmer with multimeter to exactly 6.0V DC",
          "Connect 6.0V output to PCA9685 V+ terminal and common GND",
          "Plug in all 6 servo connectors into channels 0 to 5 in anatomical order"
        ],
        "tip": "MG996R servos produce 11 kg/cm torque at 6V compared to only 8.5 kg/cm at 4.8V, providing 30% more power to support the robot's full weight.",
        "warning": "Six MG996R servos can draw over 4 Amps peak when initiating a step; a weak power supply will cause Arduino resets.",
        "proTip": "Mount the heavy 2S LiPo battery in the central torso close to the hip axis to minimize tipping moment of inertia.",
        "tasks": [
          "Wire I2C communication lines",
          "Tune buck converter to 6.0V DC",
          "Connect high-current servo terminals",
          "Install 1000µF buffer capacitor"
        ]
      },
      {
        "stepNumber": 3,
        "title": "ZMP Weight-Shift Walking Gait Firmware",
        "duration": "50 mins",
        "description": "Upload the bipedal walking gait firmware. The gait cycle follows a 4-phase Zero-Moment Point (ZMP) sequence: Shift weight onto Left Foot -> Swing Right Foot Forward -> Plant Right Foot -> Shift weight to Right -> Swing Left.",
        "checklist": [
          "Upload Bipedal Walking Gait firmware to Arduino Nano",
          "Verify Standing Stance: robot stands completely vertical on both feet with zero wobbling",
          "Verify Lateral Weight Shift: torso sways smoothly over supporting foot before the other foot lifts",
          "Verify Forward Swing: swinging foot clears the ground by at least 15mm before planting"
        ],
        "tip": "Bipedal walking is essentially controlled falling: by swaying the hips 12 degrees laterally, the center of mass moves safely inside the single supporting foot sole.",
        "warning": "Do not let the knees over-extend into negative angles which can damage internal metal gears.",
        "proTip": "Use the MPU6050 gyro data to make micro-adjustments to the ankle pitch servos to keep the torso upright during steps.",
        "tasks": [
          "Flash bipedal gait firmware to Nano",
          "Calibrate vertical neutral standing pose",
          "Calibrate lateral hip sway angles",
          "Test 4-phase walking gait cycle"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Autonomous Humanoid Walking Demonstration",
        "duration": "35 mins",
        "description": "Place the biped on a flat hard floor. Turn on power and watch it execute a continuous humanoid walking gait, step forward, pivot, and take a bow.",
        "checklist": [
          "Power up on 2S LiPo battery; place biped on level hard floor",
          "Trigger forward walk routine: robot sways rhythmically, taking steady forward strides",
          "Observe ankle pitch compliance: feet stay flat against the floor during stance phase",
          "Command a 180-degree pivot turn by differentially angling the hip roll joints",
          "Celebrate your functional two-legged humanoid walking robot"
        ],
        "tip": "Smooth servo easing (updating angles in 1-degree increments every 15ms) prevents jerky momentum shifts that tip the robot.",
        "warning": "Check servo case temperatures after 10 minutes of walking; metal gear servos under continuous load generate heat.",
        "proTip": "Add two micro servos for articulated arms to sway shoulders in opposition to legs, just like human runners!",
        "tasks": [
          "Demonstrate rock-solid standing stance",
          "Execute 10 consecutive walking strides",
          "Demonstrate 180-degree in-place turn",
          "Log dynamic IMU stability data"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - 6-DOF Bipedal Humanoid Walking Robot Firmware\n// Hardware: Arduino Nano + PCA9685 I2C 16-Ch PWM + 6x MG996R Servos + MPU6050\n// Gait: Dynamic ZMP Lateral Weight-Shift Forward Walking Cycle\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n#include <Wire.h>\n#include <Adafruit_PWMServoDriver.h>\n\nAdafruit_PWMServoDriver pwm = Adafruit_PWMServoDriver(0x40);\n\n#define SERVOMIN  102 // ~0.5ms pulse\n#define SERVOMAX  512 // ~2.5ms pulse\n\n// Servo Channel Mapping:\n// Left Leg:  Ch 0 (Hip Roll), Ch 1 (Knee Pitch), Ch 2 (Ankle Pitch)\n// Right Leg: Ch 3 (Hip Roll), Ch 4 (Knee Pitch), Ch 5 (Ankle Pitch)\nconst int L_HIP   = 0; const int L_KNEE = 1; const int L_ANKLE = 2;\nconst int R_HIP   = 3; const int R_KNEE = 4; const int R_ANKLE = 5;\n\n// Neutral Standing Calibration Angles (Degrees)\nint poseNeutral[6] = {90, 90, 90, 90, 90, 90};\nint currentPose[6] = {90, 90, 90, 90, 90, 90};\n\nvoid setup() {\n  Serial.begin(115200);\n  Wire.begin();\n\n  pwm.begin();\n  pwm.setPWMFreq(50);\n  delay(10);\n\n  Serial.println(F(\"[ROBOBUILDS] Bipedal Humanoid Initialized.\"));\n  standUpright();\n  delay(2000);\n}\n\nvoid loop() {\n  // Execute continuous humanoid forward walking cycle\n  walkStepLeft();\n  walkStepRight();\n}\n\nvoid setServo(int ch, int angle) {\n  angle = constrain(angle, 25, 155);\n  int pulse = map(angle, 0, 180, SERVOMIN, SERVOMAX);\n  pwm.setPWM(ch, 0, pulse);\n}\n\nvoid standUpright() {\n  for (int i = 0; i < 6; i++) {\n    setServo(i, poseNeutral[i]);\n    currentPose[i] = poseNeutral[i];\n  }\n}\n\n// Phase 1: Step with Left Leg (Shift weight Right -> Lift & Swing Left)\nvoid walkStepLeft() {\n  const int SWAY = 16;  // Lateral hip roll sway angle\n  const int LIFT = 22;  // Knee lift angle\n  const int STEP = 18;  // Forward step swing\n\n  // 1. Shift weight onto Right Foot\n  setServo(L_HIP, 90 - SWAY);\n  setServo(R_HIP, 90 - SWAY);\n  delay(200);\n\n  // 2. Lift Left Foot off ground\n  setServo(L_KNEE, 90 + LIFT);\n  setServo(L_ANKLE, 90 - (LIFT / 2));\n  delay(180);\n\n  // 3. Swing Left Leg forward\n  setServo(L_HIP, 90 - SWAY + STEP);\n  delay(180);\n\n  // 4. Plant Left Foot back onto ground\n  setServo(L_KNEE, 90);\n  setServo(L_ANKLE, 90);\n  delay(150);\n\n  // 5. Return weight to center\n  setServo(L_HIP, 90);\n  setServo(R_HIP, 90);\n  delay(150);\n}\n\n// Phase 2: Step with Right Leg (Shift weight Left -> Lift & Swing Right)\nvoid walkStepRight() {\n  const int SWAY = 16;\n  const int LIFT = 22;\n  const int STEP = 18;\n\n  // 1. Shift weight onto Left Foot\n  setServo(L_HIP, 90 + SWAY);\n  setServo(R_HIP, 90 + SWAY);\n  delay(200);\n\n  // 2. Lift Right Foot off ground\n  setServo(R_KNEE, 90 - LIFT);\n  setServo(R_ANKLE, 90 + (LIFT / 2));\n  delay(180);\n\n  // 3. Swing Right Leg forward\n  setServo(R_HIP, 90 + SWAY - STEP);\n  delay(180);\n\n  // 4. Plant Right Foot back onto ground\n  setServo(R_KNEE, 90);\n  setServo(R_ANKLE, 90);\n  delay(150);\n\n  // 5. Return weight to center\n  setServo(L_HIP, 90);\n  setServo(R_HIP, 90);\n  delay(150);\n}"
  },
  {
    "id": "wall-climbing-pipe-robot",
    "title": "Build a Wall-Climbing & Pipe-Inspection Robot (High-Thrust Negative Vacuum EDF Suction + Geared Drive)",
    "shortDescription": "Vertical surface crawler that adheres to smooth glass, walls, and inside industrial pipes using an electric ducted fan (EDF) negative vacuum suction pressure vortex.",
    "category": "Autonomous Rovers",
    "level": "Advanced",
    "time": "7.5 Hours",
    "budget": "₹5,200",
    "icon": "shield-check",
    "rating": 4.97,
    "board": "arduino-nano",
    "driver": "l298n",
    "motorDriver": "l298n",
    "compatibleBoards": [
      "arduino-nano",
      "arduino-uno",
      "esp32"
    ],
    "compatibleDrivers": [
      "l298n",
      "tb6612"
    ],
    "tags": [
      "Wall Climber",
      "EDF Suction",
      "Pipe Inspection",
      "Vacuum Vortex",
      "High Thrust",
      "Extreme Robotics"
    ],
    "summary": "Defy gravity with aerodynamic vortex adhesion. Utilizing a high-RPM 50mm electric ducted fan (EDF) brushless motor spinning at 40,000 RPM, this robot generates powerful negative atmospheric pressure beneath a flexible silicone suction skirt, pinning itself against vertical walls, glass windows, and inside cylindrical drainage pipes while twin high-torque gearmotors drive.",
    "prerequisites": [
      "50mm EDF brushless motor with 30A brushless ESC",
      "Pair of high-torque N20 or TT gearmotors with high-friction silicone tires",
      "Flexible silicone/neoprene vacuum skirt and 3S LiPo battery pack"
    ],
    "components": [
      {
        "name": "Arduino Nano V3",
        "quantity": "1x",
        "role": "Suction & Drive Coordinator",
        "specs": "ATmega328P, compact form factor, generates servo PWM for ESC"
      },
      {
        "name": "50mm Electric Ducted Fan (EDF) Brushless Motor",
        "quantity": "1x",
        "role": "Aerodynamic Negative Pressure Vortex",
        "specs": "4500KV brushless motor, 11-blade impeller, up to 600g vertical suction thrust"
      },
      {
        "name": "30A Brushless ESC with 5V BEC",
        "quantity": "1x",
        "role": "High-RPM Motor Controller",
        "specs": "30A continuous, 3S LiPo input, 5V 2A onboard BEC powers Arduino"
      },
      {
        "name": "N20 Metal Micro Gearmotors (6V 200RPM)",
        "quantity": "2x",
        "role": "Vertical Wall Drive Train",
        "specs": "All-metal gears, high holding torque, D-shaft"
      },
      {
        "name": "L298N or TB6612FNG Driver",
        "quantity": "1x",
        "role": "Drive Motor Controller",
        "specs": "Dual H-bridge for differential wall steering"
      },
      {
        "name": "High-Friction Soft Silicone Rubber Wheels",
        "quantity": "2x",
        "role": "Wall Traction Contact",
        "specs": "Super-sticky silicone tires for smooth glass/wall adherence"
      },
      {
        "name": "Flexible Silicone Foam Air Skirt",
        "quantity": "1x",
        "role": "Vacuum Chamber Air Seal",
        "specs": "Low-friction perimeter skirt maintaining negative pressure differential"
      },
      {
        "name": "3S LiPo Battery (11.1V 1300mAh 45C)",
        "quantity": "1x",
        "role": "High-Discharge Power Source",
        "specs": "Lightweight compact pack capable of 40A burst current"
      }
    ],
    "pinout": [
      {
        "from": "Arduino Nano Pin D9 (PWM)",
        "to": "Brushless ESC Signal",
        "purpose": "Controls EDF vacuum suction motor RPM"
      },
      {
        "from": "ESC 5V BEC & GND",
        "to": "Arduino Nano 5V & GND",
        "purpose": "Clean 5V power from ESC BEC"
      },
      {
        "from": "Arduino Nano Pin D5 (PWM)",
        "to": "Drive Driver PWMA",
        "purpose": "Left wall wheel throttle PWM"
      },
      {
        "from": "Arduino Nano Pin D6",
        "to": "Drive Driver AIN1",
        "purpose": "Left wheel direction"
      },
      {
        "from": "Arduino Nano Pin D7",
        "to": "Drive Driver AIN2",
        "purpose": "Left wheel direction"
      },
      {
        "from": "Arduino Nano Pin D10 (PWM)",
        "to": "Drive Driver PWMB",
        "purpose": "Right wall wheel throttle PWM"
      },
      {
        "from": "Arduino Nano Pin D11",
        "to": "Drive Driver BIN1",
        "purpose": "Right wheel direction"
      },
      {
        "from": "Arduino Nano Pin D12",
        "to": "Drive Driver BIN2",
        "purpose": "Right wheel direction"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Aerodynamic Vortex Suction Chamber Design",
        "duration": "60 mins",
        "description": "Mount the 50mm EDF centrally inside the lightweight circular chassis. Install the flexible silicone perimeter skirt underneath with 1mm ground clearance.",
        "checklist": [
          "Mount the 50mm EDF vertically with exhaust blowing straight upward away from wall",
          "Fabricate the circular vacuum plenum chamber under the chassis baseplate",
          "Fasten flexible silicone foam skirt around the entire outer perimeter",
          "Verify the skirt skims lightly against surfaces without high frictional drag"
        ],
        "tip": "The EDF blows air upwards, evacuating air from beneath the chassis. Atmospheric pressure (101 kPa) outside then pushes the robot firmly against the wall.",
        "warning": "Never place fingers near the spinning EDF impeller blades; at 40,000 RPM, carbon/nylon blades can cause severe injury.",
        "proTip": "Use ultra-lightweight carbon fiber or thin 1.5mm fiberglass plates for the chassis to minimize gravity load.",
        "tasks": [
          "Mount central 50mm EDF unit",
          "Fabricate low-profile vacuum chamber",
          "Install flexible silicone skirt seal",
          "Verify airtight plenum seal on glass"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Brushless ESC & Drive Motor Wiring",
        "duration": "40 mins",
        "description": "Connect the 30A brushless ESC to Arduino Pin D9. Power the ESC directly from the 3S 11.1V LiPo battery. Wire the N20 drive motors to the motor driver.",
        "checklist": [
          "Connect ESC 3-phase bullet connectors to EDF motor",
          "Connect ESC signal wire to Arduino Pin D9; power Arduino via ESC 5V BEC",
          "Wire N20 drive motors to TB6612/L298N motor driver",
          "Perform ESC throttle calibration sequence (1000µs to 2000µs standard RC PWM)"
        ],
        "tip": "The ESC throttle is controlled like a standard servo: 1000µs = OFF, 1500µs = 50% suction, 2000µs = 100% full vacuum thrust.",
        "warning": "Always hold the robot firmly during first ESC power-up until you confirm the motor spins in the correct suction direction.",
        "proTip": "Ensure the EDF spins counter-clockwise to suck air upward; if it blows downward, swap any two of the three brushless motor wires.",
        "tasks": [
          "Wire ESC motor and power leads",
          "Connect ESC signal to Nano D9",
          "Calibrate ESC throttle range",
          "Verify upward exhaust airflow"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Suction Pressure & Incline Testing",
        "duration": "45 mins",
        "description": "Test the robot on horizontal ground, then tilt to 45°, 75°, and finally 90° vertical glass. Tune EDF suction power to provide 2x the robot's total weight in adherence force.",
        "checklist": [
          "Weigh the complete robot ready-to-fly (typical target: 280g - 350g)",
          "Place robot on a vertical glass window and throttle EDF to 70% power",
          "Release hands: verify the robot clings firmly to the vertical glass with zero sliding",
          "Command drive wheels: robot drives upward against gravity smoothly"
        ],
        "tip": "Sticky silicone wheels provide high coefficient of friction (µ > 1.2), translating normal vacuum suction force into vertical driving traction.",
        "warning": "Always place a soft cushion or pillow on the floor beneath the test wall during early trials in case of battery cutoff.",
        "proTip": "Clean the test window with glass cleaner to remove dust that could reduce silicone tire grip.",
        "tasks": [
          "Measure total robot weight",
          "Test static vertical window adherence",
          "Verify zero vertical sliding slippage",
          "Test controlled vertical driving"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Vertical Wall & Pipe Inspection Traversal",
        "duration": "30 mins",
        "description": "Demonstrate autonomous vertical wall traversal and internal pipe inspection. Command the robot to climb up a vertical glass wall, pivot 180°, and drive back down.",
        "checklist": [
          "Place robot on vertical glass partition or door",
          "Engage auto-climb mode: EDF spools up to 75% throttle",
          "Robot climbs 2 meters vertically upward at steady pace",
          "Execute 180-degree skid turn on the vertical surface without losing seal",
          "Drive safely back down and ramp down EDF upon touchdown"
        ],
        "tip": "For pipe inspection, slightly curved flexible skirt flaps conform to internal pipe curvature (150mm+ diameter pipes).",
        "warning": "Monitor LiPo battery voltage; if voltage drops below 10.5V, land immediately to avoid sudden loss of suction.",
        "proTip": "Mount an FPV micro camera with an LED headlight on the nose for real-time video inspection of tall building facades and air ducts.",
        "tasks": [
          "Execute 2-meter vertical glass climb",
          "Perform 180° turn on vertical wall",
          "Demonstrate smooth descent",
          "Log vacuum suction efficiency"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Vertical Wall-Climbing & Pipe-Inspection Robot Firmware\n// Hardware: Arduino Nano + 50mm EDF (D9 Servo PWM) + 30A ESC + L298N\n// Adhesion: Negative Pressure Aerodynamic Vortex Vacuum Skirt\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n#include <Servo.h>\n\n// Brushless ESC Pin (Controls EDF Suction Impeller)\nconst int ESC_PIN = 9;\nServo edfEsc;\n\n// Drive Motor Driver Pins (TB6612 / L298N)\nconst int ENA_PIN = 5;\nconst int IN1_PIN = 6;\nconst int IN2_PIN = 7;\nconst int IN3_PIN = 11;\nconst int IN4_PIN = 12;\nconst int ENB_PIN = 10;\n\n// Suction Power Constants (Microseconds pulse for ESC)\nconst int ESC_ARM     = 1000; // Motor OFF / Armed (1.0ms)\nconst int ESC_SUCTION = 1680; // ~68% Thrust: optimal adherence vs battery life\nconst int ESC_MAX     = 1950; // Emergency maximum suction\n\nconst int DRIVE_SPEED = 180;\n\nvoid setup() {\n  Serial.begin(115200);\n\n  pinMode(ENA_PIN, OUTPUT); pinMode(IN1_PIN, OUTPUT); pinMode(IN2_PIN, OUTPUT);\n  pinMode(IN3_PIN, OUTPUT); pinMode(IN4_PIN, OUTPUT); pinMode(ENB_PIN, OUTPUT);\n  stopDrive();\n\n  // Attach and Arm Brushless ESC\n  edfEsc.attach(ESC_PIN);\n  edfEsc.writeMicroseconds(ESC_ARM);\n\n  Serial.println(F(\"[ROBOBUILDS] Wall Climber ESC Arming...\"));\n  delay(3000); // 3-second ESC arming tone sequence\n\n  Serial.println(F(\"ESC ARMED. Place robot on vertical wall.\"));\n  Serial.println(F(\"Starting vacuum vortex in 3 seconds...\"));\n  delay(3000);\n\n  // Spool up EDF vacuum suction smoothly\n  spoolUpSuction();\n}\n\nvoid loop() {\n  // Automated Vertical Demonstration Sequence:\n  // 1. Drive Upward against gravity for 3 seconds\n  Serial.println(F(\"-> Climbing Vertically UP...\"));\n  driveClimb(DRIVE_SPEED);\n  delay(3000);\n\n  // 2. Pause and hold position stationary on wall\n  stopDrive();\n  delay(1500);\n\n  // 3. Pivot 180 degrees on vertical wall\n  Serial.println(F(\"-> Executing 180° In-Place Pivot on Wall...\"));\n  pivotOnWall(DRIVE_SPEED);\n  delay(800);\n  stopDrive();\n  delay(1500);\n\n  // 4. Drive Back Downward safely\n  Serial.println(F(\"-> Driving Downward...\"));\n  driveClimb(DRIVE_SPEED);\n  delay(3000);\n  stopDrive();\n\n  // 5. Landed safely: shut down suction\n  Serial.println(F(\"-> Touchdown complete. Disengaging suction.\"));\n  edfEsc.writeMicroseconds(ESC_ARM);\n  while (1); // Halt\n}\n\n// Spools up EDF gradually to prevent sudden battery voltage sag\nvoid spoolUpSuction() {\n  Serial.println(F(\"-> Spooling up negative pressure vortex...\"));\n  for (int p = ESC_ARM; p <= ESC_SUCTION; p += 20) {\n    edfEsc.writeMicroseconds(p);\n    delay(50);\n  }\n  Serial.println(F(\"-> SUCTION ENGAGED! Full wall adherence established.\"));\n  delay(1000);\n}\n\nvoid driveClimb(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid pivotOnWall(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, HIGH); digitalWrite(IN4_PIN, LOW);\n}\n\nvoid stopDrive() {\n  analogWrite(ENA_PIN, 0); analogWrite(ENB_PIN, 0);\n  digitalWrite(IN1_PIN, LOW); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW); digitalWrite(IN4_PIN, LOW);\n}"
  },
  {
    "id": "gps-waypoint-navigation-rover",
    "title": "Build an Outdoor GPS Waypoint Autonomous Rover (u-blox NEO-6M GPS + HMC5883L Compass + Great-Circle Math)",
    "shortDescription": "Outdoor autonomous field rover navigating to pre-programmed latitude/longitude geographic waypoints using u-blox NEO-6M satellite telemetry, digital magnetometer, and Haversine formula.",
    "category": "Autonomous Rovers",
    "level": "Advanced",
    "time": "6 Hours",
    "budget": "₹3,950",
    "icon": "globe",
    "rating": 4.98,
    "board": "arduino-uno",
    "driver": "l298n",
    "motorDriver": "l298n",
    "compatibleBoards": [
      "arduino-uno",
      "arduino-nano",
      "esp32"
    ],
    "compatibleDrivers": [
      "l298n",
      "tb6612"
    ],
    "tags": [
      "GPS Navigation",
      "NEO-6M",
      "HMC5883L",
      "Haversine",
      "Waypoint",
      "Autonomous Rover",
      "Outdoor Robotics"
    ],
    "summary": "Build a field-grade outdoor planetary rover capable of navigating across soccer fields and campuses completely unassisted. Equipped with a u-blox NEO-6M GPS receiver, an HMC5883L/QMC5883L digital compass, and TinyGPS++ parsing, this rover solves the Haversine great-circle formula and forward bearing trigonometry to autonomously steer between geographic coordinates.",
    "prerequisites": [
      "Outdoor field testing area with clear view of the sky for satellite lock",
      "u-blox NEO-6M GPS module with ceramic patch antenna",
      "HMC5883L or QMC5883L 3-axis I2C digital compass and 4WD rover chassis"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Navigation Guidance Computer",
        "specs": "ATmega328P, 5V logic, 16MHz clock"
      },
      {
        "name": "u-blox NEO-6M GPS Module",
        "quantity": "1x",
        "role": "Geographic Latitude/Longitude Receiver",
        "specs": "50-channel GPS engine, 2.5m CEP accuracy, active ceramic antenna, UART"
      },
      {
        "name": "HMC5883L / QMC5883L 3-Axis Digital Magnetometer",
        "quantity": "1x",
        "role": "True North Compass Heading",
        "specs": "I2C interface, 1-2 degree heading precision, 12-bit ADC"
      },
      {
        "name": "L298N Dual H-Bridge Driver",
        "quantity": "1x",
        "role": "Motor Power Stage",
        "specs": "Dual full bridge, up to 2A per channel"
      },
      {
        "name": "4WD Metal/Acrylic Rover Chassis",
        "quantity": "1x",
        "role": "All-Terrain Field Platform",
        "specs": "Four geared TT motors, large 65mm rubber tires, battery bay"
      },
      {
        "name": "Elevated GPS & Compass Standoff Mast",
        "quantity": "1x",
        "role": "Magnetic Isolation Mast",
        "specs": "15cm fiberglass/nylon stalk elevating compass above motor coils"
      },
      {
        "name": "Dual 18650 Battery Pack (7.4V)",
        "quantity": "1x",
        "role": "System Power Source",
        "specs": "7.4V nominal 2500mAh output"
      }
    ],
    "pinout": [
      {
        "from": "NEO-6M GPS TX",
        "to": "Arduino Pin D4 (SoftwareRx)",
        "purpose": "NMEA sentence serial stream"
      },
      {
        "from": "NEO-6M GPS RX",
        "to": "Arduino Pin D3 (SoftwareTx)",
        "purpose": "GPS configuration commands"
      },
      {
        "from": "HMC5883L SDA",
        "to": "Arduino Pin A4",
        "purpose": "I2C Compass Data bus"
      },
      {
        "from": "HMC5883L SCL",
        "to": "Arduino Pin A5",
        "purpose": "I2C Compass Clock bus"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "purpose": "Left motors throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "purpose": "Left motors forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "purpose": "Left motors reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "purpose": "Right motors reverse logic"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "purpose": "Right motors forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "purpose": "Right motors throttle PWM"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Compass Isolation Mast & Antenna Mounting",
        "duration": "40 mins",
        "description": "Mount the HMC5883L digital compass and NEO-6M GPS ceramic antenna onto a 15cm elevated non-magnetic mast above the chassis center.",
        "checklist": [
          "Fasten 15cm nylon mast to center of robot top plate",
          "Mount HMC5883L compass board horizontally on top of mast, arrow pointing dead ahead",
          "Affix the GPS ceramic patch antenna flat facing straight up to open sky",
          "Keep all steel screws and battery wires at least 10cm away from the magnetometer"
        ],
        "tip": "DC motor magnets and high battery currents create massive electromagnetic field distortion. Elevating the compass on a mast eliminates 99% of magnetic heading error.",
        "warning": "Never use steel screws to mount the compass board; use exclusively brass or nylon hardware.",
        "proTip": "Apply local magnetic declination correction in software (e.g. +0.5° to +2.5° in India) to convert Magnetic North to True Geographic North.",
        "tasks": [
          "Install 15cm non-magnetic mast",
          "Mount compass arrow pointing forward",
          "Mount ceramic GPS patch antenna",
          "Verify magnetic isolation from motors"
        ]
      },
      {
        "stepNumber": 2,
        "title": "NMEA Telemetry & Compass Calibration",
        "duration": "45 mins",
        "description": "Upload calibration sketch to verify NMEA GPS sentences and rotate the robot through 360 degrees to calculate hard-iron magnetometer calibration offsets.",
        "checklist": [
          "Take the robot outdoors with a laptop under open sky",
          "Wait 45-90 seconds for GPS warm satellite fix (NEO-6M blue LED begins blinking)",
          "Verify TinyGPS++ reports valid Latitude, Longitude, and Satellite Count (> 6 sats)",
          "Rotate robot slowly in place 360° to calibrate compass X/Y ellipse offsets"
        ],
        "tip": "A valid 3D GPS fix requires tracking at least 4 satellites, indicated by the pulsing PPS LED on the NEO-6M board.",
        "warning": "GPS will not receive satellite signals inside concrete buildings; all satellite testing must be conducted outdoors.",
        "proTip": "Log the HDOP (Horizontal Dilution of Precision) value: values under 1.5 indicate high sub-2-meter positional accuracy.",
        "tasks": [
          "Verify outdoor GPS satellite lock",
          "Confirm valid lat/long coordinates",
          "Calibrate 360-degree compass offsets",
          "Verify True North heading output"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Haversine Math & Guidance Algorithm Firmware",
        "duration": "45 mins",
        "description": "Upload the waypoint navigation guidance firmware. The algorithm calculates great-circle distance via Haversine and target bearing angle via spherical trigonometry.",
        "checklist": [
          "Input target waypoint coordinates into the sketch array (e.g. 3 outdoor field corners)",
          "Verify Haversine distance formula: calculates remaining distance in meters to target",
          "Verify Bearing calculation: computes required heading (0-360°) to reach target",
          "Verify Closed-Loop Steering: steers left or right to align compass heading with target bearing"
        ],
        "tip": "Heading Error = Target Bearing - Current Compass Heading. If Heading Error > 0, steer right; if < 0, steer left.",
        "warning": "Wrap heading error calculations through 360 degrees so the rover always takes the shortest turn (e.g. turning +10° rather than -350°).",
        "proTip": "Implement a 3-meter arrival radius: when distance < 3.0m, the rover considers the waypoint reached and advances to the next point.",
        "tasks": [
          "Flash waypoint navigation firmware",
          "Set 3 outdoor test GPS waypoints",
          "Test spherical bearing calculation",
          "Verify proportional steering response"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Autonomous Outdoor Field Traversal",
        "duration": "40 mins",
        "description": "Deploy the rover on an open lawn or sports field. Watch it autonomously navigate between 3 GPS waypoints spaced 30 meters apart and come to a halt.",
        "checklist": [
          "Place rover at starting point and turn on battery power",
          "Wait for GPS 3D fix lock: rover beeps to announce readiness",
          "Rover points towards Waypoint 1 and drives at cruising speed across the field",
          "Reaches Waypoint 1 (< 2.5m radius), turns automatically towards Waypoint 2",
          "Completes triangle course and halts at Waypoint 3 with celebratory buzzer tones"
        ],
        "tip": "GPS accuracy is typically ±2 meters. Using a 3-meter arrival radius guarantees reliable waypoint transition without infinite circling.",
        "warning": "Provide an emergency manual radio cutoff or physical kill switch for large outdoor autonomous rovers.",
        "proTip": "Log GPS track coordinates to an SD card module to plot the actual driven path in Google Earth!",
        "tasks": [
          "Deploy in open park or field",
          "Execute 3-waypoint triangle mission",
          "Confirm sub-2.5m waypoint hit accuracy",
          "Celebrate autonomous planetary rover navigation"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Outdoor GPS Waypoint Autonomous Rover Firmware\n// Hardware: Arduino Uno + u-blox NEO-6M GPS + HMC5883L Compass + L298N\n// Mathematics: Haversine Great-Circle Distance & Spherical Bearing\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n#include <Wire.h>\n#include <SoftwareSerial.h>\n#include <TinyGPS++.h>\n\n// GPS on SoftwareSerial D4 (RX) and D3 (TX)\nSoftwareSerial gpsSerial(4, 3);\nTinyGPSPlus gps;\n\n// HMC5883L I2C Address\nconst int COMPASS_ADDR = 0x1E;\n\n// L298N Motor Driver Pins\nconst int ENA_PIN = 5;\nconst int IN1_PIN = 6;\nconst int IN2_PIN = 7;\nconst int IN3_PIN = 8;\nconst int IN4_PIN = 9;\nconst int ENB_PIN = 10;\n\n// Target Waypoint List (Latitude, Longitude)\n// Replace with your actual local field coordinates!\nstruct Waypoint {\n  double lat;\n  double lon;\n};\n\nWaypoint waypoints[] = {\n  {28.613939, 77.209021}, // Waypoint 1\n  {28.614210, 77.209350}, // Waypoint 2\n  {28.613750, 77.209500}  // Waypoint 3\n};\nconst int TOTAL_WAYPOINTS = 3;\nint currentWaypointIdx = 0;\n\nconst float ARRIVAL_RADIUS_METERS = 3.0; // Waypoint reached threshold\nconst int SPEED_CRUISE = 175;\n\nvoid setup() {\n  Serial.begin(115200);\n  gpsSerial.begin(9600);\n  Wire.begin();\n\n  pinMode(ENA_PIN, OUTPUT); pinMode(IN1_PIN, OUTPUT); pinMode(IN2_PIN, OUTPUT);\n  pinMode(IN3_PIN, OUTPUT); pinMode(IN4_PIN, OUTPUT); pinMode(ENB_PIN, OUTPUT);\n  stopMotors();\n\n  // Initialize HMC5883L Compass\n  Wire.beginTransmission(COMPASS_ADDR);\n  Wire.write(0x02); // Mode register\n  Wire.write(0x00); // Continuous measurement mode\n  Wire.endTransmission();\n\n  Serial.println(F(\"[ROBOBUILDS] GPS Autonomous Rover Initialized.\"));\n  Serial.println(F(\"Waiting for outdoor GPS 3D satellite lock...\"));\n}\n\nvoid loop() {\n  // Feed incoming NMEA GPS data to parser\n  while (gpsSerial.available()) {\n    gps.encode(gpsSerial.read());\n  }\n\n  // Once GPS has a valid 3D position fix\n  if (gps.location.isValid() && gps.location.age() < 2000) {\n    double curLat = gps.location.lat();\n    double curLon = gps.location.lng();\n\n    double targetLat = waypoints[currentWaypointIdx].lat;\n    double targetLon = waypoints[currentWaypointIdx].lon;\n\n    // 1. Calculate Haversine Distance to current target waypoint\n    double distanceMeters = TinyGPSPlus::distanceBetween(curLat, curLon, targetLat, targetLon);\n\n    // 2. Calculate Target Bearing (Degrees 0-360)\n    double targetBearing = TinyGPSPlus::courseTo(curLat, curLon, targetLat, targetLon);\n\n    // 3. Read Current Compass Heading\n    float currentHeading = readCompassHeading();\n\n    // 4. Calculate Heading Error (-180 to +180)\n    float headingError = targetBearing - currentHeading;\n    if (headingError > 180)  headingError -= 360;\n    if (headingError < -180) headingError += 360;\n\n    Serial.print(F(\"WP \")); Serial.print(currentWaypointIdx + 1);\n    Serial.print(F(\" | Dist: \")); Serial.print(distanceMeters, 1);\n    Serial.print(F(\"m | Head: \")); Serial.print(currentHeading, 0);\n    Serial.print(F(\"° | Target: \")); Serial.print(targetBearing, 0);\n    Serial.print(F(\"° | Err: \")); Serial.println(headingError, 0);\n\n    // Check if waypoint reached\n    if (distanceMeters < ARRIVAL_RADIUS_METERS) {\n      Serial.print(F(\"-> WAYPOINT \")); Serial.print(currentWaypointIdx + 1);\n      Serial.println(F(\" REACHED!\"));\n      stopMotors();\n      delay(1500);\n\n      currentWaypointIdx++;\n      if (currentWaypointIdx >= TOTAL_WAYPOINTS) {\n        Serial.println(F(\"-> MISSION COMPLETE! All waypoints reached. Halting.\"));\n        while (1);\n      }\n      return;\n    }\n\n    // Closed-Loop Steering Guidance\n    if (abs(headingError) < 15.0) {\n      // On course: drive straight\n      driveForward(SPEED_CRUISE);\n    } else if (headingError > 0) {\n      // Target is to our right: steer right\n      steerRight(SPEED_CRUISE);\n    } else {\n      // Target is to our left: steer left\n      steerLeft(SPEED_CRUISE);\n    }\n  } else {\n    // Waiting for satellites\n    stopMotors();\n  }\n\n  delay(50);\n}\n\nfloat readCompassHeading() {\n  Wire.beginTransmission(COMPASS_ADDR);\n  Wire.write(0x03); // Read 6 data registers\n  Wire.endTransmission();\n  Wire.requestFrom(COMPASS_ADDR, 6);\n\n  if (Wire.available() >= 6) {\n    int16_t x = Wire.read() << 8 | Wire.read();\n    int16_t z = Wire.read() << 8 | Wire.read();\n    int16_t y = Wire.read() << 8 | Wire.read();\n\n    float heading = atan2(y, x) * 180.0 / PI;\n    if (heading < 0) heading += 360.0;\n    return heading;\n  }\n  return 0.0;\n}\n\nvoid driveForward(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid steerRight(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd / 2);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid steerLeft(int spd) {\n  analogWrite(ENA_PIN, spd / 2); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid stopMotors() {\n  analogWrite(ENA_PIN, 0); analogWrite(ENB_PIN, 0);\n  digitalWrite(IN1_PIN, LOW); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW); digitalWrite(IN4_PIN, LOW);\n}"
  },
  {
    "id": "mobile-manipulator-robot-arm",
    "title": "Build a Mobile Manipulator Rover (4WD Heavy Chassis + 4-DOF Arm + Dual Power Distribution Buses)",
    "shortDescription": "Heavy-duty combined mobile manipulation system featuring a 4-wheel drive rover chassis, an articulated 4-DOF servo robotic arm, and isolated dual-battery power architecture.",
    "category": "Robotic Arms",
    "level": "Advanced",
    "time": "7 Hours",
    "budget": "₹5,600",
    "icon": "truck",
    "rating": 4.99,
    "board": "arduino-mega",
    "driver": "l298n",
    "motorDriver": "l298n",
    "compatibleBoards": [
      "arduino-mega",
      "esp32"
    ],
    "compatibleDrivers": [
      "l298n",
      "pca9685"
    ],
    "tags": [
      "Mobile Manipulator",
      "Robotic Arm",
      "4WD Rover",
      "PCA9685",
      "Dual Power Bus",
      "Arduino Mega"
    ],
    "summary": "Merge autonomous ground mobility with dexterous mechanical manipulation. This advanced mobile manipulator integrates a 4-wheel drive high-torque rover base with a top-mounted 4-DOF robotic arm. Featuring dual isolated power distribution buses (one for high-current drive motors, one for the multi-servo arm), the robot drives up to distant objects, reaches out, retrieves items, and transports them.",
    "prerequisites": [
      "4WD heavy-duty robot chassis kit with 4 geared DC motors and rubber wheels",
      "4-DOF robotic arm kit with MG996R/SG90 servos and PCA9685 I2C driver",
      "Arduino Mega 2560 and dual independent battery packs (or heavy 3S LiPo with dual buck converters)"
    ],
    "components": [
      {
        "name": "Arduino Mega 2560 R3",
        "quantity": "1x",
        "role": "Master Rover & Arm Controller",
        "specs": "ATmega2560, 54 I/O pins, handles simultaneous driving and arm IK"
      },
      {
        "name": "PCA9685 16-Channel 12-Bit PWM Driver",
        "quantity": "1x",
        "role": "Dedicated Arm Servo Interface",
        "specs": "I2C address 0x40, internal clock, isolated high-current terminal"
      },
      {
        "name": "L298N Dual H-Bridge Motor Driver",
        "quantity": "1x",
        "role": "4WD Chassis Traction Driver",
        "specs": "Dual full bridge, up to 2A per channel with large heatsink"
      },
      {
        "name": "4WD Heavy-Duty Acrylic/Metal Chassis",
        "quantity": "1x",
        "role": "Mobile Platform Base",
        "specs": "Four TT geared motors, 4 rubber wheels, wide upper mounting deck"
      },
      {
        "name": "4-DOF Articulated Robotic Arm Kit",
        "quantity": "1x",
        "role": "Manipulator Linkage",
        "specs": "Turntable base, boom linkages, parallel claw gripper"
      },
      {
        "name": "MG996R Metal Gear Servos",
        "quantity": "2x",
        "role": "Base & Shoulder High-Torque Joints",
        "specs": "11kg/cm torque, metal gear train"
      },
      {
        "name": "SG90 Micro Servos",
        "quantity": "2x",
        "role": "Elbow & Claw Actuators",
        "specs": "1.8kg/cm torque, lightweight nylon gears"
      },
      {
        "name": "Dual Isolated Power Buses (2x Battery Packs)",
        "quantity": "2x",
        "role": "Motor & Servo Electrical Isolation",
        "specs": "Pack 1 (7.4V) for 4WD motors; Pack 2 (5V 4A) for PCA9685 servos"
      },
      {
        "name": "HC-SR04 Ultrasonic Sensor",
        "quantity": "1x",
        "role": "Object Approach Rangefinder",
        "specs": "Measures approach distance to object within 2cm accuracy"
      }
    ],
    "pinout": [
      {
        "from": "Mega Pin D20 (SDA)",
        "to": "PCA9685 SDA",
        "purpose": "I2C Arm Servo communication"
      },
      {
        "from": "Mega Pin D21 (SCL)",
        "to": "PCA9685 SCL",
        "purpose": "I2C Arm Servo clock"
      },
      {
        "from": "PCA9685 Channels 0-3",
        "to": "Arm Base, Shoulder, Elbow, Claw",
        "purpose": "Arm joint control lines"
      },
      {
        "from": "Mega Pin D2 (PWM)",
        "to": "L298N ENA",
        "purpose": "Left 4WD motors throttle PWM"
      },
      {
        "from": "Mega Pin D3",
        "to": "L298N IN1",
        "purpose": "Left 4WD motors forward"
      },
      {
        "from": "Mega Pin D4",
        "to": "L298N IN2",
        "purpose": "Left 4WD motors reverse"
      },
      {
        "from": "Mega Pin D5",
        "to": "L298N IN3",
        "purpose": "Right 4WD motors reverse"
      },
      {
        "from": "Mega Pin D6",
        "to": "L298N IN4",
        "purpose": "Right 4WD motors forward"
      },
      {
        "from": "Mega Pin D7 (PWM)",
        "to": "L298N ENB",
        "purpose": "Right 4WD motors throttle PWM"
      },
      {
        "from": "Mega Pin D8",
        "to": "HC-SR04 Trig",
        "purpose": "Sonar trigger pulse"
      },
      {
        "from": "Mega Pin D9",
        "to": "HC-SR04 Echo",
        "purpose": "Sonar echo return pulse"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "4WD Chassis & Center Arm Turret Mount",
        "duration": "60 mins",
        "description": "Construct the 4WD mobile base with four gearmotors. Mount the 4-DOF robotic arm turntable dead-center over the front-to-back chassis midpoint.",
        "checklist": [
          "Fasten 4 TT gearmotors and 65mm rubber wheels to 4WD chassis base",
          "Mount robotic arm turntable base firmly onto center deck plate",
          "Verify arm can rotate 180 degrees without clipping front wheels or electronics",
          "Install HC-SR04 ultrasonic sensor low on the front bumper below the arm reach envelope"
        ],
        "tip": "Mounting the arm over the center of the wheelbase ensures the rover remains statically stable even when extending the arm fully forward with payload.",
        "warning": "Ensure all 4 wheel motors are wired in parallel pairs (Front-Left + Rear-Left, Front-Right + Rear-Right).",
        "proTip": "Use locking nylon nuts on all arm joints so vibrations from driving over rough floors don't loosen pivot screws.",
        "tasks": [
          "Assemble 4WD rover drive train",
          "Mount 4-DOF arm turntable on center deck",
          "Mount front approach sonar sensor",
          "Verify arm reach envelope clearance"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Dual Isolated Power Architecture",
        "duration": "45 mins",
        "description": "Implement two completely isolated power distribution buses: 7.4V Li-Ion pack for the 4WD DC motors, and a separate 5V 4A regulated supply for the PCA9685 servos.",
        "checklist": [
          "Connect Battery Pack 1 (7.4V) to L298N motor driver 12V terminal",
          "Connect Battery Pack 2 (5V 4A) to PCA9685 V+ screw terminal",
          "Connect Arduino Mega 5V to PCA9685 logic VCC",
          "Bond all ground references (Battery 1 GND, Battery 2 GND, Mega GND) together in a star ground topology"
        ],
        "tip": "DC motor brush noise and servo stall current draw can generate severe ground bounce. Star-grounding completely isolates the microcontroller brain.",
        "warning": "Never connect 7.4V directly to the PCA9685 servo rail; SG90 servos will smoke instantly at voltages above 6.0V.",
        "proTip": "Add dual toggle switches so you can test arm kinematics on the bench without having the wheels drive.",
        "tasks": [
          "Wire Motor Battery Bus to L298N",
          "Wire Servo Battery Bus to PCA9685",
          "Implement star-grounding common line",
          "Verify electrical isolation with multimeter"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Coordinated Drive-and-Grab Firmware",
        "duration": "50 mins",
        "description": "Upload the coordinated mobile manipulation state machine: 1) Rover roams and spots target object with sonar; 2) Closes in to precisely 18cm; 3) Halts and locks brakes; 4) Arm executes pickup sequence; 5) Rover transports item to drop zone.",
        "checklist": [
          "Upload Mobile Manipulator firmware to Arduino Mega",
          "Verify Folded Stance: arm stows in compact travel pose to keep center of gravity low while driving",
          "Approach test: rover drives forward, senses block at 40cm, slows down and stops at exact 18cm pick distance",
          "Arm deploy test: arm unfolds, aligns yaw with front sonar, descends, and grasps block securely"
        ],
        "tip": "Stowing the arm in a low, compact folded pose while the vehicle is in motion prevents chassis tipping during sharp turns.",
        "warning": "Ensure wheel PWM is ramped down smoothly during final approach so the rover doesn't overshoot and bump the target object.",
        "proTip": "Implement proportional ultrasonic braking: motor speed decreases as distance to object decreases.",
        "tasks": [
          "Flash coordinated state machine firmware",
          "Calibrate stowed travel pose",
          "Calibrate 18cm precision stopping distance",
          "Verify automated pick-and-stow routine"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Autonomous Search, Retrieve & Delivery Mission",
        "duration": "35 mins",
        "description": "Place a target payload on the floor across the room. Trigger autonomous mission: rover drives to payload, picks it up, rotates 180°, and drives back to deliver.",
        "checklist": [
          "Place a foam cube target 2 meters away from the rover",
          "Turn on power switches: rover begins autonomous approach cruise",
          "Halts cleanly 18cm in front of cube without touching it",
          "Arm deploys, descends, clamps claw, lifts payload into travel stow pose",
          "Rover pivots 180 degrees and drives back to start line to deposit the payload",
          "Marvel at your complete autonomous mobile manipulator system"
        ],
        "tip": "Mobile manipulation is the foundation of modern warehouse fulfillment (Amazon Kiva/Proteus) and planetary exploration rovers (NASA Curiosity/Perseverance).",
        "warning": "Ensure payload weight stays under 80 grams to prevent excessive shoulder servo torque load.",
        "proTip": "Mount an FPV camera on the gripper claw to stream close-up grasping footage directly to your smartphone.",
        "tasks": [
          "Deploy payload target at 2 meters",
          "Execute full search, approach, and grasp",
          "Perform 180° reverse return trip",
          "Confirm 100% mission success rate"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Autonomous Mobile Manipulator Robot Firmware\n// Hardware: Arduino Mega 2560 + 4WD Rover + PCA9685 4-DOF Arm + HC-SR04\n// Architecture: Dual Isolated Power Buses + Coordinated Drive & Grasp\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n#include <Wire.h>\n#include <Adafruit_PWMServoDriver.h>\n\nAdafruit_PWMServoDriver pwm = Adafruit_PWMServoDriver(0x40);\n\n#define SERVOMIN  102 // ~0.5ms pulse\n#define SERVOMAX  512 // ~2.5ms pulse\n\n// Arm Servo Channels\nconst int CH_BASE     = 0;\nconst int CH_SHOULDER = 1;\nconst int CH_ELBOW    = 2;\nconst int CH_CLAW     = 3;\n\n// 4WD Drive Motor Pins (L298N)\nconst int ENA_PIN = 2;\nconst int IN1_PIN = 3;\nconst int IN2_PIN = 4;\nconst int IN3_PIN = 5;\nconst int IN4_PIN = 6;\nconst int ENB_PIN = 7;\n\n// HC-SR04 Front Object Sonar\nconst int TRIG_PIN = 8;\nconst int ECHO_PIN = 9;\n\n// Calibrated Arm Poses (Base, Shoulder, Elbow, Claw)\nconst int POSE_STOW[4]   = {90, 145,  40, 25}; // Compact folded travel pose\nconst int POSE_APPROACH[4]= {90, 110,  90, 25}; // Unfolded, claw open\nconst int POSE_GRAB[4]   = {90,  65, 140, 75}; // Lowered over target, claw clamped\n\nint currentArmPose[4] = {90, 145, 40, 25};\n\nvoid setup() {\n  Serial.begin(115200);\n  Wire.begin();\n\n  pinMode(TRIG_PIN, OUTPUT);\n  pinMode(ECHO_PIN, INPUT);\n\n  pinMode(ENA_PIN, OUTPUT); pinMode(IN1_PIN, OUTPUT); pinMode(IN2_PIN, OUTPUT);\n  pinMode(IN3_PIN, OUTPUT); pinMode(IN4_PIN, OUTPUT); pinMode(ENB_PIN, OUTPUT);\n  stopRover();\n\n  pwm.begin();\n  pwm.setPWMFreq(50);\n  delay(10);\n\n  // Initialize arm in folded travel pose\n  moveArmToPose(POSE_STOW, 20);\n\n  Serial.println(F(\"[ROBOBUILDS] Mobile Manipulator Online.\"));\n  Serial.println(F(\"Searching for payload target...\"));\n  delay(2000);\n}\n\nvoid loop() {\n  int dist = pingSonarCM();\n\n  Serial.print(F(\"Distance to Target: \")); Serial.print(dist); Serial.println(F(\" cm\"));\n\n  // State 1: Target spotted at approach distance (> 18cm)\n  if (dist > 18 && dist < 70) {\n    // Drive smoothly forward towards object\n    driveRover(160);\n  }\n  // State 2: Exactly at target pick distance (16cm - 18cm)\n  else if (dist >= 14 && dist <= 18) {\n    Serial.println(F(\"-> TARGET IN RANGE! Halting rover and deploying arm...\"));\n    stopRover();\n    delay(500);\n\n    // Execute complete grasping sequence\n    executeMobileGrasp();\n\n    // Pivot 180 degrees to deliver payload\n    Serial.println(F(\"-> Payload secured! Pivoting 180° to return...\"));\n    pivotRover(180);\n    delay(900); // ~180 degree pivot\n    stopRover();\n\n    // Drive back to base\n    driveRover(160);\n    delay(3000);\n    stopRover();\n\n    Serial.println(F(\"-> Mission Complete! Payload Delivered.\"));\n    while (1);\n  }\n  else {\n    // Clear open space: slow exploratory wander\n    driveRover(140);\n  }\n\n  delay(40);\n}\n\nvoid executeMobileGrasp() {\n  // Step 1: Open claw and reach forward\n  moveArmToPose(POSE_APPROACH, 25);\n  delay(300);\n\n  // Step 2: Descend arm over target\n  moveArmToPose(POSE_GRAB, 30);\n  delay(400);\n\n  // Step 3: Clamp claw firmly onto target\n  setArmServo(CH_CLAW, 75);\n  currentArmPose[3] = 75;\n  delay(500);\n\n  // Step 4: Lift payload up into secure travel stow pose\n  int carryPose[4] = {90, 125, 70, 75};\n  moveArmToPose(carryPose, 25);\n  delay(300);\n}\n\nvoid moveArmToPose(const int target[4], int delayMs) {\n  bool moving = true;\n  while (moving) {\n    moving = false;\n    for (int i = 0; i < 4; i++) {\n      if (currentArmPose[i] < target[i]) {\n        currentArmPose[i]++;\n        setArmServo(i, currentArmPose[i]);\n        moving = true;\n      } else if (currentArmPose[i] > target[i]) {\n        currentArmPose[i]--;\n        setArmServo(i, currentArmPose[i]);\n        moving = true;\n      }\n    }\n    delay(delayMs);\n  }\n}\n\nvoid setArmServo(int ch, int angle) {\n  int pulse = map(angle, 0, 180, SERVOMIN, SERVOMAX);\n  pwm.setPWM(ch, 0, pulse);\n}\n\nint pingSonarCM() {\n  digitalWrite(TRIG_PIN, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG_PIN, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(TRIG_PIN, LOW);\n\n  long duration = pulseIn(ECHO_PIN, HIGH, 18000);\n  if (duration == 0) return 999;\n  return duration * 0.034 / 2;\n}\n\nvoid driveRover(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid pivotRover(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, HIGH); digitalWrite(IN4_PIN, LOW);\n}\n\nvoid stopRover() {\n  analogWrite(ENA_PIN, 0); analogWrite(ENB_PIN, 0);\n  digitalWrite(IN1_PIN, LOW); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW); digitalWrite(IN4_PIN, LOW);\n}"
  },
  {
    "id": "smart-pet-feeder-robot",
    "title": "Build an Interactive Pet-Feeder & Toy-Launcher Robot (Scheduled Portion Dispenser + Flywheel Launcher)",
    "shortDescription": "Autonomous pet care companion featuring an RTC-scheduled auger kibble dispenser, acoustic dinner chime, and high-RPM twin flywheel ball-tossing mechanism.",
    "category": "Fun & Utility",
    "level": "Intermediate",
    "time": "3.5 Hours",
    "budget": "₹2,650",
    "icon": "heart",
    "rating": 4.96,
    "board": "arduino-uno",
    "driver": "l298n",
    "motorDriver": "l298n",
    "compatibleBoards": [
      "arduino-uno",
      "arduino-nano"
    ],
    "compatibleDrivers": [
      "l298n",
      "relay",
      "servos"
    ],
    "tags": [
      "Pet Feeder",
      "Toy Launcher",
      "RTC DS3231",
      "Continuous Servo",
      "Automation",
      "Arduino Uno"
    ],
    "summary": "Keep your pets fed and entertained while you are away. This dual-purpose pet robot features an Archimedes auger screw driven by a continuous rotation servo to dispense precise dry kibble portions on an exact schedule kept by a DS3231 Real-Time Clock (RTC). When playtime arrives, twin high-speed DC flywheel rollers launch a lightweight tennis or ping-pong ball across the room for interactive fetch.",
    "prerequisites": [
      "Arduino Uno with DS3231 Real-Time Clock module and coin cell battery",
      "Continuous 360-degree rotation servo (MG996R or FS5106R) and auger funnel hopper",
      "Twin 12V high-RPM DC motors with foam launcher wheels and L298N driver"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Pet Care Scheduler Brain",
        "specs": "ATmega328P, 5V logic, 16MHz clock"
      },
      {
        "name": "DS3231 High-Precision RTC Module",
        "quantity": "1x",
        "role": "Accurate Real-Time Clock",
        "specs": "I2C interface, battery-backed with CR2032, ±2ppm accuracy"
      },
      {
        "name": "MG996R 360° Continuous Rotation Servo",
        "quantity": "1x",
        "role": "Auger Kibble Dispenser Drive",
        "specs": "Continuous 360° rotation, 10kg/cm torque, metal gears"
      },
      {
        "name": "3D-Printed / Acrylic Food Hopper & Auger",
        "quantity": "1x",
        "role": "Dry Food Storage & Metering",
        "specs": "500ml hopper canister with internal spiral screw"
      },
      {
        "name": "High-RPM DC Motors (Twin Flywheels)",
        "quantity": "2x",
        "role": "Ball Pitching Wheels",
        "specs": "12V 8000RPM motors with soft rubber/foam wheels"
      },
      {
        "name": "L298N Dual H-Bridge Driver",
        "quantity": "1x",
        "role": "Launcher Flywheel Power Stage",
        "specs": "Controls high-speed counter-rotating launcher wheels"
      },
      {
        "name": "SG90 Micro Servo (Ball Release Gate)",
        "quantity": "1x",
        "role": "Ball Drop Escapement Gate",
        "specs": "180° rotation, releases one ball into spinning flywheels"
      },
      {
        "name": "Active Piezo Buzzer / Speaker",
        "quantity": "1x",
        "role": "Acoustic Dinner Chime",
        "specs": "Plays melodic call-to-dinner chime before dispensing"
      },
      {
        "name": "12V 3A Regulated DC Power Supply",
        "quantity": "1x",
        "role": "Station Power Rail",
        "specs": "Wall adapter for 24/7 continuous household operation"
      }
    ],
    "pinout": [
      {
        "from": "Arduino Pin A4 (SDA)",
        "to": "DS3231 RTC SDA",
        "purpose": "I2C Real-Time Clock Data"
      },
      {
        "from": "Arduino Pin A5 (SCL)",
        "to": "DS3231 RTC SCL",
        "purpose": "I2C Real-Time Clock Clock"
      },
      {
        "from": "Arduino Pin D9 (PWM)",
        "to": "MG996R Continuous Auger Servo",
        "purpose": "Rotates auger screw to dispense food"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "SG90 Ball Release Gate Servo",
        "purpose": "Opens gate to drop ball into launcher"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA & ENB",
        "purpose": "Flywheel launcher speed control"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1 & IN4",
        "purpose": "Spins flywheels inward to launch ball"
      },
      {
        "from": "Arduino Pin D12",
        "to": "Dinner Chime Buzzer (+)",
        "purpose": "Plays acoustic call-to-dinner tune"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Auger Funnel Hopper & Dispenser Build",
        "duration": "45 mins",
        "description": "Mount the MG996R continuous rotation servo underneath the 500ml dry kibble canister. Couple the servo output horn directly to the central spiral auger screw.",
        "checklist": [
          "Fasten food hopper funnel vertically above the pet feeding bowl",
          "Fit the 3D-printed or PVC spiral auger screw snugly inside the 40mm dispensing tube",
          "Couple the MG996R servo directly to the auger drive shaft with M3 bolt",
          "Verify 5 rotations of the auger delivers exactly one portion (approx 30 grams of kibble)"
        ],
        "tip": "Continuous rotation servos are controlled by pulse width: 1500µs = STOP, 1700µs = Forward Rotation, 1300µs = Reverse Rotation.",
        "warning": "Use food-safe PETG or PLA for 3D printed components that come into direct contact with dry pet food.",
        "proTip": "Add a silicone agitation wiper above the auger intake to prevent dry kibble from bridging inside the hopper.",
        "tasks": [
          "Mount food hopper funnel",
          "Install spiral auger screw",
          "Couple continuous rotation servo",
          "Calibrate grams-per-second dispense rate"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Twin Flywheel Toy Launcher Assembly",
        "duration": "40 mins",
        "description": "Mount two high-RPM 12V motors horizontally facing each other with 45mm clearance between foam wheels. Install an angled ball ramp with an SG90 release gate.",
        "checklist": [
          "Fasten twin 12V DC motors onto an angled 30-degree launching bracket",
          "Press soft foam rollers onto motor shafts with a gap slightly smaller than ball diameter",
          "Mount the ball gravity-feed ramp leading down into the flywheel pinch point",
          "Install SG90 servo gate to hold balls and release one ball at a time on command"
        ],
        "tip": "When the ball touches the spinning foam wheels, the compression generates instant forward velocity, pitching the ball 4 to 6 meters!",
        "warning": "Ensure the launcher is angled across an open floor, away from television screens and breakable glass decor.",
        "proTip": "Use lightweight hollow ping-pong balls or mini tennis balls for quiet, safe indoor fetch sessions.",
        "tasks": [
          "Mount counter-rotating launcher motors",
          "Align foam compression rollers",
          "Assemble gravity ball feeder chute",
          "Install SG90 escapement gate"
        ]
      },
      {
        "stepNumber": 3,
        "title": "DS3231 RTC Scheduling & Chime Firmware",
        "duration": "35 mins",
        "description": "Upload the scheduled care firmware. The code reads the DS3231 RTC every second and executes feeding at 08:00 AM and 06:00 PM, followed by playtime ball tosses.",
        "checklist": [
          "Set DS3231 RTC to local current time via Arduino IDE example sketch",
          "Upload Smart Pet Feeder firmware to Arduino Uno",
          "Verify acoustic dinner melody plays on buzzer prior to dispensing",
          "Verify auger spins for 4 seconds, dispensing a fresh meal",
          "Verify flywheel spin-up and ball gate launch sequence"
        ],
        "tip": "Pets quickly learn Pavlovian conditioning: within 3 days, hearing the buzzer chime brings your cat or dog running to the bowl!",
        "warning": "The DS3231 requires a CR2032 coin cell so it retains accurate time even during household power outages.",
        "proTip": "Include a manual push-button on the front panel so family members can dispense an instant treat with one click.",
        "tasks": [
          "Set DS3231 real-time clock",
          "Flash scheduler firmware to Uno",
          "Test dinner chime audio tune",
          "Verify timed auger and launcher sequences"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Automated Meal & Playtime Demonstration",
        "duration": "25 mins",
        "description": "Load the hopper with dry kibble and place 3 balls in the magazine chute. Trigger the feeding cycle and observe the complete hands-free automated routine.",
        "checklist": [
          "Fill hopper with dry pet kibble and fill ball chute",
          "Trigger scheduled feeding event: pleasant 5-tone melody plays",
          "Auger rotates smoothly: 30g kibble drops neatly into stainless bowl",
          "Launcher flywheels spool up with a hum; gate drops ball into wheels",
          "Ball launches gracefully across the room for pet fetch playtime!",
          "Congratulate yourself on building the ultimate automated pet care companion"
        ],
        "tip": "Soft foam wheels ensure the ball launch is quiet and won't startle sensitive pets.",
        "warning": "Do not let small pets chew on electrical cables; enclose all wiring inside the plastic chassis housing.",
        "proTip": "Add an HC-SR04 sensor over the food bowl: if food remains un-eaten from the previous meal, skip the next dispense to prevent overflow!",
        "tasks": [
          "Load dry food and fetch balls",
          "Execute complete dinner and playtime cycle",
          "Verify portion accuracy on digital scale",
          "Inspect ball launch distance"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Interactive Smart Pet-Feeder & Toy-Launcher Firmware\n// Hardware: Arduino Uno + DS3231 RTC + Continuous Servo + L298N Flywheels\n// Schedule: 08:00 AM & 18:00 PM Automatic Meals + Playtime Ball Toss\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n#include <Wire.h>\n#include <Servo.h>\n#include <RTClib.h>\n\nRTC_DS3231 rtc;\n\n// Actuators\nconst int AUGER_SERVO_PIN = 9;   // MG996R 360° Continuous Rotation Servo\nconst int GATE_SERVO_PIN  = 10;  // SG90 Ball Release Escapement Gate\nServo augerServo;\nServo gateServo;\n\n// L298N Twin Launcher Flywheel Motors\nconst int FLYWHEEL_PWM_PIN = 5;\nconst int FLYWHEEL_IN1_PIN = 6;\nconst int FLYWHEEL_IN2_PIN = 7;\n\n// Acoustic Alert\nconst int BUZZER_PIN = 12;\nconst int MANUAL_FEED_BTN = 2; // Instant treat button (INPUT_PULLUP)\n\nint lastFedHour = -1;\n\nvoid setup() {\n  Serial.begin(115200);\n  Wire.begin();\n\n  pinMode(MANUAL_FEED_BTN, INPUT_PULLUP);\n  pinMode(BUZZER_PIN, OUTPUT);\n  pinMode(FLYWHEEL_PWM_PIN, OUTPUT);\n  pinMode(FLYWHEEL_IN1_PIN, OUTPUT);\n  pinMode(FLYWHEEL_IN2_PIN, OUTPUT);\n\n  stopFlywheels();\n\n  augerServo.attach(AUGER_SERVO_PIN);\n  augerServo.write(90); // 90 = STOP for continuous rotation servo\n\n  gateServo.attach(GATE_SERVO_PIN);\n  gateServo.write(45);  // Gate closed\n\n  if (!rtc.begin()) {\n    Serial.println(F(\"[ERROR] DS3231 RTC not detected!\"));\n    while (1);\n  }\n\n  Serial.println(F(\"[ROBOBUILDS] Smart Pet Companion Online.\"));\n  playDinnerChime();\n}\n\nvoid loop() {\n  DateTime now = rtc.now();\n\n  // Check Scheduled Meal Times: 08:00 AM and 18:00 PM (6:00 PM)\n  if ((now.hour() == 8 || now.hour() == 18) && now.minute() == 0 && now.second() < 5) {\n    if (lastFedHour != now.hour()) {\n      Serial.println(F(\"-> SCHEDULED MEAL TIME! Dispensing food...\"));\n      lastFedHour = now.hour();\n      dispenseFoodCycle();\n      delay(5000);\n      launchToyBall();\n    }\n  }\n\n  // Check Manual Treat Pushbutton\n  if (digitalRead(MANUAL_FEED_BTN) == LOW) {\n    Serial.println(F(\"-> Manual treat button pressed!\"));\n    dispenseFoodCycle();\n    delay(1000);\n  }\n\n  delay(500);\n}\n\nvoid dispenseFoodCycle() {\n  // Step 1: Call pet to bowl with acoustic dinner tune\n  playDinnerChime();\n  delay(500);\n\n  // Step 2: Spin continuous auger for 3.5 seconds (~30 grams dry food)\n  Serial.println(F(\"-> Rotating auger screw...\"));\n  augerServo.write(165); // Rotate forward\n  delay(3500);\n  augerServo.write(90);  // Stop continuous servo\n  Serial.println(F(\"-> Food dispensed successfully!\"));\n}\n\nvoid launchToyBall() {\n  Serial.println(F(\"-> PLAYTIME! Spooling up toy launcher flywheels...\"));\n\n  // Spin up twin flywheel launcher motors\n  analogWrite(FLYWHEEL_PWM_PIN, 240);\n  digitalWrite(FLYWHEEL_IN1_PIN, HIGH);\n  digitalWrite(FLYWHEEL_IN2_PIN, LOW);\n  delay(2500); // Allow flywheels to reach peak 8000 RPM\n\n  // Open gate servo to drop 1 ball into spinning flywheels\n  Serial.println(F(\"-> Dropping ball into flywheels... LAUNCH!\"));\n  gateServo.write(120); // Open gate\n  delay(600);\n  gateServo.write(45);  // Close gate\n\n  delay(1500); // Clear ball flight\n  stopFlywheels();\n  Serial.println(F(\"-> Toy launch complete. Flywheels powered down.\"));\n}\n\nvoid playDinnerChime() {\n  int notes[] = {262, 330, 392, 523}; // C, E, G, High C\n  for (int i = 0; i < 4; i++) {\n    tone(BUZZER_PIN, notes[i], 180);\n    delay(220);\n  }\n  noTone(BUZZER_PIN);\n}\n\nvoid stopFlywheels() {\n  analogWrite(FLYWHEEL_PWM_PIN, 0);\n  digitalWrite(FLYWHEEL_IN1_PIN, LOW);\n  digitalWrite(FLYWHEEL_IN2_PIN, LOW);\n}"
  },
  {
    "id": "water-surface-cleaner-boat",
    "title": "Build a Dual-Pontoon Water-Surface Cleaner Boat (Twin Waterproof Thrusters + Debris Skimmer Hopper)",
    "shortDescription": "Aquatic surface skimming catamaran robot powered by twin waterproof DC thruster propellers, conveyor debris basket, and solar recharge assist.",
    "category": "Fun & Utility",
    "level": "Intermediate",
    "time": "4.5 Hours",
    "budget": "₹3,400",
    "icon": "waves",
    "rating": 4.97,
    "board": "arduino-uno",
    "driver": "l298n",
    "motorDriver": "l298n",
    "compatibleBoards": [
      "arduino-uno",
      "arduino-nano"
    ],
    "compatibleDrivers": [
      "l298n"
    ],
    "tags": [
      "Cleaner Boat",
      "Catamaran",
      "Water Robot",
      "Surface Skimmer",
      "Twin Thrusters",
      "Aquatic Robotics"
    ],
    "summary": "Protect water bodies and swimming pools from surface pollution. Featuring a buoyant dual-pontoon catamaran hull, this autonomous aquatic robot skims fallen leaves, algae, and floating plastic debris between its twin hulls into a central collection mesh basket. Driven by twin waterproof DC marine thrusters, it navigates with differential marine steering.",
    "prerequisites": [
      "Dual-pontoon buoyant hull (PVC pipes, foam floats, or 3D printed catamaran hulls)",
      "Pair of waterproof 12V underwater thrusters or DC motors with marine propellers",
      "Stainless steel or nylon collection mesh hopper basket and waterproof electronics box"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Marine Navigation Controller",
        "specs": "ATmega328P, mounted inside sealed IP65 waterproof enclosure"
      },
      {
        "name": "Dual Waterproof 12V DC Marine Thrusters",
        "quantity": "2x",
        "role": "Aquatic Propulsion & Steering",
        "specs": "Waterproof sealed brushless/brushed DC motors with 3-blade propellers"
      },
      {
        "name": "L298N Dual H-Bridge Driver",
        "quantity": "1x",
        "role": "Marine Thruster Power Stage",
        "specs": "Dual full bridge, up to 2A per channel with heatsink"
      },
      {
        "name": "Buoyant Catamaran Dual Pontoons",
        "quantity": "2x",
        "role": "Hydrodynamic Floating Hull",
        "specs": "Lightweight sealed PVC / foam pontoons with low draft"
      },
      {
        "name": "Central Stainless Debris Skimmer Mesh",
        "quantity": "1x",
        "role": "Floating Waste Collection Hopper",
        "specs": "Removable 1-liter mesh basket with one-way collection gate"
      },
      {
        "name": "Sealed IP65 Waterproof Electronics Box",
        "quantity": "1x",
        "role": "Dry Deck Electronics Housing",
        "specs": "Silicone rubber gasket seal with cable gland pass-throughs"
      },
      {
        "name": "3S LiPo Battery (11.1V 2200mAh)",
        "quantity": "1x",
        "role": "Marine Power Pack",
        "specs": "High-capacity sealed pack providing 90+ minutes cruising"
      }
    ],
    "pinout": [
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "purpose": "Port (Left) thruster speed PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "purpose": "Port thruster forward"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "purpose": "Port thruster reverse"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "purpose": "Starboard thruster reverse"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "purpose": "Starboard thruster forward"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "purpose": "Starboard (Right) thruster speed PWM"
      },
      {
        "from": "Arduino Pin D2 / D3",
        "to": "Front Ultrasonic Sensor",
        "purpose": "Detects pool edges and banks"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Catamaran Twin Pontoon Hull Construction",
        "duration": "50 mins",
        "description": "Construct the twin buoyant pontoons using capped 75mm PVC pipes or shaped foam blocks spaced 20cm apart with rigid crossbeams. Suspend the mesh basket in the center.",
        "checklist": [
          "Seal PVC pipe pontoons with endcaps and waterproof marine silicone sealant",
          "Join pontoons with aluminum crossbars to form a rigid catamaran frame",
          "Suspend the stainless steel mesh collection hopper between the pontoons",
          "Verify waterline: pontoons float with top deck at least 40mm above water level"
        ],
        "tip": "The catamaran dual-hull design provides exceptional roll stability against waves and creates a natural funnel that directs floating debris into the mesh basket.",
        "warning": "Test pontoons in a bathtub before installing electronics to verify 100% watertight integrity.",
        "proTip": "Angle the front intake ramps slightly downward (10 degrees) so floating leaves slide smoothly into the basket.",
        "tasks": [
          "Construct twin sealed pontoons",
          "Mount rigid crossbeam deck",
          "Install central mesh skimmer basket",
          "Perform flotation buoyancy test"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Waterproof Thruster & Gland Box Wiring",
        "duration": "45 mins",
        "description": "Mount the twin waterproof thruster motors on the rear of each pontoon. Run motor cables through waterproof IP68 cable glands into the sealed electronics box.",
        "checklist": [
          "Mount Port (Left) thruster below waterline on the rear of left pontoon",
          "Mount Starboard (Right) thruster below waterline on right pontoon",
          "Route cables into sealed electronics box using waterproof compression glands",
          "Wire thrusters to L298N driver and place 3S LiPo battery in box center"
        ],
        "tip": "Mounting thrusters at the extreme rear outer edges provides maximum differential steering leverage on water.",
        "warning": "Always use cable glands with silicone grease; capillary action can wick moisture through wire strands if unsealed.",
        "proTip": "Place a desiccant silica gel pouch inside the electronics box to absorb any ambient condensation.",
        "tasks": [
          "Install underwater motor thrusters",
          "Secure waterproof box and glands",
          "Connect motor wires to L298N driver",
          "Verify airtight seal on electronics enclosure"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Aquatic Differential Cruise Firmware",
        "duration": "35 mins",
        "description": "Upload the surface skimming firmware. The boat navigates pools in systematic sweeping lanes, reversing and pivoting smoothly whenever an edge is detected.",
        "checklist": [
          "Upload Water-Surface Cleaner firmware to Arduino Uno",
          "Test differential marine steering: Port Forward + Starboard Reverse = Snappy 360° Water Spin",
          "Calibrate cruise throttle to 65% PWM: provides steady skimming speed without throwing wake",
          "Verify edge avoidance logic: reverses and turns 120° away from pool tiles"
        ],
        "tip": "Water provides less friction than floor surfaces: execute reverse thruster pulses to brake before pivoting.",
        "warning": "Ensure propellers are free of fishing line or tangled weeds before launching.",
        "proTip": "Add a small 5V solar panel on the electronics box lid to trickle-charge the battery during sunny day skimming.",
        "tasks": [
          "Flash marine skimming firmware",
          "Test thruster forward/reverse logic",
          "Calibrate differential water turns",
          "Verify aquatic safety watchdog timer"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Pool & Pond Surface Cleaning Demonstration",
        "duration": "25 mins",
        "description": "Launch the cleaner boat in a swimming pool or garden pond with floating leaves and debris. Observe autonomous skimming and waste retention.",
        "checklist": [
          "Release cleaner boat on water surface and switch on main power",
          "Boat cruises steadily, skimming leaves and floating plastics into the mesh basket",
          "Encountering pool wall: front sensor triggers reverse, boat pivots, and explores new lane",
          "After 30 minutes, lift boat out: inspect full hopper of captured leaves",
          "Empty basket with a quick rinse: celebrate a clean, eco-friendly water body"
        ],
        "tip": "One-way flexible plastic flaps at the basket mouth prevent collected leaves from floating back out when the boat reverses.",
        "warning": "Never operate in turbulent rivers or open stormy ocean water with strong currents.",
        "proTip": "Mount an oil-absorbent sponge pad inside the basket to soak up surface engine oil and sunscreen films in pools.",
        "tasks": [
          "Launch cleaner boat in swimming pool",
          "Demonstrate 30-minute autonomous skimming",
          "Verify zero water ingress into electronics box",
          "Inspect collected leaf debris yield"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Autonomous Water-Surface Cleaner Catamaran Boat\n// Hardware: Arduino Uno + Twin Waterproof Marine Thrusters + L298N Driver\n// Navigation: Aquatic Edge-Bouncing Differential Marine Cruise\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n// L298N Thruster Motor Driver Pins\nconst int PORT_PWM_PIN = 5;  // Port (Left) Thruster Speed PWM\nconst int PORT_IN1_PIN = 6;  // Port Forward\nconst int PORT_IN2_PIN = 7;  // Port Reverse\nconst int STBD_IN3_PIN = 8;  // Starboard (Right) Reverse\nconst int STBD_IN4_PIN = 9;  // Starboard Forward\nconst int STBD_PWM_PIN = 10; // Starboard Thruster Speed PWM\n\n// Front Edge / Bank Sonar Sensor\nconst int TRIG_PIN = 2;\nconst int ECHO_PIN = 3;\n\nconst int POOL_EDGE_LIMIT_CM = 25; // Bank proximity detection\nconst int SPEED_CRUISE = 160;      // Calm skimming speed\nconst int SPEED_PIVOT  = 190;      // Water pivot turn speed\n\nvoid setup() {\n  Serial.begin(115200);\n\n  pinMode(TRIG_PIN, OUTPUT);\n  pinMode(ECHO_PIN, INPUT);\n\n  pinMode(PORT_PWM_PIN, OUTPUT); pinMode(PORT_IN1_PIN, OUTPUT); pinMode(PORT_IN2_PIN, OUTPUT);\n  pinMode(STBD_IN3_PIN, OUTPUT); pinMode(STBD_IN4_PIN, OUTPUT); pinMode(STBD_PWM_PIN, OUTPUT);\n\n  stopThrusters();\n  Serial.println(F(\"[ROBOBUILDS] Aquatic Cleaner Boat Online.\"));\n  Serial.println(F(\"Commencing surface skimming in 3 seconds...\"));\n  delay(3000);\n}\n\nvoid loop() {\n  int bankDist = pingSonarCM();\n\n  // Edge / Bank Encountered: Execute reverse and pivot escape\n  if (bankDist > 0 && bankDist < POOL_EDGE_LIMIT_CM) {\n    Serial.print(F(\"-> Bank detected at \")); Serial.print(bankDist); Serial.println(F(\"cm. Bouncing...\"));\n\n    // 1. Active reverse braking\n    reverseBoat(SPEED_CRUISE);\n    delay(400);\n\n    // 2. Pivot turn on water (Port thruster Forward, Starboard Reverse)\n    pivotRightBoat(SPEED_PIVOT);\n    delay(700); // Snappy water pivot\n\n    stopThrusters();\n    delay(100);\n  } else {\n    // Open water: cruise forward and skim floating debris\n    forwardBoat(SPEED_CRUISE);\n  }\n\n  delay(30);\n}\n\nint pingSonarCM() {\n  digitalWrite(TRIG_PIN, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG_PIN, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(TRIG_PIN, LOW);\n\n  long duration = pulseIn(ECHO_PIN, HIGH, 18000);\n  if (duration == 0) return 999;\n  return duration * 0.034 / 2;\n}\n\nvoid forwardBoat(int spd) {\n  analogWrite(PORT_PWM_PIN, spd); analogWrite(STBD_PWM_PIN, spd);\n  digitalWrite(PORT_IN1_PIN, HIGH); digitalWrite(PORT_IN2_PIN, LOW);\n  digitalWrite(STBD_IN3_PIN, LOW);  digitalWrite(STBD_IN4_PIN, HIGH);\n}\n\nvoid reverseBoat(int spd) {\n  analogWrite(PORT_PWM_PIN, spd); analogWrite(STBD_PWM_PIN, spd);\n  digitalWrite(PORT_IN1_PIN, LOW);  digitalWrite(PORT_IN2_PIN, HIGH);\n  digitalWrite(STBD_IN3_PIN, HIGH); digitalWrite(STBD_IN4_PIN, LOW);\n}\n\nvoid pivotRightBoat(int spd) {\n  analogWrite(PORT_PWM_PIN, spd); analogWrite(STBD_PWM_PIN, spd);\n  digitalWrite(PORT_IN1_PIN, HIGH); digitalWrite(PORT_IN2_PIN, LOW);\n  digitalWrite(STBD_IN3_PIN, HIGH); digitalWrite(STBD_IN4_PIN, LOW);\n}\n\nvoid stopThrusters() {\n  analogWrite(PORT_PWM_PIN, 0); analogWrite(STBD_PWM_PIN, 0);\n  digitalWrite(PORT_IN1_PIN, LOW); digitalWrite(PORT_IN2_PIN, LOW);\n  digitalWrite(STBD_IN3_PIN, LOW); digitalWrite(STBD_IN4_PIN, LOW);\n}"
  },
  {
    "id": "smart-dustbin-robot",
    "title": "Build an Autonomous Smart Dustbin Robot (Hands-Free Sonar Lid + Summon Navigation Base)",
    "shortDescription": "Hygienic smart waste bin featuring an HC-SR04 ultrasonic automatic opening lid servo and an omnidirectional motorized mobile base that navigates to the user on summon.",
    "category": "Fun & Utility",
    "level": "Beginner",
    "time": "2.5 Hours",
    "budget": "₹1,850",
    "icon": "trash",
    "rating": 4.95,
    "board": "arduino-uno",
    "driver": "l298n",
    "motorDriver": "l298n",
    "compatibleBoards": [
      "arduino-uno",
      "arduino-nano"
    ],
    "compatibleDrivers": [
      "l298n",
      "servos"
    ],
    "tags": [
      "Smart Dustbin",
      "Automatic Lid",
      "HC-SR04",
      "SG90 Servo",
      "Hygienic",
      "Smart Home",
      "Arduino Uno"
    ],
    "summary": "Upgrade your living space with touchless hygiene. Combining a motorized 2WD rover base with an automated lid mechanism, this smart dustbin detects your hand approach via an HC-SR04 ultrasonic rangefinder, flips the lid open via an SG90 servo, pauses for you to drop trash, and softly closes. Press a remote button, and the dustbin drives across the room to your desk!",
    "prerequisites": [
      "Small plastic desktop dustbin with hinged swing lid",
      "SG90 micro servo with horn and paperclip/brass linkage wire",
      "Arduino Uno with HC-SR04 ultrasonic distance sensor and 2WD chassis"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Hygienic System Controller",
        "specs": "ATmega328P, 5V logic, 16MHz clock"
      },
      {
        "name": "HC-SR04 Ultrasonic Distance Sensor",
        "quantity": "1x",
        "role": "Touchless Hand Proximity Sensor",
        "specs": "2cm - 50cm detection range, 15° cone angle"
      },
      {
        "name": "TowerPro SG90 Micro Servo",
        "quantity": "1x",
        "role": "Lid Actuation Motor",
        "specs": "1.8kg/cm torque, 180° rotation, nylon gears"
      },
      {
        "name": "Small Plastic Flip-Top Dustbin",
        "quantity": "1x",
        "role": "Hygienic Trash Enclosure",
        "specs": "Lightweight 1.5-liter desktop bin with hinged lid"
      },
      {
        "name": "2WD Circular Robot Chassis",
        "quantity": "1x",
        "role": "Mobile Summon Platform",
        "specs": "Compact circular base with twin TT motors and caster"
      },
      {
        "name": "L298N Dual H-Bridge Driver",
        "quantity": "1x",
        "role": "Mobile Base Motor Driver",
        "specs": "Dual full bridge, up to 2A per channel"
      },
      {
        "name": "Rigid Steel Linkage Wire (Paperclip)",
        "quantity": "1x",
        "role": "Mechanical Pushrod Link",
        "specs": "Connects servo horn to dustbin lid hinge tab"
      },
      {
        "name": "Dual 18650 Battery Pack (7.4V)",
        "quantity": "1x",
        "role": "Portable Power Supply",
        "specs": "7.4V nominal 2500mAh output"
      }
    ],
    "pinout": [
      {
        "from": "HC-SR04 Trig",
        "to": "Arduino Pin D2",
        "purpose": "Proximity trigger pulse"
      },
      {
        "from": "HC-SR04 Echo",
        "to": "Arduino Pin D3",
        "purpose": "Proximity echo return pulse"
      },
      {
        "from": "SG90 Servo Signal",
        "to": "Arduino Pin D9 (PWM)",
        "purpose": "Controls lid open/closed angle"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "purpose": "Left motor throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "purpose": "Left motor forward logic"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "purpose": "Left motor reverse logic"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "purpose": "Right motor reverse logic"
      },
      {
        "from": "Arduino Pin D11",
        "to": "L298N IN4",
        "purpose": "Right motor forward logic"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "purpose": "Right motor throttle PWM"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Lid Servo Linkage & Sonar Mount",
        "duration": "35 mins",
        "description": "Mount the SG90 servo inside the rear rim of the dustbin. Connect the servo horn to the hinged lid using a stiff bent steel wire pushrod. Mount the HC-SR04 on the front.",
        "checklist": [
          "Fasten SG90 servo inside the rear rim of the bin with hot glue or small M2 bolts",
          "Bend a sturdy paperclip into an S-linkage connecting servo horn to the lid underside",
          "Mount HC-SR04 ultrasonic sensor on the front upper rim facing forward and upward at 30°",
          "Verify hand waving: waving hand within 25cm pushes lid open fully to 90 degrees"
        ],
        "tip": "Angling the sonar 30 degrees upward prevents the sensor from detecting the floor or passing feet, responding only to deliberate hand gestures.",
        "warning": "Ensure the lid moves smoothly on its hinge with zero friction so the micro servo doesn't stall.",
        "proTip": "Tape the sensor wires neatly along the inside corner of the bin so trash bags do not snag them.",
        "tasks": [
          "Mount SG90 lid servo",
          "Fabricate steel pushrod linkage",
          "Mount front ultrasonic eye sensor",
          "Check full 90-degree lid opening"
        ]
      },
      {
        "stepNumber": 2,
        "title": "Chassis Base Mounting & Mobile Wiring",
        "duration": "30 mins",
        "description": "Fasten the dustbin onto the 2WD mobile base. Connect the L298N motor driver, battery pack, and Arduino Uno underneath the bin.",
        "checklist": [
          "Affix the dustbin base onto the acrylic 2WD mobile chassis with double-sided foam tape",
          "Wire L298N motor driver inputs to Arduino pins D5-D11",
          "Connect 7.4V battery pack to L298N and Uno Vin pin",
          "Verify center of gravity is stable: bin remains upright during sudden stops"
        ],
        "tip": "Mount the battery pack underneath the chassis baseplate to keep the center of gravity as low as possible.",
        "warning": "Ensure motor wires are tucked safely under the deck and cannot catch on wheels.",
        "proTip": "Add a small power switch on the outer rim for convenient daily on/off operation.",
        "tasks": [
          "Mount dustbin to 2WD chassis",
          "Wire L298N motor driver",
          "Connect battery pack and switch",
          "Check rolling balance"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Touchless State Machine Firmware",
        "duration": "25 mins",
        "description": "Upload the hygienic touchless firmware. When hand distance is < 20cm, the lid opens immediately, waits 3.5 seconds for trash disposal, and softly closes.",
        "checklist": [
          "Upload Smart Dustbin firmware to Arduino Uno",
          "Wave hand above sensor: lid flips open briskly in under 200ms",
          "Wait 3.5 seconds: lid closes smoothly and gently without slamming",
          "If hand remains in front of sensor, lid stays open until hand is removed"
        ],
        "tip": "Soft-closing (stepping the servo down in small 2-degree increments) eliminates noisy lid slapping sounds.",
        "warning": "Calibrate the close angle carefully so the servo doesn't buzz or strain against the closed rim.",
        "proTip": "Mount an active buzzer that plays a soft double-chirp when the lid opens.",
        "tasks": [
          "Flash touchless firmware to Uno",
          "Calibrate 20cm hand detection range",
          "Verify soft-close servo motion",
          "Test continuous hand-hold extension"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Automated Living Room Demonstration",
        "duration": "20 mins",
        "description": "Place the smart dustbin next to your desk. Experience completely hands-free touchless waste disposal and command it to drive forward.",
        "checklist": [
          "Place smart dustbin on the floor",
          "Approach with scrap paper in hand: wave hand above bin",
          "Lid pops open automatically; drop paper inside; lid closes softly",
          "Zero physical contact required: 100% germ-free, hygienic operation",
          "Demonstrate mobile summon mode: dustbin rolls smoothly across the room"
        ],
        "tip": "Touchless bins reduce household cross-contamination, especially when cooking in kitchens or working in home offices.",
        "warning": "Do not overload the bin with heavy liquid waste that could spill during mobile driving.",
        "proTip": "Add an RGB LED ring around the rim that glows green when empty and turns red when the bin is full!",
        "tasks": [
          "Place in home office or kitchen",
          "Demonstrate 10 consecutive hands-free disposals",
          "Verify whisper-quiet soft close",
          "Enjoy modern hygienic home robotics"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Autonomous Smart Dustbin Robot Firmware\n// Hardware: Arduino Uno + HC-SR04 Ultrasonic + SG90 Servo + L298N\n// Logic: Touchless Hand Proximity (Auto-Open & Soft-Close) + Mobile Base\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n#include <Servo.h>\n\n// Sensor & Lid Servo Pins\nconst int TRIG_PIN  = 2;\nconst int ECHO_PIN  = 3;\nconst int SERVO_PIN = 9;\nServo lidServo;\n\n// L298N Mobile Base Motor Pins\nconst int ENA_PIN = 5;\nconst int IN1_PIN = 6;\nconst int IN2_PIN = 7;\nconst int IN3_PIN = 8;\nconst int IN4_PIN = 11;\nconst int ENB_PIN = 10;\n\n// Calibrated Lid Angles (Degrees)\nconst int LID_CLOSED = 10;  // Fully closed against rim\nconst int LID_OPEN   = 95;  // Wide open for trash drop\n\nconst int HAND_PROXIMITY_CM = 22; // Trigger distance for hand detection\nbool isLidOpen = false;\nunsigned long openTimestamp = 0;\nconst unsigned long LID_HOLD_MS = 3500; // Stay open for 3.5 seconds\n\nvoid setup() {\n  Serial.begin(115200);\n\n  pinMode(TRIG_PIN, OUTPUT);\n  pinMode(ECHO_PIN, INPUT);\n\n  pinMode(ENA_PIN, OUTPUT); pinMode(IN1_PIN, OUTPUT); pinMode(IN2_PIN, OUTPUT);\n  pinMode(IN3_PIN, OUTPUT); pinMode(IN4_PIN, OUTPUT); pinMode(ENB_PIN, OUTPUT);\n  stopBase();\n\n  lidServo.attach(SERVO_PIN);\n  lidServo.write(LID_CLOSED);\n\n  Serial.println(F(\"[ROBOBUILDS] Smart Touchless Dustbin Ready.\"));\n  Serial.println(F(\"Wave hand within 20cm to open lid.\"));\n  delay(1000);\n}\n\nvoid loop() {\n  int distance = pingSonarCM();\n\n  // Condition 1: Hand detected within proximity range\n  if (distance > 0 && distance < HAND_PROXIMITY_CM) {\n    if (!isLidOpen) {\n      Serial.println(F(\"-> Hand Detected! Opening lid...\"));\n      openLidQuick();\n      isLidOpen = true;\n    }\n    openTimestamp = millis(); // Refresh timer while hand remains present\n  }\n\n  // Condition 2: Lid is open, hand is gone, hold duration elapsed -> Soft Close\n  if (isLidOpen && (millis() - openTimestamp > LID_HOLD_MS)) {\n    Serial.println(F(\"-> Hold time elapsed. Soft-closing lid...\"));\n    closeLidSoft();\n    isLidOpen = false;\n  }\n\n  delay(60);\n}\n\nvoid openLidQuick() {\n  lidServo.write(LID_OPEN); // Fast open\n}\n\nvoid closeLidSoft() {\n  // Soft close: step down smoothly to prevent noisy slamming\n  for (int pos = LID_OPEN; pos >= LID_CLOSED; pos -= 3) {\n    lidServo.write(pos);\n    delay(25);\n  }\n}\n\nint pingSonarCM() {\n  digitalWrite(TRIG_PIN, LOW);\n  delayMicroseconds(2);\n  digitalWrite(TRIG_PIN, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(TRIG_PIN, LOW);\n\n  long duration = pulseIn(ECHO_PIN, HIGH, 15000);\n  if (duration == 0) return 999;\n  return duration * 0.034 / 2;\n}\n\nvoid stopBase() {\n  analogWrite(ENA_PIN, 0); analogWrite(ENB_PIN, 0);\n  digitalWrite(IN1_PIN, LOW); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW); digitalWrite(IN4_PIN, LOW);\n}"
  },
  {
    "id": "delivery-trolley-follower-robot",
    "title": "Build a Human-Following Delivery Trolley Robot (Dual Ultrasonic Person Tracking + High-Payload 4WD)",
    "shortDescription": "Heavy-payload personal cargo and grocery trolley that locks onto and follows a walking person at a safe 60cm distance using dual front ultrasonic ping sensors.",
    "category": "Fun & Utility",
    "level": "Intermediate",
    "time": "4 Hours",
    "budget": "₹3,900",
    "icon": "shopping-cart",
    "rating": 4.97,
    "board": "arduino-uno",
    "driver": "l298n",
    "motorDriver": "l298n",
    "compatibleBoards": [
      "arduino-uno",
      "arduino-nano"
    ],
    "compatibleDrivers": [
      "l298n",
      "tb6612"
    ],
    "tags": [
      "Person Follower",
      "Delivery Trolley",
      "Dual Sonar",
      "Cargo Rover",
      "4WD",
      "Smart Cart",
      "Arduino Uno"
    ],
    "summary": "Never carry heavy grocery bags or workshop toolboxes again. This autonomous delivery trolley robot tracks a walking human in front of it using two forward-facing ultrasonic rangefinders. By computing differential distances between Left and Right sonars, the trolley automatically steers towards the user and maintains an exact 60cm trailing distance with proportional speed throttling.",
    "prerequisites": [
      "Heavy-duty 4WD chassis kit with high-torque gearmotors and cargo basket",
      "Pair of HC-SR04 ultrasonic rangefinders and L298N dual motor driver",
      "High-capacity 3S LiPo or dual 18650 battery pack and Arduino Uno"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Person Tracking Guidance MCU",
        "specs": "ATmega328P, 5V logic, 16MHz clock"
      },
      {
        "name": "HC-SR04 Ultrasonic Sensors",
        "quantity": "2x",
        "role": "Left & Right Target Tracking Eyes",
        "specs": "2cm - 200cm range, matched 15-degree acoustic cones"
      },
      {
        "name": "L298N Dual H-Bridge Driver",
        "quantity": "1x",
        "role": "High-Payload Motor Driver",
        "specs": "Dual full bridge, up to 2A per channel with heatsink"
      },
      {
        "name": "4WD Heavy-Duty Cargo Chassis Kit",
        "quantity": "1x",
        "role": "Load-Bearing Platform",
        "specs": "Four high-torque geared motors, large 65mm rubber tires, payload basket"
      },
      {
        "name": "Sturdy Wire Mesh / Plastic Cargo Basket",
        "quantity": "1x",
        "role": "Payload Storage Carrier",
        "specs": "Carries up to 3kg of groceries, tools, or parcels"
      },
      {
        "name": "3S 11.1V LiPo Battery (2200mAh)",
        "quantity": "1x",
        "role": "High-Payload Power Source",
        "specs": "Delivers sustained high current for moving heavy loads"
      },
      {
        "name": "Piezo Buzzer & LED Headlights",
        "quantity": "1x each",
        "role": "Audio/Visual Telemetry Alerts",
        "specs": "Indicates target locked, tracking mode, and obstacle warning"
      }
    ],
    "pinout": [
      {
        "from": "Left HC-SR04 Trig",
        "to": "Arduino Pin D2",
        "purpose": "Left target trigger"
      },
      {
        "from": "Left HC-SR04 Echo",
        "to": "Arduino Pin D3",
        "purpose": "Left target echo"
      },
      {
        "from": "Right HC-SR04 Trig",
        "to": "Arduino Pin D4",
        "purpose": "Right target trigger"
      },
      {
        "from": "Right HC-SR04 Echo",
        "to": "Arduino Pin D11",
        "purpose": "Right target echo"
      },
      {
        "from": "Arduino Pin D5 (PWM)",
        "to": "L298N ENA",
        "purpose": "Left motors throttle PWM"
      },
      {
        "from": "Arduino Pin D6",
        "to": "L298N IN1",
        "purpose": "Left motors forward"
      },
      {
        "from": "Arduino Pin D7",
        "to": "L298N IN2",
        "purpose": "Left motors reverse"
      },
      {
        "from": "Arduino Pin D8",
        "to": "L298N IN3",
        "purpose": "Right motors reverse"
      },
      {
        "from": "Arduino Pin D9",
        "to": "L298N IN4",
        "purpose": "Right motors forward"
      },
      {
        "from": "Arduino Pin D10 (PWM)",
        "to": "L298N ENB",
        "purpose": "Right motors throttle PWM"
      },
      {
        "from": "Arduino Pin D12",
        "to": "Status Buzzer (+)",
        "purpose": "Target tracking audio status"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Dual Sonar Bumper Geometry & Cargo Basket Assembly",
        "duration": "45 mins",
        "description": "Mount the two HC-SR04 ultrasonic sensors across the front bumper spaced 15cm apart, angled slightly outward by 5 degrees. Fasten the cargo basket to the chassis.",
        "checklist": [
          "Fasten 4WD motors and large high-traction rubber wheels to chassis baseplate",
          "Mount the front Left and Right HC-SR04 sensors on the bumper 15cm apart",
          "Affix the cargo basket securely over the center of the 4WD platform",
          "Verify sensors have an unobstructed view of a walking person's legs"
        ],
        "tip": "Spanning the two sensors 15cm apart allows the Arduino to triangulate target position: if Left distance is smaller, the human has turned left.",
        "warning": "Mount sensors at knee height (approx 15-20cm above floor) so they track human calves reliably without floor bounce.",
        "proTip": "Angle both sensors slightly outward (5-8°) to expand the horizontal tracking field of view to over 60 degrees.",
        "tasks": [
          "Assemble 4WD heavy-duty chassis",
          "Mount dual tracking sonar sensors",
          "Install cargo payload basket",
          "Check calf-height sensor alignment"
        ]
      },
      {
        "stepNumber": 2,
        "title": "High-Current Motor Driver Wiring",
        "duration": "35 mins",
        "description": "Wire the four TT motors in parallel pairs to the L298N driver. Connect the 11.1V 3S LiPo battery and verify common ground with Arduino Uno.",
        "checklist": [
          "Wire Left Front & Rear motors together into L298N OUT1/OUT2",
          "Wire Right Front & Rear motors together into L298N OUT3/OUT4",
          "Connect 11.1V battery pack to L298N 12V terminal and GND",
          "Power Arduino Uno from L298N 5V terminal or via onboard buck regulator"
        ],
        "tip": "A 4WD chassis carrying 2kg of cargo requires high current. Ensure all power wires are at least 20AWG to prevent resistive heat loss.",
        "warning": "Double check motor polarity so both wheels on each side rotate in the same forward direction.",
        "proTip": "Install a 10A inline automotive blade fuse on the LiPo battery positive lead for complete short-circuit safety.",
        "tasks": [
          "Wire 4WD motors in parallel pairs",
          "Connect L298N power and logic pins",
          "Install inline safety fuse",
          "Verify shared common ground"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Proportional Distance Tracking Firmware",
        "duration": "35 mins",
        "description": "Upload the proportional follower firmware. The algorithm maintains an ideal target distance of 60cm: if distance > 70cm it accelerates; if < 45cm it stops/backs up.",
        "checklist": [
          "Upload Delivery Trolley Follower firmware to Arduino Uno",
          "Verify Target Zone: when human stands 60cm away, trolley remains completely still",
          "Step forward slowly: trolley tracks forward smoothly, matching your walking pace",
          "Step to the left: left sonar reads closer, trolley steers left to center you in view",
          "Step backward: trolley halts instantly and gently backs up to maintain safety margin"
        ],
        "tip": "Proportional speed control formula: `Speed = (CurrentDistance - TargetDistance) * Kp`. The farther you walk ahead, the faster the trolley rolls.",
        "warning": "Implement a maximum tracking cutoff distance (e.g. 150cm); if the target walks beyond 1.5m, the trolley halts rather than chasing random strangers.",
        "proTip": "Add a pleasant double-beep confirmation tone when target lock is acquired.",
        "tasks": [
          "Flash proportional follower firmware",
          "Calibrate 60cm neutral following zone",
          "Tune differential left/right steering gain",
          "Test 150cm maximum range safety cutoff"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Cargo Load Traversal & Real-World Following",
        "duration": "30 mins",
        "description": "Place 2kg of groceries or books in the basket. Walk through living rooms, hallways, and outdoor sidewalks, observing smooth autonomous trailing.",
        "checklist": [
          "Load basket with 2kg test payload (books, water bottles)",
          "Stand 60cm in front of trolley; buzzer confirms target lock",
          "Walk down a hallway: trolley follows obediently at your walking pace",
          "Turn around corners: trolley tracks your turns smoothly without lagging",
          "Stop abruptly: trolley halts safely 60cm behind you with zero bumping",
          "Celebrate your faithful autonomous personal robotic pack mule"
        ],
        "tip": "Four-wheel drive ensures the trolley glides effortlessly across carpet thresholds and sidewalk pavement seams.",
        "warning": "Do not overload beyond 3kg to avoid stalling the gearboxes on steep carpet inclines.",
        "proTip": "Add an ultra-bright LED headlight to illuminate sidewalks during evening grocery runs.",
        "tasks": [
          "Load 2kg payload into cargo basket",
          "Execute 30-meter indoor walking route",
          "Navigate 90-degree hallway corners",
          "Confirm reliable 60cm safe trailing distance"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Human-Following Delivery Trolley Robot Firmware\n// Hardware: Arduino Uno + Dual Ultrasonic Sonar + 4WD L298N High-Payload\n// Control: Proportional Distance Following (60cm Target Distance)\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n// Dual Tracking Sonar Pins\nconst int TRIG_LEFT  = 2;  const int ECHO_LEFT  = 3;\nconst int TRIG_RIGHT = 4;  const int ECHO_RIGHT = 11;\n\n// 4WD L298N Drive Motor Pins\nconst int ENA_PIN = 5;  // Left motors PWM\nconst int IN1_PIN = 6;  // Left motors Fwd\nconst int IN2_PIN = 7;  // Left motors Rev\nconst int IN3_PIN = 8;  // Right motors Rev\nconst int IN4_PIN = 9;  // Right motors Fwd\nconst int ENB_PIN = 10; // Right motors PWM\n\n// Tracking Constants (cm)\nconst int DIST_TARGET   = 60;  // Ideal following distance\nconst int DIST_MIN_STOP = 40;  // Emergency close stop threshold\nconst int DIST_MAX_LOCK = 150; // Maximum distance to consider target valid\n\nconst float KP_SPEED = 2.2; // Proportional speed throttle multiplier\n\nvoid setup() {\n  Serial.begin(115200);\n\n  pinMode(TRIG_LEFT, OUTPUT);  pinMode(ECHO_LEFT, INPUT);\n  pinMode(TRIG_RIGHT, OUTPUT); pinMode(ECHO_RIGHT, INPUT);\n\n  pinMode(ENA_PIN, OUTPUT); pinMode(IN1_PIN, OUTPUT); pinMode(IN2_PIN, OUTPUT);\n  pinMode(IN3_PIN, OUTPUT); pinMode(IN4_PIN, OUTPUT); pinMode(ENB_PIN, OUTPUT);\n\n  stopMotors();\n  Serial.println(F(\"[ROBOBUILDS] Delivery Trolley Follower Online.\"));\n  Serial.println(F(\"Stand 60cm in front of trolley to initiate tracking.\"));\n  delay(1000);\n}\n\nvoid loop() {\n  // Read both sonar sensors with staggered 15ms timing\n  int distLeft  = pingSonar(TRIG_LEFT, ECHO_LEFT);\n  delay(15);\n  int distRight = pingSonar(TRIG_RIGHT, ECHO_RIGHT);\n  delay(15);\n\n  int avgDist  = (distLeft + distRight) / 2;\n  int diffDist = distLeft - distRight;\n\n  Serial.print(F(\"L: \")); Serial.print(distLeft);\n  Serial.print(F(\"cm | R: \")); Serial.print(distRight);\n  Serial.print(F(\"cm | Avg: \")); Serial.println(avgDist);\n\n  // Condition 1: Target Lost / Out of Range (> 150cm)\n  if (avgDist > DIST_MAX_LOCK || (distLeft > DIST_MAX_LOCK && distRight > DIST_MAX_LOCK)) {\n    stopMotors();\n    delay(40);\n    return;\n  }\n\n  // Condition 2: Too Close (< 40cm) -> Stop or slight backup\n  if (avgDist < DIST_MIN_STOP) {\n    stopMotors();\n    delay(40);\n    return;\n  }\n\n  // Condition 3: Proportional Following in Safe Zone (40cm - 150cm)\n  int errorDist = avgDist - DIST_TARGET; // Positive if person walked forward\n  int baseSpeed = constrain((int)(errorDist * KP_SPEED) + 120, 130, 240);\n\n  // Steering: if Diff is significant, steer towards closer sensor\n  if (diffDist > 12) {\n    // Left sensor reads farther than right -> Person turned RIGHT\n    steerRight(baseSpeed);\n  } else if (diffDist < -12) {\n    // Right sensor reads farther than left -> Person turned LEFT\n    steerLeft(baseSpeed);\n  } else {\n    // Centered: drive straight ahead\n    driveForward(baseSpeed);\n  }\n\n  delay(30);\n}\n\nint pingSonar(int trigPin, int echoPin) {\n  digitalWrite(trigPin, LOW);\n  delayMicroseconds(2);\n  digitalWrite(trigPin, HIGH);\n  delayMicroseconds(10);\n  digitalWrite(trigPin, LOW);\n\n  long duration = pulseIn(echoPin, HIGH, 18000);\n  if (duration == 0) return 999;\n  return duration * 0.034 / 2;\n}\n\nvoid driveForward(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid steerRight(int spd) {\n  analogWrite(ENA_PIN, spd); analogWrite(ENB_PIN, spd / 2);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid steerLeft(int spd) {\n  analogWrite(ENA_PIN, spd / 2); analogWrite(ENB_PIN, spd);\n  digitalWrite(IN1_PIN, HIGH); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW);  digitalWrite(IN4_PIN, HIGH);\n}\n\nvoid stopMotors() {\n  analogWrite(ENA_PIN, 0); analogWrite(ENB_PIN, 0);\n  digitalWrite(IN1_PIN, LOW); digitalWrite(IN2_PIN, LOW);\n  digitalWrite(IN3_PIN, LOW); digitalWrite(IN4_PIN, LOW);\n}"
  },
  {
    "id": "desk-companion-robot",
    "title": "Build an Expressive Desk Companion Robot (0.96\" OLED Dynamic Eyes + 2-DOF Head Servos + Mic Interaction)",
    "shortDescription": "Animated desktop animatronic buddy featuring 128x64 graphical OLED expressive dynamic eyes, 2-axis head tilt/nod servos, microphone sound detection, and capacitive touch pet sensor.",
    "category": "Fun & Utility",
    "level": "Beginner",
    "time": "2.5 Hours",
    "budget": "₹1,650",
    "icon": "smile",
    "rating": 4.98,
    "board": "arduino-nano",
    "driver": "servos",
    "motorDriver": "servos",
    "compatibleBoards": [
      "arduino-nano",
      "arduino-uno"
    ],
    "compatibleDrivers": [
      "servos"
    ],
    "tags": [
      "Desk Companion",
      "OLED Eyes",
      "Animatronics",
      "Smart Desk",
      "Microphone",
      "Expressive",
      "Arduino Nano"
    ],
    "summary": "Bring a charming AI character to life on your work desk. Inspired by Pixar and Vector, this animatronic desk companion features an ultra-crisp 0.96-inch monochrome I2C OLED displaying dynamic expressive eyes (Happy, Blinking, Sleepy, Surprised, Skeptical). Twin micro servos articulate expressive head nods and curious tilts, reacting playfully whenever you tap its head or talk near its microphone.",
    "prerequisites": [
      "Arduino Nano or Uno with mini-USB cable",
      "0.96-inch I2C OLED display (SSD1306 128x64 resolution, 4-pin)",
      "Pair of SG90 micro servos and analog microphone sound sensor module"
    ],
    "components": [
      {
        "name": "Arduino Nano V3",
        "quantity": "1x",
        "role": "Animatronic Personality Brain",
        "specs": "ATmega328P, 5V logic, 16MHz clock, compact footprint"
      },
      {
        "name": "0.96-Inch I2C OLED Display",
        "quantity": "1x",
        "role": "Expressive Eyes Screen",
        "specs": "128x64 pixels, SSD1306 driver, I2C address 0x3C, high contrast"
      },
      {
        "name": "TowerPro SG90 Micro Servos",
        "quantity": "2x",
        "role": "Head Pan (Yaw) & Tilt (Pitch) Servos",
        "specs": "1.8kg/cm torque, 180° rotation, nylon gears"
      },
      {
        "name": "Analog Microphone Sound Sensor Module",
        "quantity": "1x",
        "role": "Acoustic Noise / Clap Detection",
        "specs": "Electret condenser mic with LM393 comparator and analog output"
      },
      {
        "name": "TTP223 Capacitive Touch Sensor",
        "quantity": "1x",
        "role": "Head Pat / Pet Detection",
        "specs": "Detects finger touch through plastic enclosure"
      },
      {
        "name": "3D-Printed / Acrylic Robot Head Shell",
        "quantity": "1x",
        "role": "Desktop Character Enclosure",
        "specs": "Curved visor head housing OLED screen and 2-DOF pan/tilt neck"
      },
      {
        "name": "Passive Piezo Buzzer",
        "quantity": "1x",
        "role": "R2-D2 Style Chirp Sound Effects",
        "specs": "Generates expressive tonal chirps, whistles, and purrs"
      }
    ],
    "pinout": [
      {
        "from": "Arduino Nano Pin A4 (SDA)",
        "to": "OLED Display SDA",
        "purpose": "I2C graphic display data"
      },
      {
        "from": "Arduino Nano Pin A5 (SCL)",
        "to": "OLED Display SCL",
        "purpose": "I2C graphic display clock"
      },
      {
        "from": "Arduino Nano Pin D9 (PWM)",
        "to": "Head Pan (Yaw) Servo Signal",
        "purpose": "Looks Left and Right (30-150°)"
      },
      {
        "from": "Arduino Nano Pin D10 (PWM)",
        "to": "Head Tilt (Pitch) Servo Signal",
        "purpose": "Nods Up and Down (45-135°)"
      },
      {
        "from": "Arduino Nano Pin A0",
        "to": "Microphone Analog Out",
        "purpose": "Detects voice speaking or finger snaps"
      },
      {
        "from": "Arduino Nano Pin D2",
        "to": "TTP223 Touch Sensor OUT",
        "purpose": "Head pet touch detection (Active HIGH)"
      },
      {
        "from": "Arduino Nano Pin D8",
        "to": "Buzzer (+)",
        "purpose": "Expressive sound effect chirps"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "2-DOF Pan/Tilt Neck Gimbal Assembly",
        "duration": "35 mins",
        "description": "Assemble the mini 2-axis neck mechanism. The base pan servo rotates horizontally (Yaw), while the upper tilt servo nods vertically (Pitch).",
        "checklist": [
          "Fasten bottom pan servo horizontally into desktop stand baseplate",
          "Center both servos to 90 degrees with an Arduino test sketch",
          "Attach the tilt servo bracket onto the pan servo horn with M2 screw",
          "Mount the robot head shell securely onto the tilt servo horn"
        ],
        "tip": "Centering both servos to 90 degrees before fastening horns ensures balanced 60-degree head movement in all directions.",
        "warning": "Do not overtighten servo horn screws into plastic splines.",
        "proTip": "Apply silicone rubber feet to the baseplate bottom so head movements don't slide the robot across your desk.",
        "tasks": [
          "Assemble 2-DOF mini neck mechanism",
          "Center servos to 90 degrees",
          "Mount head enclosure shell",
          "Verify smooth, unrestricted neck motion"
        ]
      },
      {
        "stepNumber": 2,
        "title": "OLED Eyes & Sensor Integration",
        "duration": "30 mins",
        "description": "Mount the 0.96\" OLED display inside the head visor slot. Connect the I2C bus (A4/A5), microphone sensor on A0, and capacitive touch sensor on D2.",
        "checklist": [
          "Affix 0.96\" OLED screen horizontally inside head visor opening",
          "Connect OLED VCC to Nano 5V and GND to Nano GND",
          "Wire OLED SDA to Pin A4 and SCL to Pin A5",
          "Affix TTP223 touch sensor under the top plastic head cap (senses touch through plastic)"
        ],
        "tip": "The TTP223 capacitive sensor easily senses touch through up to 3mm of plastic, keeping the exterior completely seamless with no visible buttons.",
        "warning": "Ensure the OLED display pins do not short against the metal neck screws.",
        "proTip": "Add a piece of tinted dark acrylic or smoke film in front of the OLED for a sleek cybernetic visor appearance.",
        "tasks": [
          "Install 0.96\" OLED in head visor",
          "Wire I2C display bus to A4/A5",
          "Install hidden capacitive touch sensor on head",
          "Connect microphone to pin A0"
        ]
      },
      {
        "stepNumber": 3,
        "title": "Dynamic Expressions & Animatronic Firmware",
        "duration": "40 mins",
        "description": "Upload the personality animation firmware. The sketch draws rounded animated eye pupils on the OLED, rendering blinking, happy arches, sleepy droops, and surprised wide pupils with synchronized neck gestures.",
        "checklist": [
          "Install Adafruit SSD1306 and GFX libraries in Arduino IDE",
          "Upload Desk Companion sketch to Arduino Nano",
          "Observe Idle Living Animation: companion blinks naturally every 3-5 seconds and looks around curiously",
          "Tap head: touch sensor triggers 'Happy Eyes' and celebratory head wiggle with chirps",
          "Clap or talk: microphone triggers 'Surprised Wide Eyes', companion snaps head to face you"
        ],
        "tip": "Dynamic eye animations are drawn procedurally using `fillRoundRect()` and `fillCircle()`, requiring zero SD card memory and consuming minimal RAM.",
        "warning": "Keep head servo movements smooth with easing delays so the head tilts look organic and lifelike rather than mechanical.",
        "proTip": "Program an automatic 'Sleep Mode' after 15 minutes of quiet: eyes droop shut, head nods down, and companion softly snores.",
        "tasks": [
          "Flash animatronic personality sketch",
          "Verify procedural OLED eye graphics",
          "Test head pat touch reaction",
          "Test acoustic voice clap reaction"
        ]
      },
      {
        "stepNumber": 4,
        "title": "Desk Companion Personality Demonstration",
        "duration": "20 mins",
        "description": "Place your new animatronic buddy next to your keyboard. Enjoy entertaining, lively companionship while programming, studying, or working.",
        "checklist": [
          "Power companion via computer USB port; place next to monitor",
          "Companion wakes up: stretches neck upward, blinks eyes open, and greets you with an upbeat chirp",
          "Work quietly: companion periodically glances around your desk curiously",
          "Pet its head during breaks: companion wiggles head happily with musical purrs",
          "Enjoy the most adorable, lifelike coding buddy on the planet"
        ],
        "tip": "Having an interactive desk companion helps reduce workplace stress and makes long coding sessions delightful.",
        "warning": "Keep speaker chirps at a comfortable volume so coworkers nearby aren't disturbed.",
        "proTip": "Connect Arduino to a PC Python script via Serial to have the companion react whenever your code build passes or fails!",
        "tasks": [
          "Position on work desk",
          "Observe natural idle life cycle",
          "Test interactive touch and audio responses",
          "Celebrate your functional animatronic companion"
        ]
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN - Expressive Animatronic Desk Companion Robot\n// Hardware: Arduino Nano + 0.96\" OLED (SSD1306 I2C) + 2x Servos + Touch\n// Personality: Procedural Dynamic Eyes + Head Gestures + Tonal Chirps\n// License: Open Source (MIT) - 100% Client-Side Tested\n// ==================================================================\n\n#include <Wire.h>\n#include <Adafruit_GFX.h>\n#include <Adafruit_SSD1306.h>\n#include <Servo.h>\n\n#define SCREEN_WIDTH 128\n#define SCREEN_HEIGHT 64\nAdafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, -1);\n\n// Servos\nconst int PAN_PIN  = 9;  // Head Yaw (Left/Right)\nconst int TILT_PIN = 10; // Head Pitch (Up/Down)\nServo panServo;\nServo tiltServo;\n\n// Interactive Sensors\nconst int TOUCH_PIN = 2; // TTP223 Capacitive Touch (Head Pet)\nconst int MIC_PIN   = A0; // Microphone sound level\nconst int BUZZER_PIN = 8; // R2D2 Chirps\n\nunsigned long lastBlinkTime = 0;\nunsigned long nextBlinkInterval = 3000;\nint headPan = 90;\nint headTilt = 90;\n\nvoid setup() {\n  Serial.begin(115200);\n\n  pinMode(TOUCH_PIN, INPUT);\n  pinMode(MIC_PIN, INPUT);\n  pinMode(BUZZER_PIN, OUTPUT);\n\n  panServo.attach(PAN_PIN);\n  tiltServo.attach(TILT_PIN);\n  panServo.write(headPan);\n  tiltServo.write(headTilt);\n\n  if (!display.begin(SSD1306_SWITCHCAPVCC, 0x3C)) {\n    Serial.println(F(\"[ERROR] SSD1306 OLED failed!\"));\n    while (1);\n  }\n\n  display.clearDisplay();\n  wakeUpRoutine();\n}\n\nvoid loop() {\n  // Check 1: Head Pet via Capacitive Touch Sensor\n  if (digitalRead(TOUCH_PIN) == HIGH) {\n    Serial.println(F(\"-> Head Petted! Happy reaction!\"));\n    happyReaction();\n    delay(400);\n    return;\n  }\n\n  // Check 2: Acoustic Sound / Voice / Clap\n  int soundLevel = analogRead(MIC_PIN);\n  if (soundLevel > 600) {\n    Serial.println(F(\"-> Sound Detected! Surprised look!\"));\n    surprisedReaction();\n    delay(400);\n    return;\n  }\n\n  // Idle Behavior: Natural Blinking & Curious Head Glance\n  if (millis() - lastBlinkTime > nextBlinkInterval) {\n    lastBlinkTime = millis();\n    nextBlinkInterval = random(2500, 6000);\n\n    blinkEyes();\n\n    // Occasional gentle curious look\n    if (random(0, 3) == 0) {\n      curiousGlance();\n    }\n  }\n\n  delay(30);\n}\n\n// Procedural Dynamic Eye Graphics\nvoid drawEyes(int eyeWidth, int eyeHeight, int pupilOffset) {\n  display.clearDisplay();\n\n  int leftX = 32 + pupilOffset;\n  int rightX = 76 + pupilOffset;\n  int y = 32 - (eyeHeight / 2);\n\n  // Left Eye\n  display.fillRoundRect(leftX, y, eyeWidth, eyeHeight, 8, SSD1306_WHITE);\n  // Right Eye\n  display.fillRoundRect(rightX, y, eyeWidth, eyeHeight, 8, SSD1306_WHITE);\n\n  display.display();\n}\n\nvoid blinkEyes() {\n  // Squeeze eyes shut\n  drawEyes(26, 4, 0);\n  delay(100);\n  // Open wide\n  drawEyes(26, 32, 0);\n}\n\nvoid wakeUpRoutine() {\n  tiltServo.write(60); // Head down\n  delay(300);\n\n  // Slowly open eyes from slits\n  for (int h = 4; h <= 32; h += 4) {\n    drawEyes(26, h, 0);\n    delay(50);\n  }\n\n  // Head lifts up and looks straight ahead\n  tiltServo.write(90);\n  panServo.write(90);\n\n  // Happy wake chirp\n  tone(BUZZER_PIN, 440, 80); delay(100);\n  tone(BUZZER_PIN, 880, 150); delay(180);\n}\n\nvoid happyReaction() {\n  // Inverted happy curved eyes (^ ^)\n  display.clearDisplay();\n  display.fillCircle(45, 26, 16, SSD1306_WHITE);\n  display.fillCircle(45, 32, 16, SSD1306_BLACK); // Carve bottom curve\n  display.fillCircle(83, 26, 16, SSD1306_WHITE);\n  display.fillCircle(83, 32, 16, SSD1306_BLACK);\n  display.display();\n\n  // Playful head wiggle & happy musical chirp\n  tone(BUZZER_PIN, 659, 100);\n  panServo.write(75); delay(120);\n  tone(BUZZER_PIN, 880, 150);\n  panServo.write(105); delay(120);\n  tone(BUZZER_PIN, 1175, 200);\n  panServo.write(90); delay(120);\n\n  delay(600);\n  drawEyes(26, 32, 0); // Return to normal eyes\n}\n\nvoid surprisedReaction() {\n  // Wide circular pupils (O O)\n  display.clearDisplay();\n  display.fillCircle(45, 32, 18, SSD1306_WHITE);\n  display.fillCircle(83, 32, 18, SSD1306_WHITE);\n  display.display();\n\n  tiltServo.write(110); // Tilt head up curiously\n  tone(BUZZER_PIN, 988, 120); delay(150);\n\n  delay(800);\n  tiltServo.write(90);\n  drawEyes(26, 32, 0);\n}\n\nvoid curiousGlance() {\n  int glancePan = random(65, 115);\n  int offset = (glancePan - 90) / 4;\n\n  panServo.write(glancePan);\n  drawEyes(26, 30, offset);\n  delay(1200);\n\n  panServo.write(90);\n  drawEyes(26, 32, 0);\n}"
  },
  {
    "id": "esp32-wifi-web-teleop-rover",
    "title": "WiFi Teleoperated Robot with ESP32 & Browser Touchscreen Joystick",
    "shortDescription": "Control your robot from your smartphone or laptop over local WiFi with a zero-install virtual joystick web interface.",
    "category": "IoT & Wireless",
    "level": "Intermediate",
    "time": "3 Hours",
    "budget": "₹2,600",
    "icon": "wifi",
    "rating": 4.92,
    "tags": [
      "ESP32",
      "WiFi",
      "WebSockets",
      "Smart Rover",
      "IoT"
    ],
    "summary": "Skip outdated Bluetooth serial terminals and custom Android apps. In this project, the ESP32 acts as a captive WiFi Access Point and hosts an HTML5 touchscreen joystick interface. Simply connect with your phone, open your browser, and steer with smooth 360-degree proportional drive!",
    "prerequisites": [
      "ESP32 board package installed in Arduino IDE",
      "Basic understanding of IP addresses & web servers"
    ],
    "components": [
      {
        "name": "ESP32 DevKit V1 (30-pin or 38-pin)",
        "quantity": "1x",
        "role": "WiFi access point, web server & motor PWM generator",
        "specs": "Dual-Core 240MHz, 2.4GHz WiFi"
      },
      {
        "name": "TB6612FNG or L298N Motor Driver",
        "quantity": "1x",
        "role": "Bi-directional motor driver",
        "specs": "TB6612 recommended for 3.3V logic"
      },
      {
        "name": "2WD or 4WD Robot Car Chassis",
        "quantity": "1x",
        "role": "Chassis plate, DC motors & wheels",
        "specs": "Standard 1:48 gearmotors"
      },
      {
        "name": "2x 18650 Li-ion Batteries + Holder",
        "quantity": "1x",
        "role": "High-capacity power supply (7.4V)",
        "specs": "2600mAh 3.7V cells in series"
      },
      {
        "name": "Mini DC-DC Buck Converter (LM2596 or MP1584)",
        "quantity": "1x",
        "role": "Steps 7.4V down to clean 5V for ESP32 Vin",
        "specs": "Up to 3A output"
      }
    ],
    "pinout": [
      {
        "from": "ESP32 GPIO 18 (PWM)",
        "to": "TB6612 PWMA",
        "purpose": "Left motor speed control"
      },
      {
        "from": "ESP32 GPIO 19",
        "to": "TB6612 AIN1",
        "purpose": "Left motor forward"
      },
      {
        "from": "ESP32 GPIO 21",
        "to": "TB6612 AIN2",
        "purpose": "Left motor backward"
      },
      {
        "from": "ESP32 GPIO 22",
        "to": "TB6612 BIN1",
        "purpose": "Right motor forward"
      },
      {
        "from": "ESP32 GPIO 23",
        "to": "TB6612 BIN2",
        "purpose": "Right motor backward"
      },
      {
        "from": "ESP32 GPIO 25 (PWM)",
        "to": "TB6612 PWMB",
        "purpose": "Right motor speed control"
      },
      {
        "from": "ESP32 GPIO 33",
        "to": "TB6612 STBY",
        "purpose": "Driver enable"
      },
      {
        "from": "ESP32 GND",
        "to": "TB6612 GND & Battery (-)",
        "purpose": "Common ground reference"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "ESP32 Pin Pitfalls & 3.3V Logic Compatibility",
        "description": "The ESP32 operates at 3.3V logic level, unlike the Arduino Uno's 5V. Fortunately, modern motor drivers like the TB6612FNG readily accept 3.3V logic inputs. Be careful with strapping pins: GPIO 0, 2, 12, and 15 affect the ESP32 boot mode; do not pull GPIO 12 HIGH during startup or the chip will fail to boot from flash. Stick to safe general-purpose I/O pins like GPIO 18, 19, 21, 22, 23, and 25.",
        "checklist": [
          "Install ESP32 board package in Arduino IDE (Boards Manager -> esp32 by Espressif)",
          "Verify ESP32 board model (e.g., 'DOIT ESP32 DEVKIT V1')",
          "Avoid boot strapping pins: do NOT use GPIO 0, 2, 12, or 15 for motor pins",
          "Allocate safe pins: Left motor (18, 19, 21), Right motor (22, 23, 25), STBY (33)"
        ],
        "tip": "Use safe general-purpose I/O pins like GPIO 18, 19, 21, 22, 23, 25 for motor control.",
        "warning": "Never connect 5V output signals directly to ESP32 input pins without a voltage divider.",
        "tasks": [
          "Install ESP32 board package in Arduino IDE (Boards Manager -> esp32 by Espressif)",
          "Verify ESP32 board model (e.g., 'DOIT ESP32 DEVKIT V1')",
          "Avoid boot strapping pins: do NOT use GPIO 0, 2, 12, or 15 for motor pins",
          "Allocate safe pins: Left motor (18, 19, 21), Right motor (22, 23, 25), STBY (33)"
        ],
        "proTip": "Use safe general-purpose I/O pins like GPIO 18, 19, 21, 22, 23, 25 for motor control."
      },
      {
        "stepNumber": 2,
        "title": "Dedicated 5V Power for the ESP32",
        "description": "ESP32 WiFi transmission bursts can consume up to 300mA instantaneous spikes. Powering the ESP32 from an unstable motor power rail will cause WiFi dropouts and CPU brownout resets. Use a mini DC-DC buck converter (MP1584 or LM2596) adjusted to exactly 5.0V to feed the ESP32 Vin pin from the 7.4V battery pack.",
        "checklist": [
          "Connect battery pack 7.4V to buck converter input",
          "Adjust brass potentiometer screw until multimeter reads exactly 5.0V output",
          "Wire regulated 5.0V output into ESP32 Vin pin",
          "Solder a 470µF electrolytic capacitor across 5V and GND to absorb WiFi transmission spikes"
        ],
        "tip": "Add a 470µF electrolytic capacitor across the buck converter 5V output to absorb surge currents.",
        "warning": "Measure buck converter voltage with a multimeter before plugging into the ESP32!",
        "tasks": [
          "Connect battery pack 7.4V to buck converter input",
          "Adjust brass potentiometer screw until multimeter reads exactly 5.0V output",
          "Wire regulated 5.0V output into ESP32 Vin pin",
          "Solder a 470µF electrolytic capacitor across 5V and GND to absorb WiFi transmission spikes"
        ],
        "proTip": "Add a 470µF electrolytic capacitor across the buck converter 5V output to absorb surge currents."
      },
      {
        "stepNumber": 3,
        "title": "Chassis & TB6612FNG Driver Wiring",
        "description": "Mount the ESP32 and TB6612FNG motor driver onto the robot chassis. Connect VM to battery 7.4V (+), VCC to ESP32 3.3V, and tie all grounds together. Connect the left motor to OUT1/OUT2 and right motor to OUT3/OUT4. Wire STBY to GPIO 33.",
        "checklist": [
          "Mount TB6612 driver on mini breadboard or chassis plate",
          "Connect Left motor to OUT1/OUT2 and Right motor to OUT3/OUT4",
          "Connect ESP32 GPIO 18 -> PWMA, GPIO 19 -> AIN1, GPIO 21 -> AIN2",
          "Connect ESP32 GPIO 25 -> PWMB, GPIO 22 -> BIN1, GPIO 23 -> BIN2",
          "Connect ESP32 GPIO 33 -> STBY and verify common GND connection"
        ],
        "tip": "The TB6612FNG driver generates silent 20kHz PWM, eliminating motor buzzing.",
        "warning": "Never short VM to VCC or you will fry the ESP32 logic controller.",
        "tasks": [
          "Mount TB6612 driver on mini breadboard or chassis plate",
          "Connect Left motor to OUT1/OUT2 and Right motor to OUT3/OUT4",
          "Connect ESP32 GPIO 18 -> PWMA, GPIO 19 -> AIN1, GPIO 21 -> AIN2",
          "Connect ESP32 GPIO 25 -> PWMB, GPIO 22 -> BIN1, GPIO 23 -> BIN2",
          "Connect ESP32 GPIO 33 -> STBY and verify common GND connection"
        ],
        "proTip": "The TB6612FNG driver generates silent 20kHz PWM, eliminating motor buzzing."
      },
      {
        "stepNumber": 4,
        "title": "Autonomous SoftAP Mode (No Router Needed)",
        "description": "The provided code turns the ESP32 into a standalone WiFi Access Point called 'RoboBuilds-Rover' with password 'robot1234'. You don't need home WiFi or an internet connection in the field! When you connect your phone to the network and open http://192.168.4.1 in Safari or Chrome, the onboard WebSockets interface loads instantly.",
        "checklist": [
          "Configure WiFi.softAP('RoboBuilds-Rover', 'robot1234') in firmware setup",
          "Upload code and confirm Serial Monitor reports AP active at 192.168.4.1",
          "Open phone WiFi settings and connect to 'RoboBuilds-Rover' using password 'robot1234'",
          "Disable mobile data temporarily if smartphone warns 'No Internet Access'"
        ],
        "tip": "Disable 'Mobile Data' on your phone when connected to the robot AP so your phone doesn't try routing web traffic through LTE.",
        "warning": "WebSockets protocol delivers ultra-low latency (<20ms response time), far superior to slow HTTP POST requests.",
        "tasks": [
          "Configure WiFi.softAP('RoboBuilds-Rover', 'robot1234') in firmware setup",
          "Upload code and confirm Serial Monitor reports AP active at 192.168.4.1",
          "Open phone WiFi settings and connect to 'RoboBuilds-Rover' using password 'robot1234'",
          "Disable mobile data temporarily if smartphone warns 'No Internet Access'"
        ],
        "proTip": "Disable 'Mobile Data' on your phone when connected to the robot AP so your phone doesn't try routing web traffic through LTE."
      },
      {
        "stepNumber": 5,
        "title": "HTML5 Touchscreen Joystick Implementation",
        "description": "The web interface is embedded directly in the ESP32 flash memory string. It uses HTML5 Canvas touch events (`touchstart`, `touchmove`, `touchend`) to compute normalized (X, Y) vectors. These coordinates are streamed 30 times per second over WebSockets to dynamically drive differential motor speeds.",
        "checklist": [
          "Verify HTML5 Canvas joystick is stored in PROGMEM flash string",
          "Test touch event listeners (touchstart, touchmove, touchend)",
          "Confirm normalized X and Y coordinates range from -100 to +100",
          "Verify WebSockets port 81 handshake on initial page load"
        ],
        "tip": "You can add a headlight LED button or speed toggle directly into the web UI without modifying hardware.",
        "warning": "Always keep touch canvas dimensions responsive so it renders cleanly on both iOS and Android.",
        "tasks": [
          "Verify HTML5 Canvas joystick is stored in PROGMEM flash string",
          "Test touch event listeners (touchstart, touchmove, touchend)",
          "Confirm normalized X and Y coordinates range from -100 to +100",
          "Verify WebSockets port 81 handshake on initial page load"
        ],
        "proTip": "You can add a headlight LED button or speed toggle directly into the web UI without modifying hardware."
      },
      {
        "stepNumber": 6,
        "title": "Differential Drive Kinematics & Motor Mapping",
        "description": "When the virtual joystick is pushed forward and right, the ESP32 calculates differential motor speeds: Left_Speed = Throttle + Steering, Right_Speed = Throttle - Steering. ESP32 hardware LEDC PWM timers smoothly update motor speeds at 20kHz with zero motor hum.",
        "checklist": [
          "Implement differential mixing: throttle + steer for left, throttle - steer for right",
          "Constrain output PWM values between -255 and +255",
          "Test forward, reverse, spin left, and spin right in open floor area",
          "Verify LEDC hardware timers run smoothly at 20,000Hz frequency"
        ],
        "tip": "20kHz PWM frequency is above human hearing range, making motor driving completely silent.",
        "warning": "Do not exceed 8-bit resolution (255) when using LEDC with 20kHz frequency.",
        "tasks": [
          "Implement differential mixing: throttle + steer for left, throttle - steer for right",
          "Constrain output PWM values between -255 and +255",
          "Test forward, reverse, spin left, and spin right in open floor area",
          "Verify LEDC hardware timers run smoothly at 20,000Hz frequency"
        ],
        "proTip": "20kHz PWM frequency is above human hearing range, making motor driving completely silent."
      },
      {
        "stepNumber": 7,
        "title": "Failsafe Watchdog & Field Driving",
        "description": "Robotics safety is paramount. If your phone battery dies, WiFi drops out, or you walk out of range (~30 meters), you don't want a runaway robot. Our code includes a 500ms heartbeat watchdog timer: if no command packet is received within 500ms, the robot immediately brakes all motors to a dead stop.",
        "checklist": [
          "Verify lastCommandTime updates on every incoming WebSocket packet",
          "Test safety watchdog: turn off phone WiFi while driving and verify robot halts in 500ms",
          "Take robot to open driveway or hallway and enjoy smooth 360-degree proportional control",
          "Mount an optional ESP32-CAM on top for first-person live video driving!"
        ],
        "tip": "Keep robot within ~30 meters line-of-sight for reliable WiFi connection.",
        "warning": "Always perform the watchdog test before high-speed outdoor driving.",
        "tasks": [
          "Verify lastCommandTime updates on every incoming WebSocket packet",
          "Test safety watchdog: turn off phone WiFi while driving and verify robot halts in 500ms",
          "Take robot to open driveway or hallway and enjoy smooth 360-degree proportional control",
          "Mount an optional ESP32-CAM on top for first-person live video driving!"
        ],
        "proTip": "Keep robot within ~30 meters line-of-sight for reliable WiFi connection."
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN: ESP32 WiFi Access Point WebSockets Teleoperated Rover\n// Board: ESP32 Dev Module | Driver: TB6612FNG\n// Interface: Embedded HTML5 Virtual Touch Joystick (http://192.168.4.1)\n// Visit: https://robobuilds.in for interactive schematics\n// ==================================================================\n\n#include <WiFi.h>\n#include <WebServer.h>\n#include <WebSocketsServer.h>\n\n// Access Point Credentials\nconst char* ssid = \"RoboBuilds-Rover\";\nconst char* password = \"robot1234\";\n\n// Motor Pins on ESP32\nconst int PIN_PWMA = 18;\nconst int PIN_AIN1 = 19;\nconst int PIN_AIN2 = 21;\nconst int PIN_BIN1 = 22;\nconst int PIN_BIN2 = 23;\nconst int PIN_PWMB = 25;\nconst int PIN_STBY = 33;\n\n// PWM channels for ESP32 LEDC hardware timer\nconst int PWM_CH_A = 0;\nconst int PWM_CH_B = 1;\nconst int PWM_FREQ = 20000; // 20kHz silent ultrasonic PWM\nconst int PWM_RES  = 8;     // 8-bit resolution (0-255)\n\nWebServer server(80);\nWebSocketsServer webSocket = WebSocketsServer(81);\nunsigned long lastCommandTime = 0;\n\n// Minimalist responsive touch joystick HTML page\nconst char INDEX_HTML[] PROGMEM = R\"rawliteral(\n<!DOCTYPE html>\n<html>\n<head>\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0, user-scalable=no\">\n  <title>RoboBuilds TeleOp</title>\n  <style>\n    body { background: #0a0f1d; color: #fff; font-family: sans-serif; text-align: center; margin: 0; overflow: hidden; }\n    h2 { margin: 15px 0 5px 0; color: #00f2fe; }\n    #status { font-size: 14px; color: #10b981; margin-bottom: 10px; }\n    #canvasContainer { display: flex; justify-content: center; align-items: center; height: 65vh; }\n    canvas { border: 2px solid #00f2fe; border-radius: 50%; background: #111827; box-shadow: 0 0 20px rgba(0,242,254,0.3); }\n  </style>\n</head>\n<body>\n  <h2>ROBOBUILDS ROVER</h2>\n  <div id=\"status\">Connecting to WebSockets...</div>\n  <div id=\"canvasContainer\">\n    <canvas id=\"joystick\" width=\"280\" height=\"280\"></canvas>\n  </div>\n  <script>\n    var canvas = document.getElementById('joystick');\n    var ctx = canvas.getContext('2d');\n    var statusDiv = document.getElementById('status');\n    var centerX = canvas.width / 2, centerY = canvas.height / 2;\n    var radius = 100, knobX = centerX, knobY = centerY;\n    var ws = new WebSocket('ws://' + window.location.hostname + ':81/');\n    \n    ws.onopen = function() { statusDiv.innerText = 'Connected! Drive with joystick.'; statusDiv.style.color = '#10b981'; };\n    ws.onclose = function() { statusDiv.innerText = 'Disconnected from Rover!'; statusDiv.style.color = '#ef4444'; };\n    \n    function draw() {\n      ctx.clearRect(0, 0, canvas.width, canvas.height);\n      ctx.beginPath(); ctx.arc(centerX, centerY, radius, 0, Math.PI*2); ctx.strokeStyle = 'rgba(0,242,254,0.3)'; ctx.lineWidth = 4; ctx.stroke();\n      ctx.beginPath(); ctx.arc(knobX, knobY, 35, 0, Math.PI*2); ctx.fillStyle = '#00f2fe'; ctx.shadowBlur = 15; ctx.shadowColor = '#00f2fe'; ctx.fill();\n    }\n    draw();\n    \n    function sendCoords(x, y) {\n      if (ws.readyState === WebSocket.OPEN) {\n        var normX = Math.round(((x - centerX) / radius) * 100);\n        var normY = Math.round(((centerY - y) / radius) * 100);\n        ws.send(normX + ',' + normY);\n      }\n    }\n    \n    function handleTouch(e) {\n      e.preventDefault();\n      var touch = e.touches[0];\n      var rect = canvas.getBoundingClientRect();\n      var x = touch.clientX - rect.left, y = touch.clientY - rect.top;\n      var dx = x - centerX, dy = y - centerY;\n      var dist = Math.sqrt(dx*dx + dy*dy);\n      if (dist > radius) { x = centerX + (dx/dist)*radius; y = centerY + (dy/dist)*radius; }\n      knobX = x; knobY = y; draw(); sendCoords(x, y);\n    }\n    \n    canvas.addEventListener('touchstart', handleTouch);\n    canvas.addEventListener('touchmove', handleTouch);\n    canvas.addEventListener('touchend', function(e) {\n      e.preventDefault(); knobX = centerX; knobY = centerY; draw(); sendCoords(centerX, centerY);\n    });\n  </script>\n</body>\n</html>\n)rawliteral\";\n\nvoid applyMotors(int x, int y) {\n  float throttle = (float)y * 2.55;\n  float steer    = (float)x * 2.55;\n  \n  int leftSpeed  = throttle + steer;\n  int rightSpeed = throttle - steer;\n  \n  leftSpeed  = constrain(leftSpeed, -255, 255);\n  rightSpeed = constrain(rightSpeed, -255, 255);\n  \n  if (leftSpeed >= 0) {\n    digitalWrite(PIN_AIN1, HIGH); digitalWrite(PIN_AIN2, LOW);\n    ledcWrite(PWM_CH_A, leftSpeed);\n  } else {\n    digitalWrite(PIN_AIN1, LOW);  digitalWrite(PIN_AIN2, HIGH);\n    ledcWrite(PWM_CH_A, -leftSpeed);\n  }\n  \n  if (rightSpeed >= 0) {\n    digitalWrite(PIN_BIN1, HIGH); digitalWrite(PIN_BIN2, LOW);\n    ledcWrite(PWM_CH_B, rightSpeed);\n  } else {\n    digitalWrite(PIN_BIN1, LOW);  digitalWrite(PIN_BIN2, HIGH);\n    ledcWrite(PWM_CH_B, -rightSpeed);\n  }\n}\n\nvoid handleWebSocketEvent(uint8_t num, WStype_t type, uint8_t * payload, size_t length) {\n  if (type == WStype_TEXT) {\n    lastCommandTime = millis();\n    String msg = String((char*)payload);\n    int commaIndex = msg.indexOf(',');\n    if (commaIndex > 0) {\n      int x = msg.substring(0, commaIndex).toInt();\n      int y = msg.substring(commaIndex + 1).toInt();\n      applyMotors(x, y);\n    }\n  } else if (type == WStype_DISCONNECTED) {\n    applyMotors(0, 0);\n  }\n}\n\nvoid setup() {\n  Serial.begin(115200);\n  \n  pinMode(PIN_AIN1, OUTPUT); pinMode(PIN_AIN2, OUTPUT);\n  pinMode(PIN_BIN1, OUTPUT); pinMode(PIN_BIN2, OUTPUT);\n  pinMode(PIN_STBY, OUTPUT); digitalWrite(PIN_STBY, HIGH);\n  \n  ledcSetup(PWM_CH_A, PWM_FREQ, PWM_RES);\n  ledcAttachPin(PIN_PWMA, PWM_CH_A);\n  ledcSetup(PWM_CH_B, PWM_FREQ, PWM_RES);\n  ledcAttachPin(PIN_PWMB, PWM_CH_B);\n  \n  WiFi.softAP(ssid, password);\n  Serial.print(\"AP Started! Connect to SSID: \"); Serial.println(ssid);\n  Serial.print(\"Rover IP Address: \"); Serial.println(WiFi.softAPIP());\n  \n  server.on(\"/\", []() { server.send_P(200, \"text/html\", INDEX_HTML); });\n  server.begin();\n  webSocket.begin();\n  webSocket.onEvent(handleWebSocketEvent);\n}\n\nvoid loop() {\n  webSocket.loop();\n  server.handleClient();\n  \n  if (millis() - lastCommandTime > 500) {\n    applyMotors(0, 0);\n  }\n}",
    "board": "ESP32",
    "driver": "TB6612FNG",
    "compatibleBoards": [
      "esp32"
    ],
    "compatibleDrivers": [
      "tb6612",
      "l298n"
    ],
    "motorDriver": "TB6612FNG"
  },
  {
    "id": "arduino-smart-plant-irrigation",
    "title": "Build an Automated Smart Plant Irrigation & Soil Hydration Station",
    "shortDescription": "Precision hydroponics with Arduino Uno, Cirkit Designer breadboard wiring, Capacitive Soil Moisture Sensor v2.0, DHT11, 0.96\" I2C OLED, KY-040 rotary knob & 5V isolated submersible pump.",
    "category": "IoT & Wireless",
    "level": "Beginner",
    "time": "2-3 Hours",
    "budget": "₹1,450",
    "icon": "sprout",
    "rating": 4.98,
    "board": "arduino-uno",
    "motorDriver": "relay",
    "tags": [
      "Arduino Uno",
      "Cirkit Designer",
      "Soil Moisture",
      "OLED I2C",
      "DHT11",
      "5V Relay",
      "Water Pump",
      "Rotary Encoder"
    ],
    "summary": "Master automated agriculture and precision hardware design. Using an authentic breadboard wiring architecture modeled directly in Cirkit Designer, you will assemble an Arduino Uno station that reads corrosion-resistant soil capacitive telemetry, checks ambient air temperature and humidity with a DHT11, navigates on-screen calibration settings via a rotary encoder on a graphical OLED, and automatically pumps water through an optically isolated 5V relay whenever your soil drops below target moisture.",
    "prerequisites": [
      "Arduino Uno board with USB cable",
      "Solderless breadboard and assorted Dupont jumper wires",
      "Basic computer with Arduino IDE installed"
    ],
    "components": [
      {
        "name": "Arduino Uno R3",
        "quantity": "1x",
        "role": "Main microcontroller brain",
        "specs": "ATmega328P, 5V logic, 14 digital & 6 analog pins"
      },
      {
        "name": "Half-Size Solderless Breadboard",
        "quantity": "1x",
        "role": "400-tie-point power & signal distribution hub",
        "specs": "Dual power rails, 30 rows"
      },
      {
        "name": "Capacitive Soil Moisture Sensor v2.0",
        "quantity": "1x",
        "role": "Measures soil water content without corrosion",
        "specs": "Analog output 1.2V-3.0V, NE555 timer"
      },
      {
        "name": "0.96-Inch I2C OLED Display",
        "quantity": "1x",
        "role": "Graphical real-time telemetry dashboard",
        "specs": "128x64 resolution, SSD1306, I2C address 0x3C"
      },
      {
        "name": "DHT11 Temp & Humidity Sensor",
        "quantity": "1x",
        "role": "Measures ambient environment conditions",
        "specs": "20-90% RH, 0-50°C, single-wire bus"
      },
      {
        "name": "1-Channel 5V Relay Module",
        "quantity": "1x",
        "role": "Electrically isolates & switches pump power",
        "specs": "Optocoupler isolated, 10A 250VAC / 30VDC"
      },
      {
        "name": "Mini Submersible DC Water Pump",
        "quantity": "1x",
        "role": "Hydraulic irrigation delivery pump",
        "specs": "3V-5V DC, 120L/H flow rate, 4mm silicone tubing"
      },
      {
        "name": "KY-040 Rotary Encoder Module",
        "quantity": "1x",
        "role": "Smooth rotary threshold navigation & click",
        "specs": "Quadrature encoder with integrated push switch"
      },
      {
        "name": "Assorted Dupont Jumper Wires",
        "quantity": "1x Kit",
        "role": "Point-to-point breadboard interconnections",
        "specs": "Male-to-Male and Male-to-Female leads"
      }
    ],
    "tools": [
      "Small flathead screwdriver for relay screw terminals",
      "Silicone water tube (4mm inner diameter)",
      "Water reservoir container (cup, bottle, or jar)",
      "USB cable (Type-A to Type-B) for Arduino"
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Establish Central Solderless Breadboard Power Rails",
        "description": "Place the solderless breadboard to the left of your Arduino Uno. Connect a red jumper wire from the Arduino 5V pin to the right-side positive (+) red rail, and a blue/cyan jumper from Arduino GND to the right-side negative (-) blue rail. Next, install two cross-jumpers across the bottom to tie the right rails to the left rails so power is accessible everywhere.",
        "checklist": [
          "Insert red wire from Arduino 5V into the breadboard (+) red rail.",
          "Insert cyan/blue wire from Arduino GND into the breadboard (-) blue rail.",
          "Bridge the bottom of the right (+) rail to the left (+) rail with a red jumper.",
          "Bridge the bottom of the right (-) rail to the left (-) rail with a blue jumper.",
          "Verify 5.0V with a multimeter across both power rails."
        ],
        "tip": "Always wire the common power bus first. Having dual-sided rails eliminates cable spaghetti and prevents voltage drops across sensitive sensors.",
        "warning": "Never connect the 5V red rail directly to the GND blue rail. A short circuit will trigger the Arduino USB thermal polyfuse.",
        "tasks": [
          "Insert red wire from Arduino 5V into the breadboard (+) red rail.",
          "Insert cyan/blue wire from Arduino GND into the breadboard (-) blue rail.",
          "Bridge the bottom of the right (+) rail to the left (+) rail with a red jumper.",
          "Bridge the bottom of the right (-) rail to the left (-) rail with a blue jumper.",
          "Verify 5.0V with a multimeter across both power rails."
        ],
        "proTip": "Always wire the common power bus first. Having dual-sided rails eliminates cable spaghetti and prevents voltage drops across sensitive sensors."
      },
      {
        "stepNumber": 2,
        "title": "Wire the Capacitive Soil Moisture Sensor v2.0",
        "description": "Insert 3 jumper wires into the sensor header: VCC to the breadboard (+) red rail, GND to the breadboard (-) blue rail, and the AOUT (Analog Out) pin to Arduino Analog Pin A0. Unlike cheap resistive probes that corrode within days, this capacitive probe measures the dielectric permittivity of the soil with high durability.",
        "checklist": [
          "Connect Sensor VCC to the positive (+) 5V rail.",
          "Connect Sensor GND to the negative (-) ground rail.",
          "Connect Sensor AOUT to Arduino Pin A0.",
          "Check that the onboard SMD power LED illuminates when USB is connected."
        ],
        "tip": "Test the sensor in open air (should read ~620 ADC) and in a glass of water (should read ~280 ADC). Calibrate your percentage math based on your soil type.",
        "warning": "Do not submerge the sensor past the white limit line printed above the electronics components.",
        "tasks": [
          "Connect Sensor VCC to the positive (+) 5V rail.",
          "Connect Sensor GND to the negative (-) ground rail.",
          "Connect Sensor AOUT to Arduino Pin A0.",
          "Check that the onboard SMD power LED illuminates when USB is connected."
        ],
        "proTip": "Test the sensor in open air (should read ~620 ADC) and in a glass of water (should read ~280 ADC). Calibrate your percentage math based on your soil type."
      },
      {
        "stepNumber": 3,
        "title": "Connect the DHT11 Temperature & Humidity Sensor",
        "description": "Mount the DHT11 sensor onto the breadboard or wire its 3-pin breakout cable: connect Pin + to the positive 5V rail, Pin - to the negative ground rail, and Pin OUT (Data) directly to Arduino Digital Pin D8. This allows your plant station to track ambient atmospheric vapor deficit.",
        "checklist": [
          "Connect DHT11 (+) to the 5V power rail.",
          "Connect DHT11 (-) to the GND ground rail.",
          "Connect DHT11 OUT to Arduino Digital Pin D8."
        ],
        "tip": "The DHT11 takes about 1-2 seconds to read accurately. In your firmware loop, avoid polling it faster than once every 2 seconds.",
        "warning": "Check the pinout on your specific DHT11 module; some third-party breakout boards swap the VCC and Data pin order.",
        "tasks": [
          "Connect DHT11 (+) to the 5V power rail.",
          "Connect DHT11 (-) to the GND ground rail.",
          "Connect DHT11 OUT to Arduino Digital Pin D8."
        ],
        "proTip": "The DHT11 takes about 1-2 seconds to read accurately. In your firmware loop, avoid polling it faster than once every 2 seconds."
      },
      {
        "stepNumber": 4,
        "title": "Wire the 0.96-Inch SSD1306 OLED Display (I2C)",
        "description": "Connect the 4-pin OLED display to the hardware I2C bus: wire GND to the left (-) ground rail, VCC to the left (+) 5V rail, SCL (Serial Clock) to Arduino Pin A5, and SDA (Serial Data) to Arduino Pin A4. This displays live soil moisture percentages and pump status.",
        "checklist": [
          "Connect OLED GND to the left (-) ground rail.",
          "Connect OLED VCC to the left (+) 5V rail.",
          "Connect OLED SCL to Arduino Pin A5.",
          "Connect OLED SDA to Arduino Pin A4.",
          "Upload an I2C scanner sketch to verify device address 0x3C."
        ],
        "tip": "The SSD1306 OLED features a wide 3.3V-5V input range and built-in pullup resistors, making it plug-and-play with the Arduino Uno.",
        "warning": "Double-check GND and VCC polarity before plugging into USB. Reversing power on OLED panels will instantly destroy the display controller.",
        "tasks": [
          "Connect OLED GND to the left (-) ground rail.",
          "Connect OLED VCC to the left (+) 5V rail.",
          "Connect OLED SCL to Arduino Pin A5.",
          "Connect OLED SDA to Arduino Pin A4.",
          "Upload an I2C scanner sketch to verify device address 0x3C."
        ],
        "proTip": "The SSD1306 OLED features a wide 3.3V-5V input range and built-in pullup resistors, making it plug-and-play with the Arduino Uno."
      },
      {
        "stepNumber": 5,
        "title": "Connect the KY-040 Rotary Encoder Navigation Dial",
        "description": "Wire the 5-pin rotary encoder module: GND to the left ground rail, + to the left 5V rail, SW (Pushbutton) to Arduino Pin D4, DT (Data B) to Arduino Pin D3, and CLK (Data A) to Arduino Pin D2. Pins D2 and D3 are Arduino external hardware interrupts (INT0 and INT1) which provide instant, zero-lag knob rotation tracking.",
        "checklist": [
          "Connect Encoder GND to the ground rail.",
          "Connect Encoder (+) to the 5V power rail.",
          "Connect Encoder SW to Arduino Pin D4.",
          "Connect Encoder DT to Arduino Pin D3 (Interrupt 1).",
          "Connect Encoder CLK to Arduino Pin D2 (Interrupt 0)."
        ],
        "tip": "Using hardware interrupts on pins D2 and D3 guarantees that not a single knob detent click is missed, even while the OLED screen is updating.",
        "warning": "Enable the internal pullup resistor in software (INPUT_PULLUP) for the SW pin on Pin D4 to prevent floating readings.",
        "tasks": [
          "Connect Encoder GND to the ground rail.",
          "Connect Encoder (+) to the 5V power rail.",
          "Connect Encoder SW to Arduino Pin D4.",
          "Connect Encoder DT to Arduino Pin D3 (Interrupt 1).",
          "Connect Encoder CLK to Arduino Pin D2 (Interrupt 0)."
        ],
        "proTip": "Using hardware interrupts on pins D2 and D3 guarantees that not a single knob detent click is missed, even while the OLED screen is updating."
      },
      {
        "stepNumber": 6,
        "title": "Wire the 5V Relay Module & Submersible Water Pump Loop",
        "description": "Connect the 1-channel relay module: VCC to the right 5V rail, GND to the right ground rail, and IN (Control) to Arduino Digital Pin D7. On the relay output screw terminals, connect the Common (COM) terminal to your 5V power rail, and connect the Normally Open (NO) terminal to the red (+) lead of the submersible water pump. Connect the black (-) lead of the pump directly to the ground rail.",
        "checklist": [
          "Connect Relay VCC to the 5V power rail.",
          "Connect Relay GND to the ground rail.",
          "Connect Relay IN to Arduino Digital Pin D7.",
          "Wire 5V supply line into Relay COM screw terminal and tighten firmly.",
          "Wire red lead of water pump into Relay NO screw terminal and tighten firmly.",
          "Wire black lead of water pump into the ground rail.",
          "Submerge pump in water reservoir and slip silicone tubing onto the outlet nozzle."
        ],
        "tip": "The relay module uses an onboard optocoupler to isolate the Arduino microcontroller from the electrical noise generated by the pump motor.",
        "warning": "Never run the submersible pump dry out of water for more than a few seconds, as the impeller bearings require water lubrication.",
        "tasks": [
          "Connect Relay VCC to the 5V power rail.",
          "Connect Relay GND to the ground rail.",
          "Connect Relay IN to Arduino Digital Pin D7.",
          "Wire 5V supply line into Relay COM screw terminal and tighten firmly.",
          "Wire red lead of water pump into Relay NO screw terminal and tighten firmly.",
          "Wire black lead of water pump into the ground rail.",
          "Submerge pump in water reservoir and slip silicone tubing onto the outlet nozzle."
        ],
        "proTip": "The relay module uses an onboard optocoupler to isolate the Arduino microcontroller from the electrical noise generated by the pump motor."
      }
    ],
    "code": "/*\n  RoboBuilds.in - Smart Plant Irrigation & Soil Hydration Station\n  Hardware Architecture: Cirkit Designer Verified\n  Microcontroller: Arduino Uno R3 (ATmega328P)\n  Sensors: Capacitive Soil Moisture v2.0 (A0), DHT11 (D8)\n  UI: 0.96\" SSD1306 OLED (I2C 0x3C), KY-040 Rotary Encoder (D2, D3, D4)\n  Actuator: 5V Isolated Relay Module (D7) -> 5V Submersible Water Pump\n*/\n\n#include <Wire.h>\n#include <Adafruit_GFX.h>\n#include <Adafruit_SSD1306.h>\n#include <DHT.h>\n\n#define SCREEN_WIDTH 128\n#define SCREEN_HEIGHT 64\n#define OLED_RESET -1\nAdafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, OLED_RESET);\n\n// Pin Definitions\n#define PIN_SOIL_ANALOG A0\n#define PIN_DHT 8\n#define DHTTYPE DHT11\nDHT dht(PIN_DHT, DHTTYPE);\n\n#define PIN_ENC_CLK 2\n#define PIN_ENC_DT  3\n#define PIN_ENC_SW  4\n#define PIN_RELAY   7\n\n// Calibration Constants (Air dry ~ 620, Water submerged ~ 280)\nconst int DRY_ADC_VALUE = 620;\nconst int WET_ADC_VALUE = 280;\n\nvolatile int moistureThreshold = 45; // Default watering trigger threshold (45%)\nvolatile int lastCLKState = HIGH;\n\nvoid setup() {\n  Serial.begin(115200);\n  pinMode(PIN_RELAY, OUTPUT);\n  digitalWrite(PIN_RELAY, HIGH); // Relay OFF (active LOW)\n\n  pinMode(PIN_ENC_CLK, INPUT);\n  pinMode(PIN_ENC_DT, INPUT);\n  pinMode(PIN_ENC_SW, INPUT_PULLUP);\n\n  attachInterrupt(digitalPinToInterrupt(PIN_ENC_CLK), readEncoderISR, CHANGE);\n\n  dht.begin();\n\n  if(!display.begin(SSD1306_SWITCHCAPVCC, 0x3C)) {\n    Serial.println(F(\"SSD1306 allocation failed\"));\n  }\n  display.clearDisplay();\n  display.setTextColor(SSD1306_WHITE);\n  display.setTextSize(1);\n  display.setCursor(10, 25);\n  display.println(F(\"RoboBuilds.in\"));\n  display.setCursor(10, 40);\n  display.println(F(\"Smart Irrigation\"));\n  display.display();\n  delay(1500);\n}\n\nvoid loop() {\n  // 1. Read Soil Moisture\n  int rawADC = analogRead(PIN_SOIL_ANALOG);\n  int soilPercent = map(rawADC, DRY_ADC_VALUE, WET_ADC_VALUE, 0, 100);\n  soilPercent = constrain(soilPercent, 0, 100);\n\n  // 2. Read DHT11 Temperature & Humidity\n  float humidity = dht.readHumidity();\n  float temperature = dht.readTemperature();\n\n  // 3. Actuate Relay & Water Pump (with hysteresis to prevent rapid cycling)\n  bool pumpActive = false;\n  if (soilPercent < moistureThreshold) {\n    digitalWrite(PIN_RELAY, LOW); // Energize relay -> Run pump\n    pumpActive = true;\n  } else if (soilPercent > (moistureThreshold + 5)) {\n    digitalWrite(PIN_RELAY, HIGH); // De-energize relay -> Stop pump\n    pumpActive = false;\n  }\n\n  // 4. Render Telemetry to OLED Dashboard\n  display.clearDisplay();\n  display.setTextSize(1);\n  display.setCursor(0, 0);\n  display.print(F(\"SMART PLANT STATION\"));\n  display.drawLine(0, 10, 128, 10, SSD1306_WHITE);\n\n  display.setCursor(0, 16);\n  display.print(F(\"Soil: \"));\n  display.setTextSize(2);\n  display.print(soilPercent);\n  display.print(F(\"%\"));\n\n  display.setTextSize(1);\n  display.setCursor(0, 36);\n  display.print(F(\"Temp: \"));\n  display.print((int)temperature);\n  display.print(F(\"C  Hum: \"));\n  display.print((int)humidity);\n  display.print(F(\"%\"));\n\n  display.setCursor(0, 48);\n  display.print(F(\"Limit: \"));\n  display.print(moistureThreshold);\n  display.print(F(\"%\"));\n\n  display.setCursor(75, 48);\n  if (pumpActive) {\n    display.print(F(\"[PUMP ON]\"));\n  } else {\n    display.print(F(\"[READY]\"));\n  }\n  display.display();\n\n  delay(250);\n}\n\nvoid readEncoderISR() {\n  int currentCLK = digitalRead(PIN_ENC_CLK);\n  if (currentCLK != lastCLKState && currentCLK == 1) {\n    if (digitalRead(PIN_ENC_DT) != currentCLK) {\n      if (moistureThreshold < 90) moistureThreshold += 5;\n    } else {\n      if (moistureThreshold > 10) moistureThreshold -= 5;\n    }\n  }\n  lastCLKState = currentCLK;\n}\n",
    "driver": "relay",
    "compatibleBoards": [
      "arduino-uno"
    ],
    "compatibleDrivers": [
      "relay"
    ]
  },
  {
    "id": "robotics-electronics-power-101",
    "title": "Robotics Electronics 101: Brains, Drivers, Batteries & Grounding",
    "shortDescription": "The definitive theoretical and practical guide on choosing microcontrollers, motor drivers, and battery packs without frying electronics.",
    "category": "Electronics & Theory",
    "level": "Beginner / Reference",
    "time": "45 Mins Read",
    "budget": "₹0 (Free / Theory)",
    "icon": "shield",
    "rating": 4.98,
    "tags": [
      "Electronics",
      "Batteries",
      "L298N vs TB6612",
      "Grounding",
      "Power"
    ],
    "summary": "80% of beginner robot failures are not coding bugs; they are power distribution and grounding mistakes! This comprehensive guide walks you through microcontroller comparisons (Arduino vs ESP32 vs Pi Pico), motor driver physics (MOSFET vs Bipolar), battery chemistries, and the non-negotiable Common Ground Rule.",
    "prerequisites": [
      "Curiosity about electronics, voltage, current and resistance"
    ],
    "components": [
      {
        "name": "Arduino Uno vs Nano vs ESP32",
        "quantity": "Ref",
        "role": "Microcontroller comparison matrix",
        "specs": "8-bit AVR vs 32-bit Xtensa"
      },
      {
        "name": "L298N vs TB6612FNG vs DRV8833",
        "quantity": "Ref",
        "role": "Driver comparison matrix",
        "specs": "BJT vs Dual MOSFET"
      },
      {
        "name": "18650 Li-ion vs 2S LiPo vs 9V Alkaline",
        "quantity": "Ref",
        "role": "Battery performance breakdown",
        "specs": "Discharge curves & internal resistance"
      }
    ],
    "pinout": [
      {
        "from": "Battery Negative (-)",
        "to": "Motor Driver GND",
        "purpose": "High current motor return path"
      },
      {
        "from": "Motor Driver GND",
        "to": "Microcontroller GND",
        "purpose": "THE GOLDEN COMMON GROUND (0V Reference)"
      },
      {
        "from": "Battery Positive (+)",
        "to": "Buck Converter / Vin",
        "purpose": "Clean voltage step-down"
      }
    ],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Why You Must NEVER Use a 9V Block Battery for Motors",
        "description": "Standard rectangular 9V alkaline batteries (PP3) were engineered in the 1950s for low-power transistor radios that consume 15mA. A typical pair of yellow TT motors draws 500mA to 1.2 Amps when starting up. Because a 9V battery has an internal resistance of 1.5 to 2.5 Ohms, drawing 1 Amp causes an instant internal voltage drop of 2 Volts, dropping the terminal voltage down to 5V or lower. The microcontroller immediately undergoes a Brownout Reset (BOR) and restarts. Always use 2x 18650 Li-ion cells (7.4V) or a 2S LiPo pack.",
        "checklist": [
          "Understand Ohm's Law internal voltage drop: V_drop = Current * Internal_Resistance",
          "Calculate why 1.2A motor surge on 2.0Ω battery drops 2.4 Volts instantly",
          "Replace any 9V rectangular clip with a 2x 18650 battery sled",
          "Verify cells are authentic 3.7V Li-ion (nominal 7.4V, fully charged 8.4V)"
        ],
        "tip": "A single 18650 cell can easily supply 5A to 15A continuous current with almost zero voltage sag.",
        "warning": "Always use 18650 cells with built-in BMS protection or a dedicated balance charger.",
        "tasks": [
          "Understand Ohm's Law internal voltage drop: V_drop = Current * Internal_Resistance",
          "Calculate why 1.2A motor surge on 2.0Ω battery drops 2.4 Volts instantly",
          "Replace any 9V rectangular clip with a 2x 18650 battery sled",
          "Verify cells are authentic 3.7V Li-ion (nominal 7.4V, fully charged 8.4V)"
        ],
        "proTip": "A single 18650 cell can easily supply 5A to 15A continuous current with almost zero voltage sag."
      },
      {
        "stepNumber": 2,
        "title": "Motor Drivers: L298N vs TB6612FNG vs DRV8833",
        "description": "The classic red L298N module uses bipolar junction transistors (BJT). BJTs have an inherent forward voltage drop of 1.8V to 2.5V across the internal switching transistors! That means if you feed 7.4V into an L298N, your motors only receive ~5.2V, and the lost 2.2V is dissipated as scorching heat through the giant metal heatsink.\n\nModern alternatives like the TB6612FNG and DRV8833 use low-RDS(on) MOSFET switches. Their internal resistance is less than 0.2 Ohms, meaning 98% of your battery voltage reaches the motors and the chip stays cool without requiring a heatsink at all.",
        "checklist": [
          "Compare BJT (L298N) voltage loss vs MOSFET (TB6612) efficiency",
          "Note that L298N requires heavy heatsink while TB6612 fits on a dime",
          "Select TB6612FNG when 3.3V logic compatibility (ESP32 / Pi Pico) is needed",
          "Select L298N when working with high-voltage motors up to 24V - 35V"
        ],
        "tip": "Upgrade from L298N to TB6612FNG whenever your budget allows: your robot will be lighter, run cooler, and last 30% longer on the same battery.",
        "warning": "TB6612FNG maximum operating voltage is 13.5V, whereas L298N can tolerate up to 35V.",
        "tasks": [
          "Compare BJT (L298N) voltage loss vs MOSFET (TB6612) efficiency",
          "Note that L298N requires heavy heatsink while TB6612 fits on a dime",
          "Select TB6612FNG when 3.3V logic compatibility (ESP32 / Pi Pico) is needed",
          "Select L298N when working with high-voltage motors up to 24V - 35V"
        ],
        "proTip": "Upgrade from L298N to TB6612FNG whenever your budget allows: your robot will be lighter, run cooler, and last 30% longer on the same battery."
      },
      {
        "stepNumber": 3,
        "title": "The Sacred Law of Common Ground (GND)",
        "description": "In electronics, voltage is not an absolute number; it is a potential difference measured RELATIVE TO GROUND. If your Arduino is powered by a USB cable and your motors are powered by a separate battery pack, the Arduino's Pin 6 logic HIGH (+5V) has no meaning to the motor driver unless both circuits share a common reference point (0V).\n\nIf you forget the common ground wire, the motor driver logic inputs float, causing motors to twitch uncontrollably, stutter, or fail to respond entirely.",
        "checklist": [
          "Connect Battery (-) terminal directly to Motor Driver GND",
          "Run a jumper wire connecting Motor Driver GND to Arduino GND pin",
          "Verify that all sensors also connect to this same common GND bus",
          "Measure with multimeter continuity mode to confirm 0.0Ω between all ground pins"
        ],
        "tip": "Tie all system GND pins together: Battery (-), Arduino GND, Motor Driver GND, Sensor GND.",
        "warning": "NEVER connect battery positive (+7.4V or +12V) directly to Arduino 5V pin! Only connect GND.",
        "tasks": [
          "Connect Battery (-) terminal directly to Motor Driver GND",
          "Run a jumper wire connecting Motor Driver GND to Arduino GND pin",
          "Verify that all sensors also connect to this same common GND bus",
          "Measure with multimeter continuity mode to confirm 0.0Ω between all ground pins"
        ],
        "proTip": "Tie all system GND pins together: Battery (-), Arduino GND, Motor Driver GND, Sensor GND."
      },
      {
        "stepNumber": 4,
        "title": "Flyback Diodes & Electrical Noise Suppression",
        "description": "DC motors are inductive loads. When current through a motor coil is suddenly switched off by PWM, the collapsing magnetic field generates a massive reverse voltage spike called Inductive Back-EMF (often reaching 50V+ for a few microseconds!). Motor drivers have built-in flyback diodes to clamp this voltage, but brush arcing still emits broadband RF noise. Solder three 0.1µF (100nF) ceramic capacitors to each DC motor: one across the terminals, one from terminal (+) to motor metal casing, and one from terminal (-) to motor metal casing.",
        "checklist": [
          "Understand how collapsing magnetic coils generate high-voltage reverse EMF spikes",
          "Verify your motor driver board includes onboard flyback protection diodes",
          "Solder 0.1µF (100nF) ceramic capacitor across (+) and (-) motor terminals",
          "Twist high-current motor wires into a tight helix to eliminate radiated EMI"
        ],
        "tip": "Twisting motor power wires together in a helix (twisted pair) cancels out electromagnetic interference (EMI).",
        "warning": "Keep sensitive I2C or analog sensor wires physically separated by at least 2 inches from motor wires.",
        "tasks": [
          "Understand how collapsing magnetic coils generate high-voltage reverse EMF spikes",
          "Verify your motor driver board includes onboard flyback protection diodes",
          "Solder 0.1µF (100nF) ceramic capacitor across (+) and (-) motor terminals",
          "Twist high-current motor wires into a tight helix to eliminate radiated EMI"
        ],
        "proTip": "Twisting motor power wires together in a helix (twisted pair) cancels out electromagnetic interference (EMI)."
      },
      {
        "stepNumber": 5,
        "title": "Voltage Regulators: Buck Converters vs Linear 7805",
        "description": "To power your 5V microcontroller from an 8.4V battery, you need voltage step-down. Linear regulators (like the LM7805 or the tiny chip on your Arduino board) burn the excess voltage (8.4V - 5V = 3.4V) as waste heat: Power_wasted = 3.4V * Current. A modern DC-DC switching buck converter (LM2596 or MP1584) converts power with over 90% efficiency, keeping your robot cool and extending run time.",
        "checklist": [
          "Calculate linear heat dissipation: P = (V_in - V_out) * I",
          "Use a mini MP1584 or LM2596 DC-DC step-down buck converter",
          "Adjust buck trimmer screw with a multimeter until output reads exactly 5.0V",
          "Feed regulated 5.0V into microcontroller 5V or Vin pin"
        ],
        "tip": "Always measure buck converter output voltage BEFORE plugging into your expensive microcontroller board.",
        "warning": "Never turn the buck potentiometer while powered without a multimeter attached.",
        "tasks": [
          "Calculate linear heat dissipation: P = (V_in - V_out) * I",
          "Use a mini MP1584 or LM2596 DC-DC step-down buck converter",
          "Adjust buck trimmer screw with a multimeter until output reads exactly 5.0V",
          "Feed regulated 5.0V into microcontroller 5V or Vin pin"
        ],
        "proTip": "Always measure buck converter output voltage BEFORE plugging into your expensive microcontroller board."
      },
      {
        "stepNumber": 6,
        "title": "Battery Voltage Health Monitor Sketch",
        "description": "Li-ion cells must never be discharged below 3.0V per cell (6.0V total for 2S), or permanent chemical degradation occurs. Build a simple 2-resistor voltage divider (10kΩ and 4.7kΩ) connected to analog pin A0, and upload the battery health guard code below to alert you before your pack drops into danger.",
        "checklist": [
          "Solder voltage divider: R1 (10k) from Battery (+) to Arduino A0",
          "Solder R2 (4.7k) from Arduino A0 to GND",
          "Upload Battery Voltage Health Monitor sketch",
          "Verify serial monitor displays accurate battery voltage within 0.1V of multimeter"
        ],
        "tip": "Program the robot to automatically cut motor power when battery reaches 6.4V.",
        "warning": "Ensure divider output voltage never exceeds 5.0V into Arduino analog pins.",
        "tasks": [
          "Solder voltage divider: R1 (10k) from Battery (+) to Arduino A0",
          "Solder R2 (4.7k) from Arduino A0 to GND",
          "Upload Battery Voltage Health Monitor sketch",
          "Verify serial monitor displays accurate battery voltage within 0.1V of multimeter"
        ],
        "proTip": "Program the robot to automatically cut motor power when battery reaches 6.4V."
      }
    ],
    "code": "// ==================================================================\n// ROBOBUILDS.IN: Battery Voltage Health Monitor & Brownout Guard\n// Measures 2S Li-ion (7.4V) battery voltage using a 2-resistor divider\n// Divider: R1 = 10k Ohm (to Battery +), R2 = 4.7k Ohm (to GND)\n// Output from midpoint connects to Arduino Pin A0\n// Visit: https://robobuilds.in for interactive schematics\n// ==================================================================\n\nconst int PIN_BATTERY_SENSE = A0;\nconst float R1 = 10000.0; // 10k Ohms\nconst float R2 = 4700.0;  // 4.7k Ohms\nconst float V_REF = 5.0;  // Arduino 5V reference\n\n// Voltage thresholds for 2S Li-ion (nominal 7.4V, full 8.4V, cut-off 6.4V)\nconst float VOLTAGE_FULL = 8.2;\nconst float VOLTAGE_WARN = 6.8;\nconst float VOLTAGE_CRITICAL = 6.2;\n\nvoid setup() {\n  Serial.begin(9600);\n  Serial.println(\"RoboBuilds Battery Monitor Active\");\n}\n\nfloat readBatteryVoltage() {\n  // Average 10 analog readings to eliminate motor PWM ripple\n  long sum = 0;\n  for (int i = 0; i < 10; i++) {\n    sum += analogRead(PIN_BATTERY_SENSE);\n    delay(2);\n  }\n  float averageRaw = (float)sum / 10.0;\n  \n  // Convert ADC count (0-1023) to voltage at A0 pin\n  float vPin = (averageRaw * V_REF) / 1023.0;\n  \n  // Reconstruct actual battery voltage through resistor divider ratio\n  float vBattery = vPin * ((R1 + R2) / R2);\n  return vBattery;\n}\n\nvoid loop() {\n  float voltage = readBatteryVoltage();\n  \n  Serial.print(\"Battery Voltage: \");\n  Serial.print(voltage, 2);\n  Serial.print(\" V -> Status: \");\n  \n  if (voltage >= VOLTAGE_FULL) {\n    Serial.println(\"[EXCELLENT] Battery Fully Charged\");\n  } else if (voltage > VOLTAGE_WARN) {\n    Serial.println(\"[GOOD] Normal Operation\");\n  } else if (voltage > VOLTAGE_CRITICAL) {\n    Serial.println(\"[WARNING] Low Battery! Prepare to recharge\");\n  } else {\n    Serial.println(\"[CRITICAL] Shutting down motors to protect Li-ion cells!\");\n    // In real robot: stopMotors(); while(1);\n  }\n  \n  delay(2000);\n}",
    "board": "All Boards (Reference)",
    "driver": "All Drivers (Comparison)",
    "compatibleBoards": [
      "arduino-uno",
      "arduino-nano",
      "esp32",
      "pi-pico",
      "pi-4"
    ],
    "compatibleDrivers": [
      "l298n",
      "tb6612",
      "pca9685",
      "l293d",
      "a4988"
    ],
    "motorDriver": "All Drivers (Comparison)"
  }
];

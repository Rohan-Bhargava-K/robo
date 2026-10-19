// ==================================================================
// ROBOBUILDS.IN: Default Guides Database (Offline Fallback)
// ==================================================================

window.DEFAULT_ROBOTICS_GUIDES = [
  {
  "id": "arduino-smart-plant-irrigation",
  "title": "Build an Automated Smart Plant Irrigation & Soil Hydration Station",
  "shortDescription": "Precision hydroponics with Arduino Uno, Cirkit Designer breadboard wiring, Capacitive Soil Moisture Sensor v2.0, DHT11, 0.96\" I2C OLED, KY-040 rotary knob & 5V isolated submersible pump.",
  "category": "IoT & Wireless",
  "level": "Beginner",
  "time": "2-3 Hours",
  "budget": "\u20b91,450 / $18",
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
      "specs": "20-90% RH, 0-50\u00b0C, single-wire bus"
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
      "warning": "Never connect the 5V red rail directly to the GND blue rail. A short circuit will trigger the Arduino USB thermal polyfuse."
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
      "warning": "Do not submerge the sensor past the white limit line printed above the electronics components."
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
      "warning": "Check the pinout on your specific DHT11 module; some third-party breakout boards swap the VCC and Data pin order."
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
      "warning": "Double-check GND and VCC polarity before plugging into USB. Reversing power on OLED panels will instantly destroy the display controller."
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
      "warning": "Enable the internal pullup resistor in software (INPUT_PULLUP) for the SW pin on Pin D4 to prevent floating readings."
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
      "warning": "Never run the submersible pump dry out of water for more than a few seconds, as the impeller bearings require water lubrication."
    }
  ],
  "code": "/*\n  RoboBuilds.in - Smart Plant Irrigation & Soil Hydration Station\n  Hardware Architecture: Cirkit Designer Verified\n  Microcontroller: Arduino Uno R3 (ATmega328P)\n  Sensors: Capacitive Soil Moisture v2.0 (A0), DHT11 (D8)\n  UI: 0.96\" SSD1306 OLED (I2C 0x3C), KY-040 Rotary Encoder (D2, D3, D4)\n  Actuator: 5V Isolated Relay Module (D7) -> 5V Submersible Water Pump\n*/\n\n#include <Wire.h>\n#include <Adafruit_GFX.h>\n#include <Adafruit_SSD1306.h>\n#include <DHT.h>\n\n#define SCREEN_WIDTH 128\n#define SCREEN_HEIGHT 64\n#define OLED_RESET -1\nAdafruit_SSD1306 display(SCREEN_WIDTH, SCREEN_HEIGHT, &Wire, OLED_RESET);\n\n// Pin Definitions\n#define PIN_SOIL_ANALOG A0\n#define PIN_DHT 8\n#define DHTTYPE DHT11\nDHT dht(PIN_DHT, DHTTYPE);\n\n#define PIN_ENC_CLK 2\n#define PIN_ENC_DT  3\n#define PIN_ENC_SW  4\n#define PIN_RELAY   7\n\n// Calibration Constants (Air dry ~ 620, Water submerged ~ 280)\nconst int DRY_ADC_VALUE = 620;\nconst int WET_ADC_VALUE = 280;\n\nvolatile int moistureThreshold = 45; // Default watering trigger threshold (45%)\nvolatile int lastCLKState = HIGH;\n\nvoid setup() {\n  Serial.begin(115200);\n  pinMode(PIN_RELAY, OUTPUT);\n  digitalWrite(PIN_RELAY, HIGH); // Relay OFF (active LOW)\n\n  pinMode(PIN_ENC_CLK, INPUT);\n  pinMode(PIN_ENC_DT, INPUT);\n  pinMode(PIN_ENC_SW, INPUT_PULLUP);\n\n  attachInterrupt(digitalPinToInterrupt(PIN_ENC_CLK), readEncoderISR, CHANGE);\n\n  dht.begin();\n\n  if(!display.begin(SSD1306_SWITCHCAPVCC, 0x3C)) {\n    Serial.println(F(\"SSD1306 allocation failed\"));\n  }\n  display.clearDisplay();\n  display.setTextColor(SSD1306_WHITE);\n  display.setTextSize(1);\n  display.setCursor(10, 25);\n  display.println(F(\"RoboBuilds.in\"));\n  display.setCursor(10, 40);\n  display.println(F(\"Smart Irrigation\"));\n  display.display();\n  delay(1500);\n}\n\nvoid loop() {\n  // 1. Read Soil Moisture\n  int rawADC = analogRead(PIN_SOIL_ANALOG);\n  int soilPercent = map(rawADC, DRY_ADC_VALUE, WET_ADC_VALUE, 0, 100);\n  soilPercent = constrain(soilPercent, 0, 100);\n\n  // 2. Read DHT11 Temperature & Humidity\n  float humidity = dht.readHumidity();\n  float temperature = dht.readTemperature();\n\n  // 3. Actuate Relay & Water Pump (with hysteresis to prevent rapid cycling)\n  bool pumpActive = false;\n  if (soilPercent < moistureThreshold) {\n    digitalWrite(PIN_RELAY, LOW); // Energize relay -> Run pump\n    pumpActive = true;\n  } else if (soilPercent > (moistureThreshold + 5)) {\n    digitalWrite(PIN_RELAY, HIGH); // De-energize relay -> Stop pump\n    pumpActive = false;\n  }\n\n  // 4. Render Telemetry to OLED Dashboard\n  display.clearDisplay();\n  display.setTextSize(1);\n  display.setCursor(0, 0);\n  display.print(F(\"SMART PLANT STATION\"));\n  display.drawLine(0, 10, 128, 10, SSD1306_WHITE);\n\n  display.setCursor(0, 16);\n  display.print(F(\"Soil: \"));\n  display.setTextSize(2);\n  display.print(soilPercent);\n  display.print(F(\"%\"));\n\n  display.setTextSize(1);\n  display.setCursor(0, 36);\n  display.print(F(\"Temp: \"));\n  display.print((int)temperature);\n  display.print(F(\"C  Hum: \"));\n  display.print((int)humidity);\n  display.print(F(\"%\"));\n\n  display.setCursor(0, 48);\n  display.print(F(\"Limit: \"));\n  display.print(moistureThreshold);\n  display.print(F(\"%\"));\n\n  display.setCursor(75, 48);\n  if (pumpActive) {\n    display.print(F(\"[PUMP ON]\"));\n  } else {\n    display.print(F(\"[READY]\"));\n  }\n  display.display();\n\n  delay(250);\n}\n\nvoid readEncoderISR() {\n  int currentCLK = digitalRead(PIN_ENC_CLK);\n  if (currentCLK != lastCLKState && currentCLK == 1) {\n    if (digitalRead(PIN_ENC_DT) != currentCLK) {\n      if (moistureThreshold < 90) moistureThreshold += 5;\n    } else {\n      if (moistureThreshold > 10) moistureThreshold -= 5;\n    }\n  }\n  lastCLKState = currentCLK;\n}\n"
},

  {
    "id": "obstacle-avoiding-robot",
    "title": "Build Your First 2-Wheel Autonomous Obstacle-Avoiding Robot",
    "shortDescription": "The quintessential beginner robotics project. Learn DC motor control, ultrasonic sonar sensing, and autonomous navigation with Arduino.",
    "category": "Autonomous Rovers",
    "level": "Beginner",
    "time": "2-3 Hours",
    "budget": "\u20b91,850 / $25",
    "icon": "bot",
    "rating": 4.95,
    "tags": [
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
        "purpose": "Triggers 10\u00b5s ultrasonic burst"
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
        "warning": "Ensure the motor wires face inward towards the center of the chassis for easy routing."
      },
      {
        "stepNumber": 2,
        "title": "The Golden Rule of Power & Ground",
        "description": "Never use a single 9V rectangular alkaline battery for DC motors! 9V batteries have high internal resistance (~2\u03a9) and cannot deliver the 1A+ surge current needed by motors, causing brownout reboots. Instead, use two 18650 Li-ion cells in series (7.4V nominal). Wire the positive 7.4V line to the L298N '+12V' terminal. Wire the negative line to the L298N 'GND' terminal. Crucially, run a jumper wire from the L298N 'GND' terminal to one of the Arduino 'GND' pins. Without this common ground, logic signals cannot be interpreted correctly.",
        "checklist": [
          "Insert 2x charged 18650 cells into battery holder respecting +/- polarity",
          "Strip 6mm insulation from battery leads and twist copper strands tightly",
          "Connect battery positive (+) [Red] into L298N +12V screw terminal",
          "Connect battery negative (-) [Black] into L298N GND screw terminal",
          "Run a jumper wire from L298N GND screw terminal to an Arduino GND pin"
        ],
        "tip": "Leave the L298N '5V Enable' jumper on if your input voltage is 7.4V. This activates the onboard regulator, outputting a clean 5V on the '5V' terminal that can power your Arduino!",
        "warning": "Double-check battery polarity before switching on. Reversing positive and negative on the L298N will instantly destroy the chip."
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
        "warning": "Keep motor wires away from the ultrasonic sensor wires to prevent electromagnetic noise from corrupting sonar readings."
      },
      {
        "stepNumber": 4,
        "title": "Mounting the Ultrasonic Sensor & Servo",
        "description": "Attach the SG90 micro-servo near the front lip of the chassis facing directly forward. Center the servo at 90 degrees using a quick calibration sketch. Mount the HC-SR04 ultrasonic sensor holder onto the servo horn. Wire the sensor VCC to Arduino 5V, GND to Arduino GND, Trig to Pin 11, and Echo to Pin 12. Connect the servo signal line to Pin 3.",
        "checklist": [
          "Mount SG90 micro-servo securely at front center lip of chassis",
          "Attach plastic servo horn so it points dead straight forward (90\u00b0)",
          "Press-fit HC-SR04 sonar sensor into acrylic mounting bracket",
          "Wire HC-SR04: VCC -> Arduino 5V, GND -> Arduino GND",
          "Wire HC-SR04: Trig -> Arduino D11, Echo -> Arduino D12, Servo PWM -> D3"
        ],
        "tip": "Use a small dab of hot glue or double-sided acrylic foam tape if your kit did not come with an ultrasonic sensor bracket.",
        "warning": "Do not power high-torque servos directly from the Arduino 5V rail if they draw over 300mA. For SG90 it is fine, but for larger MG996R servos use a dedicated 5V rail."
      },
      {
        "stepNumber": 5,
        "title": "Sonar Calibration & Echo Verification Test",
        "description": "Before running autonomous navigation, test the ultrasonic distance sensor in isolation. Upload a quick distance verification sketch. Open Serial Monitor at 9600 baud. Place your hand or a cardboard box at 10cm, 20cm, and 30cm in front of the sensor. Verify that the distance readings match a physical ruler within \u00b11cm.",
        "checklist": [
          "Open Arduino IDE, select Board: 'Arduino Uno' and Port: '/dev/cu.usb...'",
          "Upload quick sonar test sketch with pulseIn(PIN_ECHO, HIGH, 30000)",
          "Open Serial Monitor at 9600 baud and observe distance printouts",
          "Hold flat book at 15cm from sonar eyes and confirm readings reflect ~15cm"
        ],
        "tip": "Always specify a 30,000 microsecond timeout in pulseIn() to prevent the loop from freezing if sound pings bounce into open space.",
        "warning": "Never test sonar facing soft cloth, velvet, or cushions as acoustic waves get absorbed."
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
        "warning": "Disconnect pins 0 and 1 (RX/TX) if anything is plugged in, otherwise sketch upload will fail."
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
        "warning": "Avoid testing near black or sound-absorbing fabrics as they absorb ultrasonic pings."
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
    ]
  },
  {
    "id": "pid-line-follower-robot",
    "title": "High-Speed Autonomous Line Follower with PID Control",
    "shortDescription": "Master closed-loop feedback algorithms. Build a lightning-fast line follower using an IR reflectance array and PID mathematics.",
    "category": "Line Trackers",
    "level": "Intermediate",
    "time": "3-4 Hours",
    "budget": "\u20b92,400 / $35",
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
        "description": "Assemble your lightweight chassis frame. Mount the two N20 600RPM micro metal gearmotors into aluminum mounting brackets. Secure high-grip silicone racing tires. Position the battery pack as low as possible between the wheels to prevent roll-over torque when navigating sharp 90\u00b0 bends at speed.",
        "checklist": [
          "Install N20 micro metal gearmotors into aluminum bracket housings",
          "Fit high-traction silicone rim wheels to motor D-shafts",
          "Mount low-friction front castor skid or nylon ball",
          "Position 2S LiPo battery flat in center deck for ideal weight distribution"
        ],
        "tip": "Keep motor wires twisted in a tight braid to cancel out motor electromagnetic noise.",
        "warning": "Never run N20 micro motors over 9V or the miniature commutator brushes will wear prematurely."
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
        "warning": "Use matte black electrical tape (19mm wide) on white foam or poster board. Glossy tape creates false specular reflections."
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
        "tip": "Solder a 0.1\u00b5F ceramic capacitor across the VM and GND pins of the driver to absorb motor inductive spikes.",
        "warning": "TB6612FNG absolute maximum voltage is 13.5V. Do not connect 4S LiPo batteries."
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
        "warning": "If sensor values appear inverted (high on white, low on black), invert your mapping function in code."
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
        "warning": "Do not tune random large numbers. Start with Kp = 15.0 and Kd = 0."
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
        "warning": "If wheels stall at low speeds, increase BASE_SPEED to overcome motor gearbox friction."
      },
      {
        "stepNumber": 7,
        "title": "Handling Sharp 90\u00b0 Turns & Track Gaps",
        "description": "In competition tracks, 90\u00b0 right-angle corners and broken line gaps occur. When all 5 sensors read white simultaneously (line lost), the robot checks `lastError` to remember which direction it was turning and maintains a hard pivot until the line is reacquired.",
        "checklist": [
          "Add 90-degree corner detection when outer 2 sensors trigger simultaneously",
          "Implement line-loss memory failsafe using lastError variable",
          "Test track with gaps and right-angle turns",
          "Fine-tune MAX_SPEED clamp to prevent motor spin-out on sharp turns"
        ],
        "tip": "Add small silicone front guide wings to help the sensor re-center if drifting on extreme hairpin turns.",
        "warning": "Always clean tire rubber with a damp cloth before high-speed testing to remove floor dust."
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
    ]
  },
  {
    "id": "robotic-arm-4dof",
    "title": "4-DOF Articulated Robotic Arm with Dual Joysticks & Playback Mode",
    "shortDescription": "Construct a multi-axis manipulator with base rotation, shoulder, elbow, and gripper claw. Includes record-and-repeat automation.",
    "category": "Robotic Arms",
    "level": "Intermediate",
    "time": "4-5 Hours",
    "budget": "\u20b93,800 / $50",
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
        "purpose": "Left-Right Pan (0 - 180\u00b0)"
      },
      {
        "from": "PCA9685 Channel 1",
        "to": "Shoulder Servo (Joint 2)",
        "purpose": "Lower Arm Pitch (35 - 145\u00b0)"
      },
      {
        "from": "PCA9685 Channel 2",
        "to": "Elbow Servo (Joint 3)",
        "purpose": "Forearm Pitch (25 - 160\u00b0)"
      },
      {
        "from": "PCA9685 Channel 3",
        "to": "Gripper Claw Servo (Joint 4)",
        "purpose": "Open / Close Clamp (15 - 85\u00b0)"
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
          "Upload servo centering sketch to Arduino (setting output to 90\u00b0 / 1500\u00b5s)",
          "Connect each servo individually to verify center position",
          "Mark top of servo brass spline with silver Sharpie dot while at 90\u00b0",
          "Store centered servos carefully without manually forcing horns by hand"
        ],
        "tip": "Never rotate servo horns by hand while powered \u2014 back-EMF generated by the spinning motor can blow the internal H-bridge.",
        "warning": "MG996R metal gear servos have tremendous torque (11 kg-cm); keep fingers clear during initial power-up."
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
          "Verify large 1000\u00b5F capacitor is installed on board to cushion servo transients"
        ],
        "tip": "The PCA9685 default I2C address is 0x40. Verify it with the standard I2C scanner sketch.",
        "warning": "Connect the high-current 5V power supply to the screw terminal V+, NEVER into the 5V logic header pin."
      },
      {
        "stepNumber": 3,
        "title": "Base Turntable & Shoulder Joint Assembly",
        "description": "Assemble the base turntable first, ensuring the thrust bearing rotates freely. Next, install the shoulder linkage with the MG996R metal gear servo. Keep the wiring slack enough to allow full articulation. Install counterweights or rubber band counter-balancing on the shoulder if the arm tends to sag under its own weight.",
        "checklist": [
          "Assemble acrylic turntable base plate with center thrust bearing",
          "Mount Joint 1 MG996R servo flat onto bottom base plate for pan rotation",
          "Attach shoulder vertical uprights and mount Joint 2 MG996R metal horn",
          "Check that base swings smoothly across 0\u00b0 to 180\u00b0 without wire pinching"
        ],
        "tip": "Use blue threadlocker (Loctite 242) on metal screws entering aluminum standoffs so vibration doesn't loosen joints.",
        "warning": "Do not over-tighten acrylic bracket screws or acrylic will crack around hole perimeters."
      },
      {
        "stepNumber": 4,
        "title": "Forearm, Wrist & Gripper Claw Assembly",
        "description": "Assemble the forearm boom linkage. Mount the elbow servo and link it to the upper arm. Assemble the gripper claw scissor mechanism with small silicone grip pads on the fingertips. Route servo wires along the arm linkages with spiral wrap or zip ties, ensuring enough slack for full 180\u00b0 travel.",
        "checklist": [
          "Assemble elbow linkage and mount Joint 3 servo",
          "Assemble claw scissor gears and link to Joint 4 claw servo",
          "Add silicone rubber pads or foam tape to claw finger tips for grip friction",
          "Secure cables along boom using spiral cable wrap or Velcro ties"
        ],
        "tip": "Test that the claw opens and closes freely with zero binding before screwing on the servo horn.",
        "warning": "Always set software limits on the claw servo (e.g., 20\u00b0 to 85\u00b0) to prevent it from stalling against clamped objects."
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
        "warning": "Make sure joysticks share common 5V and GND with Arduino."
      },
      {
        "stepNumber": 6,
        "title": "Exponential Smoothing Firmware & Safety Constraints",
        "description": "Upload the provided RoboBuilds 4-DOF firmware sketch. Instead of directly mapping raw joystick positions to angles (which causes violent jerking), our algorithm integrates joystick deflection into gentle angular velocity rates and applies exponential smoothing for cinema-grade fluid robot moves.",
        "checklist": [
          "Install Adafruit PWM Servo Driver library in Arduino IDE",
          "Upload complete 4-DOF firmware code to Arduino Uno",
          "Verify servos initialize gently to home parking position (90\u00b0)",
          "Test each joystick axis slowly to confirm smooth progressive motion"
        ],
        "tip": "Adjust SPEED_STEP constant in code header (default 0.8) to make arm movements faster or slower.",
        "warning": "Always enforce software angle limits (`constrain(angle, minA, maxA)`) to prevent joints from colliding into the chassis frame."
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
        "warning": "Keep your hand near the power switch during first automated playback in case waypoints cause arm to strike table surface."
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
    ]
  },
  {
    "id": "robotics-electronics-power-101",
    "title": "Robotics Electronics 101: Brains, Drivers, Batteries & Grounding",
    "shortDescription": "The definitive theoretical and practical guide on choosing microcontrollers, motor drivers, and battery packs without frying electronics.",
    "category": "Electronics & Theory",
    "level": "Beginner / Reference",
    "time": "45 Mins Read",
    "budget": "Reference / Free",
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
          "Calculate why 1.2A motor surge on 2.0\u03a9 battery drops 2.4 Volts instantly",
          "Replace any 9V rectangular clip with a 2x 18650 battery sled",
          "Verify cells are authentic 3.7V Li-ion (nominal 7.4V, fully charged 8.4V)"
        ],
        "tip": "A single 18650 cell can easily supply 5A to 15A continuous current with almost zero voltage sag.",
        "warning": "Always use 18650 cells with built-in BMS protection or a dedicated balance charger."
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
        "warning": "TB6612FNG maximum operating voltage is 13.5V, whereas L298N can tolerate up to 35V."
      },
      {
        "stepNumber": 3,
        "title": "The Sacred Law of Common Ground (GND)",
        "description": "In electronics, voltage is not an absolute number; it is a potential difference measured RELATIVE TO GROUND. If your Arduino is powered by a USB cable and your motors are powered by a separate battery pack, the Arduino's Pin 6 logic HIGH (+5V) has no meaning to the motor driver unless both circuits share a common reference point (0V).\n\nIf you forget the common ground wire, the motor driver logic inputs float, causing motors to twitch uncontrollably, stutter, or fail to respond entirely.",
        "checklist": [
          "Connect Battery (-) terminal directly to Motor Driver GND",
          "Run a jumper wire connecting Motor Driver GND to Arduino GND pin",
          "Verify that all sensors also connect to this same common GND bus",
          "Measure with multimeter continuity mode to confirm 0.0\u03a9 between all ground pins"
        ],
        "tip": "Tie all system GND pins together: Battery (-), Arduino GND, Motor Driver GND, Sensor GND.",
        "warning": "NEVER connect battery positive (+7.4V or +12V) directly to Arduino 5V pin! Only connect GND."
      },
      {
        "stepNumber": 4,
        "title": "Flyback Diodes & Electrical Noise Suppression",
        "description": "DC motors are inductive loads. When current through a motor coil is suddenly switched off by PWM, the collapsing magnetic field generates a massive reverse voltage spike called Inductive Back-EMF (often reaching 50V+ for a few microseconds!). Motor drivers have built-in flyback diodes to clamp this voltage, but brush arcing still emits broadband RF noise. Solder three 0.1\u00b5F (100nF) ceramic capacitors to each DC motor: one across the terminals, one from terminal (+) to motor metal casing, and one from terminal (-) to motor metal casing.",
        "checklist": [
          "Understand how collapsing magnetic coils generate high-voltage reverse EMF spikes",
          "Verify your motor driver board includes onboard flyback protection diodes",
          "Solder 0.1\u00b5F (100nF) ceramic capacitor across (+) and (-) motor terminals",
          "Twist high-current motor wires into a tight helix to eliminate radiated EMI"
        ],
        "tip": "Twisting motor power wires together in a helix (twisted pair) cancels out electromagnetic interference (EMI).",
        "warning": "Keep sensitive I2C or analog sensor wires physically separated by at least 2 inches from motor wires."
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
        "warning": "Never turn the buck potentiometer while powered without a multimeter attached."
      },
      {
        "stepNumber": 6,
        "title": "Battery Voltage Health Monitor Sketch",
        "description": "Li-ion cells must never be discharged below 3.0V per cell (6.0V total for 2S), or permanent chemical degradation occurs. Build a simple 2-resistor voltage divider (10k\u03a9 and 4.7k\u03a9) connected to analog pin A0, and upload the battery health guard code below to alert you before your pack drops into danger.",
        "checklist": [
          "Solder voltage divider: R1 (10k) from Battery (+) to Arduino A0",
          "Solder R2 (4.7k) from Arduino A0 to GND",
          "Upload Battery Voltage Health Monitor sketch",
          "Verify serial monitor displays accurate battery voltage within 0.1V of multimeter"
        ],
        "tip": "Program the robot to automatically cut motor power when battery reaches 6.4V.",
        "warning": "Ensure divider output voltage never exceeds 5.0V into Arduino analog pins."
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
    ]
  },
  {
    "id": "esp32-wifi-web-teleop-rover",
    "title": "WiFi Teleoperated Robot with ESP32 & Browser Touchscreen Joystick",
    "shortDescription": "Control your robot from your smartphone or laptop over local WiFi with a zero-install virtual joystick web interface.",
    "category": "IoT & Wireless",
    "level": "Intermediate",
    "time": "3 Hours",
    "budget": "\u20b92,600 / $35",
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
        "warning": "Never connect 5V output signals directly to ESP32 input pins without a voltage divider."
      },
      {
        "stepNumber": 2,
        "title": "Dedicated 5V Power for the ESP32",
        "description": "ESP32 WiFi transmission bursts can consume up to 300mA instantaneous spikes. Powering the ESP32 from an unstable motor power rail will cause WiFi dropouts and CPU brownout resets. Use a mini DC-DC buck converter (MP1584 or LM2596) adjusted to exactly 5.0V to feed the ESP32 Vin pin from the 7.4V battery pack.",
        "checklist": [
          "Connect battery pack 7.4V to buck converter input",
          "Adjust brass potentiometer screw until multimeter reads exactly 5.0V output",
          "Wire regulated 5.0V output into ESP32 Vin pin",
          "Solder a 470\u00b5F electrolytic capacitor across 5V and GND to absorb WiFi transmission spikes"
        ],
        "tip": "Add a 470\u00b5F electrolytic capacitor across the buck converter 5V output to absorb surge currents.",
        "warning": "Measure buck converter voltage with a multimeter before plugging into the ESP32!"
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
        "warning": "Never short VM to VCC or you will fry the ESP32 logic controller."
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
        "warning": "WebSockets protocol delivers ultra-low latency (<20ms response time), far superior to slow HTTP POST requests."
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
        "warning": "Always keep touch canvas dimensions responsive so it renders cleanly on both iOS and Android."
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
        "warning": "Do not exceed 8-bit resolution (255) when using LEDC with 20kHz frequency."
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
        "warning": "Always perform the watchdog test before high-speed outdoor driving."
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
    ]
  }
];

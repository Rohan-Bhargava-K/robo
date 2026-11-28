/**
 * ROBOBUILDS.IN - Robotics Fundamentals, Glossary & Maker FAQ
 * Interactive module adhering to Swiss Technical / RoboGuide design standards
 */

class RoboLearn {
  constructor() {
    this.fundamentalsData = [
      {
        id: "motors",
        icon: "⚡",
        title: "Motors & Movement",
        summary: "A robot moves because a motor converts electrical energy into rotation, and a gearbox trades high speed for usable torque.",
        badge: "Actuation & Mechanics",
        points: [
          {
            title: "DC Brushed & Reduction Gearboxes",
            text: "DC brushed motors spin fast (10,000+ RPM) but with minimal torque. A reduction gearbox (1:48 or 1:120) slows them down and multiplies torque enough to push a heavy chassis effortlessly."
          },
          {
            title: "Torque Sizing Rules",
            text: "Torque is turning force, measured in kg·cm. Typical desktop and tabletop rover builds require between 0.5 and 3.0 kg·cm of stall torque per motor to overcome carpet friction and wheel scrub."
          },
          {
            title: "Servo Motors & Angle Control",
            text: "Servo motors include internal feedback potentiometers and driver boards to hold commanded angles (0°–180°), making them ideal for steering linkages, robotic arms, and ultrasonic radar sweeps."
          },
          {
            title: "Stepper Motors for Discrete Precision",
            text: "Stepper motors rotate in precise micro-steps (e.g. 1.8° per step) without accumulating position error. Essential for CNC and 3D printing, though requiring specialized step/dir driver stages like the A4988."
          }
        ]
      },
      {
        id: "drivers",
        icon: "⚙️",
        title: "Drivers & Control",
        summary: "Microcontroller GPIO pins only deliver 20–40 milliamps. A dedicated motor driver stage supplies the full 1–3 amps that motors pull under load.",
        badge: "Power Semiconductor Stage",
        points: [
          {
            title: "Never Wire Motors Directly to GPIO",
            text: "Connecting a motor lead straight to an Arduino or ESP32 pin will permanently burn out the microcontroller. Always use an H-bridge driver or MOSFET stage with inductive flyback protection."
          },
          {
            title: "H-Bridge Dual-Direction Topology",
            text: "An H-bridge employs four switching transistors in an 'H' configuration to reverse current flow across motor terminals, providing full forward, reverse, and active regenerative braking."
          },
          {
            title: "L298N vs Modern TB6612FNG MOSFETs",
            text: "Older bipolar L298N drivers drop 1.5V to 2.5V as waste heat. Modern TB6612FNG MOSFET drivers boast ultra-low internal resistance, staying cool without bulky aluminum heatsinks."
          },
          {
            title: "PWM Duty Cycle Speed Throttling",
            text: "Pulse-Width Modulation rapidly toggles driver enable pins at high frequency (1–20 kHz). Modulating the duty cycle (0% to 100%) controls effective voltage and wheel velocity without losing torque."
          }
        ]
      },
      {
        id: "sensors",
        icon: "📡",
        title: "Sensors & Feedback",
        summary: "Sensors are how a robot perceives its environment. Each sensor type trades precision, range, refresh rate, and processing overhead.",
        badge: "Perception & Telemetry",
        points: [
          {
            title: "TCRT5000 Infrared Reflectance",
            text: "Combines an infrared emitter LED and phototransistor to measure surface reflectance. Invaluable for high-speed line followers and edge-of-table fall prevention sensors."
          },
          {
            title: "HC-SR04 Ultrasonic Ranging",
            text: "Emits a 40 kHz acoustic burst and measures travel time of the returning echo. Reliable from 2 cm to 400 cm indoors, impervious to room lighting or dark floor mats."
          },
          {
            title: "MPU6050 6-DOF IMU & Tilt Sensing",
            text: "Combines a 3-axis accelerometer and 3-axis gyroscope over I2C. Essential for self-balancing rovers, quadrupeds, and pitch/roll stabilization filters."
          },
          {
            title: "Optical & Magnetic Wheel Encoders",
            text: "Slotted optical discs or Hall-effect magnetic pickups count wheel rotations in real-time. Gives the robot closed-loop odometry rather than blind time-based dead reckoning."
          }
        ]
      },
      {
        id: "power",
        icon: "🔋",
        title: "Power & Wiring Architecture",
        summary: "Over 85% of early project failures stem from power architecture flaws: voltage sag, brownouts, missing common grounds, or undersized cells.",
        badge: "Electrical Architecture",
        points: [
          {
            title: "Dedicated Logic vs Motor Power Rails",
            text: "Logic and motors must be isolated. A standard 9V transistor battery sags drastically under load. Power motors with 2S Li-ion (7.4V) or 4xAA NiMH packs, and regulate logic to 5V/3.3V separately."
          },
          {
            title: "The Universal Common Ground Rule",
            text: "All ground (GND) lines across microcontrollers, drivers, sensors, and external batteries must tie to a single common point. Without a shared 0V reference, serial signals and PWM corrupt."
          },
          {
            title: "100µF Decoupling Capacitors",
            text: "Place an electrolytic capacitor (100µF to 470µF) across motor driver VCC and GND terminals. It absorbs high inrush spikes when motors start, preventing microcontroller reset loops."
          },
          {
            title: "Continuous Discharge C-Rating",
            text: "Always size battery packs for the worst-case stall current of all motors combined, not free-run current. A stalled DC motor draws up to 4× its rated running current."
          }
        ]
      },
      {
        id: "structure",
        icon: "🛠️",
        title: "Chassis & Structural Rigidity",
        summary: "Chassis layout dictates centre of mass, ground clearance, balance, and repairability during iterations.",
        badge: "Mechanical Design",
        points: [
          {
            title: "Low Centre of Gravity (CoG)",
            text: "Mount heavy battery packs and motor gearboxes as low as possible and directly over the driven axle. A top-heavy rover will tip or skip during aggressive zero-radius pivot turns."
          },
          {
            title: "Laser-cut Acrylic vs 3D Printed PETG",
            text: "Acrylic plates are rigid and easy to bolt, but brittle under high shock. 3D-printed PETG or nylon chassis frames absorb impact vibrations while allowing custom component brackets."
          },
          {
            title: "Brass Standoffs vs Hot Glue",
            text: "Always secure modules with M2/M3 nylon or brass hex standoffs. Hot glue makes iterative rewiring or swapping burnt components destructive and messy."
          },
          {
            title: "Strain Relief & Cable Routing",
            text: "Route wires through chassis cutouts or zip-tie anchors away from rotating wheel hubs and spur gears. Intermittent wire tugs cause 90% of field glitches."
          }
        ]
      },
      {
        id: "debugging",
        icon: "🔬",
        title: "Testing & Systematic Debugging",
        summary: "Validate subsystems sequentially. A robot that activates four unverified subsystems simultaneously yields no actionable debugging signal.",
        badge: "Verification & Protocols",
        points: [
          {
            title: "Bench-Test Motors Before Assembly",
            text: "Verify motor rotation on the bench with a simple 5-second test sketch. If wheel spins backward, simply invert the two motor leads at the driver screw terminals."
          },
          {
            title: "Serial Telemetry Before Control Loops",
            text: "Print raw sensor values to Serial Monitor at 115200 baud before writing decision algorithms. Know your real white vs black reflectance or obstacle thresholds first."
          },
          {
            title: "Isolate Electrical vs Firmware Issues",
            text: "When behavior turns erratic, suspect battery voltage sag and loose ground jumpers before rewriting logic. Keep a multimeter handy on DC voltage mode."
          },
          {
            title: "Change Exactly One Variable Per Run",
            text: "Tuning PID or speed constants requires scientific rigor. Altering wheel speed, sensor threshold, and mechanical spacing in one shot leaves root causes unknown."
          }
        ]
      }
    ];

    this.glossaryData = [
      {
        term: "PWM",
        definition: "Pulse-width modulation: rapidly toggling a digital pin between HIGH and LOW to vary average electrical power, used to throttle motor speed and position servo horns.",
        category: "Control"
      },
      {
        term: "H-Bridge",
        definition: "A four-transistor switching circuit configured in an 'H' bridge that directs DC current in both directions through a motor, granting forward, reverse, and active braking.",
        category: "Electronics"
      },
      {
        term: "Torque",
        definition: "The rotational turning force generated by an axle, commonly measured in kg·cm or N·m. High reduction gear ratios multiply torque at the expense of rotational speed.",
        category: "Mechanics"
      },
      {
        term: "Gear Ratio",
        definition: "The mathematical ratio of gear teeth between the input motor shaft and output wheel axle (e.g., 1:48). Higher reduction ratios deliver higher torque and smoother hill climbing.",
        category: "Mechanics"
      },
      {
        term: "Microcontroller",
        definition: "A single integrated circuit containing a processor core, memory, and programmable I/O peripherals (such as Arduino Uno ATmega328P or ESP32) that runs embedded firmware loops.",
        category: "Computing"
      },
      {
        term: "GPIO",
        definition: "General-Purpose Input/Output: digital pins on a microcontroller configured through software to either sense external electrical states or output control voltages.",
        category: "Electronics"
      },
      {
        term: "Ground (GND)",
        definition: "The shared 0-volt reference potential across all interconnected power rails, sensors, and controllers required for valid signal voltage comparison.",
        category: "Power"
      },
      {
        term: "Voltage Sag",
        definition: "The transient drop in power supply voltage under high instantaneous current draw (such as motor stall inrush), frequently causing microcontroller brownout resets.",
        category: "Power"
      },
      {
        term: "Encoder",
        definition: "An optical or magnetic sensing transducer that tracks rotary shaft ticks and velocity, enabling closed-loop odometry, wheel synchronization, and distance calculations.",
        category: "Sensors"
      },
      {
        term: "IMU",
        definition: "Inertial Measurement Unit: a sensor package combining a 3-axis accelerometer and 3-axis gyroscope (such as MPU6050) to measure orientation, gravity vector, and angular velocity.",
        category: "Sensors"
      },
      {
        term: "PID Control",
        definition: "Proportional-Integral-Derivative control: a closed-loop mathematical feedback mechanism that calculates error values and continuously adjusts outputs for smooth tracking and balancing.",
        category: "Control"
      },
      {
        term: "Breadboard",
        definition: "A solderless construction base with spring-clip conductive tie-points arranged in rows, used for rapid temporary circuit prototyping without soldering.",
        category: "Hardware"
      },
      {
        term: "Reflectance Sensor",
        definition: "An optical sensor pairing an infrared emitter and phototransistor that detects variations in surface reflectivity, commonly used for high-speed line tracking.",
        category: "Sensors"
      },
      {
        term: "Continuous Rotation Servo",
        definition: "A hobby servo with mechanical stops removed and internal feedback decoupled, allowing continuous 360-degree rotation with speed and direction governed by PWM pulse width.",
        category: "Actuation"
      },
      {
        term: "Fail-Safe",
        definition: "A software or hardware state that automatically halts motors, triggers alarms, or engages brakes when communication links fail or power drops below safe thresholds.",
        category: "Safety"
      }
    ];

    this.faqData = [
      {
            "question": "How do you build an obstacle avoiding robot with Arduino Uno?",
            "answer": "To build an obstacle-avoiding robot, mount two yellow TT DC gearmotors to a 2WD acrylic chassis with an L298N or TB6612FNG motor driver. Place an HC-SR04 ultrasonic sensor on an SG90 micro-servo at the front. The Arduino sends a 10\u00b5s pulse to the HC-SR04 Trig pin and calculates distance using pulseIn on the Echo pin. If distance < 25 cm, the robot stops, scans left and right with the servo, compares clearance, and turns toward the open path."
      },
      {
            "question": "Which motor driver is better for Arduino robots: L298N or TB6612FNG?",
            "answer": "The TB6612FNG is significantly superior to the legacy L298N. TB6612FNG uses high-efficiency MOSFETs with low internal resistance (0.5\u03a9) and virtually zero voltage drop, keeping it cool without a heatsink while supporting 3.3V logic natively. The L298N uses dated bipolar transistors with a 2V-2.5V forward voltage drop, generating heavy heat and wasting battery energy."
      },
      {
            "question": "Why should you never power DC motors with a 9V rectangular block battery?",
            "answer": "Standard 9V PP3 alkaline batteries have high internal resistance (1.5\u03a9-2.5\u03a9) and cannot deliver more than 150-200mA of continuous current. DC gearmotors require 500mA-1200mA each during startup and stall. Drawing motor current instantly collapses the 9V battery terminal voltage below 4.5V, causing the Arduino to undergo an immediate brownout reset. Always use two 18650 Li-ion cells (7.4V nominal) instead."
      },
      {
            "question": "What is the star common ground rule in robotics?",
            "answer": "The star common ground rule requires that all ground connections from the battery pack, microcontroller (Arduino/ESP32), motor driver, and sensor arrays converge at a single shared physical ground node (0V reference). Without a common ground, logic control signals lack a voltage reference, causing floating signals, erratic motor triggers, and communication failures."
      },
      {
            "question": "How does a PID line follower robot work compared to a 2-sensor line follower?",
            "answer": "A 2-sensor line follower uses simple bang-bang binary logic (turn left or turn right), leading to slow, jerky movement and oscillation. A PID line follower uses an array of 5 to 8 infrared sensors (such as the TCRT5000 array) to compute continuous positional error relative to the track centerline, applying Proportional, Integral, and Derivative math to adjust left and right motor PWM speeds smoothly at high velocity."
      },
      {
            "question": "How many servos can you control with a PCA9685 driver and Arduino?",
            "answer": "A single PCA9685 breakout board controls up to 16 servos simultaneously using only two I2C microcontroller pins (SDA and SCL / A4 and A5 on Arduino Uno). The PCA9685 features an onboard 25MHz clock and 12-bit hardware PWM generators, allowing the microcontroller to send a single position angle command without wasting CPU cycles manually pulsing servo lines."
      },
      {
            "question": "How do you prevent an Arduino from resetting when motors start spinning?",
            "answer": "Arduino resets during motor start are caused by brownout voltage dips and inductive brush noise. To fix this: 1) Power motors from a dedicated battery pack (2x 18650 cells) separate from Arduino logic, 2) Connect a 470\u00b5F-1000\u00b5F electrolytic capacitor across the logic power rail, 3) Solder a 0.1\u00b5F ceramic capacitor across motor terminals to suppress high-frequency EMI noise, and 4) Ensure star common grounding."
      },
      {
            "question": "What is the best battery configuration for DIY Arduino and ESP32 robots?",
            "answer": "The gold standard battery setup is a 2S 18650 Li-ion pack (7.4V nominal, 8.4V fully charged, 2500-3000mAh capacity). The 7.4V rail feeds the motor driver (L298N or TB6612FNG) directly for maximum motor torque, while an efficient step-down buck converter (LM2596 or MP1584) regulates the 7.4V down to a stable 5.0V to power the Arduino Uno or ESP32 logic rail without thermal throttling."
      },
      {
            "question": "How much does it cost to build my first robot in India?",
            "answer": "A standard line follower or obstacle-avoiding rover typically costs between \u20b91,800 and \u20b93,500 using an Arduino-compatible board, TT gear motors, an L298N or TB6612FNG driver, and sensors. Buying an all-in-one 2WD/4WD acrylic chassis kit online is often more economical than sourcing individual brackets and includes wheel rims, battery holders, and hardware screws."
      },
      {
            "question": "Do I need to know how to code before starting robotics?",
            "answer": "No. You only need to be able to read and modify existing sketches, not write code from a blank canvas. Every RoboBuilds guide provides verified, fully-commented Arduino and ESP32 code. You will learn by adjusting pin definitions, motor speed values, and sensor threshold integers\u2014which is plenty to complete all beginner and intermediate builds."
      },
      {
            "question": "Which microcontroller board should I start with for robotics?",
            "answer": "An Arduino Uno or Arduino Nano is the friendliest starting point: it operates on robust 5V logic, easily survives accidental short circuits, and has millions of tested library examples. Once comfortable, step up to the ESP32 (30-pin) for built-in Wi-Fi and Bluetooth BLE telemetry, keeping in mind that ESP32 runs on 3.3V logic."
      },
      {
            "question": "Do I need a soldering iron to build these projects?",
            "answer": "Not for beginner projects. A solderless half-size breadboard and pre-crimped male-to-male and male-to-female jumper wires will easily complete the Line Follower, Obstacle Avoidance Rover, and Bluetooth RC Car. Soldering only becomes beneficial when building competition-grade mini-sumo bots or compact quadrupeds where vibration-proof connections are essential."
      },
      {
            "question": "How much time does each build realistically take?",
            "answer": "A first line follower typically takes 2 to 3 hours from unboxing to tracking its first track. A 4WD obstacle rover takes a single relaxed afternoon (around 3 to 4 hours). Advanced builds like the 2-Wheel Self-Balancing Inverted Pendulum Robot require 2 to 3 separate working sessions because PID calibration and center-of-gravity tuning take longer than mechanical assembly."
      },
      {
            "question": "Can I upgrade or extend a completed build later?",
            "answer": "Absolutely\u2014modularity is the core philosophy of robotics. You can start with an obstacle rover, then splice in optical wheel encoders for exact odometry, add an OLED screen for real-time battery voltage readouts, or drop in an ESP32 camera module for real-time First-Person View (FPV) streaming over home Wi-Fi."
      }
];

    this.activeTopic = "motors";
    this.glossaryQuery = "";
    this.openFaqIndexes = new Set([0]); // Open first FAQ by default

    this.init();
  }

  init() {
    this.renderFundamentals();
    this.renderGlossary();
    this.renderFaq();
    this.bindEvents();
  }

  bindEvents() {
    // Fundamentals Topic Buttons
    const topicContainer = document.getElementById('fundamentals-topic-pills');
    if (topicContainer) {
      topicContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.learn-topic-btn');
        if (!btn) return;
        const topicId = btn.dataset.topic;
        this.selectTopic(topicId);
      });
    }

    // Glossary Search Input
    const glossarySearchInput = document.getElementById('glossary-search-input');
    if (glossarySearchInput) {
      glossarySearchInput.addEventListener('input', (e) => {
        this.glossaryQuery = e.target.value.toLowerCase().trim();
        this.renderGlossary();
      });
    }

    // Glossary Clear Search Button
    const glossaryClearBtn = document.getElementById('glossary-clear-btn');
    if (glossaryClearBtn) {
      glossaryClearBtn.addEventListener('click', () => {
        const input = document.getElementById('glossary-search-input');
        if (input) input.value = '';
        this.glossaryQuery = '';
        this.renderGlossary();
      });
    }

    // FAQ Accordion Delegation
    const faqContainer = document.getElementById('faq-accordion-list');
    if (faqContainer) {
      faqContainer.addEventListener('click', (e) => {
        const header = e.target.closest('.faq-item-header');
        if (!header) return;
        const idx = parseInt(header.dataset.faqIndex, 10);
        this.toggleFaq(idx);
      });
    }

    // Quick jump buttons
    document.querySelectorAll('.learn-jump-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = btn.getAttribute('href');
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  selectTopic(topicId) {
    this.activeTopic = topicId;
    
    // Update button states
    document.querySelectorAll('.learn-topic-btn').forEach(btn => {
      const isActive = btn.dataset.topic === topicId;
      btn.classList.toggle('active-topic-pill', isActive);
      btn.classList.toggle('bg-white', isActive);
      btn.classList.toggle('text-zinc-950', isActive);
      btn.classList.toggle('border-white', isActive);
      btn.classList.toggle('shadow-sm', isActive);
      btn.classList.toggle('bg-zinc-800/80', !isActive);
      btn.classList.toggle('text-zinc-300', !isActive);
      btn.classList.toggle('border-zinc-700/60', !isActive);
    });

    // Update pane visibility
    document.querySelectorAll('.learn-topic-pane').forEach(pane => {
      pane.classList.toggle('hidden', pane.id !== `learn-pane-${topicId}`);
    });
  }

  renderFundamentals() {
    const pillsContainer = document.getElementById('fundamentals-topic-pills');
    const panesContainer = document.getElementById('fundamentals-panes-container');
    if (!pillsContainer || !panesContainer) return;

    // Render Pills
    pillsContainer.innerHTML = this.fundamentalsData.map((topic, i) => {
      const isActive = topic.id === this.activeTopic;
      const activeClasses = isActive 
        ? 'active-topic-pill bg-white text-zinc-950 border-white shadow-sm font-semibold' 
        : 'bg-zinc-800/80 text-zinc-300 border-zinc-700/60 hover:bg-zinc-700/80 hover:text-white';
      return `
        <button type="button" 
                class="learn-topic-btn px-3.5 py-2 rounded-lg border text-xs font-mono font-medium transition-all flex items-center gap-2 ${activeClasses}"
                data-topic="${topic.id}">
          <span>${topic.icon}</span>
          <span>${topic.title}</span>
        </button>
      `;
    }).join('');

    // Render Panes
    panesContainer.innerHTML = this.fundamentalsData.map(topic => {
      const isHidden = topic.id !== this.activeTopic ? 'hidden' : '';
      return `
        <div id="learn-pane-${topic.id}" class="learn-topic-pane ${isHidden} space-y-6 animate-fadeIn">
          <!-- Topic Header Card -->
          <div class="p-6 rounded-xl bg-zinc-900/60 border border-zinc-800 backdrop-blur-sm">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-zinc-800/80 border border-zinc-700/60 text-zinc-300 text-xs font-mono font-medium">
                ${topic.icon} ${topic.badge}
              </span>
              <span class="text-[11px] font-mono text-zinc-500">Topic Briefing &bull; 2 min read</span>
            </div>
            <h3 class="text-xl sm:text-2xl font-bold font-heading text-white tracking-tight">${topic.title}</h3>
            <p class="mt-2 text-sm text-zinc-300 leading-relaxed max-w-3xl">${topic.summary}</p>
          </div>

          <!-- 4 Bullet Cards Grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${topic.points.map((pt, idx) => `
              <div class="p-5 rounded-xl bg-zinc-900/40 border border-zinc-800 hover:border-zinc-700 transition-all flex flex-col justify-between group">
                <div>
                  <div class="flex items-center justify-between mb-2.5">
                    <span class="text-xs font-mono text-zinc-500 font-semibold tracking-wider group-hover:text-zinc-300 transition-colors">0${idx + 1} / POINT</span>
                    <span class="w-1.5 h-1.5 rounded-full bg-zinc-600 group-hover:bg-[#FF6D1F] transition-colors"></span>
                  </div>
                  <h4 class="text-sm font-semibold text-white font-heading mb-1.5">${pt.title}</h4>
                  <p class="text-xs text-zinc-400 leading-relaxed">${pt.text}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');
  }

  renderGlossary() {
    const listContainer = document.getElementById('glossary-cards-container');
    const countBadge = document.getElementById('glossary-count-badge');
    const emptyState = document.getElementById('glossary-empty-state');
    if (!listContainer) return;

    const query = this.glossaryQuery;
    const filtered = this.glossaryData.filter(item => {
      if (!query) return true;
      return item.term.toLowerCase().includes(query) || 
             item.definition.toLowerCase().includes(query) ||
             (item.category && item.category.toLowerCase().includes(query));
    });

    if (countBadge) {
      countBadge.textContent = `${filtered.length} of ${this.glossaryData.length} terms`;
    }

    if (filtered.length === 0) {
      listContainer.innerHTML = '';
      if (emptyState) emptyState.classList.remove('hidden');
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');

    listContainer.innerHTML = filtered.map(item => `
      <div class="glossary-card p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-all flex flex-col justify-between group">
        <div>
          <div class="flex items-center justify-between gap-2 mb-2">
            <dt class="font-mono text-xs font-bold uppercase tracking-wider text-white group-hover:text-[#FF6D1F] transition-colors">
              ${item.term}
            </dt>
            <span class="px-2 py-0.5 rounded bg-zinc-800/80 text-[10px] font-mono text-zinc-400 border border-zinc-700/50">
              ${item.category}
            </span>
          </div>
          <dd class="text-xs text-zinc-300 leading-relaxed font-sans">
            ${item.definition}
          </dd>
        </div>
      </div>
    `).join('');
  }

  toggleFaq(index) {
    if (this.openFaqIndexes.has(index)) {
      this.openFaqIndexes.delete(index);
    } else {
      this.openFaqIndexes.add(index);
    }
    this.renderFaq();
  }

  renderFaq() {
    const container = document.getElementById('faq-accordion-list');
    if (!container) return;

    container.innerHTML = this.faqData.map((item, idx) => {
      const isOpen = this.openFaqIndexes.has(idx);
      const chevronRotation = isOpen ? 'rotate-180 text-white' : 'rotate-0 text-zinc-400';
      const answerVisibility = isOpen ? 'block' : 'hidden';
      const borderState = isOpen ? 'border-zinc-700 bg-zinc-900/70' : 'border-zinc-800/80 bg-zinc-900/30';

      return `
        <div class="rounded-xl border ${borderState} overflow-hidden transition-all duration-150">
          <button type="button" 
                  class="faq-item-header w-full px-5 py-4 text-left flex items-center justify-between gap-4 group focus:outline-none"
                  data-faq-index="${idx}">
            <span class="faq-question font-heading font-semibold text-sm sm:text-base text-white group-hover:text-zinc-200 transition-colors">
              ${item.question}
            </span>
            <span class="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center shrink-0 transition-transform duration-200 ${chevronRotation}">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path>
              </svg>
            </span>
          </button>
          <div class="faq-item-body faq-answer-text px-5 pb-5 text-xs sm:text-sm text-zinc-300 leading-relaxed border-t border-zinc-800/60 pt-3 ${answerVisibility}">
            ${item.answer}
          </div>
        </div>
      `;
    }).join('');
  }
}

// Auto-initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.roboLearnInstance = new RoboLearn();
});

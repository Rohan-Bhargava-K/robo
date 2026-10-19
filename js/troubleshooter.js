// ==================================================================
// ROBOFORGE: Robotics Diagnostics & Troubleshooting Wizard
// ==================================================================

const TROUBLESHOOT_TOPICS = [
  {
    id: 'brownout-reset',
    title: 'Arduino Resets or Freezes When Motors Start',
    symptom: 'When code commands motors to drive, the Arduino LED flashes, the board reboots, and starts from setup() over and over.',
    badge: 'Critical / Power',
    badgeClass: 'badge-danger',
    steps: [
      {
        cause: 'Reason 1: Powering DC motors from a 9V rectangular alkaline battery.',
        fix: 'A 9V PP3 alkaline battery has ~2Î© internal resistance. Motors pull 1A surge current, which instantly causes a 2V drop, bringing Arduino voltage under 4.3V and triggering the internal Brownout Detector (BOD). Replace the 9V battery with two 18650 Li-ion batteries (7.4V) in series.'
      },
      {
        cause: 'Reason 2: Missing Common Ground (GND).',
        fix: 'If the motor driver and Arduino use separate power sources, you MUST run a wire connecting the motor driver GND screw terminal directly to the Arduino GND pin. Without this 0V reference, current returns through the logic pins, resetting the chip.'
      },
      {
        cause: 'Reason 3: Inductive back-EMF spikes from the motor brushes.',
        fix: 'Solder a 0.1ÂµF (100nF) ceramic capacitor across the (+) and (-) terminals of each DC motor to snub high-frequency brush noise.'
      }
    ]
  },
  {
    id: 'motor-buzz-no-spin',
    title: 'Motors Buzz or Whine but Don\'t Spin',
    symptom: 'You hear a high-pitched frequency hum from the motors or driver, but the wheels remain stationary or only turn if pushed by hand.',
    badge: 'Hardware / PWM',
    badgeClass: 'badge-warning',
    steps: [
      {
        cause: 'Reason 1: PWM value is below the static friction (stiction) threshold.',
        fix: 'Yellow TT motors usually require a minimum PWM value of ~120 to 140 (out of 255) to overcome initial mechanical gearbox friction. Increase your PWM in code: e.g. `analogWrite(PIN_ENA, 180);` instead of `80`.'
      },
      {
        cause: 'Reason 2: ENA / ENB jumper caps missing or wired incorrectly.',
        fix: 'On the L298N module, the ENA and ENB pins enable the H-bridges. If you removed the black jumpers to use PWM, you must connect ENA/ENB to an Arduino PWM pin (D3, D5, D6, D9, D10, D11) and set it HIGH or `analogWrite > 0`.'
      },
      {
        cause: 'Reason 3: Low battery voltage.',
        fix: 'Check battery with a multimeter. If 18650 cells have dropped below 3.2V each (6.4V combined), the L298N internal BJT drop (~2V) leaves only 4.4V for the motors, which is too weak.'
      }
    ]
  },
  {
    id: 'inverted-steering',
    title: 'Robot Goes Backward or Spins When Told Forward',
    symptom: 'Robot spins in circles or reverses when forward command is executed.',
    badge: 'Wiring / Polarity',
    badgeClass: 'badge-info',
    steps: [
      {
        cause: 'Motor wire polarity is physically inverted.',
        fix: 'Do NOT change your code logic! The simplest hardware fix is to unscrew the two wires of the backwards motor from the L298N terminal block (e.g. OUT1 & OUT2) and swap their positions. The motor direction will instantly flip.'
      },
      {
        cause: 'IN1/IN2 or IN3/IN4 code pin logic inverted.',
        fix: 'If you want to fix in code: verify that `digitalWrite(PIN_IN1, HIGH); digitalWrite(PIN_IN2, LOW);` moves the wheel forward. If backward, change to `LOW` and `HIGH`.'
      }
    ]
  },
  {
    id: 'sonar-zero-distance',
    title: 'Ultrasonic HC-SR04 Returns 0cm or 3000cm',
    symptom: '`pulseIn()` returns 0 or hangs, causing the robot to think it is touching an obstacle continuously.',
    badge: 'Sensors',
    badgeClass: 'badge-warning',
    steps: [
      {
        cause: 'Reason 1: Trig and Echo pins swapped.',
        fix: 'Double-check that Trig connects to your output pin (e.g., Pin 11) and Echo connects to your input pin (e.g., Pin 12).'
      },
      {
        cause: 'Reason 2: Missing timeout on pulseIn() function.',
        fix: 'Default `pulseIn(ECHO, HIGH)` waits up to 1 whole second if no echo returns, freezing your entire loop! Always specify a 30,000 microsecond timeout: `pulseIn(PIN_ECHO, HIGH, 30000);` which caps detection at ~5 meters and prevents freezing.'
      },
      {
        cause: 'Reason 3: Sound absorption from soft materials.',
        fix: 'Curtains, clothing, rugs, and angled walls scatter ultrasonic waves away from the receiver. Test with a flat cardboard box or hardcover book directly facing the sensor.'
      }
    ]
  },
  {
    id: 'upload-stk500-error',
    title: 'Upload Fails: `avrdude: stk500_recv()`',
    symptom: 'Arduino IDE fails to upload code and prints error: `avrdude: stk500_recv(): programmer is not responding`.',
    badge: 'Serial / Upload',
    badgeClass: 'badge-danger',
    steps: [
      {
        cause: 'Devices plugged into Hardware Serial Pins (D0 / D1).',
        fix: 'Pins D0 (RX) and D1 (TX) are directly wired to the USB-to-Serial converter on the Arduino Uno/Nano. If you have a Bluetooth module (HC-05), GPS, or motor driver connected to Pin 0 or 1, it corrupts the firmware upload. UNPLUG wires from Pin 0 and 1 while uploading, then plug them back in.'
      },
      {
        cause: 'Wrong COM Port or Board selected in Arduino IDE.',
        fix: 'In Arduino IDE, click Tools -> Port and select the active USB modem. For Arduino Nano clones with CH340 chip, select Tools -> Processor -> "ATmega328P (Old Bootloader)".'
      }
    ]
  },
  {
    id: 'servo-jitter',
    title: 'Servo Jitters, Twitches, or Gets Hot',
    symptom: 'Servo buzzes constantly, stutters violently, or turns very slowly.',
    badge: 'Servos / Actuators',
    badgeClass: 'badge-warning',
    steps: [
      {
        cause: 'Powering servo directly from Arduino 5V pin.',
        fix: 'Even small SG90 servos can pull 350mA stall current; larger MG996R servos pull 1.5A. The Arduino 5V onboard regulator cannot deliver this and overheats. Power servos from a separate 5V regulator or battery rail with common ground.'
      },
      {
        cause: 'Angle limits exceeded mechanical physical stops.',
        fix: 'Standard 180Â° servos have plastic mechanical stop teeth inside. If your code commands `servo.write(180)` but the mechanical linkage jams at 170Â°, the motor continues pushing against the jam, drawing maximum stall current and melting the gears. Adjust code constraints to `servo.write(constrain(angle, 15, 165));`.'
      }
    ]
  }
];

class TroubleshooterWizard {
  constructor() {
    this.init();
  }

  init() {
    this.render();
  }

  render() {
    const container = document.getElementById('troubleshoot-topics-list');
    if (!container) return;

    container.innerHTML = TROUBLESHOOT_TOPICS.map((topic, index) => `
      <div class="troubleshoot-card">
        <div class="troubleshoot-header" data-toggle="topic-${index}">
          <div class="flex items-center gap-3">
            <span class="badge ${topic.badgeClass}">${topic.badge}</span>
            <h4 class="font-bold text-white text-base mb-0">${topic.title}</h4>
          </div>
          <button class="text-cyan-400 font-mono text-sm toggle-indicator">+ Details</button>
        </div>
        <p class="text-sm text-slate-300 mt-2.5 mb-0"><strong>Symptom:</strong> ${topic.symptom}</p>
        
        <div id="topic-${index}" class="troubleshoot-body hidden mt-4 pt-4 border-t border-slate-800">
          <h5 class="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider mb-3">Diagnostic & Solution Steps:</h5>
          <div class="space-y-3">
            ${topic.steps.map((s, stepIdx) => `
              <div class="p-3.5 rounded-xl bg-slate-900/90 border border-slate-700/60 leading-relaxed">
                <div class="text-sm font-bold text-amber-300 mb-1.5">${s.cause}</div>
                <div class="text-sm text-slate-100"><strong class="text-emerald-400 font-bold">The Fix:</strong> ${s.fix}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `).join('');

    // Toggle accordions
    container.querySelectorAll('.troubleshoot-header').forEach(header => {
      header.addEventListener('click', () => {
        const targetId = header.dataset.toggle;
        const body = document.getElementById(targetId);
        const indicator = header.querySelector('.toggle-indicator');
        if (body) {
          const isHidden = body.classList.contains('hidden');
          body.classList.toggle('hidden');
          if (indicator) {
            indicator.textContent = isHidden ? 'â Close' : '+ Details';
          }
        }
      });
    });
  }
}

window.TroubleshooterWizard = TroubleshooterWizard;


// ==================================================================
// ROBOFORGE: Guide Authoring Studio
// Allows the user to create, preview, edit, export & publish guidance
// ==================================================================

class GuideStudio {
  constructor(app) {
    this.app = app;
    this.componentsCount = 0;
    this.stepsCount = 0;
    this.init();
  }

  init() {
    this.bindEvents();
    this.resetForm();
  }

  bindEvents() {
    // Open Studio buttons
    document.querySelectorAll('.open-studio-btn').forEach(btn => {
      btn.addEventListener('click', () => this.openModal());
    });

    // Close Studio
    const closeBtn = document.getElementById('close-studio-btn');
    if (closeBtn) closeBtn.addEventListener('click', () => this.closeModal());

    // Add Component Row
    const addCompBtn = document.getElementById('studio-add-comp-btn');
    if (addCompBtn) {
      addCompBtn.addEventListener('click', () => this.addComponentRow());
    }

    // Add Step Row
    const addStepBtn = document.getElementById('studio-add-step-btn');
    if (addStepBtn) {
      addStepBtn.addEventListener('click', () => this.addStepRow());
    }

    // Publish Button
    const saveBtn = document.getElementById('studio-publish-btn');
    if (saveBtn) {
      saveBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.saveGuide();
      });
    }

    // Export JSON Button
    const exportJsonBtn = document.getElementById('studio-export-json-btn');
    if (exportJsonBtn) {
      exportJsonBtn.addEventListener('click', () => this.exportCurrentGuide('json'));
    }

    // Export Markdown Button
    const exportMdBtn = document.getElementById('studio-export-md-btn');
    if (exportMdBtn) {
      exportMdBtn.addEventListener('click', () => this.exportCurrentGuide('md'));
    }

    // Template prefill buttons
    document.querySelectorAll('.code-template-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const lang = e.currentTarget.dataset.lang;
        this.insertCodeTemplate(lang);
      });
    });
  }

  openModal(guideToEdit = null) {
    const modal = document.getElementById('studio-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    if (guideToEdit) {
      this.populateForm(guideToEdit);
    } else {
      this.resetForm();
    }
  }

  closeModal() {
    const modal = document.getElementById('studio-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  resetForm() {
    const form = document.getElementById('guide-studio-form');
    if (form) form.reset();

    document.getElementById('studio-guide-id').value = '';
    document.getElementById('studio-components-container').innerHTML = '';
    document.getElementById('studio-steps-container').innerHTML = '';
    this.componentsCount = 0;
    this.stepsCount = 0;

    // Add 2 default component rows & 2 default step rows
    this.addComponentRow('Microcontroller (Arduino/ESP32)', '1x', 'Main Controller', '5V/3.3V Logic');
    this.addComponentRow('Motor Driver (L298N/TB6612)', '1x', 'H-Bridge Driver', 'Up to 2A per motor');
    this.addComponentRow('Batteries (2x 18650 Li-ion)', '1x', 'Motor Power Supply', '7.4V Nominal');

    this.addStepRow('Chassis & Mechanical Assembly', 'Secure motors, wheels, and frame. Ensure wires are routed cleanly.');
    this.addStepRow('Power & Common Ground Wiring', 'Connect battery GND to driver GND and microcontroller GND for common reference.');
  }

  addComponentRow(name = '', qty = '1x', role = '', specs = '') {
    const container = document.getElementById('studio-components-container');
    if (!container) return;
    const id = this.componentsCount++;

    const div = document.createElement('div');
    div.className = 'grid grid-cols-12 gap-2 items-center bg-slate-900/60 p-2.5 rounded-lg border border-slate-800 comp-row';
    div.id = `comp-row-${id}`;
    div.innerHTML = `
      <div class="col-span-4">
        <input type="text" class="form-input text-xs comp-name" placeholder="Component Name (e.g. Arduino Uno)" value="${name}" required />
      </div>
      <div class="col-span-2">
        <input type="text" class="form-input text-xs comp-qty" placeholder="Qty (1x)" value="${qty}" />
      </div>
      <div class="col-span-3">
        <input type="text" class="form-input text-xs comp-role" placeholder="Role (e.g. Brain)" value="${role}" />
      </div>
      <div class="col-span-2">
        <input type="text" class="form-input text-xs comp-specs" placeholder="Specs (e.g. 5V)" value="${specs}" />
      </div>
      <div class="col-span-1 text-center">
        <button type="button" class="text-red-400 hover:text-red-300 font-bold text-sm remove-row-btn">&times;</button>
      </div>
    `;

    div.querySelector('.remove-row-btn').addEventListener('click', () => div.remove());
    container.appendChild(div);
  }

  addStepRow(title = '', desc = '', tip = '', warning = '') {
    const container = document.getElementById('studio-steps-container');
    if (!container) return;
    const id = ++this.stepsCount;

    const div = document.createElement('div');
    div.className = 'p-3 bg-slate-900/60 rounded-lg border border-slate-800 space-y-2 step-row';
    div.id = `step-row-${id}`;
    div.innerHTML = `
      <div class="flex items-center justify-between">
        <span class="badge badge-cyan text-xs">Step ${id}</span>
        <button type="button" class="text-red-400 hover:text-red-300 text-xs font-semibold remove-step-btn">Remove Step</button>
      </div>
      <input type="text" class="form-input text-xs font-semibold step-title" placeholder="Step Title (e.g. Mounting the Motors)" value="${title}" required />
      <textarea class="form-input text-xs step-desc" rows="2" placeholder="Detailed instructions for this step...">${desc}</textarea>
      <div class="grid grid-cols-2 gap-2">
        <input type="text" class="form-input text-xs step-tip" placeholder="Pro Tip (optional)" value="${tip}" />
        <input type="text" class="form-input text-xs step-warning" placeholder="Safety Warning (optional)" value="${warning}" />
      </div>
    `;

    div.querySelector('.remove-step-btn').addEventListener('click', () => div.remove());
    container.appendChild(div);
  }

  insertCodeTemplate(lang) {
    const textarea = document.getElementById('studio-code');
    if (!textarea) return;
    if (lang === 'arduino') {
      textarea.value = `// ==================================================================
// Custom Robotics Firmware
// ==================================================================

const int PIN_ENA = 5;  // PWM Left
const int PIN_IN1 = 6;  // Left 1
const int PIN_IN2 = 7;  // Left 2
const int PIN_IN3 = 8;  // Right 1
const int PIN_IN4 = 9;  // Right 2
const int PIN_ENB = 10; // PWM Right

void setup() {
  Serial.begin(9600);
  pinMode(PIN_ENA, OUTPUT); pinMode(PIN_IN1, OUTPUT); pinMode(PIN_IN2, OUTPUT);
  pinMode(PIN_IN3, OUTPUT); pinMode(PIN_IN4, OUTPUT); pinMode(PIN_ENB, OUTPUT);
  Serial.println("Robot Initialized!");
}

void loop() {
  // Drive forward
  analogWrite(PIN_ENA, 180);
  analogWrite(PIN_ENB, 180);
  digitalWrite(PIN_IN1, HIGH);
  digitalWrite(PIN_IN2, LOW);
  digitalWrite(PIN_IN3, HIGH);
  digitalWrite(PIN_IN4, LOW);
  delay(2000);
}`;
    } else if (lang === 'esp32') {
      textarea.value = `// ESP32 Microcontroller Template
#include <WiFi.h>

void setup() {
  Serial.begin(115200);
  Serial.println("ESP32 Robot Online!");
}

void loop() {
  // Robot loop logic
}`;
    } else if (lang === 'python') {
      textarea.value = `# Raspberry Pi / Python Robotics Script
import time

print("RoboForge Python Controller Started")

try:
    while True:
        print("Running autonomous routine...")
        time.sleep(1)
except KeyboardInterrupt:
    print("Halted by user.")`;
    }
  }

  collectFormData() {
    const idField = document.getElementById('studio-guide-id').value.trim();
    const title = document.getElementById('studio-title').value.trim();
    const category = document.getElementById('studio-category').value;
    const level = document.getElementById('studio-level').value;
    const boardEl = document.getElementById('studio-board');
    const board = boardEl ? boardEl.value : 'Arduino Uno';
    const driverEl = document.getElementById('studio-driver');
    const driver = driverEl ? driverEl.value : 'L298N';
    const time = document.getElementById('studio-time').value.trim() || '2 Hours';
    const budget = document.getElementById('studio-budget').value.trim() || '$30';
    const shortDesc = document.getElementById('studio-short-desc').value.trim();
    const summary = document.getElementById('studio-summary').value.trim() || shortDesc;
    const tagsStr = document.getElementById('studio-tags').value.trim();
    const code = document.getElementById('studio-code').value;

    const tags = tagsStr ? tagsStr.split(',').map(t => t.trim()).filter(Boolean) : [category, level, board, driver];

    // Components
    const components = [];
    document.querySelectorAll('.comp-row').forEach(row => {
      const name = row.querySelector('.comp-name').value.trim();
      if (name) {
        components.push({
          name,
          quantity: row.querySelector('.comp-qty').value.trim() || '1x',
          role: row.querySelector('.comp-role').value.trim() || '',
          specs: row.querySelector('.comp-specs').value.trim() || ''
        });
      }
    });

    // Steps
    const steps = [];
    let stepNum = 1;
    document.querySelectorAll('.step-row').forEach(row => {
      const sTitle = row.querySelector('.step-title').value.trim();
      if (sTitle) {
        steps.push({
          stepNumber: stepNum++,
          title: sTitle,
          description: row.querySelector('.step-desc').value.trim(),
          tip: row.querySelector('.step-tip').value.trim(),
          warning: row.querySelector('.step-warning').value.trim()
        });
      }
    });

    const guideId = idField || (title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || `guide-${Date.now()}`);

    // Generate slugs for compatibility matching
    const boardSlug = board.toLowerCase().replace(/[^a-z0-9]/g, '');
    const driverSlug = driver.toLowerCase().replace(/[^a-z0-9]/g, '');

    return {
      id: guideId,
      title,
      shortDescription: shortDesc,
      category,
      level,
      board,
      driver,
      compatibleBoards: [boardSlug],
      compatibleDrivers: [driverSlug],
      time,
      budget,
      icon: 'bot',
      rating: 5.0,
      tags,
      summary,
      prerequisites: [
        "Basic enthusiasm for building robots!",
        "Follow the wiring and safety notes carefully."
      ],
      components,
      pinout: [],
      steps,
      code
    };
  }

  saveGuide() {
    const guide = this.collectFormData();
    if (!guide.title) {
      alert('Please enter a guide title!');
      return;
    }

    // Add or update in app
    this.app.saveGuide(guide);

    // Also attempt to sync to backend server if running
    fetch('/api/guides', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(guide)
    }).then(res => res.json()).then(data => {
      console.log('Saved guide to server disk:', data);
    }).catch(err => {
      console.log('Server API not reachable, saved to local browser storage.');
    });

    this.closeModal();
    alert(`Success! Guide "${guide.title}" published successfully!`);
  }

  exportCurrentGuide(format) {
    const guide = this.collectFormData();
    if (!guide.title) {
      alert('Please enter a guide title first.');
      return;
    }

    if (format === 'json') {
      const blob = new Blob([JSON.stringify(guide, null, 2)], { type: 'application/json' });
      this.downloadBlob(blob, `${guide.id}.json`);
    } else if (format === 'md') {
      let md = `# ${guide.title}\n\n`;
      md += `> **Category:** ${guide.category} | **Difficulty:** ${guide.level} | **Time:** ${guide.time} | **Budget:** ${guide.budget}\n\n`;
      md += `## Overview\n${guide.summary}\n\n`;
      md += `## Bill of Materials\n`;
      guide.components.forEach(c => {
        md += `- **${c.quantity}** ${c.name} (${c.role} - ${c.specs})\n`;
      });
      md += `\n## Step-by-Step Instructions\n`;
      guide.steps.forEach(s => {
        md += `### Step ${s.stepNumber}: ${s.title}\n${s.description}\n`;
        if (s.tip) md += `> **Pro Tip:** ${s.tip}\n`;
        if (s.warning) md += `> â ï¸ **Warning:** ${s.warning}\n`;
        md += `\n`;
      });
      if (guide.code) {
        md += `## Firmware Code\n\`\`\`cpp\n${guide.code}\n\`\`\`\n`;
      }
      const blob = new Blob([md], { type: 'text/markdown' });
      this.downloadBlob(blob, `${guide.id}.md`);
    }
  }

  downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  populateForm(guide) {
    document.getElementById('studio-guide-id').value = guide.id || '';
    document.getElementById('studio-title').value = guide.title || '';
    document.getElementById('studio-category').value = guide.category || 'Autonomous Rovers';
    document.getElementById('studio-level').value = guide.level || 'Beginner';
    if (document.getElementById('studio-board') && guide.board) {
      document.getElementById('studio-board').value = guide.board;
    }
    if (document.getElementById('studio-driver') && guide.driver) {
      document.getElementById('studio-driver').value = guide.driver;
    }
    document.getElementById('studio-time').value = guide.time || '';
    document.getElementById('studio-budget').value = guide.budget || '';
    document.getElementById('studio-short-desc').value = guide.shortDescription || '';
    document.getElementById('studio-summary').value = guide.summary || '';
    document.getElementById('studio-tags').value = (guide.tags || []).join(', ');
    document.getElementById('studio-code').value = guide.code || '';

    // Populate components
    const compContainer = document.getElementById('studio-components-container');
    compContainer.innerHTML = '';
    this.componentsCount = 0;
    (guide.components || []).forEach(c => {
      this.addComponentRow(c.name, c.quantity, c.role, c.specs);
    });

    // Populate steps
    const stepsContainer = document.getElementById('studio-steps-container');
    stepsContainer.innerHTML = '';
    this.stepsCount = 0;
    (guide.steps || []).forEach(s => {
      this.addStepRow(s.title, s.description, s.tip, s.warning);
    });
  }
}

window.GuideStudio = GuideStudio;


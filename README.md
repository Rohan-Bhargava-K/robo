# 🤖 RoboBuilds — [robobuilds.in](https://robobuilds.in)

> The official source code for **robobuilds.in** — an interactive web platform dedicated to guiding students, makers, and roboticists on how to build robots from scratch.

---

## 🌐 Domain Information
- **Primary Domain:** `https://robobuilds.in`
- **Target Audience:** Indian & Global robotics makers, students, hobbyists, and educators
- **Currency Support:** Native toggle between **₹ INR** (Indian Rupee) and **$ USD**

---

## 🌟 What's Included

### 1. 📚 Step-by-Step Robotics Guides
Full end-to-end guidance with component checklists, wiring schematics, and tested code:
1. **Build Your First 2-Wheel Autonomous Obstacle-Avoiding Robot** (Arduino Uno, L298N, HC-SR04 on SG90 servo)
2. **High-Speed Autonomous Line Follower with PID Control** (Arduino Nano, TB6612FNG, TCRT5000 5-channel IR array)
3. **4-DOF Articulated Robotic Arm with Dual Joysticks & Playback** (PCA9685 16-channel I2C servo bus, MG996R)
4. **Robotics Electronics 101: Brains, Drivers, Batteries & Grounding** (Brownouts, 18650 vs 9V, logic levels)
5. **WiFi Teleoperated Robot with ESP32 & Browser Touchscreen Joystick** (Embedded WebSockets, soft-AP)

### 2. 🛠️ Interactive Robot Configurator & Build Planner
- Configure custom robot builds by picking your **Microcontroller**, **Motors**, **Driver**, **Battery**, **Chassis**, and **Sensors**.
- Real-time calculation of **Total Estimated Cost (in ₹ INR or $ USD)**, **Battery Runtime under load**, and **All-Up Weight**.
- Automated **Electrical Safety Verification** (flags 9V battery risks, logic level mismatches, and servo brownouts).
- 1-Click **Bill of Materials (BOM) Export (.txt)** and **Auto-Generated C++ Starter Code**.

### 3. 🔌 Interactive Circuit & Pinout Explorer
- Interactive SVG circuit schematics with color-coded wire paths.
- Hover over any wire or pin to highlight its path across the board and view voltage, logic level, and safety warnings.
- H-Bridge direction truth tables (`IN1`, `IN2`, `PWM` -> Forward, Reverse, Coast, Fast Brake).

### 4. 🩺 Robotics Diagnostics & Troubleshooting Tree
Addresses the top 6 most common beginner pitfalls with root causes and immediate fixes:
- Motors buzzing or whining without spinning
- Robot spinning in circles or driving backward
- Arduino resetting / freezing when motors fire (Brownout reset)
- HC-SR04 Ultrasonic sensor returning 0cm or 3000cm
- Sketch upload failures (`avrdude: stk500_recv()`)
- Servo twitching and jittering

### 5. ✍️ Built-in Guide Authoring Studio
Easily write, edit, preview, and publish your own guidance directly from the browser:
- Visual form for Title, Category, Difficulty, Estimated Time, and Budget
- Dynamic Component Checklist builder
- Dynamic Step-by-Step instructions builder (with Pro Tips and Safety Warnings)
- Firmware code editor with pre-filled templates (Arduino C++, ESP32, Python)
- Instant **Live Publishing** to local storage & disk (`data/guides.json`)
- Export as clean **Markdown (.md)** or **JSON** for git commits

---

## 🚀 How to Run Locally

### Option 1: One-Click Launch (macOS / Linux)
```bash
./run.sh
```
Opens `http://localhost:8080` in your browser.

### Option 2: Python 3 Standard Server
```bash
python3 server.py
```
Open **`http://localhost:8080`** in Chrome, Safari, Edge, or Firefox.

### Option 3: Direct Double-Click (Zero Setup / Offline)
Double-click `index.html` to open directly in any browser. Works 100% offline!

---

## 🔗 How to Connect `robobuilds.in` (Domain Setup)

A `CNAME` file is already created in the repository root containing `robobuilds.in`.

### Method A: Deploy on GitHub Pages (Free)
1. Push this repository to GitHub.
2. In your GitHub repository, navigate to **Settings** &rarr; **Pages**.
3. Under **Build and deployment**, select **Source:** `Deploy from a branch`, Branch: `main` / `root`.
4. Under **Custom domain**, enter:
   ```
   robobuilds.in
   ```
5. Check **Enforce HTTPS**.
6. In your domain registrar (GoDaddy, BigRock, Namecheap, Hostinger, Cloudflare):
   - Add **4 A Records** pointing `@` to GitHub Pages IPs:
     ```
     185.199.108.153
     185.199.109.153
     185.199.110.153
     185.199.111.153
     ```
   - Add **1 CNAME Record** for `www`:
     ```
     Host: www
     Target: <your-github-username>.github.io
     ```

### Method B: Deploy on Vercel (1-Click)
1. Import this repository in [Vercel](https://vercel.com).
2. Framework Preset: **Other** (Root directory: `.`).
3. Click **Deploy**.
4. In Vercel Project Settings &rarr; **Domains**, add `robobuilds.in`.
5. Point your DNS A record to `76.76.21.21` or CNAME to `cname.vercel-dns.com`.

---

## 📁 Repository Structure

```
blog/
├── CNAME                   # Custom domain record (robobuilds.in)
├── robots.txt              # Search engine crawler instructions
├── sitemap.xml             # XML sitemap for Google/Bing indexing
├── index.html              # Main SPA website
├── css/
│   └── styles.css          # Theme, animations, print stylesheets
├── js/
│   ├── app.js              # State manager, search, filters & modals
│   ├── guides-data.js      # Bundled offline guides
│   ├── build-planner.js    # Robot Configurator with ₹ INR / $ USD pricing
│   ├── circuit-viewer.js   # Interactive SVG schematics
│   ├── troubleshooter.js   # Diagnostic tree
│   └── guide-editor.js     # Guide Authoring Studio
├── data/
│   └── guides.json         # Master guides database
├── server.py               # Lightweight Python server & REST API
├── run.sh                  # macOS launcher script
└── README.md               # Documentation
```

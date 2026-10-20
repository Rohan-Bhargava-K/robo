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
],
    svg: `<svg viewBox="0 0 1024 584" class="w-full h-auto rounded-xl select-none" style="background:#eceef1; border:1px solid #cbd5e1;">
  <defs>
    <pattern id="cirkit-grid" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" stroke-width="0.6"/>
    </pattern>
    <filter id="cirkit-glow">
      <feGaussianBlur stdDeviation="3.5" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <rect width="1024" height="584" fill="url(#cirkit-grid)"/>

  <!-- Cirkit Designer Watermark in Top-Right -->
  <g transform="translate(869, 20)" opacity="0.65">
    <g transform="translate(0, 4)">
      <path d="M 0 0 L 10 10 M 4 0 L 14 10 M 8 0 L 18 10" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="2.5" fill="#64748b"/><circle cx="10" cy="10" r="2.5" fill="#64748b"/>
      <circle cx="4" cy="0" r="2.5" fill="#64748b"/><circle cx="14" cy="10" r="2.5" fill="#64748b"/>
      <circle cx="8" cy="0" r="2.5" fill="#64748b"/><circle cx="18" cy="10" r="2.5" fill="#64748b"/>
    </g>
    <text x="26" y="14" fill="#64748b" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14.5" font-weight="700">Cirkit Designer</text>
  </g>

  <!-- Title Pill in Top-Left -->
  <g transform="translate(30, 20)">
    <rect width="525.0" height="28" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    <circle cx="14" cy="14" r="4" fill="#0284c7"/>
    <text x="26" y="18" fill="#0f172a" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="bold">CIRKIT DESIGNER: SMART PLANT IRRIGATION & SOIL HYDRATION STATION</text>
  </g>

  <!-- Circuit Content -->
  
    <g id="breadboard-400">
      <defs>
        <filter id="bb-shadow" x="-5%" y="-5%" width="115%" height="115%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000000" flood-opacity="0.12"/>
        </filter>
      </defs>
      <rect x="195" y="95" width="150" height="245" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2" filter="url(#bb-shadow)"/>
      <rect x="196" y="96" width="148" height="243" rx="5" fill="none" stroke="#ffffff" stroke-width="0.8"/>
      
      <!-- Power Rails -->
      <line x1="200" y1="113" x2="200" y2="322" stroke="#3b82f6" stroke-width="1.2" stroke-linecap="round"/>
      <text x="200" y="109" fill="#3b82f6" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">-</text>
      <text x="200" y="332" fill="#3b82f6" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">-</text>
      
      <line x1="214" y1="113" x2="214" y2="322" stroke="#ef4444" stroke-width="1.2" stroke-linecap="round"/>
      <text x="214" y="109" fill="#ef4444" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">+</text>
      <text x="214" y="332" fill="#ef4444" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">+</text>
      
      <rect x="264" y="113" width="11" height="209" rx="1.5" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.5"/>
      
      <line x1="326" y1="113" x2="326" y2="322" stroke="#ef4444" stroke-width="1.2" stroke-linecap="round"/>
      <text x="326" y="109" fill="#ef4444" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">+</text>
      <text x="326" y="332" fill="#ef4444" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">+</text>
      
      <line x1="340" y1="113" x2="340" y2="322" stroke="#3b82f6" stroke-width="1.2" stroke-linecap="round"/>
      <text x="340" y="109" fill="#3b82f6" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">-</text>
      <text x="340" y="332" fill="#3b82f6" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">-</text>
      
      <g font-family="monospace" font-size="5" fill="#94a3b8" text-anchor="middle">
        <text x="226.5" y="110">A</text>
        <text x="234" y="110">B</text>
        <text x="241.5" y="110">C</text>
        <text x="249" y="110">D</text>
        <text x="256.5" y="110">E</text>
        <text x="279" y="110">F</text>
        <text x="286.5" y="110">G</text>
        <text x="294" y="110">H</text>
        <text x="301.5" y="110">I</text>
        <text x="309" y="110">J</text>
      </g>
      
      <text x="217" y="122.5" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">1</text><text x="323" y="122.5" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">1</text><rect x="202" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="202" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="202" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="202" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><text x="217" y="149.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">5</text><text x="323" y="149.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">5</text><rect x="202" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="202" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="202" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="202" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="202" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><text x="217" y="183.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">10</text><text x="323" y="183.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">10</text><rect x="202" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="202" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="202" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="202" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="202" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><text x="217" y="217.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">15</text><text x="323" y="217.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">15</text><rect x="202" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="202" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="202" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="202" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="202" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><text x="217" y="251.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">20</text><text x="323" y="251.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">20</text><rect x="202" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="202" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="202" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="202" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="202" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><text x="217" y="285.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">25</text><text x="323" y="285.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">25</text><rect x="202" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="202" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="202" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="202" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="202" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><text x="217" y="319.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">30</text><text x="323" y="319.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">30</text><rect x="202" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="209" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="225.0" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="232.5" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="240.0" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="247.5" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="255.0" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="277.5" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="285.0" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="292.5" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="300.0" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="307.5" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="328" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="335" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/>
    </g>
    
    <g transform="translate(380, 135) scale(0.56)">
      <!-- USB Connector -->
      <g transform="translate(-40, 110)">
        <rect width="90" height="72" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>
        <rect x="0" y="8" width="80" height="56" rx="2" fill="#94a3b8"/>
        <line x1="75" y1="20" x2="75" y2="52" stroke="#475569" stroke-width="2"/>
        <rect x="73" y="26" width="3" height="20" fill="#334155"/>
      </g>
      <!-- DC Power Barrel Jack -->
      <g transform="translate(-20, 310)">
        <rect width="80" height="70" rx="5" fill="#18181b" stroke="#09090b" stroke-width="2"/>
        <rect x="0" y="10" width="22" height="50" rx="2" fill="#27272a"/>
        <rect x="22" y="15" width="50" height="40" rx="3" fill="#18181b"/>
        <circle cx="45" cy="35" r="14" fill="#09090b" stroke="#3f3f46" stroke-width="2"/>
        <circle cx="45" cy="35" r="5" fill="#71717a"/>
      </g>
      <!-- Main Arduino Blue PCB with authentic geometry -->
      <path d="M 15 15 L 430 15 L 450 35 L 450 120 L 465 135 L 465 390 L 450 405 L 450 425 L 435 440 L 15 440 L 0 425 L 0 30 Z" fill="#1b5e91" stroke="#13476f" stroke-width="2.5"/>
      <!-- Mounting Holes -->
      <circle cx="85" cy="35" r="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="85" cy="420" r="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="445" cy="140" r="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="445" cy="370" r="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <!-- Reset Button -->
      <g transform="translate(15, 25)">
        <rect width="45" height="45" rx="4" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="22.5" cy="22.5" r="12" fill="#a85d32" stroke="#88421d" stroke-width="1.5"/>
      </g>
      <!-- ATmega16U2 USB Chip -->
      <rect x="100" y="150" width="36" height="36" rx="3" fill="#262626" stroke="#404040" stroke-width="1"/>
      <g transform="translate(85, 90)"><rect width="38" height="26" rx="2" fill="#18181b"/><circle cx="8" cy="7" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="19" cy="7" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="30" cy="7" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="8" cy="19" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="19" cy="19" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="30" cy="19" r="2.5" fill="#facc15" stroke="#ca8a04"/></g>
      <rect x="105" y="205" width="14" height="28" rx="7" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
      <!-- ATmega328P DIP-28 -->
      <g transform="translate(170, 240)">
        <rect width="210" height="52" rx="4" fill="#262626" stroke="#404040" stroke-width="1.5"/>
        <path d="M 0 20 A 6 6 0 0 1 0 32" fill="#171717"/>
        <rect x="12" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="26" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="40" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="54" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="68" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="82" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="96" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="110" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="124" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="138" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="152" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="166" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="180" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="194" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="12" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="26" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="40" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="54" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="68" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="82" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="96" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="110" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="124" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="138" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="152" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="166" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="180" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="194" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/>
        <text x="105" y="32" fill="#737373" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" letter-spacing="2">ATMEGA328P-PU</text>
      </g>
      <g transform="translate(425, 170)"><rect width="26" height="38" rx="2" fill="#18181b"/><circle cx="7" cy="8" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="7" cy="19" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="7" cy="30" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="19" cy="8" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="19" cy="19" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="19" cy="30" r="2.5" fill="#facc15" stroke="#ca8a04"/></g>
      <!-- Capacitors -->
      <g transform="translate(85, 345)"><circle cx="0" cy="0" r="18" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/><path d="M -18 0 A 18 18 0 0 0 0 18 L 0 0 Z" fill="#475569"/></g>
      <g transform="translate(125, 345)"><circle cx="0" cy="0" r="18" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/><path d="M -18 0 A 18 18 0 0 0 0 18 L 0 0 Z" fill="#475569"/></g>
      <!-- Silkscreen Graphics -->
      <g transform="translate(250, 140)">
        <ellipse cx="0" cy="0" rx="36" ry="24" fill="none" stroke="#ffffff" stroke-width="3.5"/>
        <text x="-15" y="7" fill="#ffffff" font-family="sans-serif" font-size="20" font-weight="900" text-anchor="middle">-</text>
        <text x="15" y="7" fill="#ffffff" font-family="sans-serif" font-size="20" font-weight="900" text-anchor="middle">+</text>
      </g>
      <text x="325" y="146" fill="#ffffff" font-family="sans-serif" font-size="24" font-weight="900">UNO</text>
      <text x="250" y="180" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">ARDUINO</text>
      <text x="250" y="225" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle">www.arduino.cc - made in Italy</text>
      <!-- TOP FEMALE PIN HEADERS -->
      <g transform="translate(105, 20)">
        <rect x="0" y="0" width="150" height="20" fill="#18181b" stroke="#27272a" stroke-width="1.5"/><rect x="6.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="7.5" y="6" width="6" height="8" fill="#000000"/><rect x="20.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="22.0" y="6" width="6" height="8" fill="#000000"/><rect x="35.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="36.5" y="6" width="6" height="8" fill="#000000"/><rect x="49.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="51.0" y="6" width="6" height="8" fill="#000000"/><rect x="64.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="65.5" y="6" width="6" height="8" fill="#000000"/><rect x="78.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="80.0" y="6" width="6" height="8" fill="#000000"/><rect x="93.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="94.5" y="6" width="6" height="8" fill="#000000"/><rect x="107.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="109.0" y="6" width="6" height="8" fill="#000000"/><rect x="122.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="123.5" y="6" width="6" height="8" fill="#000000"/><rect x="136.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="138.0" y="6" width="6" height="8" fill="#000000"/>
        <rect x="156" y="0" width="120" height="20" fill="#18181b" stroke="#27272a" stroke-width="1.5"/><rect x="162.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="163.5" y="6" width="6" height="8" fill="#000000"/><rect x="176.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="178.0" y="6" width="6" height="8" fill="#000000"/><rect x="191.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="192.5" y="6" width="6" height="8" fill="#000000"/><rect x="205.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="207.0" y="6" width="6" height="8" fill="#000000"/><rect x="220.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="221.5" y="6" width="6" height="8" fill="#000000"/><rect x="234.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="236.0" y="6" width="6" height="8" fill="#000000"/><rect x="249.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="250.5" y="6" width="6" height="8" fill="#000000"/><rect x="263.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="265.0" y="6" width="6" height="8" fill="#000000"/>
        <g transform="translate(0, 32)">
          <text x="11" y="0" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle" transform="rotate(-90 11 0)">SCL</text>
          <text x="25" y="0" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle" transform="rotate(-90 25 0)">SDA</text>
          <text x="40" y="0" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle" transform="rotate(-90 40 0)">AREF</text>
          <text x="54" y="0" fill="#38bdf8" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle" transform="rotate(-90 54 0)">GND</text>
          <text x="69" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 69 0)">13</text>
          <text x="83" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 83 0)">12</text>
          <text x="98" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 98 0)">~11</text>
          <text x="112" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 112 0)">~10</text>
          <text x="127" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 127 0)">~9</text>
          <text x="141" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 141 0)">8</text>
          <text x="167" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 167 0)">7</text>
          <text x="181" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 181 0)">~6</text>
          <text x="196" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 196 0)">~5</text>
          <text x="210" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 210 0)">4</text>
          <text x="225" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 225 0)">~3</text>
          <text x="239" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 239 0)">2</text>
          <text x="254" y="0" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle" transform="rotate(-90 254 0)">TX1</text>
          <text x="268" y="0" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle" transform="rotate(-90 268 0)">RX0</text>
          <text x="180" y="45" fill="#ffffff" font-family="sans-serif" font-size="9" font-weight="bold">DIGITAL (PWM~)</text>
        </g>
      </g>
      <!-- BOTTOM FEMALE PIN HEADERS -->
      <g transform="translate(150, 400)">
        <rect x="0" y="0" width="120" height="20" fill="#18181b" stroke="#27272a" stroke-width="1.5"/><rect x="6.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="7.5" y="6" width="6" height="8" fill="#000000"/><rect x="20.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="22.0" y="6" width="6" height="8" fill="#000000"/><rect x="35.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="36.5" y="6" width="6" height="8" fill="#000000"/><rect x="49.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="51.0" y="6" width="6" height="8" fill="#000000"/><rect x="64.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="65.5" y="6" width="6" height="8" fill="#000000"/><rect x="78.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="80.0" y="6" width="6" height="8" fill="#000000"/><rect x="93.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="94.5" y="6" width="6" height="8" fill="#000000"/><rect x="107.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="109.0" y="6" width="6" height="8" fill="#000000"/>
        <rect x="126" y="0" width="90" height="20" fill="#18181b" stroke="#27272a" stroke-width="1.5"/><rect x="132.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="133.5" y="6" width="6" height="8" fill="#000000"/><rect x="146.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="148.0" y="6" width="6" height="8" fill="#000000"/><rect x="161.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="162.5" y="6" width="6" height="8" fill="#000000"/><rect x="175.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="177.0" y="6" width="6" height="8" fill="#000000"/><rect x="190.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="191.5" y="6" width="6" height="8" fill="#000000"/><rect x="204.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="206.0" y="6" width="6" height="8" fill="#000000"/>
        <g transform="translate(0, -10)">
          <text x="11" y="0" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle" transform="rotate(-90 11 0)">IOREF</text>
          <text x="25" y="0" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle" transform="rotate(-90 25 0)">RESET</text>
          <text x="40" y="0" fill="#f59e0b" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle" transform="rotate(-90 40 0)">3.3V</text>
          <text x="54" y="0" fill="#ef4444" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle" transform="rotate(-90 54 0)">5V</text>
          <text x="69" y="0" fill="#38bdf8" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle" transform="rotate(-90 69 0)">GND</text>
          <text x="83" y="0" fill="#38bdf8" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle" transform="rotate(-90 83 0)">GND</text>
          <text x="98" y="0" fill="#ef4444" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle" transform="rotate(-90 98 0)">Vin</text>
          <text x="60" y="-35" fill="#ffffff" font-family="sans-serif" font-size="9" font-weight="bold" text-anchor="middle">POWER</text>
          <text x="137" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 137 0)">A0</text>
          <text x="151" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 151 0)">A1</text>
          <text x="166" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 166 0)">A2</text>
          <text x="180" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 180 0)">A3</text>
          <text x="195" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 195 0)">A4</text>
          <text x="209" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 209 0)">A5</text>
          <text x="175" y="-35" fill="#ffffff" font-family="sans-serif" font-size="9" font-weight="bold" text-anchor="middle">ANALOG IN</text>
        </g>
      </g>
    </g>
    
    <g id="rotary-encoder" transform="translate(50, 220)">
      <rect width="65" height="52" rx="3" fill="#18181b" stroke="#334155" stroke-width="1.2"/>
      <circle cx="28" cy="26" r="18" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.5"/>
      <circle cx="28" cy="26" r="12" fill="#94a3b8" stroke="#64748b"/>
      <circle cx="28" cy="18" r="1.5" fill="#334155"/>
      <text x="28" y="47" fill="#ffffff" font-family="sans-serif" font-size="7" font-weight="bold" text-anchor="middle">Keyes</text>
      <g transform="translate(48, 6)" font-family="monospace" font-size="5" fill="#cbd5e1">
        <text x="5" y="6">CLK</text><circle cx="16" cy="5" r="1.5" fill="#ca8a04"/>
        <text x="5" y="14">DT</text><circle cx="16" cy="13" r="1.5" fill="#ca8a04"/>
        <text x="5" y="22">SW</text><circle cx="16" cy="21" r="1.5" fill="#ca8a04"/>
        <text x="5" y="30">+</text><circle cx="16" cy="29" r="1.5" fill="#ca8a04"/>
        <text x="5" y="38">GND</text><circle cx="16" cy="37" r="1.5" fill="#ca8a04"/>
      </g>
    </g>
    
    <g id="oled-display" transform="translate(95, 410)">
      <rect width="66" height="66" rx="4" fill="#172554" stroke="#1e3a8a" stroke-width="1.2"/>
      <circle cx="5" cy="5" r="2.5" fill="#e2e8f0" stroke="#94a3b8"/>
      <circle cx="61" cy="5" r="2.5" fill="#e2e8f0" stroke="#94a3b8"/>
      <circle cx="5" cy="61" r="2.5" fill="#e2e8f0" stroke="#94a3b8"/>
      <circle cx="61" cy="61" r="2.5" fill="#e2e8f0" stroke="#94a3b8"/>
      <rect x="5" y="17" width="56" height="42" rx="2" fill="#050505" stroke="#1e293b" stroke-width="1"/>
      <rect x="7" y="19" width="52" height="38" fill="#090d16"/>
      <text x="33" y="40" fill="#38bdf8" font-family="monospace" font-size="6" text-anchor="middle">SOIL: 68%</text>
      <g font-family="monospace" font-size="4.5" fill="#93c5fd" text-anchor="middle">
        <text x="14" y="12">GND</text><circle cx="14" cy="4" r="1.5" fill="#ca8a04"/>
        <text x="27" y="12">VCC</text><circle cx="27" cy="4" r="1.5" fill="#ca8a04"/>
        <text x="39" y="12">SCL</text><circle cx="39" cy="4" r="1.5" fill="#ca8a04"/>
        <text x="52" y="12">SDA</text><circle cx="52" cy="4" r="1.5" fill="#ca8a04"/>
      </g>
    </g>
    
    <g id="dht11-sensor" transform="translate(630, 45)">
      <rect width="32" height="38" rx="3" fill="#0284c7" stroke="#0369a1" stroke-width="1.2"/>
      <rect x="5" y="8" width="22" height="3" rx="1" fill="#0369a1"/>
      <rect x="5" y="14" width="22" height="3" rx="1" fill="#0369a1"/>
      <rect x="5" y="20" width="22" height="3" rx="1" fill="#0369a1"/>
      <rect x="5" y="26" width="22" height="3" rx="1" fill="#0369a1"/>
      <text x="16" y="35" fill="#ffffff" font-family="sans-serif" font-size="5" font-weight="bold" text-anchor="middle">DHT11</text>
      <rect x="0" y="38" width="32" height="15" rx="2" fill="#18181b" stroke="#334155" stroke-width="0.8"/>
      <g font-family="monospace" font-size="5" fill="#cbd5e1" text-anchor="middle">
        <text x="7" y="47">+</text><circle cx="7" cy="53" r="1.5" fill="#ca8a04"/>
        <text x="16" y="47">OUT</text><circle cx="16" cy="53" r="1.5" fill="#ca8a04"/>
        <text x="25" y="47">-</text><circle cx="25" cy="53" r="1.5" fill="#ca8a04"/>
      </g>
    </g>
    
    <g id="soil-moisture-sensor" transform="translate(710, 130)">
      <rect width="25" height="105" rx="3" fill="#18181b" stroke="#334155" stroke-width="1.2"/>
      <g font-family="monospace" font-size="4.5" fill="#cbd5e1" text-anchor="middle">
        <text x="5" y="12">V</text><circle cx="5" cy="4" r="1.5" fill="#ca8a04"/>
        <text x="12.5" y="12">G</text><circle cx="12.5" cy="4" r="1.5" fill="#ca8a04"/>
        <text x="20" y="12">A</text><circle cx="20" cy="4" r="1.5" fill="#ca8a04"/>
      </g>
      <rect x="8" y="16" width="9" height="14" rx="1" fill="#262626"/>
      <text x="12.5" y="65" fill="#94a3b8" font-family="sans-serif" font-size="5" text-anchor="middle" transform="rotate(-90 12.5 65)">Capacitive Soil Sensor v2.0</text>
      <line x1="6" y1="75" x2="6" y2="98" stroke="#cbd5e1" stroke-width="1.5" stroke-linecap="round"/>
      <line x1="19" y1="75" x2="19" y2="98" stroke="#cbd5e1" stroke-width="1.5" stroke-linecap="round"/>
    </g>
    
    <g id="relay-module" transform="translate(650, 375)">
      <rect width="90" height="58" rx="3" fill="#14532d" stroke="#166534" stroke-width="1.2"/>
      <rect x="25" y="6" width="38" height="46" rx="2" fill="#1d4ed8" stroke="#1e40af" stroke-width="1"/>
      <text x="44" y="18" fill="#ffffff" font-family="sans-serif" font-size="5" font-weight="bold" text-anchor="middle">SONGLE</text>
      <text x="44" y="27" fill="#93c5fd" font-family="monospace" font-size="4" text-anchor="middle">10A 250VAC</text>
      <text x="44" y="35" fill="#93c5fd" font-family="monospace" font-size="4" text-anchor="middle">10A 30VDC</text>
      <text x="44" y="44" fill="#ffffff" font-family="monospace" font-size="4" text-anchor="middle">JQC-3F-05VDC-C</text>
      <g font-family="monospace" font-size="5" fill="#86efac">
        <text x="5" y="17">VCC</text><circle cx="2" cy="15" r="1.5" fill="#ca8a04"/>
        <text x="5" y="29">GND</text><circle cx="2" cy="27" r="1.5" fill="#ca8a04"/>
        <text x="5" y="41">IN</text><circle cx="2" cy="39" r="1.5" fill="#ca8a04"/>
      </g>
      <circle cx="16" cy="18" r="2.5" fill="#ef4444"/>
      <circle cx="16" cy="38" r="2.5" fill="#22c55e"/>
      <g transform="translate(68, 8)">
        <rect width="18" height="42" rx="2" fill="#1e40af" stroke="#1d4ed8"/>
        <circle cx="9" cy="8" r="3.5" fill="#94a3b8" stroke="#475569"/>
        <line x1="6.5" y1="8" x2="11.5" y2="8" stroke="#1e293b" stroke-width="1"/>
        <circle cx="9" cy="21" r="3.5" fill="#94a3b8" stroke="#475569"/>
        <line x1="6.5" y1="21" x2="11.5" y2="21" stroke="#1e293b" stroke-width="1"/>
        <circle cx="9" cy="34" r="3.5" fill="#94a3b8" stroke="#475569"/>
        <line x1="6.5" y1="34" x2="11.5" y2="34" stroke="#1e293b" stroke-width="1"/>
      </g>
    </g>
    
    <g id="water-pump" transform="translate(855, 370)">
      <rect width="72" height="38" rx="8" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.2"/>
      <g transform="translate(60, -6)">
        <path d="M 0 10 L 6 0 L 14 3 L 8 13 Z" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1"/>
      </g>
      <text x="36" y="16" fill="#64748b" font-family="monospace" font-size="4" font-weight="bold" text-anchor="middle">MINI SUBMERSIBLE PUMP</text>
      <text x="36" y="24" fill="#94a3b8" font-family="monospace" font-size="4" text-anchor="middle">DC 3V - 5V</text>
      <circle cx="0" cy="14" r="2.5" fill="#ef4444"/>
      <circle cx="0" cy="26" r="2.5" fill="#18181b"/>
    </g>
    
    <g class="circuit-interactive-wire" data-wire="w-ard-5v-bb" style="cursor:pointer;">
      <path d="M 494 365 L 494 290 Q 494 283 487 283 L 326 283" fill="none" stroke="#ef4444" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 494 365 L 494 290 Q 494 283 487 283 L 326 283" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="494" cy="365" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="494" cy="365" r="1.6" fill="#ef4444"/>
      <circle cx="326" cy="283" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="326" cy="283" r="1.6" fill="#ef4444"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-ard-gnd-bb" style="cursor:pointer;">
      <path d="M 503 365 L 503 297 Q 503 290 496 290 L 340 290" fill="none" stroke="#06b6d4" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 503 365 L 503 297 Q 503 290 496 290 L 340 290" fill="none" stroke="#06b6d4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="503" cy="365" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="503" cy="365" r="1.6" fill="#06b6d4"/>
      <circle cx="340" cy="290" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="340" cy="290" r="1.6" fill="#06b6d4"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-bb-cross-red" style="cursor:pointer;">
      <path d="M 326 310 L 326 338 Q 326 345 319 345 L 221 345 Q 214 345 214 338 L 214 310" fill="none" stroke="#ef4444" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 326 310 L 326 338 Q 326 345 319 345 L 221 345 Q 214 345 214 338 L 214 310" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="326" cy="310" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="326" cy="310" r="1.6" fill="#ef4444"/>
      <circle cx="214" cy="310" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="214" cy="310" r="1.6" fill="#ef4444"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-bb-cross-blue" style="cursor:pointer;">
      <path d="M 340 317 L 340 348 Q 340 355 333 355 L 209 355 Q 202 355 202 348 L 202 317" fill="none" stroke="#3b82f6" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 340 317 L 340 348 Q 340 355 333 355 L 209 355 Q 202 355 202 348 L 202 317" fill="none" stroke="#3b82f6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="340" cy="317" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="340" cy="317" r="1.6" fill="#3b82f6"/>
      <circle cx="202" cy="317" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="202" cy="317" r="1.6" fill="#3b82f6"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-soil-vcc" style="cursor:pointer;">
      <path d="M 715 134 L 715 42 Q 715 35 708 35 L 325 35 Q 318 35 318 42 L 318.0 123.0 Q 318 127 322.0 127.0 L 326 127" fill="none" stroke="#ef4444" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 715 134 L 715 42 Q 715 35 708 35 L 325 35 Q 318 35 318 42 L 318.0 123.0 Q 318 127 322.0 127.0 L 326 127" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="715" cy="134" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="715" cy="134" r="1.6" fill="#ef4444"/>
      <circle cx="326" cy="127" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="326" cy="127" r="1.6" fill="#ef4444"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-soil-gnd" style="cursor:pointer;">
      <path d="M 722 134 L 722 32 Q 722 25 715 25 L 355 25 Q 348 25 348 32 L 348.0 137.0 Q 348 141 344.0 141.0 L 340 141" fill="none" stroke="#0891b2" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 722 134 L 722 32 Q 722 25 715 25 L 355 25 Q 348 25 348 32 L 348.0 137.0 Q 348 141 344.0 141.0 L 340 141" fill="none" stroke="#0891b2" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="722" cy="134" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="722" cy="134" r="1.6" fill="#0891b2"/>
      <circle cx="340" cy="141" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="340" cy="141" r="1.6" fill="#0891b2"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-soil-aout" style="cursor:pointer;">
      <path d="M 730 134 L 741 134 Q 748 134 748 141 L 748 438 Q 748 445 741 445 L 548 445 Q 541 445 541 438 L 541 365" fill="none" stroke="#9333ea" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 730 134 L 741 134 Q 748 134 748 141 L 748 438 Q 748 445 741 445 L 548 445 Q 541 445 541 438 L 541 365" fill="none" stroke="#9333ea" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="730" cy="134" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="730" cy="134" r="1.6" fill="#9333ea"/>
      <circle cx="541" cy="365" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="541" cy="365" r="1.6" fill="#9333ea"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-dht-vcc" style="cursor:pointer;">
      <path d="M 637 98 L 637.0 100.0 Q 637 102 635.0 102.0 L 333 102 Q 326 102 326 109 L 326 134" fill="none" stroke="#ea580c" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 637 98 L 637.0 100.0 Q 637 102 635.0 102.0 L 333 102 Q 326 102 326 109 L 326 134" fill="none" stroke="#ea580c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="637" cy="98" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="637" cy="98" r="1.6" fill="#ea580c"/>
      <circle cx="326" cy="134" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="326" cy="134" r="1.6" fill="#ea580c"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-dht-out" style="cursor:pointer;">
      <path d="M 646 98 L 646 113 Q 646 120 639 120 L 525 120 Q 518 120 518 127 L 518 146" fill="none" stroke="#ea580c" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 646 98 L 646 113 Q 646 120 639 120 L 525 120 Q 518 120 518 127 L 518 146" fill="none" stroke="#ea580c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="646" cy="98" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="646" cy="98" r="1.6" fill="#ea580c"/>
      <circle cx="518" cy="146" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="518" cy="146" r="1.6" fill="#ea580c"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-dht-gnd" style="cursor:pointer;">
      <path d="M 655 98 L 655.0 104.0 Q 655 110 649.0 110.0 L 345.0 110.0 Q 340 110 340.0 115.0 L 340 120" fill="none" stroke="#1d4ed8" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 655 98 L 655.0 104.0 Q 655 110 649.0 110.0 L 345.0 110.0 Q 340 110 340.0 115.0 L 340 120" fill="none" stroke="#1d4ed8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="655" cy="98" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="655" cy="98" r="1.6" fill="#1d4ed8"/>
      <circle cx="340" cy="120" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="340" cy="120" r="1.6" fill="#1d4ed8"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-oled-gnd" style="cursor:pointer;">
      <path d="M 109 414 L 109 310 Q 109 303 116 303 L 202 303" fill="none" stroke="#06b6d4" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 109 414 L 109 310 Q 109 303 116 303 L 202 303" fill="none" stroke="#06b6d4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="109" cy="414" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="109" cy="414" r="1.6" fill="#06b6d4"/>
      <circle cx="202" cy="303" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="202" cy="303" r="1.6" fill="#06b6d4"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-oled-vcc" style="cursor:pointer;">
      <path d="M 122 414 L 122 303 Q 122 296 129 296 L 214 296" fill="none" stroke="#ef4444" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 122 414 L 122 303 Q 122 296 129 296 L 214 296" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="122" cy="414" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="122" cy="414" r="1.6" fill="#ef4444"/>
      <circle cx="214" cy="296" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="214" cy="296" r="1.6" fill="#ef4444"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-oled-scl" style="cursor:pointer;">
      <path d="M 134 414 L 134 387 Q 134 380 127 380 L 87 380 Q 80 380 80 387 L 80 493 Q 80 500 87 500 L 574 500 Q 581 500 581 493 L 581 365" fill="none" stroke="#0284c7" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 134 414 L 134 387 Q 134 380 127 380 L 87 380 Q 80 380 80 387 L 80 493 Q 80 500 87 500 L 574 500 Q 581 500 581 493 L 581 365" fill="none" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="134" cy="414" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="134" cy="414" r="1.6" fill="#0284c7"/>
      <circle cx="581" cy="365" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="581" cy="365" r="1.6" fill="#0284c7"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-oled-sda" style="cursor:pointer;">
      <path d="M 147 414 L 147 397 Q 147 390 140 390 L 95 390 Q 88 390 88 397 L 88 483 Q 88 490 95 490 L 566 490 Q 573 490 573 483 L 573 365" fill="none" stroke="#0284c7" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 147 414 L 147 397 Q 147 390 140 390 L 95 390 Q 88 390 88 397 L 88 483 Q 88 490 95 490 L 566 490 Q 573 490 573 483 L 573 365" fill="none" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="147" cy="414" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="147" cy="414" r="1.6" fill="#0284c7"/>
      <circle cx="573" cy="365" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="573" cy="365" r="1.6" fill="#0284c7"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-enc-clk" style="cursor:pointer;">
      <path d="M 114 231 L 148 231 Q 155 231 155 224 L 155 72 Q 155 65 162 65 L 566 65 Q 573 65 573 72 L 573 146" fill="none" stroke="#22c55e" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 114 231 L 148 231 Q 155 231 155 224 L 155 72 Q 155 65 162 65 L 566 65 Q 573 65 573 72 L 573 146" fill="none" stroke="#22c55e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="114" cy="231" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="114" cy="231" r="1.6" fill="#22c55e"/>
      <circle cx="573" cy="146" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="573" cy="146" r="1.6" fill="#22c55e"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-enc-dt" style="cursor:pointer;">
      <path d="M 114 239 L 156 239 Q 163 239 163 232 L 163 82 Q 163 75 170 75 L 558 75 Q 565 75 565 82 L 565 146" fill="none" stroke="#16a34a" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 114 239 L 156 239 Q 163 239 163 232 L 163 82 Q 163 75 170 75 L 558 75 Q 565 75 565 82 L 565 146" fill="none" stroke="#16a34a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="114" cy="239" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="114" cy="239" r="1.6" fill="#16a34a"/>
      <circle cx="565" cy="146" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="565" cy="146" r="1.6" fill="#16a34a"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-enc-sw" style="cursor:pointer;">
      <path d="M 114 247 L 164 247 Q 171 247 171 240 L 171 92 Q 171 85 178 85 L 549 85 Q 556 85 556 92 L 556 146" fill="none" stroke="#1d4ed8" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 114 247 L 164 247 Q 171 247 171 240 L 171 92 Q 171 85 178 85 L 549 85 Q 556 85 556 92 L 556 146" fill="none" stroke="#1d4ed8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="114" cy="247" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="114" cy="247" r="1.6" fill="#1d4ed8"/>
      <circle cx="556" cy="146" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="556" cy="146" r="1.6" fill="#1d4ed8"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-enc-vcc" style="cursor:pointer;">
      <path d="M 114 255 L 172 255 Q 179 255 179 248 L 179 242 Q 179 235 186 235 L 214 235" fill="none" stroke="#ef4444" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 114 255 L 172 255 Q 179 255 179 248 L 179 242 Q 179 235 186 235 L 214 235" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="114" cy="255" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="114" cy="255" r="1.6" fill="#ef4444"/>
      <circle cx="214" cy="235" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="214" cy="235" r="1.6" fill="#ef4444"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-enc-gnd" style="cursor:pointer;">
      <path d="M 114 263 L 173 263 Q 180 263 180 256 L 180 256 Q 180 249 187 249 L 202 249" fill="none" stroke="#06b6d4" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 114 263 L 173 263 Q 180 263 180 256 L 180 256 Q 180 249 187 249 L 202 249" fill="none" stroke="#06b6d4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="114" cy="263" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="114" cy="263" r="1.6" fill="#06b6d4"/>
      <circle cx="202" cy="249" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="202" cy="249" r="1.6" fill="#06b6d4"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-relay-in" style="cursor:pointer;">
      <path d="M 652 414 L 648.0 414.0 Q 644 414 644.0 418.0 L 644 453 Q 644 460 637 460 L 363 460 Q 356 460 356 453 L 356 137 Q 356 130 363 130 L 525 130 Q 532 130 532 137 L 532 146" fill="none" stroke="#eab308" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 652 414 L 648.0 414.0 Q 644 414 644.0 418.0 L 644 453 Q 644 460 637 460 L 363 460 Q 356 460 356 453 L 356 137 Q 356 130 363 130 L 525 130 Q 532 130 532 137 L 532 146" fill="none" stroke="#eab308" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="652" cy="414" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="652" cy="414" r="1.6" fill="#eab308"/>
      <circle cx="532" cy="146" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="532" cy="146" r="1.6" fill="#eab308"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-relay-vcc" style="cursor:pointer;">
      <path d="M 652 390 L 639 390 Q 632 390 632 397 L 632 471 Q 632 478 625 478 L 327 478 Q 320 478 320 471 L 320.0 273.0 Q 320 270 323.0 270.0 L 326 270" fill="none" stroke="#ef4444" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 652 390 L 639 390 Q 632 390 632 397 L 632 471 Q 632 478 625 478 L 327 478 Q 320 478 320 471 L 320.0 273.0 Q 320 270 323.0 270.0 L 326 270" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="652" cy="390" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="652" cy="390" r="1.6" fill="#ef4444"/>
      <circle cx="326" cy="270" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="326" cy="270" r="1.6" fill="#ef4444"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-relay-gnd" style="cursor:pointer;">
      <path d="M 652 402 L 646.0 402.0 Q 640 402 640.0 408.0 L 640 461 Q 640 468 633 468 L 355 468 Q 348 468 348 461 L 348.0 281.0 Q 348 277 344.0 277.0 L 340 277" fill="none" stroke="#06b6d4" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 652 402 L 646.0 402.0 Q 640 402 640.0 408.0 L 640 461 Q 640 468 633 468 L 355 468 Q 348 468 348 461 L 348.0 281.0 Q 348 277 344.0 277.0 L 340 277" fill="none" stroke="#06b6d4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="652" cy="402" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="652" cy="402" r="1.6" fill="#06b6d4"/>
      <circle cx="340" cy="277" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="340" cy="277" r="1.6" fill="#06b6d4"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-relay-no-pump" style="cursor:pointer;">
      <path d="M 727 391 L 786.5 391.0 Q 790 391 790.0 387.5 L 790.0 387.5 Q 790 384 793.5 384.0 L 855 384" fill="none" stroke="#ef4444" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 727 391 L 786.5 391.0 Q 790 391 790.0 387.5 L 790.0 387.5 Q 790 384 793.5 384.0 L 855 384" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="727" cy="391" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="727" cy="391" r="1.6" fill="#ef4444"/>
      <circle cx="855" cy="384" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="855" cy="384" r="1.6" fill="#ef4444"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-pump-gnd" style="cursor:pointer;">
      <path d="M 855 396 L 855 513 Q 855 520 848 520 L 201 520 Q 194 520 194 513 L 194.0 267.0 Q 194 263 198.0 263.0 L 202 263" fill="none" stroke="#0f172a" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 855 396 L 855 513 Q 855 520 848 520 L 201 520 Q 194 520 194 513 L 194.0 267.0 Q 194 263 198.0 263.0 L 202 263" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="855" cy="396" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="855" cy="396" r="1.6" fill="#0f172a"/>
      <circle cx="202" cy="263" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="202" cy="263" r="1.6" fill="#0f172a"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-relay-com-pwr" style="cursor:pointer;">
      <path d="M 727 404 L 727 528 Q 727 535 720 535 L 195 535 Q 188 535 188 528 L 188 263 Q 188 256 195 256 L 214 256" fill="none" stroke="#ef4444" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 727 404 L 727 528 Q 727 535 720 535 L 195 535 Q 188 535 188 528 L 188 263 Q 188 256 195 256 L 214 256" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="727" cy="404" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="727" cy="404" r="1.6" fill="#ef4444"/>
      <circle cx="214" cy="256" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="214" cy="256" r="1.6" fill="#ef4444"/>
    </g>
</svg>`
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
],
    svg: `<svg viewBox="0 0 1024 584" class="w-full h-auto rounded-xl select-none" style="background:#eceef1; border:1px solid #cbd5e1;">
  <defs>
    <pattern id="cirkit-grid" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" stroke-width="0.6"/>
    </pattern>
    <filter id="cirkit-glow">
      <feGaussianBlur stdDeviation="3.5" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <rect width="1024" height="584" fill="url(#cirkit-grid)"/>

  <!-- Cirkit Designer Watermark in Top-Right -->
  <g transform="translate(869, 20)" opacity="0.65">
    <g transform="translate(0, 4)">
      <path d="M 0 0 L 10 10 M 4 0 L 14 10 M 8 0 L 18 10" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="2.5" fill="#64748b"/><circle cx="10" cy="10" r="2.5" fill="#64748b"/>
      <circle cx="4" cy="0" r="2.5" fill="#64748b"/><circle cx="14" cy="10" r="2.5" fill="#64748b"/>
      <circle cx="8" cy="0" r="2.5" fill="#64748b"/><circle cx="18" cy="10" r="2.5" fill="#64748b"/>
    </g>
    <text x="26" y="14" fill="#64748b" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14.5" font-weight="700">Cirkit Designer</text>
  </g>

  <!-- Title Pill in Top-Left -->
  <g transform="translate(30, 20)">
    <rect width="465.0" height="28" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    <circle cx="14" cy="14" r="4" fill="#0284c7"/>
    <text x="26" y="18" fill="#0f172a" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="bold">CIRKIT DESIGNER: ARDUINO UNO + L298N DUAL H-BRIDGE ROVER</text>
  </g>

  <!-- Circuit Content -->
  
    <g transform="translate(45, 170) scale(0.85) ">
      <rect x="50" y="30" width="85" height="55" rx="6" fill="#eab308" stroke="#ca8a04" stroke-width="2"/>
      <text x="92" y="62" fill="#713f12" font-family="sans-serif" font-size="9" font-weight="bold" text-anchor="middle">TT GEAR 1:48</text>
      <rect x="90" y="40" width="45" height="35" rx="4" fill="#cbd5e1" stroke="#94a3b8"/>
      <circle cx="138" cy="48" r="3" fill="#ef4444"/>
      <circle cx="138" cy="68" r="3" fill="#0f172a"/>
      <rect x="10" y="0" width="38" height="115" rx="8" fill="#18181b" stroke="#3f3f46" stroke-width="2"/>
      <circle cx="29" cy="57" r="14" fill="#0284c7" stroke="#38bdf8" stroke-width="2"/>
      <circle cx="29" cy="57" r="4" fill="#ffffff"/>
      <text x="75" y="105" fill="#38bdf8" font-family="monospace" font-size="8" font-weight="bold">LEFT TT MOTOR</text>
    </g>
    
    <g id="breadboard-400">
      <defs>
        <filter id="bb-shadow" x="-5%" y="-5%" width="115%" height="115%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000000" flood-opacity="0.12"/>
        </filter>
      </defs>
      <rect x="170" y="95" width="150" height="245" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2" filter="url(#bb-shadow)"/>
      <rect x="171" y="96" width="148" height="243" rx="5" fill="none" stroke="#ffffff" stroke-width="0.8"/>
      
      <!-- Power Rails -->
      <line x1="175" y1="113" x2="175" y2="322" stroke="#3b82f6" stroke-width="1.2" stroke-linecap="round"/>
      <text x="175" y="109" fill="#3b82f6" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">-</text>
      <text x="175" y="332" fill="#3b82f6" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">-</text>
      
      <line x1="189" y1="113" x2="189" y2="322" stroke="#ef4444" stroke-width="1.2" stroke-linecap="round"/>
      <text x="189" y="109" fill="#ef4444" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">+</text>
      <text x="189" y="332" fill="#ef4444" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">+</text>
      
      <rect x="239" y="113" width="11" height="209" rx="1.5" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.5"/>
      
      <line x1="301" y1="113" x2="301" y2="322" stroke="#ef4444" stroke-width="1.2" stroke-linecap="round"/>
      <text x="301" y="109" fill="#ef4444" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">+</text>
      <text x="301" y="332" fill="#ef4444" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">+</text>
      
      <line x1="315" y1="113" x2="315" y2="322" stroke="#3b82f6" stroke-width="1.2" stroke-linecap="round"/>
      <text x="315" y="109" fill="#3b82f6" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">-</text>
      <text x="315" y="332" fill="#3b82f6" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">-</text>
      
      <g font-family="monospace" font-size="5" fill="#94a3b8" text-anchor="middle">
        <text x="201.5" y="110">A</text>
        <text x="209" y="110">B</text>
        <text x="216.5" y="110">C</text>
        <text x="224" y="110">D</text>
        <text x="231.5" y="110">E</text>
        <text x="254" y="110">F</text>
        <text x="261.5" y="110">G</text>
        <text x="269" y="110">H</text>
        <text x="276.5" y="110">I</text>
        <text x="284" y="110">J</text>
      </g>
      
      <text x="192" y="122.5" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">1</text><text x="298" y="122.5" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">1</text><rect x="177" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="177" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="177" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="177" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><text x="192" y="149.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">5</text><text x="298" y="149.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">5</text><rect x="177" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="177" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="177" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="177" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="177" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><text x="192" y="183.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">10</text><text x="298" y="183.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">10</text><rect x="177" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="177" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="177" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="177" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="177" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><text x="192" y="217.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">15</text><text x="298" y="217.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">15</text><rect x="177" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="177" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="177" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="177" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="177" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><text x="192" y="251.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">20</text><text x="298" y="251.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">20</text><rect x="177" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="177" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="177" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="177" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="177" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><text x="192" y="285.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">25</text><text x="298" y="285.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">25</text><rect x="177" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="177" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="177" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="177" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="177" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><text x="192" y="319.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">30</text><text x="298" y="319.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">30</text><rect x="177" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="184" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="200.0" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="207.5" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="215.0" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="222.5" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="230.0" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="252.5" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="260.0" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="267.5" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="275.0" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="282.5" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="303" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="310" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/>
    </g>
    
    <g transform="translate(350, 135) scale(0.56)">
      <!-- USB Connector -->
      <g transform="translate(-40, 110)">
        <rect width="90" height="72" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>
        <rect x="0" y="8" width="80" height="56" rx="2" fill="#94a3b8"/>
        <line x1="75" y1="20" x2="75" y2="52" stroke="#475569" stroke-width="2"/>
        <rect x="73" y="26" width="3" height="20" fill="#334155"/>
      </g>
      <!-- DC Power Barrel Jack -->
      <g transform="translate(-20, 310)">
        <rect width="80" height="70" rx="5" fill="#18181b" stroke="#09090b" stroke-width="2"/>
        <rect x="0" y="10" width="22" height="50" rx="2" fill="#27272a"/>
        <rect x="22" y="15" width="50" height="40" rx="3" fill="#18181b"/>
        <circle cx="45" cy="35" r="14" fill="#09090b" stroke="#3f3f46" stroke-width="2"/>
        <circle cx="45" cy="35" r="5" fill="#71717a"/>
      </g>
      <!-- Main Arduino Blue PCB with authentic geometry -->
      <path d="M 15 15 L 430 15 L 450 35 L 450 120 L 465 135 L 465 390 L 450 405 L 450 425 L 435 440 L 15 440 L 0 425 L 0 30 Z" fill="#1b5e91" stroke="#13476f" stroke-width="2.5"/>
      <!-- Mounting Holes -->
      <circle cx="85" cy="35" r="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="85" cy="420" r="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="445" cy="140" r="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="445" cy="370" r="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <!-- Reset Button -->
      <g transform="translate(15, 25)">
        <rect width="45" height="45" rx="4" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="22.5" cy="22.5" r="12" fill="#a85d32" stroke="#88421d" stroke-width="1.5"/>
      </g>
      <!-- ATmega16U2 USB Chip -->
      <rect x="100" y="150" width="36" height="36" rx="3" fill="#262626" stroke="#404040" stroke-width="1"/>
      <g transform="translate(85, 90)"><rect width="38" height="26" rx="2" fill="#18181b"/><circle cx="8" cy="7" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="19" cy="7" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="30" cy="7" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="8" cy="19" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="19" cy="19" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="30" cy="19" r="2.5" fill="#facc15" stroke="#ca8a04"/></g>
      <rect x="105" y="205" width="14" height="28" rx="7" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
      <!-- ATmega328P DIP-28 -->
      <g transform="translate(170, 240)">
        <rect width="210" height="52" rx="4" fill="#262626" stroke="#404040" stroke-width="1.5"/>
        <path d="M 0 20 A 6 6 0 0 1 0 32" fill="#171717"/>
        <rect x="12" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="26" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="40" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="54" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="68" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="82" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="96" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="110" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="124" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="138" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="152" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="166" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="180" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="194" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="12" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="26" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="40" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="54" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="68" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="82" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="96" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="110" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="124" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="138" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="152" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="166" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="180" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="194" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/>
        <text x="105" y="32" fill="#737373" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" letter-spacing="2">ATMEGA328P-PU</text>
      </g>
      <g transform="translate(425, 170)"><rect width="26" height="38" rx="2" fill="#18181b"/><circle cx="7" cy="8" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="7" cy="19" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="7" cy="30" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="19" cy="8" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="19" cy="19" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="19" cy="30" r="2.5" fill="#facc15" stroke="#ca8a04"/></g>
      <!-- Capacitors -->
      <g transform="translate(85, 345)"><circle cx="0" cy="0" r="18" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/><path d="M -18 0 A 18 18 0 0 0 0 18 L 0 0 Z" fill="#475569"/></g>
      <g transform="translate(125, 345)"><circle cx="0" cy="0" r="18" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/><path d="M -18 0 A 18 18 0 0 0 0 18 L 0 0 Z" fill="#475569"/></g>
      <!-- Silkscreen Graphics -->
      <g transform="translate(250, 140)">
        <ellipse cx="0" cy="0" rx="36" ry="24" fill="none" stroke="#ffffff" stroke-width="3.5"/>
        <text x="-15" y="7" fill="#ffffff" font-family="sans-serif" font-size="20" font-weight="900" text-anchor="middle">-</text>
        <text x="15" y="7" fill="#ffffff" font-family="sans-serif" font-size="20" font-weight="900" text-anchor="middle">+</text>
      </g>
      <text x="325" y="146" fill="#ffffff" font-family="sans-serif" font-size="24" font-weight="900">UNO</text>
      <text x="250" y="180" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">ARDUINO</text>
      <text x="250" y="225" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle">www.arduino.cc - made in Italy</text>
      <!-- TOP FEMALE PIN HEADERS -->
      <g transform="translate(105, 20)">
        <rect x="0" y="0" width="150" height="20" fill="#18181b" stroke="#27272a" stroke-width="1.5"/><rect x="6.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="7.5" y="6" width="6" height="8" fill="#000000"/><rect x="20.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="22.0" y="6" width="6" height="8" fill="#000000"/><rect x="35.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="36.5" y="6" width="6" height="8" fill="#000000"/><rect x="49.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="51.0" y="6" width="6" height="8" fill="#000000"/><rect x="64.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="65.5" y="6" width="6" height="8" fill="#000000"/><rect x="78.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="80.0" y="6" width="6" height="8" fill="#000000"/><rect x="93.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="94.5" y="6" width="6" height="8" fill="#000000"/><rect x="107.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="109.0" y="6" width="6" height="8" fill="#000000"/><rect x="122.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="123.5" y="6" width="6" height="8" fill="#000000"/><rect x="136.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="138.0" y="6" width="6" height="8" fill="#000000"/>
        <rect x="156" y="0" width="120" height="20" fill="#18181b" stroke="#27272a" stroke-width="1.5"/><rect x="162.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="163.5" y="6" width="6" height="8" fill="#000000"/><rect x="176.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="178.0" y="6" width="6" height="8" fill="#000000"/><rect x="191.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="192.5" y="6" width="6" height="8" fill="#000000"/><rect x="205.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="207.0" y="6" width="6" height="8" fill="#000000"/><rect x="220.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="221.5" y="6" width="6" height="8" fill="#000000"/><rect x="234.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="236.0" y="6" width="6" height="8" fill="#000000"/><rect x="249.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="250.5" y="6" width="6" height="8" fill="#000000"/><rect x="263.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="265.0" y="6" width="6" height="8" fill="#000000"/>
        <g transform="translate(0, 32)">
          <text x="11" y="0" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle" transform="rotate(-90 11 0)">SCL</text>
          <text x="25" y="0" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle" transform="rotate(-90 25 0)">SDA</text>
          <text x="40" y="0" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle" transform="rotate(-90 40 0)">AREF</text>
          <text x="54" y="0" fill="#38bdf8" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle" transform="rotate(-90 54 0)">GND</text>
          <text x="69" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 69 0)">13</text>
          <text x="83" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 83 0)">12</text>
          <text x="98" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 98 0)">~11</text>
          <text x="112" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 112 0)">~10</text>
          <text x="127" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 127 0)">~9</text>
          <text x="141" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 141 0)">8</text>
          <text x="167" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 167 0)">7</text>
          <text x="181" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 181 0)">~6</text>
          <text x="196" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 196 0)">~5</text>
          <text x="210" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 210 0)">4</text>
          <text x="225" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 225 0)">~3</text>
          <text x="239" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 239 0)">2</text>
          <text x="254" y="0" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle" transform="rotate(-90 254 0)">TX1</text>
          <text x="268" y="0" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle" transform="rotate(-90 268 0)">RX0</text>
          <text x="180" y="45" fill="#ffffff" font-family="sans-serif" font-size="9" font-weight="bold">DIGITAL (PWM~)</text>
        </g>
      </g>
      <!-- BOTTOM FEMALE PIN HEADERS -->
      <g transform="translate(150, 400)">
        <rect x="0" y="0" width="120" height="20" fill="#18181b" stroke="#27272a" stroke-width="1.5"/><rect x="6.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="7.5" y="6" width="6" height="8" fill="#000000"/><rect x="20.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="22.0" y="6" width="6" height="8" fill="#000000"/><rect x="35.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="36.5" y="6" width="6" height="8" fill="#000000"/><rect x="49.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="51.0" y="6" width="6" height="8" fill="#000000"/><rect x="64.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="65.5" y="6" width="6" height="8" fill="#000000"/><rect x="78.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="80.0" y="6" width="6" height="8" fill="#000000"/><rect x="93.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="94.5" y="6" width="6" height="8" fill="#000000"/><rect x="107.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="109.0" y="6" width="6" height="8" fill="#000000"/>
        <rect x="126" y="0" width="90" height="20" fill="#18181b" stroke="#27272a" stroke-width="1.5"/><rect x="132.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="133.5" y="6" width="6" height="8" fill="#000000"/><rect x="146.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="148.0" y="6" width="6" height="8" fill="#000000"/><rect x="161.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="162.5" y="6" width="6" height="8" fill="#000000"/><rect x="175.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="177.0" y="6" width="6" height="8" fill="#000000"/><rect x="190.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="191.5" y="6" width="6" height="8" fill="#000000"/><rect x="204.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="206.0" y="6" width="6" height="8" fill="#000000"/>
        <g transform="translate(0, -10)">
          <text x="11" y="0" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle" transform="rotate(-90 11 0)">IOREF</text>
          <text x="25" y="0" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle" transform="rotate(-90 25 0)">RESET</text>
          <text x="40" y="0" fill="#f59e0b" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle" transform="rotate(-90 40 0)">3.3V</text>
          <text x="54" y="0" fill="#ef4444" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle" transform="rotate(-90 54 0)">5V</text>
          <text x="69" y="0" fill="#38bdf8" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle" transform="rotate(-90 69 0)">GND</text>
          <text x="83" y="0" fill="#38bdf8" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle" transform="rotate(-90 83 0)">GND</text>
          <text x="98" y="0" fill="#ef4444" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle" transform="rotate(-90 98 0)">Vin</text>
          <text x="60" y="-35" fill="#ffffff" font-family="sans-serif" font-size="9" font-weight="bold" text-anchor="middle">POWER</text>
          <text x="137" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 137 0)">A0</text>
          <text x="151" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 151 0)">A1</text>
          <text x="166" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 166 0)">A2</text>
          <text x="180" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 180 0)">A3</text>
          <text x="195" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 195 0)">A4</text>
          <text x="209" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 209 0)">A5</text>
          <text x="175" y="-35" fill="#ffffff" font-family="sans-serif" font-size="9" font-weight="bold" text-anchor="middle">ANALOG IN</text>
        </g>
      </g>
    </g>
    
    <g transform="translate(360, 25) scale(0.7)">
      <!-- Blue PCB with authentic mounting tabs -->
      <rect width="210" height="110" rx="6" fill="#1e40af" stroke="#1d4ed8" stroke-width="2"/>
      <circle cx="12" cy="12" r="4" fill="#1e3a8a" stroke="#cbd5e1"/>
      <circle cx="198" cy="12" r="4" fill="#1e3a8a" stroke="#cbd5e1"/>
      <circle cx="12" cy="98" r="4" fill="#1e3a8a" stroke="#cbd5e1"/>
      <circle cx="198" cy="98" r="4" fill="#1e3a8a" stroke="#cbd5e1"/>
      <!-- Transducer Left 'T' -->
      <g transform="translate(55, 55)">
        <circle r="34" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/>
        <circle r="26" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 2"/>
        <circle r="12" fill="#475569"/>
        <text y="4" fill="#ffffff" font-family="monospace" font-size="14" font-weight="bold" text-anchor="middle">T</text>
        <text y="45" fill="#bae6fd" font-family="monospace" font-size="7" text-anchor="middle">TRANSMITTER</text>
      </g>
      <!-- Transducer Right 'R' -->
      <g transform="translate(155, 55)">
        <circle r="34" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/>
        <circle r="26" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 2"/>
        <circle r="12" fill="#475569"/>
        <text y="4" fill="#ffffff" font-family="monospace" font-size="14" font-weight="bold" text-anchor="middle">R</text>
        <text y="45" fill="#bae6fd" font-family="monospace" font-size="7" text-anchor="middle">RECEIVER</text>
      </g>
      <!-- Crystal -->
      <rect x="98" y="20" width="14" height="24" rx="7" fill="#cbd5e1" stroke="#64748b"/>
      <!-- Header Pins -->
      <g transform="translate(70, 95)">
        <rect width="70" height="12" rx="2" fill="#09090b"/>
        <circle cx="10" cy="6" r="3" fill="#ef4444"/><text x="10" y="-3" fill="#fca5a5" font-family="monospace" font-size="7" text-anchor="middle">VCC</text>
        <circle cx="27" cy="6" r="3" fill="#06b6d4"/><text x="27" y="-3" fill="#67e8f9" font-family="monospace" font-size="7" text-anchor="middle">TRIG</text>
        <circle cx="44" cy="6" r="3" fill="#10b981"/><text x="44" y="-3" fill="#6ee7b7" font-family="monospace" font-size="7" text-anchor="middle">ECHO</text>
        <circle cx="61" cy="6" r="3" fill="#38bdf8"/><text x="61" y="-3" fill="#bae6fd" font-family="monospace" font-size="7" text-anchor="middle">GND</text>
      </g>
      <text x="105" y="14" fill="#ffffff" font-family="monospace" font-size="9" font-weight="bold" text-anchor="middle">HC-SR04 SONAR</text>
    </g>
    
    <g transform="translate(360, 420) scale(0.7)">
      <rect width="180" height="110" rx="8" fill="#18181b" stroke="#3f3f46" stroke-width="2"/>
      <text x="90" y="18" fill="#cbd5e1" font-family="monospace" font-size="9" font-weight="bold" text-anchor="middle">2x 18650 LI-ION TRAY (7.4V)</text>
      <g transform="translate(18, 25)">
        <rect width="65" height="75" rx="5" fill="#0284c7" stroke="#38bdf8" stroke-width="1.5"/>
        <rect x="22" y="-4" width="20" height="5" rx="2" fill="#e2e8f0"/>
        <text x="32" y="42" fill="#ffffff" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle">3.7V</text>
      </g>
      <g transform="translate(97, 25)">
        <rect width="65" height="75" rx="5" fill="#0284c7" stroke="#38bdf8" stroke-width="1.5"/>
        <rect x="22" y="-4" width="20" height="5" rx="2" fill="#e2e8f0"/>
        <text x="32" y="42" fill="#ffffff" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle">3.7V</text>
      </g>
      <g transform="translate(180, 55)">
        <path d="M 0 -15 L 30 -15" stroke="#ef4444" stroke-width="4" fill="none"/>
        <circle cx="30" cy="-15" r="4" fill="#ef4444"/>
        <text x="40" y="-12" fill="#ef4444" font-family="monospace" font-size="9" font-weight="bold">(+) 7.4V</text>
        <path d="M 0 15 L 30 15" stroke="#0f172a" stroke-width="4" fill="none"/>
        <circle cx="30" cy="15" r="4" fill="#64748b"/>
        <text x="40" y="18" fill="#94a3b8" font-family="monospace" font-size="9" font-weight="bold">(-) GND</text>
      </g>
    </g>
    
    <g transform="translate(640, 140) scale(0.78)">
      <!-- Red PCB -->
      <rect width="250" height="260" rx="8" fill="#b91c1c" stroke="#991b1b" stroke-width="2.5"/>
      <circle cx="15" cy="15" r="5" fill="#7f1d1d" stroke="#cbd5e1" stroke-width="1.5"/>
      <circle cx="235" cy="15" r="5" fill="#7f1d1d" stroke="#cbd5e1" stroke-width="1.5"/>
      <circle cx="15" cy="245" r="5" fill="#7f1d1d" stroke="#cbd5e1" stroke-width="1.5"/>
      <circle cx="235" cy="245" r="5" fill="#7f1d1d" stroke="#cbd5e1" stroke-width="1.5"/>
      <!-- Heatsink -->
      <g transform="translate(65, 30)">
        <rect width="120" height="85" rx="4" fill="#1e293b" stroke="#334155" stroke-width="2"/>
        <rect x="10" y="4" width="7" height="77" fill="#0f172a" stroke="#475569" stroke-width="0.5"/><rect x="26" y="4" width="7" height="77" fill="#0f172a" stroke="#475569" stroke-width="0.5"/><rect x="42" y="4" width="7" height="77" fill="#0f172a" stroke="#475569" stroke-width="0.5"/><rect x="58" y="4" width="7" height="77" fill="#0f172a" stroke="#475569" stroke-width="0.5"/><rect x="74" y="4" width="7" height="77" fill="#0f172a" stroke="#475569" stroke-width="0.5"/><rect x="90" y="4" width="7" height="77" fill="#0f172a" stroke="#475569" stroke-width="0.5"/><rect x="106" y="4" width="7" height="77" fill="#0f172a" stroke="#475569" stroke-width="0.5"/>
        <text x="60" y="47" fill="#ffffff" font-family="monospace" font-size="11" font-weight="bold" text-anchor="middle">L298N</text>
        <text x="60" y="60" fill="#94a3b8" font-family="monospace" font-size="7" text-anchor="middle">DUAL H-BRIDGE</text>
      </g>
      <!-- Jumper Cap 5V -->
      <g transform="translate(180, 125)">
        <rect width="16" height="20" rx="3" fill="#eab308" stroke="#ca8a04"/>
        <text x="8" y="13" fill="#713f12" font-family="monospace" font-size="6" font-weight="bold" text-anchor="middle">5V</text>
      </g>
      <!-- OUT1 / OUT2 Blue Terminal Block -->
      <g transform="translate(8, 125)">
        <rect width="38" height="65" rx="3" fill="#1d4ed8" stroke="#1e40af" stroke-width="1.5"/>
        <circle cx="19" cy="20" r="8" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="13" y1="20" x2="25" y2="20" stroke="#cbd5e1" stroke-width="2"/>
        <circle cx="19" cy="45" r="8" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="13" y1="45" x2="25" y2="45" stroke="#cbd5e1" stroke-width="2"/>
        <text x="19" y="8" fill="#ffffff" font-family="monospace" font-size="7" font-weight="bold" text-anchor="middle">OUT1/2</text>
        <text x="19" y="78" fill="#93c5fd" font-family="monospace" font-size="7" text-anchor="middle">MOTOR A</text>
      </g>
      <!-- OUT3 / OUT4 Blue Terminal Block -->
      <g transform="translate(204, 125)">
        <rect width="38" height="65" rx="3" fill="#1d4ed8" stroke="#1e40af" stroke-width="1.5"/>
        <circle cx="19" cy="20" r="8" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="13" y1="20" x2="25" y2="20" stroke="#cbd5e1" stroke-width="2"/>
        <circle cx="19" cy="45" r="8" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="13" y1="45" x2="25" y2="45" stroke="#cbd5e1" stroke-width="2"/>
        <text x="19" y="8" fill="#ffffff" font-family="monospace" font-size="7" font-weight="bold" text-anchor="middle">OUT3/4</text>
        <text x="19" y="78" fill="#93c5fd" font-family="monospace" font-size="7" text-anchor="middle">MOTOR B</text>
      </g>
      <!-- Power Terminals (+12V, GND, +5V) -->
      <g transform="translate(20, 200)">
        <rect width="90" height="42" rx="3" fill="#1d4ed8" stroke="#1e40af" stroke-width="1.5"/>
        <circle cx="18" cy="20" r="8" fill="#1e293b" stroke="#ef4444" stroke-width="2"/>
        <line x1="13" y1="20" x2="23" y2="20" stroke="#fca5a5" stroke-width="2"/>
        <text x="18" y="38" fill="#fca5a5" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle">+12V</text>
        <circle cx="45" cy="20" r="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
        <line x1="40" y1="20" x2="50" y2="20" stroke="#bae6fd" stroke-width="2"/>
        <text x="45" y="38" fill="#38bdf8" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle">GND</text>
        <circle cx="72" cy="20" r="8" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
        <line x1="67" y1="20" x2="77" y2="20" stroke="#fde68a" stroke-width="2"/>
        <text x="72" y="38" fill="#fde68a" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle">+5V</text>
      </g>
      <!-- Logic Pins (ENA, IN1..IN4, ENB) -->
      <g transform="translate(130, 205)">
        <rect width="105" height="32" rx="2" fill="#09090b" stroke="#27272a"/>
        <text x="10" y="10" fill="#06b6d4" font-family="monospace" font-size="7" font-weight="bold">ENA</text>
        <circle cx="16" cy="20" r="4" fill="#06b6d4"/>
        <text x="27" y="10" fill="#10b981" font-family="monospace" font-size="7">IN1</text>
        <circle cx="33" cy="20" r="4" fill="#10b981"/>
        <text x="44" y="10" fill="#10b981" font-family="monospace" font-size="7">IN2</text>
        <circle cx="50" cy="20" r="4" fill="#10b981"/>
        <text x="61" y="10" fill="#3b82f6" font-family="monospace" font-size="7">IN3</text>
        <circle cx="67" cy="20" r="4" fill="#3b82f6"/>
        <text x="78" y="10" fill="#3b82f6" font-family="monospace" font-size="7">IN4</text>
        <circle cx="84" cy="20" r="4" fill="#3b82f6"/>
        <text x="94" y="10" fill="#8b5cf6" font-family="monospace" font-size="7" font-weight="bold">ENB</text>
        <circle cx="98" cy="20" r="4" fill="#8b5cf6"/>
      </g>
    </g>
    
    <g transform="translate(660, 385) scale(0.75)">
      <!-- Translucent Blue Casing -->
      <rect width="100" height="135" rx="6" fill="#0284c7" stroke="#0369a1" stroke-width="2"/>
      <rect x="-12" y="50" width="12" height="35" rx="2" fill="#0284c7" stroke="#0369a1"/><circle cx="-6" cy="67" r="3" fill="#0f172a"/>
      <rect x="100" y="50" width="12" height="35" rx="2" fill="#0284c7" stroke="#0369a1"/><circle cx="106" cy="67" r="3" fill="#0f172a"/>
      <!-- White Horn -->
      <circle cx="35" cy="35" r="22" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <circle cx="35" cy="35" r="6" fill="#64748b"/>
      <rect x="31" y="5" width="8" height="60" rx="3" fill="#f8fafc" stroke="#e2e8f0"/>
      <rect x="5" y="31" width="60" height="8" rx="3" fill="#f8fafc" stroke="#e2e8f0"/>
      <!-- Label -->
      <rect x="15" y="85" width="70" height="25" rx="3" fill="#0f172a"/>
      <text x="50" y="98" fill="#38bdf8" font-family="sans-serif" font-size="9" font-weight="900" text-anchor="middle">Tower Pro</text>
      <text x="50" y="106" fill="#fde68a" font-family="monospace" font-size="7" font-weight="bold" text-anchor="middle">SG90 9g</text>
      <!-- 3 Ribbon wires -->
      <g transform="translate(40, 135)">
        <rect x="0" y="0" width="6" height="25" fill="#78350f"/><text x="3" y="34" fill="#b45309" font-family="monospace" font-size="6" text-anchor="middle">GND</text>
        <rect x="7" y="0" width="6" height="25" fill="#ef4444"/><text x="10" y="34" fill="#ef4444" font-family="monospace" font-size="6" text-anchor="middle">5V</text>
        <rect x="14" y="0" width="6" height="25" fill="#f59e0b"/><text x="17" y="34" fill="#f59e0b" font-family="monospace" font-size="6" text-anchor="middle">SIG</text>
      </g>
    </g>
    
    <g transform="translate(885, 170) scale(0.85) scale(-1, 1) translate(-140, 0)">
      <rect x="50" y="30" width="85" height="55" rx="6" fill="#eab308" stroke="#ca8a04" stroke-width="2"/>
      <text x="92" y="62" fill="#713f12" font-family="sans-serif" font-size="9" font-weight="bold" text-anchor="middle">TT GEAR 1:48</text>
      <rect x="90" y="40" width="45" height="35" rx="4" fill="#cbd5e1" stroke="#94a3b8"/>
      <circle cx="138" cy="48" r="3" fill="#ef4444"/>
      <circle cx="138" cy="68" r="3" fill="#0f172a"/>
      <rect x="10" y="0" width="38" height="115" rx="8" fill="#18181b" stroke="#3f3f46" stroke-width="2"/>
      <circle cx="29" cy="57" r="14" fill="#0284c7" stroke="#38bdf8" stroke-width="2"/>
      <circle cx="29" cy="57" r="4" fill="#ffffff"/>
      <text x="75" y="105" fill="#38bdf8" font-family="monospace" font-size="8" font-weight="bold">RIGHT TT MOTOR</text>
    </g>
    
    <g class="circuit-interactive-wire" data-wire="w-bat-pos" style="cursor:pointer;">
      <path d="M 500 440 L 573 440 Q 580 440 580 433 L 580 367 Q 580 360 587 360 L 653 360 Q 660 360 660 353 L 660 320" fill="none" stroke="#ef4444" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 500 440 L 573 440 Q 580 440 580 433 L 580 367 Q 580 360 587 360 L 653 360 Q 660 360 660 353 L 660 320" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="500" cy="440" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="500" cy="440" r="1.6" fill="#ef4444"/>
      <circle cx="660" cy="320" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="660" cy="320" r="1.6" fill="#ef4444"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-bat-neg" style="cursor:pointer;">
      <path d="M 500 460 L 583 460 Q 590 460 590 453 L 590 377 Q 590 370 597 370 L 668 370 Q 675 370 675 363 L 675 320" fill="none" stroke="#0f172a" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 500 460 L 583 460 Q 590 460 590 453 L 590 377 Q 590 370 597 370 L 668 370 Q 675 370 675 363 L 675 320" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="500" cy="460" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="500" cy="460" r="1.6" fill="#0f172a"/>
      <circle cx="675" cy="320" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="675" cy="320" r="1.6" fill="#0f172a"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-l298n-5v" style="cursor:pointer;">
      <path d="M 691 320 L 691 373 Q 691 380 684 380 L 607 380 Q 600 380 600 387 L 600 493 Q 600 500 593 500 L 297 500 Q 290 500 290 493 L 290.0 308.5 Q 290 303 295.5 303.0 L 301 303" fill="none" stroke="#f59e0b" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 691 320 L 691 373 Q 691 380 684 380 L 607 380 Q 600 380 600 387 L 600 493 Q 600 500 593 500 L 297 500 Q 290 500 290 493 L 290.0 308.5 Q 290 303 295.5 303.0 L 301 303" fill="none" stroke="#f59e0b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="691" cy="320" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="691" cy="320" r="1.6" fill="#f59e0b"/>
      <circle cx="301" cy="303" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="301" cy="303" r="1.6" fill="#f59e0b"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-l298n-gnd" style="cursor:pointer;">
      <path d="M 680 320 L 680 368 Q 680 375 673 375 L 617 375 Q 610 375 610 382 L 610 503 Q 610 510 603 510 L 287 510 Q 280 510 280 503 L 280 303 Q 280 296 287 296 L 315 296" fill="none" stroke="#06b6d4" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 680 320 L 680 368 Q 680 375 673 375 L 617 375 Q 610 375 610 382 L 610 503 Q 610 510 603 510 L 287 510 Q 280 510 280 503 L 280 303 Q 280 296 287 296 L 315 296" fill="none" stroke="#06b6d4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="680" cy="320" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="680" cy="320" r="1.6" fill="#06b6d4"/>
      <circle cx="315" cy="296" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="315" cy="296" r="1.6" fill="#06b6d4"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-ard-5v" style="cursor:pointer;">
      <path d="M 464 365 L 464 296 Q 464 289 457 289 L 301 289" fill="none" stroke="#ef4444" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 464 365 L 464 296 Q 464 289 457 289 L 301 289" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="464" cy="365" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="464" cy="365" r="1.6" fill="#ef4444"/>
      <circle cx="301" cy="289" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="301" cy="289" r="1.6" fill="#ef4444"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-ard-gnd" style="cursor:pointer;">
      <path d="M 473 365 L 473 289 Q 473 282 466 282 L 315 282" fill="none" stroke="#06b6d4" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 473 365 L 473 289 Q 473 282 466 282 L 315 282" fill="none" stroke="#06b6d4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="473" cy="365" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="473" cy="365" r="1.6" fill="#06b6d4"/>
      <circle cx="315" cy="282" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="315" cy="282" r="1.6" fill="#06b6d4"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-l298n-ena" style="cursor:pointer;">
      <path d="M 754 316 L 754 127 Q 754 120 747 120 L 533 120 Q 526 120 526 127 L 526 146" fill="none" stroke="#06b6d4" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 754 316 L 754 127 Q 754 120 747 120 L 533 120 Q 526 120 526 127 L 526 146" fill="none" stroke="#06b6d4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="754" cy="316" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="754" cy="316" r="1.6" fill="#06b6d4"/>
      <circle cx="526" cy="146" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="526" cy="146" r="1.6" fill="#06b6d4"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-l298n-in1" style="cursor:pointer;">
      <path d="M 767 316 L 767 119 Q 767 112 760 112 L 525 112 Q 518 112 518 119 L 518 146" fill="none" stroke="#10b981" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 767 316 L 767 119 Q 767 112 760 112 L 525 112 Q 518 112 518 119 L 518 146" fill="none" stroke="#10b981" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="767" cy="316" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="767" cy="316" r="1.6" fill="#10b981"/>
      <circle cx="518" cy="146" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="518" cy="146" r="1.6" fill="#10b981"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-l298n-in2" style="cursor:pointer;">
      <path d="M 780 316 L 780 111 Q 780 104 773 104 L 517 104 Q 510 104 510 111 L 510 146" fill="none" stroke="#10b981" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 780 316 L 780 111 Q 780 104 773 104 L 517 104 Q 510 104 510 111 L 510 146" fill="none" stroke="#10b981" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="780" cy="316" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="780" cy="316" r="1.6" fill="#10b981"/>
      <circle cx="510" cy="146" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="510" cy="146" r="1.6" fill="#10b981"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-l298n-in3" style="cursor:pointer;">
      <path d="M 794 316 L 794 103 Q 794 96 787 96 L 503 96 Q 496 96 496 103 L 496 146" fill="none" stroke="#3b82f6" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 794 316 L 794 103 Q 794 96 787 96 L 503 96 Q 496 96 496 103 L 496 146" fill="none" stroke="#3b82f6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="794" cy="316" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="794" cy="316" r="1.6" fill="#3b82f6"/>
      <circle cx="496" cy="146" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="496" cy="146" r="1.6" fill="#3b82f6"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-l298n-in4" style="cursor:pointer;">
      <path d="M 807 316 L 807 95 Q 807 88 800 88 L 495 88 Q 488 88 488 95 L 488 146" fill="none" stroke="#3b82f6" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 807 316 L 807 95 Q 807 88 800 88 L 495 88 Q 488 88 488 95 L 488 146" fill="none" stroke="#3b82f6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="807" cy="316" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="807" cy="316" r="1.6" fill="#3b82f6"/>
      <circle cx="488" cy="146" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="488" cy="146" r="1.6" fill="#3b82f6"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-l298n-enb" style="cursor:pointer;">
      <path d="M 818 316 L 818 87 Q 818 80 811 80 L 487 80 Q 480 80 480 87 L 480 146" fill="none" stroke="#8b5cf6" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 818 316 L 818 87 Q 818 80 811 80 L 487 80 Q 480 80 480 87 L 480 146" fill="none" stroke="#8b5cf6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="818" cy="316" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="818" cy="316" r="1.6" fill="#8b5cf6"/>
      <circle cx="480" cy="146" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="480" cy="146" r="1.6" fill="#8b5cf6"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-ml-pos" style="cursor:pointer;">
      <path d="M 125 220 L 138 220 Q 145 220 145 213 L 145 21 Q 145 14 152 14 L 623 14 Q 630 14 630 21 L 630 227 Q 630 234 637 234 L 652 234" fill="none" stroke="#ef4444" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 125 220 L 138 220 Q 145 220 145 213 L 145 21 Q 145 14 152 14 L 623 14 Q 630 14 630 21 L 630 227 Q 630 234 637 234 L 652 234" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="125" cy="220" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="125" cy="220" r="1.6" fill="#ef4444"/>
      <circle cx="652" cy="234" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="652" cy="234" r="1.6" fill="#ef4444"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-ml-neg" style="cursor:pointer;">
      <path d="M 125 235 L 148 235 Q 155 235 155 228 L 155 27 Q 155 20 162 20 L 613 20 Q 620 20 620 27 L 620 239 Q 620 246 627 246 L 652 246" fill="none" stroke="#0f172a" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 125 235 L 148 235 Q 155 235 155 228 L 155 27 Q 155 20 162 20 L 613 20 Q 620 20 620 27 L 620 239 Q 620 246 627 246 L 652 246" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="125" cy="235" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="125" cy="235" r="1.6" fill="#0f172a"/>
      <circle cx="652" cy="246" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="652" cy="246" r="1.6" fill="#0f172a"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-mr-pos" style="cursor:pointer;">
      <path d="M 885 220 L 857 220 Q 850 220 850 227 L 850 227 Q 850 234 843 234 L 823 234" fill="none" stroke="#ef4444" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 885 220 L 857 220 Q 850 220 850 227 L 850 227 Q 850 234 843 234 L 823 234" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="885" cy="220" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="885" cy="220" r="1.6" fill="#ef4444"/>
      <circle cx="823" cy="234" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="823" cy="234" r="1.6" fill="#ef4444"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-mr-neg" style="cursor:pointer;">
      <path d="M 885 235 L 845.5 235.0 Q 840 235 840.0 240.5 L 840.0 240.5 Q 840 246 834.5 246.0 L 823 246" fill="none" stroke="#0f172a" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 885 235 L 845.5 235.0 Q 840 235 840.0 240.5 L 840.0 240.5 Q 840 246 834.5 246.0 L 823 246" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="885" cy="235" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="885" cy="235" r="1.6" fill="#0f172a"/>
      <circle cx="823" cy="246" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="823" cy="246" r="1.6" fill="#0f172a"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-sonar-trig" style="cursor:pointer;">
      <path d="M 430 95 L 430 121 Q 430 128 437 128 L 465 128 Q 472 128 472 135 L 472 146" fill="none" stroke="#ec4899" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 430 95 L 430 121 Q 430 128 437 128 L 465 128 Q 472 128 472 135 L 472 146" fill="none" stroke="#ec4899" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="430" cy="95" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="430" cy="95" r="1.6" fill="#ec4899"/>
      <circle cx="472" cy="146" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="472" cy="146" r="1.6" fill="#ec4899"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-sonar-echo" style="cursor:pointer;">
      <path d="M 445 95 L 445 129 Q 445 136 452 136 L 458.0 136.0 Q 463 136 463.0 141.0 L 463 146" fill="none" stroke="#f97316" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 445 95 L 445 129 Q 445 136 452 136 L 458.0 136.0 Q 463 136 463.0 141.0 L 463 146" fill="none" stroke="#f97316" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="445" cy="95" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="445" cy="95" r="1.6" fill="#f97316"/>
      <circle cx="463" cy="146" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="463" cy="146" r="1.6" fill="#f97316"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-sonar-vcc" style="cursor:pointer;">
      <path d="M 415 95 L 415.0 101.5 Q 415 108 408.5 108.0 L 308 108 Q 301 108 301 115 L 301 127" fill="none" stroke="#ef4444" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 415 95 L 415.0 101.5 Q 415 108 408.5 108.0 L 308 108 Q 301 108 301 115 L 301 127" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="415" cy="95" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="415" cy="95" r="1.6" fill="#ef4444"/>
      <circle cx="301" cy="127" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="301" cy="127" r="1.6" fill="#ef4444"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-sonar-gnd" style="cursor:pointer;">
      <path d="M 460 95 L 460 109 Q 460 116 453 116 L 317.0 116.0 Q 315 116 315.0 118.0 L 315 120" fill="none" stroke="#06b6d4" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 460 95 L 460 109 Q 460 116 453 116 L 317.0 116.0 Q 315 116 315.0 118.0 L 315 120" fill="none" stroke="#06b6d4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="460" cy="95" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="460" cy="95" r="1.6" fill="#06b6d4"/>
      <circle cx="315" cy="120" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="315" cy="120" r="1.6" fill="#06b6d4"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-servo-sig" style="cursor:pointer;">
      <path d="M 685 410 L 685 483 Q 685 490 678 490 L 541 490 Q 534 490 534 483 L 534 146" fill="none" stroke="#f59e0b" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 685 410 L 685 483 Q 685 490 678 490 L 541 490 Q 534 490 534 483 L 534 146" fill="none" stroke="#f59e0b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="685" cy="410" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="685" cy="410" r="1.6" fill="#f59e0b"/>
      <circle cx="534" cy="146" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="534" cy="146" r="1.6" fill="#f59e0b"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-servo-pwr" style="cursor:pointer;">
      <path d="M 695 410 L 695 513 Q 695 520 688 520 L 277 520 Q 270 520 270 513 L 270 317 Q 270 310 277 310 L 301 310" fill="none" stroke="#ef4444" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 695 410 L 695 513 Q 695 520 688 520 L 277 520 Q 270 520 270 513 L 270 317 Q 270 310 277 310 L 301 310" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="695" cy="410" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="695" cy="410" r="1.6" fill="#ef4444"/>
      <circle cx="301" cy="310" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="301" cy="310" r="1.6" fill="#ef4444"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-servo-gnd" style="cursor:pointer;">
      <path d="M 705 410 L 705 523 Q 705 530 698 530 L 267 530 Q 260 530 260 523 L 260 324 Q 260 317 267 317 L 315 317" fill="none" stroke="#0f172a" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 705 410 L 705 523 Q 705 530 698 530 L 267 530 Q 260 530 260 523 L 260 324 Q 260 317 267 317 L 315 317" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="705" cy="410" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="705" cy="410" r="1.6" fill="#0f172a"/>
      <circle cx="315" cy="317" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="315" cy="317" r="1.6" fill="#0f172a"/>
    </g>
</svg>`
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
],
    svg: `<svg viewBox="0 0 1024 584" class="w-full h-auto rounded-xl select-none" style="background:#eceef1; border:1px solid #cbd5e1;">
  <defs>
    <pattern id="cirkit-grid" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" stroke-width="0.6"/>
    </pattern>
    <filter id="cirkit-glow">
      <feGaussianBlur stdDeviation="3.5" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <rect width="1024" height="584" fill="url(#cirkit-grid)"/>

  <!-- Cirkit Designer Watermark in Top-Right -->
  <g transform="translate(869, 20)" opacity="0.65">
    <g transform="translate(0, 4)">
      <path d="M 0 0 L 10 10 M 4 0 L 14 10 M 8 0 L 18 10" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="2.5" fill="#64748b"/><circle cx="10" cy="10" r="2.5" fill="#64748b"/>
      <circle cx="4" cy="0" r="2.5" fill="#64748b"/><circle cx="14" cy="10" r="2.5" fill="#64748b"/>
      <circle cx="8" cy="0" r="2.5" fill="#64748b"/><circle cx="18" cy="10" r="2.5" fill="#64748b"/>
    </g>
    <text x="26" y="14" fill="#64748b" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14.5" font-weight="700">Cirkit Designer</text>
  </g>

  <!-- Title Pill in Top-Left -->
  <g transform="translate(30, 20)">
    <rect width="487.5" height="28" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    <circle cx="14" cy="14" r="4" fill="#0284c7"/>
    <text x="26" y="18" fill="#0f172a" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="bold">CIRKIT DESIGNER: ESP32 + TB6612FNG WIFI TELEOPERATION ROVER</text>
  </g>

  <!-- Circuit Content -->
  
    <g transform="translate(45, 170) scale(0.85) ">
      <rect x="50" y="30" width="85" height="55" rx="6" fill="#eab308" stroke="#ca8a04" stroke-width="2"/>
      <text x="92" y="62" fill="#713f12" font-family="sans-serif" font-size="9" font-weight="bold" text-anchor="middle">TT GEAR 1:48</text>
      <rect x="90" y="40" width="45" height="35" rx="4" fill="#cbd5e1" stroke="#94a3b8"/>
      <circle cx="138" cy="48" r="3" fill="#ef4444"/>
      <circle cx="138" cy="68" r="3" fill="#0f172a"/>
      <rect x="10" y="0" width="38" height="115" rx="8" fill="#18181b" stroke="#3f3f46" stroke-width="2"/>
      <circle cx="29" cy="57" r="14" fill="#0284c7" stroke="#38bdf8" stroke-width="2"/>
      <circle cx="29" cy="57" r="4" fill="#ffffff"/>
      <text x="75" y="105" fill="#38bdf8" font-family="monospace" font-size="8" font-weight="bold">LEFT TT MOTOR</text>
    </g>
    
    <g transform="translate(175, 130) scale(0.9)">
      <!-- Black PCB -->
      <rect width="150" height="270" rx="8" fill="#18181b" stroke="#27272a" stroke-width="2"/>
      <!-- Gold PCB Antenna Top -->
      <path d="M 35 15 L 115 15 L 115 28 L 45 28 L 45 35 L 105 35" fill="none" stroke="#eab308" stroke-width="3"/>
      <!-- Silver RF Metal Can -->
      <g transform="translate(30, 50)">
        <rect width="90" height="110" rx="4" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.5"/>
        <text x="45" y="45" fill="#334155" font-family="sans-serif" font-size="9" font-weight="900" text-anchor="middle">ESPRESSIF</text>
        <text x="45" y="65" fill="#1e293b" font-family="sans-serif" font-size="11" font-weight="900" text-anchor="middle">ESP-WROOM-32</text>
        <text x="45" y="80" fill="#475569" font-family="monospace" font-size="7" text-anchor="middle">WiFi + BT + BLE</text>
      </g>
      <!-- Micro-USB Bottom -->
      <rect x="52" y="255" width="45" height="22" rx="3" fill="#94a3b8" stroke="#475569"/>
      <!-- Pushbuttons (EN, BOOT) -->
      <rect x="25" y="240" width="16" height="16" rx="2" fill="#3f3f46"/><circle cx="33" cy="248" r="4" fill="#ef4444"/>
      <rect x="108" y="240" width="16" height="16" rx="2" fill="#3f3f46"/><circle cx="116" cy="248" r="4" fill="#0284c7"/>
      <rect x="10" y="40" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="12" y="42" width="8" height="5" fill="#000"/><text x="26" y="48" fill="#ffffff" font-family="monospace" font-size="7">3V3</text><rect x="10" y="54" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="12" y="56" width="8" height="5" fill="#000"/><text x="26" y="62" fill="#ffffff" font-family="monospace" font-size="7">EN</text><rect x="10" y="68" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="12" y="70" width="8" height="5" fill="#000"/><text x="26" y="76" fill="#ffffff" font-family="monospace" font-size="7">VP</text><rect x="10" y="82" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="12" y="84" width="8" height="5" fill="#000"/><text x="26" y="90" fill="#ffffff" font-family="monospace" font-size="7">VN</text><rect x="10" y="96" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="12" y="98" width="8" height="5" fill="#000"/><text x="26" y="104" fill="#ffffff" font-family="monospace" font-size="7">D34</text><rect x="10" y="110" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="12" y="112" width="8" height="5" fill="#000"/><text x="26" y="118" fill="#ffffff" font-family="monospace" font-size="7">D35</text><rect x="10" y="124" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="12" y="126" width="8" height="5" fill="#000"/><text x="26" y="132" fill="#ffffff" font-family="monospace" font-size="7">D32</text><rect x="10" y="138" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="12" y="140" width="8" height="5" fill="#000"/><text x="26" y="146" fill="#ffffff" font-family="monospace" font-size="7">D33</text><rect x="10" y="152" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="12" y="154" width="8" height="5" fill="#000"/><text x="26" y="160" fill="#ffffff" font-family="monospace" font-size="7">D25</text><rect x="10" y="166" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="12" y="168" width="8" height="5" fill="#000"/><text x="26" y="174" fill="#ffffff" font-family="monospace" font-size="7">D26</text><rect x="10" y="180" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="12" y="182" width="8" height="5" fill="#000"/><text x="26" y="188" fill="#ffffff" font-family="monospace" font-size="7">D27</text><rect x="10" y="194" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="12" y="196" width="8" height="5" fill="#000"/><text x="26" y="202" fill="#ffffff" font-family="monospace" font-size="7">D14</text><rect x="10" y="208" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="12" y="210" width="8" height="5" fill="#000"/><text x="26" y="216" fill="#ffffff" font-family="monospace" font-size="7">D12</text><rect x="10" y="222" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="12" y="224" width="8" height="5" fill="#000"/><text x="26" y="230" fill="#ffffff" font-family="monospace" font-size="7">GND</text><rect x="10" y="236" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="12" y="238" width="8" height="5" fill="#000"/><text x="26" y="244" fill="#ffffff" font-family="monospace" font-size="7">VIN</text>
      <rect x="128" y="40" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="130" y="42" width="8" height="5" fill="#000"/><text x="124" y="48" fill="#ffffff" font-family="monospace" font-size="7" text-anchor="end">D23</text><rect x="128" y="54" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="130" y="56" width="8" height="5" fill="#000"/><text x="124" y="62" fill="#ffffff" font-family="monospace" font-size="7" text-anchor="end">D22</text><rect x="128" y="68" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="130" y="70" width="8" height="5" fill="#000"/><text x="124" y="76" fill="#ffffff" font-family="monospace" font-size="7" text-anchor="end">TX0</text><rect x="128" y="82" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="130" y="84" width="8" height="5" fill="#000"/><text x="124" y="90" fill="#ffffff" font-family="monospace" font-size="7" text-anchor="end">RX0</text><rect x="128" y="96" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="130" y="98" width="8" height="5" fill="#000"/><text x="124" y="104" fill="#ffffff" font-family="monospace" font-size="7" text-anchor="end">D21</text><rect x="128" y="110" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="130" y="112" width="8" height="5" fill="#000"/><text x="124" y="118" fill="#ffffff" font-family="monospace" font-size="7" text-anchor="end">D19</text><rect x="128" y="124" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="130" y="126" width="8" height="5" fill="#000"/><text x="124" y="132" fill="#ffffff" font-family="monospace" font-size="7" text-anchor="end">D18</text><rect x="128" y="138" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="130" y="140" width="8" height="5" fill="#000"/><text x="124" y="146" fill="#ffffff" font-family="monospace" font-size="7" text-anchor="end">D5</text><rect x="128" y="152" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="130" y="154" width="8" height="5" fill="#000"/><text x="124" y="160" fill="#ffffff" font-family="monospace" font-size="7" text-anchor="end">TX2</text><rect x="128" y="166" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="130" y="168" width="8" height="5" fill="#000"/><text x="124" y="174" fill="#ffffff" font-family="monospace" font-size="7" text-anchor="end">RX2</text><rect x="128" y="180" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="130" y="182" width="8" height="5" fill="#000"/><text x="124" y="188" fill="#ffffff" font-family="monospace" font-size="7" text-anchor="end">D4</text><rect x="128" y="194" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="130" y="196" width="8" height="5" fill="#000"/><text x="124" y="202" fill="#ffffff" font-family="monospace" font-size="7" text-anchor="end">D2</text><rect x="128" y="208" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="130" y="210" width="8" height="5" fill="#000"/><text x="124" y="216" fill="#ffffff" font-family="monospace" font-size="7" text-anchor="end">D15</text><rect x="128" y="222" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="130" y="224" width="8" height="5" fill="#000"/><text x="124" y="230" fill="#ffffff" font-family="monospace" font-size="7" text-anchor="end">GND</text><rect x="128" y="236" width="12" height="9" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="130" y="238" width="8" height="5" fill="#000"/><text x="124" y="244" fill="#ffffff" font-family="monospace" font-size="7" text-anchor="end">3V3</text>
    </g>
    
    <g id="breadboard-400">
      <defs>
        <filter id="bb-shadow" x="-5%" y="-5%" width="115%" height="115%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000000" flood-opacity="0.12"/>
        </filter>
      </defs>
      <rect x="345" y="95" width="150" height="245" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2" filter="url(#bb-shadow)"/>
      <rect x="346" y="96" width="148" height="243" rx="5" fill="none" stroke="#ffffff" stroke-width="0.8"/>
      
      <!-- Power Rails -->
      <line x1="350" y1="113" x2="350" y2="322" stroke="#3b82f6" stroke-width="1.2" stroke-linecap="round"/>
      <text x="350" y="109" fill="#3b82f6" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">-</text>
      <text x="350" y="332" fill="#3b82f6" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">-</text>
      
      <line x1="364" y1="113" x2="364" y2="322" stroke="#ef4444" stroke-width="1.2" stroke-linecap="round"/>
      <text x="364" y="109" fill="#ef4444" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">+</text>
      <text x="364" y="332" fill="#ef4444" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">+</text>
      
      <rect x="414" y="113" width="11" height="209" rx="1.5" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.5"/>
      
      <line x1="476" y1="113" x2="476" y2="322" stroke="#ef4444" stroke-width="1.2" stroke-linecap="round"/>
      <text x="476" y="109" fill="#ef4444" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">+</text>
      <text x="476" y="332" fill="#ef4444" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">+</text>
      
      <line x1="490" y1="113" x2="490" y2="322" stroke="#3b82f6" stroke-width="1.2" stroke-linecap="round"/>
      <text x="490" y="109" fill="#3b82f6" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">-</text>
      <text x="490" y="332" fill="#3b82f6" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">-</text>
      
      <g font-family="monospace" font-size="5" fill="#94a3b8" text-anchor="middle">
        <text x="376.5" y="110">A</text>
        <text x="384" y="110">B</text>
        <text x="391.5" y="110">C</text>
        <text x="399" y="110">D</text>
        <text x="406.5" y="110">E</text>
        <text x="429" y="110">F</text>
        <text x="436.5" y="110">G</text>
        <text x="444" y="110">H</text>
        <text x="451.5" y="110">I</text>
        <text x="459" y="110">J</text>
      </g>
      
      <text x="367" y="122.5" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">1</text><text x="473" y="122.5" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">1</text><rect x="352" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="352" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="352" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="352" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><text x="367" y="149.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">5</text><text x="473" y="149.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">5</text><rect x="352" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="352" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="352" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="352" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="352" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><text x="367" y="183.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">10</text><text x="473" y="183.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">10</text><rect x="352" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="352" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="352" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="352" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="352" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><text x="367" y="217.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">15</text><text x="473" y="217.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">15</text><rect x="352" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="352" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="352" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="352" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="352" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><text x="367" y="251.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">20</text><text x="473" y="251.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">20</text><rect x="352" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="352" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="352" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="352" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="352" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><text x="367" y="285.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">25</text><text x="473" y="285.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">25</text><rect x="352" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="352" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="352" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="352" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="352" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><text x="367" y="319.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">30</text><text x="473" y="319.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">30</text><rect x="352" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="359" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="375.0" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="382.5" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="390.0" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="397.5" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="405.0" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="427.5" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="435.0" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="442.5" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="450.0" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="457.5" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="478" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="485" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/>
    </g>
    
    <g transform="translate(345, 410) scale(0.7)">
      <rect width="180" height="110" rx="8" fill="#18181b" stroke="#3f3f46" stroke-width="2"/>
      <text x="90" y="18" fill="#cbd5e1" font-family="monospace" font-size="9" font-weight="bold" text-anchor="middle">2x 18650 LI-ION TRAY (7.4V)</text>
      <g transform="translate(18, 25)">
        <rect width="65" height="75" rx="5" fill="#0284c7" stroke="#38bdf8" stroke-width="1.5"/>
        <rect x="22" y="-4" width="20" height="5" rx="2" fill="#e2e8f0"/>
        <text x="32" y="42" fill="#ffffff" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle">3.7V</text>
      </g>
      <g transform="translate(97, 25)">
        <rect width="65" height="75" rx="5" fill="#0284c7" stroke="#38bdf8" stroke-width="1.5"/>
        <rect x="22" y="-4" width="20" height="5" rx="2" fill="#e2e8f0"/>
        <text x="32" y="42" fill="#ffffff" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle">3.7V</text>
      </g>
      <g transform="translate(180, 55)">
        <path d="M 0 -15 L 30 -15" stroke="#ef4444" stroke-width="4" fill="none"/>
        <circle cx="30" cy="-15" r="4" fill="#ef4444"/>
        <text x="40" y="-12" fill="#ef4444" font-family="monospace" font-size="9" font-weight="bold">(+) 7.4V</text>
        <path d="M 0 15 L 30 15" stroke="#0f172a" stroke-width="4" fill="none"/>
        <circle cx="30" cy="15" r="4" fill="#64748b"/>
        <text x="40" y="18" fill="#94a3b8" font-family="monospace" font-size="9" font-weight="bold">(-) GND</text>
      </g>
    </g>
    
    <g transform="translate(535, 135) scale(0.95)">
      <rect width="110" height="160" rx="6" fill="#be123c" stroke="#9f1239" stroke-width="2"/>
      <rect x="38" y="55" width="34" height="45" rx="3" fill="#18181b" stroke="#27272a"/>
      <text x="55" y="78" fill="#a1a1aa" font-family="monospace" font-size="6" text-anchor="middle">TB6612</text>
      <text x="55" y="88" fill="#a1a1aa" font-family="monospace" font-size="6" text-anchor="middle">TOSHIBA</text>
      <circle cx="15" cy="25" r="4" fill="#facc15" stroke="#ca8a04"/><text x="25" y="28" fill="#fdf4ff" font-family="monospace" font-size="7">VM</text><circle cx="15" cy="41" r="4" fill="#facc15" stroke="#ca8a04"/><text x="25" y="44" fill="#fdf4ff" font-family="monospace" font-size="7">VCC</text><circle cx="15" cy="57" r="4" fill="#facc15" stroke="#ca8a04"/><text x="25" y="60" fill="#fdf4ff" font-family="monospace" font-size="7">GND</text><circle cx="15" cy="73" r="4" fill="#facc15" stroke="#ca8a04"/><text x="25" y="76" fill="#fdf4ff" font-family="monospace" font-size="7">AO1</text><circle cx="15" cy="89" r="4" fill="#facc15" stroke="#ca8a04"/><text x="25" y="92" fill="#fdf4ff" font-family="monospace" font-size="7">AO2</text><circle cx="15" cy="105" r="4" fill="#facc15" stroke="#ca8a04"/><text x="25" y="108" fill="#fdf4ff" font-family="monospace" font-size="7">BO2</text><circle cx="15" cy="121" r="4" fill="#facc15" stroke="#ca8a04"/><text x="25" y="124" fill="#fdf4ff" font-family="monospace" font-size="7">BO1</text><circle cx="15" cy="137" r="4" fill="#facc15" stroke="#ca8a04"/><text x="25" y="140" fill="#fdf4ff" font-family="monospace" font-size="7">GND</text>
      <circle cx="95" cy="25" r="4" fill="#facc15" stroke="#ca8a04"/><text x="85" y="28" fill="#fdf4ff" font-family="monospace" font-size="7" text-anchor="end">PWMA</text><circle cx="95" cy="41" r="4" fill="#facc15" stroke="#ca8a04"/><text x="85" y="44" fill="#fdf4ff" font-family="monospace" font-size="7" text-anchor="end">AIN1</text><circle cx="95" cy="57" r="4" fill="#facc15" stroke="#ca8a04"/><text x="85" y="60" fill="#fdf4ff" font-family="monospace" font-size="7" text-anchor="end">AIN2</text><circle cx="95" cy="73" r="4" fill="#facc15" stroke="#ca8a04"/><text x="85" y="76" fill="#fdf4ff" font-family="monospace" font-size="7" text-anchor="end">STBY</text><circle cx="95" cy="89" r="4" fill="#facc15" stroke="#ca8a04"/><text x="85" y="92" fill="#fdf4ff" font-family="monospace" font-size="7" text-anchor="end">BIN1</text><circle cx="95" cy="105" r="4" fill="#facc15" stroke="#ca8a04"/><text x="85" y="108" fill="#fdf4ff" font-family="monospace" font-size="7" text-anchor="end">BIN2</text><circle cx="95" cy="121" r="4" fill="#facc15" stroke="#ca8a04"/><text x="85" y="124" fill="#fdf4ff" font-family="monospace" font-size="7" text-anchor="end">PWMB</text><circle cx="95" cy="137" r="4" fill="#facc15" stroke="#ca8a04"/><text x="85" y="140" fill="#fdf4ff" font-family="monospace" font-size="7" text-anchor="end">GND</text>
      <text x="55" y="15" fill="#ffffff" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle">TB6612FNG</text>
    </g>
    
    <g id="oled-display" transform="translate(680, 135)">
      <rect width="66" height="66" rx="4" fill="#172554" stroke="#1e3a8a" stroke-width="1.2"/>
      <circle cx="5" cy="5" r="2.5" fill="#e2e8f0" stroke="#94a3b8"/>
      <circle cx="61" cy="5" r="2.5" fill="#e2e8f0" stroke="#94a3b8"/>
      <circle cx="5" cy="61" r="2.5" fill="#e2e8f0" stroke="#94a3b8"/>
      <circle cx="61" cy="61" r="2.5" fill="#e2e8f0" stroke="#94a3b8"/>
      <rect x="5" y="17" width="56" height="42" rx="2" fill="#050505" stroke="#1e293b" stroke-width="1"/>
      <rect x="7" y="19" width="52" height="38" fill="#090d16"/>
      <text x="33" y="40" fill="#38bdf8" font-family="monospace" font-size="6" text-anchor="middle">SOIL: 68%</text>
      <g font-family="monospace" font-size="4.5" fill="#93c5fd" text-anchor="middle">
        <text x="14" y="12">GND</text><circle cx="14" cy="4" r="1.5" fill="#ca8a04"/>
        <text x="27" y="12">VCC</text><circle cx="27" cy="4" r="1.5" fill="#ca8a04"/>
        <text x="39" y="12">SCL</text><circle cx="39" cy="4" r="1.5" fill="#ca8a04"/>
        <text x="52" y="12">SDA</text><circle cx="52" cy="4" r="1.5" fill="#ca8a04"/>
      </g>
    </g>
    
    <g transform="translate(885, 170) scale(0.85) scale(-1, 1) translate(-140, 0)">
      <rect x="50" y="30" width="85" height="55" rx="6" fill="#eab308" stroke="#ca8a04" stroke-width="2"/>
      <text x="92" y="62" fill="#713f12" font-family="sans-serif" font-size="9" font-weight="bold" text-anchor="middle">TT GEAR 1:48</text>
      <rect x="90" y="40" width="45" height="35" rx="4" fill="#cbd5e1" stroke="#94a3b8"/>
      <circle cx="138" cy="48" r="3" fill="#ef4444"/>
      <circle cx="138" cy="68" r="3" fill="#0f172a"/>
      <rect x="10" y="0" width="38" height="115" rx="8" fill="#18181b" stroke="#3f3f46" stroke-width="2"/>
      <circle cx="29" cy="57" r="14" fill="#0284c7" stroke="#38bdf8" stroke-width="2"/>
      <circle cx="29" cy="57" r="4" fill="#ffffff"/>
      <text x="75" y="105" fill="#38bdf8" font-family="monospace" font-size="8" font-weight="bold">RIGHT TT MOTOR</text>
    </g>
    
    <g class="circuit-interactive-wire" data-wire="w-bat-vm" style="cursor:pointer;">
      <path d="M 485 435 L 490.0 435.0 Q 495 435 495.0 430.0 L 495 166 Q 495 159 502 159 L 549 159" fill="none" stroke="#ef4444" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 485 435 L 490.0 435.0 Q 495 435 495.0 430.0 L 495 166 Q 495 159 502 159 L 549 159" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="485" cy="435" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="485" cy="435" r="1.6" fill="#ef4444"/>
      <circle cx="549" cy="159" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="549" cy="159" r="1.6" fill="#ef4444"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-bat-gnd" style="cursor:pointer;">
      <path d="M 485 455 L 495 455 Q 502 455 502 448 L 502 196 Q 502 189 509 189 L 549 189" fill="none" stroke="#0f172a" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 485 455 L 495 455 Q 502 455 502 448 L 502 196 Q 502 189 509 189 L 549 189" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="485" cy="455" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="485" cy="455" r="1.6" fill="#0f172a"/>
      <circle cx="549" cy="189" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="549" cy="189" r="1.6" fill="#0f172a"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-esp-vin" style="cursor:pointer;">
      <path d="M 485 435 L 315 435 Q 308 435 308 428 L 308 252 Q 308 245 301 245 L 292 245" fill="none" stroke="#f59e0b" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 485 435 L 315 435 Q 308 435 308 428 L 308 252 Q 308 245 301 245 L 292 245" fill="none" stroke="#f59e0b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="485" cy="435" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="485" cy="435" r="1.6" fill="#f59e0b"/>
      <circle cx="292" cy="245" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="292" cy="245" r="1.6" fill="#f59e0b"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-esp-gnd" style="cursor:pointer;">
      <path d="M 485 455 L 307 455 Q 300 455 300 448 L 300.0 311.0 Q 300 307 296.0 307.0 L 292 307" fill="none" stroke="#06b6d4" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 485 455 L 307 455 Q 300 455 300 448 L 300.0 311.0 Q 300 307 296.0 307.0 L 292 307" fill="none" stroke="#06b6d4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="485" cy="455" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="485" cy="455" r="1.6" fill="#06b6d4"/>
      <circle cx="292" cy="307" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="292" cy="307" r="1.6" fill="#06b6d4"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-tb-pwma" style="cursor:pointer;">
      <path d="M 292 168 L 298.0 168.0 Q 304 168 304.0 162.0 L 304 51 Q 304 44 311 44 L 633 44 Q 640 44 640 51 L 640 152 Q 640 159 633 159 L 625 159" fill="none" stroke="#06b6d4" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 292 168 L 298.0 168.0 Q 304 168 304.0 162.0 L 304 51 Q 304 44 311 44 L 633 44 Q 640 44 640 51 L 640 152 Q 640 159 633 159 L 625 159" fill="none" stroke="#06b6d4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="292" cy="168" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="292" cy="168" r="1.6" fill="#06b6d4"/>
      <circle cx="625" cy="159" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="625" cy="159" r="1.6" fill="#06b6d4"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-tb-ain1" style="cursor:pointer;">
      <path d="M 292 175 L 305 175 Q 312 175 312 168 L 312 59 Q 312 52 319 52 L 643 52 Q 650 52 650 59 L 650 167 Q 650 174 643 174 L 625 174" fill="none" stroke="#10b981" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 292 175 L 305 175 Q 312 175 312 168 L 312 59 Q 312 52 319 52 L 643 52 Q 650 52 650 59 L 650 167 Q 650 174 643 174 L 625 174" fill="none" stroke="#10b981" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="292" cy="175" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="292" cy="175" r="1.6" fill="#10b981"/>
      <circle cx="625" cy="174" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="625" cy="174" r="1.6" fill="#10b981"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-esp-scl" style="cursor:pointer;">
      <path d="M 292 185 L 313 185 Q 320 185 320 178 L 320 67 Q 320 60 327 60 L 712 60 Q 719 60 719 67 L 719 139" fill="none" stroke="#0284c7" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 292 185 L 313 185 Q 320 185 320 178 L 320 67 Q 320 60 327 60 L 712 60 Q 719 60 719 67 L 719 139" fill="none" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="292" cy="185" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="292" cy="185" r="1.6" fill="#0284c7"/>
      <circle cx="719" cy="139" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="719" cy="139" r="1.6" fill="#0284c7"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-tb-ain2" style="cursor:pointer;">
      <path d="M 292 195 L 321 195 Q 328 195 328 188 L 328 75 Q 328 68 335 68 L 653 68 Q 660 68 660 75 L 660 182 Q 660 189 653 189 L 625 189" fill="none" stroke="#10b981" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 292 195 L 321 195 Q 328 195 328 188 L 328 75 Q 328 68 335 68 L 653 68 Q 660 68 660 75 L 660 182 Q 660 189 653 189 L 625 189" fill="none" stroke="#10b981" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="292" cy="195" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="292" cy="195" r="1.6" fill="#10b981"/>
      <circle cx="625" cy="189" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="625" cy="189" r="1.6" fill="#10b981"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-esp-sda" style="cursor:pointer;">
      <path d="M 292 206 L 329 206 Q 336 206 336 199 L 336 83 Q 336 76 343 76 L 725 76 Q 732 76 732 83 L 732 139" fill="none" stroke="#0284c7" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 292 206 L 329 206 Q 336 206 336 199 L 336 83 Q 336 76 343 76 L 725 76 Q 732 76 732 83 L 732 139" fill="none" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="292" cy="206" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="292" cy="206" r="1.6" fill="#0284c7"/>
      <circle cx="732" cy="139" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="732" cy="139" r="1.6" fill="#0284c7"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-tb-stby" style="cursor:pointer;">
      <path d="M 292 320 L 337 320 Q 344 320 344 313 L 344 91 Q 344 84 351 84 L 663 84 Q 670 84 670 91 L 670 197 Q 670 204 663 204 L 625 204" fill="none" stroke="#ef4444" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 292 320 L 337 320 Q 344 320 344 313 L 344 91 Q 344 84 351 84 L 663 84 Q 670 84 670 91 L 670 197 Q 670 204 663 204 L 625 204" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="292" cy="320" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="292" cy="320" r="1.6" fill="#ef4444"/>
      <circle cx="625" cy="204" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="625" cy="204" r="1.6" fill="#ef4444"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-tb-bin1" style="cursor:pointer;">
      <path d="M 292 218 L 329 218 Q 336 218 336 225 L 336 353 Q 336 360 343 360 L 627 360 Q 634 360 634 353 L 634.0 223.5 Q 634 219 629.5 219.0 L 625 219" fill="none" stroke="#3b82f6" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 292 218 L 329 218 Q 336 218 336 225 L 336 353 Q 336 360 343 360 L 627 360 Q 634 360 634 353 L 634.0 223.5 Q 634 219 629.5 219.0 L 625 219" fill="none" stroke="#3b82f6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="292" cy="218" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="292" cy="218" r="1.6" fill="#3b82f6"/>
      <circle cx="625" cy="219" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="625" cy="219" r="1.6" fill="#3b82f6"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-tb-bin2" style="cursor:pointer;">
      <path d="M 292 231 L 321 231 Q 328 231 328 238 L 328 363 Q 328 370 335 370 L 635 370 Q 642 370 642 363 L 642 242 Q 642 235 635 235 L 625 235" fill="none" stroke="#3b82f6" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 292 231 L 321 231 Q 328 231 328 238 L 328 363 Q 328 370 335 370 L 635 370 Q 642 370 642 363 L 642 242 Q 642 235 635 235 L 625 235" fill="none" stroke="#3b82f6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="292" cy="231" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="292" cy="231" r="1.6" fill="#3b82f6"/>
      <circle cx="625" cy="235" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="625" cy="235" r="1.6" fill="#3b82f6"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-tb-pwmb" style="cursor:pointer;">
      <path d="M 292 282 L 313 282 Q 320 282 320 289 L 320 373 Q 320 380 327 380 L 643 380 Q 650 380 650 373 L 650 257 Q 650 250 643 250 L 625 250" fill="none" stroke="#8b5cf6" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 292 282 L 313 282 Q 320 282 320 289 L 320 373 Q 320 380 327 380 L 643 380 Q 650 380 650 373 L 650 257 Q 650 250 643 250 L 625 250" fill="none" stroke="#8b5cf6" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="292" cy="282" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="292" cy="282" r="1.6" fill="#8b5cf6"/>
      <circle cx="625" cy="250" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="625" cy="250" r="1.6" fill="#8b5cf6"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-tb-ao1" style="cursor:pointer;">
      <path d="M 125 220 L 138 220 Q 145 220 145 213 L 145 37 Q 145 30 152 30 L 533 30 Q 540 30 540 37 L 540.0 199.5 Q 540 204 544.5 204.0 L 549 204" fill="none" stroke="#ef4444" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 125 220 L 138 220 Q 145 220 145 213 L 145 37 Q 145 30 152 30 L 533 30 Q 540 30 540 37 L 540.0 199.5 Q 540 204 544.5 204.0 L 549 204" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="125" cy="220" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="125" cy="220" r="1.6" fill="#ef4444"/>
      <circle cx="549" cy="204" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="549" cy="204" r="1.6" fill="#ef4444"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-tb-ao2" style="cursor:pointer;">
      <path d="M 125 235 L 148 235 Q 155 235 155 228 L 155 45 Q 155 38 162 38 L 523 38 Q 530 38 530 45 L 530 212 Q 530 219 537 219 L 549 219" fill="none" stroke="#0f172a" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 125 235 L 148 235 Q 155 235 155 228 L 155 45 Q 155 38 162 38 L 523 38 Q 530 38 530 45 L 530 212 Q 530 219 537 219 L 549 219" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="125" cy="235" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="125" cy="235" r="1.6" fill="#0f172a"/>
      <circle cx="549" cy="219" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="549" cy="219" r="1.6" fill="#0f172a"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-tb-bo2" style="cursor:pointer;">
      <path d="M 885 220 L 807 220 Q 800 220 800 227 L 800 303 Q 800 310 793 310 L 525 310 Q 518 310 518 303 L 518 242 Q 518 235 525 235 L 549 235" fill="none" stroke="#ef4444" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 885 220 L 807 220 Q 800 220 800 227 L 800 303 Q 800 310 793 310 L 525 310 Q 518 310 518 303 L 518 242 Q 518 235 525 235 L 549 235" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="885" cy="220" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="885" cy="220" r="1.6" fill="#ef4444"/>
      <circle cx="549" cy="235" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="549" cy="235" r="1.6" fill="#ef4444"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-tb-bo1" style="cursor:pointer;">
      <path d="M 885 235 L 817 235 Q 810 235 810 242 L 810 313 Q 810 320 803 320 L 517 320 Q 510 320 510 313 L 510 257 Q 510 250 517 250 L 549 250" fill="none" stroke="#0f172a" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 885 235 L 817 235 Q 810 235 810 242 L 810 313 Q 810 320 803 320 L 517 320 Q 510 320 510 313 L 510 257 Q 510 250 517 250 L 549 250" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="885" cy="235" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="885" cy="235" r="1.6" fill="#0f172a"/>
      <circle cx="549" cy="250" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="549" cy="250" r="1.6" fill="#0f172a"/>
    </g>
</svg>`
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
],
    svg: `<svg viewBox="0 0 1024 584" class="w-full h-auto rounded-xl select-none" style="background:#eceef1; border:1px solid #cbd5e1;">
  <defs>
    <pattern id="cirkit-grid" width="20" height="20" patternUnits="userSpaceOnUse">
      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" stroke-width="0.6"/>
    </pattern>
    <filter id="cirkit-glow">
      <feGaussianBlur stdDeviation="3.5" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <rect width="1024" height="584" fill="url(#cirkit-grid)"/>

  <!-- Cirkit Designer Watermark in Top-Right -->
  <g transform="translate(869, 20)" opacity="0.65">
    <g transform="translate(0, 4)">
      <path d="M 0 0 L 10 10 M 4 0 L 14 10 M 8 0 L 18 10" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="2.5" fill="#64748b"/><circle cx="10" cy="10" r="2.5" fill="#64748b"/>
      <circle cx="4" cy="0" r="2.5" fill="#64748b"/><circle cx="14" cy="10" r="2.5" fill="#64748b"/>
      <circle cx="8" cy="0" r="2.5" fill="#64748b"/><circle cx="18" cy="10" r="2.5" fill="#64748b"/>
    </g>
    <text x="26" y="14" fill="#64748b" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14.5" font-weight="700">Cirkit Designer</text>
  </g>

  <!-- Title Pill in Top-Left -->
  <g transform="translate(30, 20)">
    <rect width="510.0" height="28" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
    <circle cx="14" cy="14" r="4" fill="#0284c7"/>
    <text x="26" y="18" fill="#0f172a" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="bold">CIRKIT DESIGNER: ARDUINO UNO + PCA9685 16-CH 4-DOF ROBOTIC ARM</text>
  </g>

  <!-- Circuit Content -->
  
    <g transform="translate(70, 135) scale(0.56)">
      <!-- USB Connector -->
      <g transform="translate(-40, 110)">
        <rect width="90" height="72" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="1.5"/>
        <rect x="0" y="8" width="80" height="56" rx="2" fill="#94a3b8"/>
        <line x1="75" y1="20" x2="75" y2="52" stroke="#475569" stroke-width="2"/>
        <rect x="73" y="26" width="3" height="20" fill="#334155"/>
      </g>
      <!-- DC Power Barrel Jack -->
      <g transform="translate(-20, 310)">
        <rect width="80" height="70" rx="5" fill="#18181b" stroke="#09090b" stroke-width="2"/>
        <rect x="0" y="10" width="22" height="50" rx="2" fill="#27272a"/>
        <rect x="22" y="15" width="50" height="40" rx="3" fill="#18181b"/>
        <circle cx="45" cy="35" r="14" fill="#09090b" stroke="#3f3f46" stroke-width="2"/>
        <circle cx="45" cy="35" r="5" fill="#71717a"/>
      </g>
      <!-- Main Arduino Blue PCB with authentic geometry -->
      <path d="M 15 15 L 430 15 L 450 35 L 450 120 L 465 135 L 465 390 L 450 405 L 450 425 L 435 440 L 15 440 L 0 425 L 0 30 Z" fill="#1b5e91" stroke="#13476f" stroke-width="2.5"/>
      <!-- Mounting Holes -->
      <circle cx="85" cy="35" r="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="85" cy="420" r="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="445" cy="140" r="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="445" cy="370" r="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
      <!-- Reset Button -->
      <g transform="translate(15, 25)">
        <rect width="45" height="45" rx="4" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="22.5" cy="22.5" r="12" fill="#a85d32" stroke="#88421d" stroke-width="1.5"/>
      </g>
      <!-- ATmega16U2 USB Chip -->
      <rect x="100" y="150" width="36" height="36" rx="3" fill="#262626" stroke="#404040" stroke-width="1"/>
      <g transform="translate(85, 90)"><rect width="38" height="26" rx="2" fill="#18181b"/><circle cx="8" cy="7" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="19" cy="7" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="30" cy="7" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="8" cy="19" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="19" cy="19" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="30" cy="19" r="2.5" fill="#facc15" stroke="#ca8a04"/></g>
      <rect x="105" y="205" width="14" height="28" rx="7" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1"/>
      <!-- ATmega328P DIP-28 -->
      <g transform="translate(170, 240)">
        <rect width="210" height="52" rx="4" fill="#262626" stroke="#404040" stroke-width="1.5"/>
        <path d="M 0 20 A 6 6 0 0 1 0 32" fill="#171717"/>
        <rect x="12" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="26" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="40" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="54" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="68" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="82" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="96" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="110" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="124" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="138" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="152" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="166" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="180" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="194" y="-6" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="12" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="26" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="40" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="54" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="68" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="82" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="96" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="110" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="124" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="138" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="152" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="166" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="180" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/><rect x="194" y="52" width="6" height="6" fill="#e2e8f0" stroke="#94a3b8" stroke-width="0.5"/>
        <text x="105" y="32" fill="#737373" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle" letter-spacing="2">ATMEGA328P-PU</text>
      </g>
      <g transform="translate(425, 170)"><rect width="26" height="38" rx="2" fill="#18181b"/><circle cx="7" cy="8" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="7" cy="19" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="7" cy="30" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="19" cy="8" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="19" cy="19" r="2.5" fill="#facc15" stroke="#ca8a04"/><circle cx="19" cy="30" r="2.5" fill="#facc15" stroke="#ca8a04"/></g>
      <!-- Capacitors -->
      <g transform="translate(85, 345)"><circle cx="0" cy="0" r="18" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/><path d="M -18 0 A 18 18 0 0 0 0 18 L 0 0 Z" fill="#475569"/></g>
      <g transform="translate(125, 345)"><circle cx="0" cy="0" r="18" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/><path d="M -18 0 A 18 18 0 0 0 0 18 L 0 0 Z" fill="#475569"/></g>
      <!-- Silkscreen Graphics -->
      <g transform="translate(250, 140)">
        <ellipse cx="0" cy="0" rx="36" ry="24" fill="none" stroke="#ffffff" stroke-width="3.5"/>
        <text x="-15" y="7" fill="#ffffff" font-family="sans-serif" font-size="20" font-weight="900" text-anchor="middle">-</text>
        <text x="15" y="7" fill="#ffffff" font-family="sans-serif" font-size="20" font-weight="900" text-anchor="middle">+</text>
      </g>
      <text x="325" y="146" fill="#ffffff" font-family="sans-serif" font-size="24" font-weight="900">UNO</text>
      <text x="250" y="180" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">ARDUINO</text>
      <text x="250" y="225" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle">www.arduino.cc - made in Italy</text>
      <!-- TOP FEMALE PIN HEADERS -->
      <g transform="translate(105, 20)">
        <rect x="0" y="0" width="150" height="20" fill="#18181b" stroke="#27272a" stroke-width="1.5"/><rect x="6.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="7.5" y="6" width="6" height="8" fill="#000000"/><rect x="20.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="22.0" y="6" width="6" height="8" fill="#000000"/><rect x="35.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="36.5" y="6" width="6" height="8" fill="#000000"/><rect x="49.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="51.0" y="6" width="6" height="8" fill="#000000"/><rect x="64.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="65.5" y="6" width="6" height="8" fill="#000000"/><rect x="78.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="80.0" y="6" width="6" height="8" fill="#000000"/><rect x="93.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="94.5" y="6" width="6" height="8" fill="#000000"/><rect x="107.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="109.0" y="6" width="6" height="8" fill="#000000"/><rect x="122.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="123.5" y="6" width="6" height="8" fill="#000000"/><rect x="136.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="138.0" y="6" width="6" height="8" fill="#000000"/>
        <rect x="156" y="0" width="120" height="20" fill="#18181b" stroke="#27272a" stroke-width="1.5"/><rect x="162.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="163.5" y="6" width="6" height="8" fill="#000000"/><rect x="176.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="178.0" y="6" width="6" height="8" fill="#000000"/><rect x="191.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="192.5" y="6" width="6" height="8" fill="#000000"/><rect x="205.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="207.0" y="6" width="6" height="8" fill="#000000"/><rect x="220.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="221.5" y="6" width="6" height="8" fill="#000000"/><rect x="234.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="236.0" y="6" width="6" height="8" fill="#000000"/><rect x="249.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="250.5" y="6" width="6" height="8" fill="#000000"/><rect x="263.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="265.0" y="6" width="6" height="8" fill="#000000"/>
        <g transform="translate(0, 32)">
          <text x="11" y="0" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle" transform="rotate(-90 11 0)">SCL</text>
          <text x="25" y="0" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle" transform="rotate(-90 25 0)">SDA</text>
          <text x="40" y="0" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle" transform="rotate(-90 40 0)">AREF</text>
          <text x="54" y="0" fill="#38bdf8" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle" transform="rotate(-90 54 0)">GND</text>
          <text x="69" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 69 0)">13</text>
          <text x="83" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 83 0)">12</text>
          <text x="98" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 98 0)">~11</text>
          <text x="112" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 112 0)">~10</text>
          <text x="127" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 127 0)">~9</text>
          <text x="141" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 141 0)">8</text>
          <text x="167" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 167 0)">7</text>
          <text x="181" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 181 0)">~6</text>
          <text x="196" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 196 0)">~5</text>
          <text x="210" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 210 0)">4</text>
          <text x="225" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 225 0)">~3</text>
          <text x="239" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 239 0)">2</text>
          <text x="254" y="0" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle" transform="rotate(-90 254 0)">TX1</text>
          <text x="268" y="0" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle" transform="rotate(-90 268 0)">RX0</text>
          <text x="180" y="45" fill="#ffffff" font-family="sans-serif" font-size="9" font-weight="bold">DIGITAL (PWM~)</text>
        </g>
      </g>
      <!-- BOTTOM FEMALE PIN HEADERS -->
      <g transform="translate(150, 400)">
        <rect x="0" y="0" width="120" height="20" fill="#18181b" stroke="#27272a" stroke-width="1.5"/><rect x="6.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="7.5" y="6" width="6" height="8" fill="#000000"/><rect x="20.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="22.0" y="6" width="6" height="8" fill="#000000"/><rect x="35.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="36.5" y="6" width="6" height="8" fill="#000000"/><rect x="49.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="51.0" y="6" width="6" height="8" fill="#000000"/><rect x="64.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="65.5" y="6" width="6" height="8" fill="#000000"/><rect x="78.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="80.0" y="6" width="6" height="8" fill="#000000"/><rect x="93.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="94.5" y="6" width="6" height="8" fill="#000000"/><rect x="107.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="109.0" y="6" width="6" height="8" fill="#000000"/>
        <rect x="126" y="0" width="90" height="20" fill="#18181b" stroke="#27272a" stroke-width="1.5"/><rect x="132.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="133.5" y="6" width="6" height="8" fill="#000000"/><rect x="146.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="148.0" y="6" width="6" height="8" fill="#000000"/><rect x="161.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="162.5" y="6" width="6" height="8" fill="#000000"/><rect x="175.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="177.0" y="6" width="6" height="8" fill="#000000"/><rect x="190.0" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="191.5" y="6" width="6" height="8" fill="#000000"/><rect x="204.5" y="3" width="9" height="14" fill="#09090b" stroke="#3f3f46" stroke-width="0.5"/><rect x="206.0" y="6" width="6" height="8" fill="#000000"/>
        <g transform="translate(0, -10)">
          <text x="11" y="0" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle" transform="rotate(-90 11 0)">IOREF</text>
          <text x="25" y="0" fill="#ffffff" font-family="monospace" font-size="8" text-anchor="middle" transform="rotate(-90 25 0)">RESET</text>
          <text x="40" y="0" fill="#f59e0b" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle" transform="rotate(-90 40 0)">3.3V</text>
          <text x="54" y="0" fill="#ef4444" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle" transform="rotate(-90 54 0)">5V</text>
          <text x="69" y="0" fill="#38bdf8" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle" transform="rotate(-90 69 0)">GND</text>
          <text x="83" y="0" fill="#38bdf8" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle" transform="rotate(-90 83 0)">GND</text>
          <text x="98" y="0" fill="#ef4444" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle" transform="rotate(-90 98 0)">Vin</text>
          <text x="60" y="-35" fill="#ffffff" font-family="sans-serif" font-size="9" font-weight="bold" text-anchor="middle">POWER</text>
          <text x="137" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 137 0)">A0</text>
          <text x="151" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 151 0)">A1</text>
          <text x="166" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 166 0)">A2</text>
          <text x="180" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 180 0)">A3</text>
          <text x="195" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 195 0)">A4</text>
          <text x="209" y="0" fill="#ffffff" font-family="monospace" font-size="9" text-anchor="middle" transform="rotate(-90 209 0)">A5</text>
          <text x="175" y="-35" fill="#ffffff" font-family="sans-serif" font-size="9" font-weight="bold" text-anchor="middle">ANALOG IN</text>
        </g>
      </g>
    </g>
    
    <g id="breadboard-400">
      <defs>
        <filter id="bb-shadow" x="-5%" y="-5%" width="115%" height="115%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#000000" flood-opacity="0.12"/>
        </filter>
      </defs>
      <rect x="350" y="95" width="150" height="245" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2" filter="url(#bb-shadow)"/>
      <rect x="351" y="96" width="148" height="243" rx="5" fill="none" stroke="#ffffff" stroke-width="0.8"/>
      
      <!-- Power Rails -->
      <line x1="355" y1="113" x2="355" y2="322" stroke="#3b82f6" stroke-width="1.2" stroke-linecap="round"/>
      <text x="355" y="109" fill="#3b82f6" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">-</text>
      <text x="355" y="332" fill="#3b82f6" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">-</text>
      
      <line x1="369" y1="113" x2="369" y2="322" stroke="#ef4444" stroke-width="1.2" stroke-linecap="round"/>
      <text x="369" y="109" fill="#ef4444" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">+</text>
      <text x="369" y="332" fill="#ef4444" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">+</text>
      
      <rect x="419" y="113" width="11" height="209" rx="1.5" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.5"/>
      
      <line x1="481" y1="113" x2="481" y2="322" stroke="#ef4444" stroke-width="1.2" stroke-linecap="round"/>
      <text x="481" y="109" fill="#ef4444" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">+</text>
      <text x="481" y="332" fill="#ef4444" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">+</text>
      
      <line x1="495" y1="113" x2="495" y2="322" stroke="#3b82f6" stroke-width="1.2" stroke-linecap="round"/>
      <text x="495" y="109" fill="#3b82f6" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">-</text>
      <text x="495" y="332" fill="#3b82f6" font-family="sans-serif" font-size="8" font-weight="900" text-anchor="middle">-</text>
      
      <g font-family="monospace" font-size="5" fill="#94a3b8" text-anchor="middle">
        <text x="381.5" y="110">A</text>
        <text x="389" y="110">B</text>
        <text x="396.5" y="110">C</text>
        <text x="404" y="110">D</text>
        <text x="411.5" y="110">E</text>
        <text x="434" y="110">F</text>
        <text x="441.5" y="110">G</text>
        <text x="449" y="110">H</text>
        <text x="456.5" y="110">I</text>
        <text x="464" y="110">J</text>
      </g>
      
      <text x="372" y="122.5" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">1</text><text x="478" y="122.5" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">1</text><rect x="357" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="118.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="357" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="125.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="357" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="132.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="357" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="138.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><text x="372" y="149.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">5</text><text x="478" y="149.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">5</text><rect x="357" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="145.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="357" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="152.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="357" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="159.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="357" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="166.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="357" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="172.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><text x="372" y="183.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">10</text><text x="478" y="183.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">10</text><rect x="357" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="179.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="357" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="186.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="357" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="193.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="357" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="200.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="357" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="206.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><text x="372" y="217.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">15</text><text x="478" y="217.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">15</text><rect x="357" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="213.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="357" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="220.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="357" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="227.3" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="357" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="234.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="357" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="240.89999999999998" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><text x="372" y="251.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">20</text><text x="478" y="251.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">20</text><rect x="357" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="247.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="357" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="254.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="357" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="261.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="357" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="268.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="357" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="274.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><text x="372" y="285.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">25</text><text x="478" y="285.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">25</text><rect x="357" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="281.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="357" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="288.5" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="357" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="295.29999999999995" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="357" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="302.1" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="357" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="308.9" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><text x="372" y="319.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">30</text><text x="478" y="319.7" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">30</text><rect x="357" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="364" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="380.0" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="387.5" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="395.0" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="402.5" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="410.0" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="432.5" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="440.0" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="447.5" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="455.0" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="462.5" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="483" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/><rect x="490" y="315.7" width="3" height="3" rx="0.5" fill="#18181b" stroke="#64748b" stroke-width="0.3"/>
    </g>
    
    <g transform="translate(350, 410) scale(0.7)">
      <rect width="180" height="110" rx="8" fill="#18181b" stroke="#3f3f46" stroke-width="2"/>
      <text x="90" y="18" fill="#cbd5e1" font-family="monospace" font-size="9" font-weight="bold" text-anchor="middle">2x 18650 LI-ION TRAY (7.4V)</text>
      <g transform="translate(18, 25)">
        <rect width="65" height="75" rx="5" fill="#0284c7" stroke="#38bdf8" stroke-width="1.5"/>
        <rect x="22" y="-4" width="20" height="5" rx="2" fill="#e2e8f0"/>
        <text x="32" y="42" fill="#ffffff" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle">3.7V</text>
      </g>
      <g transform="translate(97, 25)">
        <rect width="65" height="75" rx="5" fill="#0284c7" stroke="#38bdf8" stroke-width="1.5"/>
        <rect x="22" y="-4" width="20" height="5" rx="2" fill="#e2e8f0"/>
        <text x="32" y="42" fill="#ffffff" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle">3.7V</text>
      </g>
      <g transform="translate(180, 55)">
        <path d="M 0 -15 L 30 -15" stroke="#ef4444" stroke-width="4" fill="none"/>
        <circle cx="30" cy="-15" r="4" fill="#ef4444"/>
        <text x="40" y="-12" fill="#ef4444" font-family="monospace" font-size="9" font-weight="bold">(+) 7.4V</text>
        <path d="M 0 15 L 30 15" stroke="#0f172a" stroke-width="4" fill="none"/>
        <circle cx="30" cy="15" r="4" fill="#64748b"/>
        <text x="40" y="18" fill="#94a3b8" font-family="monospace" font-size="9" font-weight="bold">(-) GND</text>
      </g>
    </g>
    
    <g transform="translate(550, 130) scale(0.85)">
      <rect width="220" height="180" rx="8" fill="#1e3a8a" stroke="#1d4ed8" stroke-width="2"/>
      <!-- Green Screw Terminal for External Power -->
      <g transform="translate(15, 15)">
        <rect width="55" height="32" rx="3" fill="#15803d" stroke="#166534"/>
        <circle cx="15" cy="16" r="6" fill="#1e293b" stroke="#86efac"/><circle cx="40" cy="16" r="6" fill="#1e293b" stroke="#fca5a5"/>
        <text x="15" y="30" fill="#86efac" font-family="monospace" font-size="6">GND</text><text x="40" y="30" fill="#fca5a5" font-family="monospace" font-size="6">V+</text>
      </g>
      <!-- Big Radial Capacitor -->
      <circle cx="95" cy="30" r="14" fill="#18181b" stroke="#cbd5e1" stroke-width="2"/>
      <path d="M 95 16 A 14 14 0 0 1 109 30" stroke="#e2e8f0" stroke-width="3" fill="none"/>
      <!-- I2C Header -->
      <g transform="translate(135, 15)">
        <rect width="70" height="16" rx="2" fill="#09090b"/>
        <text x="35" y="11" fill="#bae6fd" font-family="monospace" font-size="6" text-anchor="middle">VCC GND SCL SDA</text>
      </g>
      
      <g transform="translate(15, 65)">
        <rect width="20" height="35" rx="2" fill="#09090b"/>
        <circle cx="10" cy="8" r="3" fill="#facc15"/><circle cx="10" cy="17" r="3" fill="#ef4444"/><circle cx="10" cy="26" r="3" fill="#18181b"/>
        <text x="10" y="42" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">CH0</text>
      </g>
    
      <g transform="translate(39, 65)">
        <rect width="20" height="35" rx="2" fill="#09090b"/>
        <circle cx="10" cy="8" r="3" fill="#facc15"/><circle cx="10" cy="17" r="3" fill="#ef4444"/><circle cx="10" cy="26" r="3" fill="#18181b"/>
        <text x="10" y="42" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">CH1</text>
      </g>
    
      <g transform="translate(63, 65)">
        <rect width="20" height="35" rx="2" fill="#09090b"/>
        <circle cx="10" cy="8" r="3" fill="#facc15"/><circle cx="10" cy="17" r="3" fill="#ef4444"/><circle cx="10" cy="26" r="3" fill="#18181b"/>
        <text x="10" y="42" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">CH2</text>
      </g>
    
      <g transform="translate(87, 65)">
        <rect width="20" height="35" rx="2" fill="#09090b"/>
        <circle cx="10" cy="8" r="3" fill="#facc15"/><circle cx="10" cy="17" r="3" fill="#ef4444"/><circle cx="10" cy="26" r="3" fill="#18181b"/>
        <text x="10" y="42" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">CH3</text>
      </g>
    
      <g transform="translate(111, 65)">
        <rect width="20" height="35" rx="2" fill="#09090b"/>
        <circle cx="10" cy="8" r="3" fill="#facc15"/><circle cx="10" cy="17" r="3" fill="#ef4444"/><circle cx="10" cy="26" r="3" fill="#18181b"/>
        <text x="10" y="42" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">CH4</text>
      </g>
    
      <g transform="translate(135, 65)">
        <rect width="20" height="35" rx="2" fill="#09090b"/>
        <circle cx="10" cy="8" r="3" fill="#facc15"/><circle cx="10" cy="17" r="3" fill="#ef4444"/><circle cx="10" cy="26" r="3" fill="#18181b"/>
        <text x="10" y="42" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">CH5</text>
      </g>
    
      <g transform="translate(159, 65)">
        <rect width="20" height="35" rx="2" fill="#09090b"/>
        <circle cx="10" cy="8" r="3" fill="#facc15"/><circle cx="10" cy="17" r="3" fill="#ef4444"/><circle cx="10" cy="26" r="3" fill="#18181b"/>
        <text x="10" y="42" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">CH6</text>
      </g>
    
      <g transform="translate(183, 65)">
        <rect width="20" height="35" rx="2" fill="#09090b"/>
        <circle cx="10" cy="8" r="3" fill="#facc15"/><circle cx="10" cy="17" r="3" fill="#ef4444"/><circle cx="10" cy="26" r="3" fill="#18181b"/>
        <text x="10" y="42" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">CH7</text>
      </g>
    
      <g transform="translate(15, 110)">
        <rect width="20" height="35" rx="2" fill="#09090b"/>
        <circle cx="10" cy="8" r="3" fill="#facc15"/><circle cx="10" cy="17" r="3" fill="#ef4444"/><circle cx="10" cy="26" r="3" fill="#18181b"/>
        <text x="10" y="42" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">CH8</text>
      </g>
    
      <g transform="translate(39, 110)">
        <rect width="20" height="35" rx="2" fill="#09090b"/>
        <circle cx="10" cy="8" r="3" fill="#facc15"/><circle cx="10" cy="17" r="3" fill="#ef4444"/><circle cx="10" cy="26" r="3" fill="#18181b"/>
        <text x="10" y="42" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">CH9</text>
      </g>
    
      <g transform="translate(63, 110)">
        <rect width="20" height="35" rx="2" fill="#09090b"/>
        <circle cx="10" cy="8" r="3" fill="#facc15"/><circle cx="10" cy="17" r="3" fill="#ef4444"/><circle cx="10" cy="26" r="3" fill="#18181b"/>
        <text x="10" y="42" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">CH10</text>
      </g>
    
      <g transform="translate(87, 110)">
        <rect width="20" height="35" rx="2" fill="#09090b"/>
        <circle cx="10" cy="8" r="3" fill="#facc15"/><circle cx="10" cy="17" r="3" fill="#ef4444"/><circle cx="10" cy="26" r="3" fill="#18181b"/>
        <text x="10" y="42" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">CH11</text>
      </g>
    
      <g transform="translate(111, 110)">
        <rect width="20" height="35" rx="2" fill="#09090b"/>
        <circle cx="10" cy="8" r="3" fill="#facc15"/><circle cx="10" cy="17" r="3" fill="#ef4444"/><circle cx="10" cy="26" r="3" fill="#18181b"/>
        <text x="10" y="42" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">CH12</text>
      </g>
    
      <g transform="translate(135, 110)">
        <rect width="20" height="35" rx="2" fill="#09090b"/>
        <circle cx="10" cy="8" r="3" fill="#facc15"/><circle cx="10" cy="17" r="3" fill="#ef4444"/><circle cx="10" cy="26" r="3" fill="#18181b"/>
        <text x="10" y="42" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">CH13</text>
      </g>
    
      <g transform="translate(159, 110)">
        <rect width="20" height="35" rx="2" fill="#09090b"/>
        <circle cx="10" cy="8" r="3" fill="#facc15"/><circle cx="10" cy="17" r="3" fill="#ef4444"/><circle cx="10" cy="26" r="3" fill="#18181b"/>
        <text x="10" y="42" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">CH14</text>
      </g>
    
      <g transform="translate(183, 110)">
        <rect width="20" height="35" rx="2" fill="#09090b"/>
        <circle cx="10" cy="8" r="3" fill="#facc15"/><circle cx="10" cy="17" r="3" fill="#ef4444"/><circle cx="10" cy="26" r="3" fill="#18181b"/>
        <text x="10" y="42" fill="#94a3b8" font-family="monospace" font-size="5" text-anchor="middle">CH15</text>
      </g>
    
      <text x="110" y="172" fill="#ffffff" font-family="monospace" font-size="8" font-weight="bold" text-anchor="middle">PCA9685 16-CHANNEL SERVO SHIELD</text>
    </g>
    
    <g transform="translate(810, 40) scale(0.6)">
      <!-- Translucent Blue Casing -->
      <rect width="100" height="135" rx="6" fill="#0284c7" stroke="#0369a1" stroke-width="2"/>
      <rect x="-12" y="50" width="12" height="35" rx="2" fill="#0284c7" stroke="#0369a1"/><circle cx="-6" cy="67" r="3" fill="#0f172a"/>
      <rect x="100" y="50" width="12" height="35" rx="2" fill="#0284c7" stroke="#0369a1"/><circle cx="106" cy="67" r="3" fill="#0f172a"/>
      <!-- White Horn -->
      <circle cx="35" cy="35" r="22" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <circle cx="35" cy="35" r="6" fill="#64748b"/>
      <rect x="31" y="5" width="8" height="60" rx="3" fill="#f8fafc" stroke="#e2e8f0"/>
      <rect x="5" y="31" width="60" height="8" rx="3" fill="#f8fafc" stroke="#e2e8f0"/>
      <!-- Label -->
      <rect x="15" y="85" width="70" height="25" rx="3" fill="#0f172a"/>
      <text x="50" y="98" fill="#38bdf8" font-family="sans-serif" font-size="9" font-weight="900" text-anchor="middle">Tower Pro</text>
      <text x="50" y="106" fill="#fde68a" font-family="monospace" font-size="7" font-weight="bold" text-anchor="middle">SG90 9g</text>
      <!-- 3 Ribbon wires -->
      <g transform="translate(40, 135)">
        <rect x="0" y="0" width="6" height="25" fill="#78350f"/><text x="3" y="34" fill="#b45309" font-family="monospace" font-size="6" text-anchor="middle">GND</text>
        <rect x="7" y="0" width="6" height="25" fill="#ef4444"/><text x="10" y="34" fill="#ef4444" font-family="monospace" font-size="6" text-anchor="middle">5V</text>
        <rect x="14" y="0" width="6" height="25" fill="#f59e0b"/><text x="17" y="34" fill="#f59e0b" font-family="monospace" font-size="6" text-anchor="middle">SIG</text>
      </g>
    </g>
    
    <g transform="translate(810, 160) scale(0.6)">
      <!-- Translucent Blue Casing -->
      <rect width="100" height="135" rx="6" fill="#0284c7" stroke="#0369a1" stroke-width="2"/>
      <rect x="-12" y="50" width="12" height="35" rx="2" fill="#0284c7" stroke="#0369a1"/><circle cx="-6" cy="67" r="3" fill="#0f172a"/>
      <rect x="100" y="50" width="12" height="35" rx="2" fill="#0284c7" stroke="#0369a1"/><circle cx="106" cy="67" r="3" fill="#0f172a"/>
      <!-- White Horn -->
      <circle cx="35" cy="35" r="22" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <circle cx="35" cy="35" r="6" fill="#64748b"/>
      <rect x="31" y="5" width="8" height="60" rx="3" fill="#f8fafc" stroke="#e2e8f0"/>
      <rect x="5" y="31" width="60" height="8" rx="3" fill="#f8fafc" stroke="#e2e8f0"/>
      <!-- Label -->
      <rect x="15" y="85" width="70" height="25" rx="3" fill="#0f172a"/>
      <text x="50" y="98" fill="#38bdf8" font-family="sans-serif" font-size="9" font-weight="900" text-anchor="middle">Tower Pro</text>
      <text x="50" y="106" fill="#fde68a" font-family="monospace" font-size="7" font-weight="bold" text-anchor="middle">SG90 9g</text>
      <!-- 3 Ribbon wires -->
      <g transform="translate(40, 135)">
        <rect x="0" y="0" width="6" height="25" fill="#78350f"/><text x="3" y="34" fill="#b45309" font-family="monospace" font-size="6" text-anchor="middle">GND</text>
        <rect x="7" y="0" width="6" height="25" fill="#ef4444"/><text x="10" y="34" fill="#ef4444" font-family="monospace" font-size="6" text-anchor="middle">5V</text>
        <rect x="14" y="0" width="6" height="25" fill="#f59e0b"/><text x="17" y="34" fill="#f59e0b" font-family="monospace" font-size="6" text-anchor="middle">SIG</text>
      </g>
    </g>
    
    <g transform="translate(810, 280) scale(0.6)">
      <!-- Translucent Blue Casing -->
      <rect width="100" height="135" rx="6" fill="#0284c7" stroke="#0369a1" stroke-width="2"/>
      <rect x="-12" y="50" width="12" height="35" rx="2" fill="#0284c7" stroke="#0369a1"/><circle cx="-6" cy="67" r="3" fill="#0f172a"/>
      <rect x="100" y="50" width="12" height="35" rx="2" fill="#0284c7" stroke="#0369a1"/><circle cx="106" cy="67" r="3" fill="#0f172a"/>
      <!-- White Horn -->
      <circle cx="35" cy="35" r="22" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <circle cx="35" cy="35" r="6" fill="#64748b"/>
      <rect x="31" y="5" width="8" height="60" rx="3" fill="#f8fafc" stroke="#e2e8f0"/>
      <rect x="5" y="31" width="60" height="8" rx="3" fill="#f8fafc" stroke="#e2e8f0"/>
      <!-- Label -->
      <rect x="15" y="85" width="70" height="25" rx="3" fill="#0f172a"/>
      <text x="50" y="98" fill="#38bdf8" font-family="sans-serif" font-size="9" font-weight="900" text-anchor="middle">Tower Pro</text>
      <text x="50" y="106" fill="#fde68a" font-family="monospace" font-size="7" font-weight="bold" text-anchor="middle">SG90 9g</text>
      <!-- 3 Ribbon wires -->
      <g transform="translate(40, 135)">
        <rect x="0" y="0" width="6" height="25" fill="#78350f"/><text x="3" y="34" fill="#b45309" font-family="monospace" font-size="6" text-anchor="middle">GND</text>
        <rect x="7" y="0" width="6" height="25" fill="#ef4444"/><text x="10" y="34" fill="#ef4444" font-family="monospace" font-size="6" text-anchor="middle">5V</text>
        <rect x="14" y="0" width="6" height="25" fill="#f59e0b"/><text x="17" y="34" fill="#f59e0b" font-family="monospace" font-size="6" text-anchor="middle">SIG</text>
      </g>
    </g>
    
    <g transform="translate(810, 400) scale(0.6)">
      <!-- Translucent Blue Casing -->
      <rect width="100" height="135" rx="6" fill="#0284c7" stroke="#0369a1" stroke-width="2"/>
      <rect x="-12" y="50" width="12" height="35" rx="2" fill="#0284c7" stroke="#0369a1"/><circle cx="-6" cy="67" r="3" fill="#0f172a"/>
      <rect x="100" y="50" width="12" height="35" rx="2" fill="#0284c7" stroke="#0369a1"/><circle cx="106" cy="67" r="3" fill="#0f172a"/>
      <!-- White Horn -->
      <circle cx="35" cy="35" r="22" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <circle cx="35" cy="35" r="6" fill="#64748b"/>
      <rect x="31" y="5" width="8" height="60" rx="3" fill="#f8fafc" stroke="#e2e8f0"/>
      <rect x="5" y="31" width="60" height="8" rx="3" fill="#f8fafc" stroke="#e2e8f0"/>
      <!-- Label -->
      <rect x="15" y="85" width="70" height="25" rx="3" fill="#0f172a"/>
      <text x="50" y="98" fill="#38bdf8" font-family="sans-serif" font-size="9" font-weight="900" text-anchor="middle">Tower Pro</text>
      <text x="50" y="106" fill="#fde68a" font-family="monospace" font-size="7" font-weight="bold" text-anchor="middle">SG90 9g</text>
      <!-- 3 Ribbon wires -->
      <g transform="translate(40, 135)">
        <rect x="0" y="0" width="6" height="25" fill="#78350f"/><text x="3" y="34" fill="#b45309" font-family="monospace" font-size="6" text-anchor="middle">GND</text>
        <rect x="7" y="0" width="6" height="25" fill="#ef4444"/><text x="10" y="34" fill="#ef4444" font-family="monospace" font-size="6" text-anchor="middle">5V</text>
        <rect x="14" y="0" width="6" height="25" fill="#f59e0b"/><text x="17" y="34" fill="#f59e0b" font-family="monospace" font-size="6" text-anchor="middle">SIG</text>
      </g>
    </g>
    
    <g class="circuit-interactive-wire" data-wire="w-pca-sda" style="cursor:pointer;">
      <path d="M 263 365 L 263 493 Q 263 500 270 500 L 683 500 Q 690 500 690 493 L 690 143" fill="none" stroke="#0284c7" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 263 365 L 263 493 Q 263 500 270 500 L 683 500 Q 690 500 690 493 L 690 143" fill="none" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="263" cy="365" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="263" cy="365" r="1.6" fill="#0284c7"/>
      <circle cx="690" cy="143" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="690" cy="143" r="1.6" fill="#0284c7"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-pca-scl" style="cursor:pointer;">
      <path d="M 271 365 L 271 483 Q 271 490 278 490 L 673 490 Q 680 490 680 483 L 680 143" fill="none" stroke="#0284c7" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 271 365 L 271 483 Q 271 490 278 490 L 673 490 Q 680 490 680 483 L 680 143" fill="none" stroke="#0284c7" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="271" cy="365" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="271" cy="365" r="1.6" fill="#0284c7"/>
      <circle cx="680" cy="143" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="680" cy="143" r="1.6" fill="#0284c7"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-pca-vcc" style="cursor:pointer;">
      <path d="M 184 365 L 184 513 Q 184 520 191 520 L 663 520 Q 670 520 670 513 L 670 143" fill="none" stroke="#ef4444" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 184 365 L 184 513 Q 184 520 191 520 L 663 520 Q 670 520 670 513 L 670 143" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="184" cy="365" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="184" cy="365" r="1.6" fill="#ef4444"/>
      <circle cx="670" cy="143" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="670" cy="143" r="1.6" fill="#ef4444"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-pca-gnd" style="cursor:pointer;">
      <path d="M 192 365 L 192 503 Q 192 510 199 510 L 653 510 Q 660 510 660 503 L 660 143" fill="none" stroke="#06b6d4" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 192 365 L 192 503 Q 192 510 199 510 L 653 510 Q 660 510 660 503 L 660 143" fill="none" stroke="#06b6d4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="192" cy="365" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="192" cy="365" r="1.6" fill="#06b6d4"/>
      <circle cx="660" cy="143" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="660" cy="143" r="1.6" fill="#06b6d4"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-ext-v" style="cursor:pointer;">
      <path d="M 490 435 L 590 435 Q 597 435 597 428 L 597 143" fill="none" stroke="#ef4444" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 490 435 L 590 435 Q 597 435 597 428 L 597 143" fill="none" stroke="#ef4444" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="490" cy="435" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="490" cy="435" r="1.6" fill="#ef4444"/>
      <circle cx="597" cy="143" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="597" cy="143" r="1.6" fill="#ef4444"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-ext-g" style="cursor:pointer;">
      <path d="M 490 455 L 569 455 Q 576 455 576 448 L 576 143" fill="none" stroke="#0f172a" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 490 455 L 569 455 Q 576 455 576 448 L 576 143" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="490" cy="455" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="490" cy="455" r="1.6" fill="#0f172a"/>
      <circle cx="576" cy="143" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="576" cy="143" r="1.6" fill="#0f172a"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-com-gnd" style="cursor:pointer;">
      <path d="M 200 365 L 200 458 Q 200 465 207 465 L 475.0 465.0 Q 480 465 480.0 460.0 L 480 455" fill="none" stroke="#0891b2" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 200 365 L 200 458 Q 200 465 207 465 L 475.0 465.0 Q 480 465 480.0 460.0 L 480 455" fill="none" stroke="#0891b2" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="200" cy="365" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="200" cy="365" r="1.6" fill="#0891b2"/>
      <circle cx="480" cy="455" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="480" cy="455" r="1.6" fill="#0891b2"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-ch0-base" style="cursor:pointer;">
      <path d="M 565 185 L 565 67 Q 565 60 572 60 L 810 60" fill="none" stroke="#f59e0b" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 565 185 L 565 67 Q 565 60 572 60 L 810 60" fill="none" stroke="#f59e0b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="565" cy="185" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="565" cy="185" r="1.6" fill="#f59e0b"/>
      <circle cx="810" cy="60" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="810" cy="60" r="1.6" fill="#f59e0b"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-ch1-shoulder" style="cursor:pointer;">
      <path d="M 585 185 L 585.0 182.5 Q 585 180 587.5 180.0 L 810 180" fill="none" stroke="#f59e0b" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 585 185 L 585.0 182.5 Q 585 180 587.5 180.0 L 810 180" fill="none" stroke="#f59e0b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="585" cy="185" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="585" cy="185" r="1.6" fill="#f59e0b"/>
      <circle cx="810" cy="180" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="810" cy="180" r="1.6" fill="#f59e0b"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-ch2-elbow" style="cursor:pointer;">
      <path d="M 605 185 L 605 293 Q 605 300 612 300 L 810 300" fill="none" stroke="#f59e0b" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 605 185 L 605 293 Q 605 300 612 300 L 810 300" fill="none" stroke="#f59e0b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="605" cy="185" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="605" cy="185" r="1.6" fill="#f59e0b"/>
      <circle cx="810" cy="300" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="810" cy="300" r="1.6" fill="#f59e0b"/>
    </g>
    <g class="circuit-interactive-wire" data-wire="w-ch3-gripper" style="cursor:pointer;">
      <path d="M 625 185 L 625 413 Q 625 420 632 420 L 810 420" fill="none" stroke="#f59e0b" stroke-width="6.6" stroke-opacity="0.25" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M 625 185 L 625 413 Q 625 420 632 420 L 810 420" fill="none" stroke="#f59e0b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="625" cy="185" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="625" cy="185" r="1.6" fill="#f59e0b"/>
      <circle cx="810" cy="420" r="3.2" fill="#18181b" stroke="#52525b" stroke-width="0.8"/>
      <circle cx="810" cy="420" r="1.6" fill="#f59e0b"/>
    </g>
</svg>`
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
    const container = document.getElementById('circuit-svg-container');
    if (!container) return;
    const paths = container.querySelectorAll('.circuit-interactive-wire');
    paths.forEach(g => {
      const corePath = g.querySelectorAll('path')[1] || g.querySelector('path');
      const glowPath = g.querySelectorAll('path')[0];
      if (!wireId) {
        g.style.opacity = '1';
        g.style.filter = 'none';
        g.classList.remove('is-wire-active');
        if (corePath) corePath.style.strokeWidth = '2.6px';
        if (glowPath) {
          glowPath.style.strokeWidth = '6.6px';
          glowPath.style.strokeOpacity = '0.25';
        }
      } else if (g.dataset.wire === wireId) {
        g.style.opacity = '1';
        g.style.filter = 'drop-shadow(0 0 12px #38bdf8) drop-shadow(0 0 24px #38bdf8)';
        g.classList.add('is-wire-active');
        if (corePath) corePath.style.strokeWidth = '4.6px';
        if (glowPath) {
          glowPath.style.strokeWidth = '16px';
          glowPath.style.strokeOpacity = '0.75';
        }
        if (g.parentNode) g.parentNode.appendChild(g); // bring to front
      } else {
        g.style.opacity = '0.15';
        g.style.filter = 'none';
        g.classList.remove('is-wire-active');
        if (corePath) corePath.style.strokeWidth = '2.6px';
        if (glowPath) {
          glowPath.style.strokeWidth = '6.6px';
          glowPath.style.strokeOpacity = '0.25';
        }
      }
    });
  }

  renderDiagram(type) {
    const container = document.getElementById('circuit-svg-container');
    if (!container) return;
    const data = CIRCUITS_DATA[type];
    if (data && data.svg) {
      container.innerHTML = data.svg;

      // Two-way interactive: clicking or hovering wire directly on the canvas
      container.querySelectorAll('.circuit-interactive-wire').forEach(wireG => {
        wireG.style.cursor = 'pointer';
        wireG.addEventListener('click', (e) => {
          e.stopPropagation();
          const wid = wireG.dataset.wire;
          const target = (this.activeWireId === wid) ? null : wid;
          this.activeWireId = target;
          this.highlightWire(target);
          document.querySelectorAll('.circuit-wire-item').forEach(card => {
            const isMatch = card.dataset.wire === target;
            card.classList.toggle('ring-2', isMatch);
            card.classList.toggle('ring-cyan-400', isMatch);
            card.classList.toggle('bg-cyan-950/40', isMatch);
            if (isMatch) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          });
        });

        wireG.addEventListener('mouseenter', () => {
          if (this.activeWireId) return;
          const wid = wireG.dataset.wire;
          this.highlightWire(wid);
          document.querySelectorAll('.circuit-wire-item').forEach(card => {
            card.classList.toggle('ring-1', card.dataset.wire === wid);
            card.classList.toggle('ring-cyan-400', card.dataset.wire === wid);
          });
        });

        wireG.addEventListener('mouseleave', () => {
          if (this.activeWireId) return;
          this.highlightWire(null);
          document.querySelectorAll('.circuit-wire-item').forEach(card => {
            card.classList.remove('ring-1', 'ring-cyan-400');
          });
        });
      });

      // Background click resets
      container.addEventListener('click', (e) => {
        if (!e.target.closest('.circuit-interactive-wire')) {
          this.activeWireId = null;
          this.highlightWire(null);
          document.querySelectorAll('.circuit-wire-item').forEach(card => {
            card.classList.remove('ring-2', 'ring-1', 'ring-cyan-400', 'bg-cyan-950/40');
          });
        }
      });
    }
  }
}

window.CircuitViewer = CircuitViewer;

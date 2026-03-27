// ─────────────────────────────────────────
// IT OFFICE DATA
// ─────────────────────────────────────────
export const itOfficeData = {
  rooms: [
    {
      id: "r1",
      name: "Server Room",
      kw: 18.4,
      temp: 24.2,
      co2: 520,
      humidity: 45,
      status: "critical",
    },
    {
      id: "r2",
      name: "Developer Workspace",
      kw: 6.1,
      temp: 21.8,
      co2: 780,
      humidity: 52,
      status: "good",
    },
    {
      id: "r3",
      name: "Meeting Room",
      kw: 2.3,
      temp: 22.0,
      co2: 1020,
      humidity: 55,
      status: "warning",
    },
    {
      id: "r4",
      name: "Testing Lab",
      kw: 8.7,
      temp: 23.1,
      co2: 650,
      humidity: 48,
      status: "good",
    },
    {
      id: "r5",
      name: "Network Control Room",
      kw: 11.2,
      temp: 25.0,
      co2: 490,
      humidity: 42,
      status: "warning",
    },
  ],
  kpis: {
    totalKwh: 2841,
    avgCo2: 692,
    activeDevices: "38/40",
    monthlySavings: 380,
  },
  weeklyEnergy: [
    { day: "Mon", kwh: 420 },
    { day: "Tue", kwh: 395 },
    { day: "Wed", kwh: 460 },
    { day: "Thu", kwh: 410 },
    { day: "Fri", kwh: 380 },
    { day: "Sat", kwh: 210 },
    { day: "Sun", kwh: 180 },
  ],
  devices: [
    { id: "d1", name: "Server Room AC", room: "Server Room", type: "ac", on: true },
    { id: "d2", name: "Dev Floor Lights", room: "Developer Workspace", type: "light", on: true },
    { id: "d3", name: "Dev Floor AC", room: "Developer Workspace", type: "ac", on: true },
    { id: "d4", name: "Meeting Room Lights", room: "Meeting Room", type: "light", on: false },
    { id: "d5", name: "Meeting Room AC", room: "Meeting Room", type: "ac", on: false },
    { id: "d6", name: "Testing Lab Lights", room: "Testing Lab", type: "light", on: true },
    { id: "d7", name: "Network Room AC", room: "Network Control Room", type: "ac", on: true },
  ],
  alerts: [
    { id: "a1", level: "danger", message: "Server Room temp reached 25°C — threshold exceeded", time: "12 min ago", room: "Server Room" },
    { id: "a2", level: "warning", message: "Meeting Room CO₂ above 1000 ppm — ventilate recommended", time: "1h ago", room: "Meeting Room" },
    { id: "a3", level: "warning", message: "Network Control Room power draw 18% above baseline", time: "2h ago", room: "Network Control Room" },
    { id: "a4", level: "info", message: "Developer Workspace air quality normalized", time: "3h ago", room: "Developer Workspace" },
    { id: "a5", level: "info", message: "Weekly energy report is ready for download", time: "Yesterday", room: "System" },
  ],
};

// ─────────────────────────────────────────
// MANUFACTURING DATA
// ─────────────────────────────────────────
export const manufacturingData = {
  machines: [
    { id: "m1", name: "Assembly Line A", kw: 42.5, status: "running", efficiency: 88 },
    { id: "m2", name: "Assembly Line B", kw: 38.1, status: "running", efficiency: 91 },
    { id: "m3", name: "Compressor Unit 1", kw: 15.6, status: "running", efficiency: 74 },
    { id: "m4", name: "Compressor Unit 2", kw: 14.2, status: "standby", efficiency: 0 },
    { id: "m5", name: "CNC Milling Block", kw: 22.8, status: "running", efficiency: 95 },
    { id: "m6", name: "Packaging Station", kw: 8.4, status: "offline", efficiency: 0 },
  ],
  kpis: {
    totalKwh: 12480,
    co2Emissions: 4.8,
    emissionStatus: "warning",
    activeLines: "4/6",
    dailySavings: 620,
  },
  weeklyEnergy: [
    { day: "Mon", kwh: 1840 },
    { day: "Tue", kwh: 1920 },
    { day: "Wed", kwh: 1750 },
    { day: "Thu", kwh: 2010 },
    { day: "Fri", kwh: 1880 },
    { day: "Sat", kwh: 820 },
    { day: "Sun", kwh: 260 },
  ],
  environment: {
    co2: 980,
    pm25: 28,
    humidity: 62,
    temperature: 28.4,
    noiseDb: 74,
  },
  alerts: [
    { id: "a1", level: "danger", message: "PM2.5 levels elevated in Zone B — check filtration system", time: "8 min ago", zone: "Zone B" },
    { id: "a2", level: "warning", message: "Compressor Unit 1 efficiency dropped below 80%", time: "45 min ago", zone: "Compressor Bay" },
    { id: "a3", level: "warning", message: "Assembly Line A drawing 12% above scheduled load", time: "2h ago", zone: "Assembly Floor" },
    { id: "a4", level: "info", message: "Packaging Station maintenance mode activated", time: "3h ago", zone: "Packaging" },
    { id: "a5", level: "info", message: "CO₂ emissions within daily target for this shift", time: "4h ago", zone: "System" },
  ],
};

// ─────────────────────────────────────────
// HOME DATA
// ─────────────────────────────────────────
export const homeData = {
  rooms: [
    { id: "r1", name: "Living Room", kw: 1.2, temp: 21.5, co2: 520, humidity: 50 },
    { id: "r2", name: "Kitchen", kw: 2.8, temp: 23.1, co2: 640, humidity: 58 },
    { id: "r3", name: "Bedroom", kw: 0.4, temp: 20.2, co2: 490, humidity: 48 },
    { id: "r4", name: "Home Office", kw: 1.8, temp: 22.0, co2: 710, humidity: 52 },
    { id: "r5", name: "Garage", kw: 0.6, temp: 16.4, co2: 420, humidity: 44 },
  ],
  kpis: {
    todayKwh: 18.4,
    monthlyBill: 142,
    avgTemp: 21.2,
    avgCo2: 556,
  },
  weeklyEnergy: [
    { day: "Mon", kwh: 22 },
    { day: "Tue", kwh: 19 },
    { day: "Wed", kwh: 24 },
    { day: "Thu", kwh: 18 },
    { day: "Fri", kwh: 21 },
    { day: "Sat", kwh: 28 },
    { day: "Sun", kwh: 26 },
  ],
  devices: [
    { id: "d1", name: "Living Room Lights", room: "Living Room", type: "light", on: true },
    { id: "d2", name: "Living Room AC", room: "Living Room", type: "ac", on: false },
    { id: "d3", name: "Kitchen Lights", room: "Kitchen", type: "light", on: true },
    { id: "d4", name: "Water Heater", room: "Kitchen", type: "heater", on: true },
    { id: "d5", name: "Bedroom Lights", room: "Bedroom", type: "light", on: false },
    { id: "d6", name: "Bedroom AC", room: "Bedroom", type: "ac", on: true },
    { id: "d7", name: "Home Office Lights", room: "Home Office", type: "light", on: true },
    { id: "d8", name: "Garage Door", room: "Garage", type: "door", on: false },
  ],
  alerts: [
    { id: "a1", level: "warning", message: "Kitchen energy usage unusually high — oven may be on", time: "20 min ago", room: "Kitchen" },
    { id: "a2", level: "info", message: "Home Office CO₂ rising — consider opening a window", time: "1h ago", room: "Home Office" },
    { id: "a3", level: "info", message: "Water heater scheduled to turn off at 10 PM", time: "2h ago", room: "Kitchen" },
  ],
};

// ─────────────────────────────────────────
// ADMIN DATA
// ─────────────────────────────────────────
export const adminData = {
  platformKpis: {
    totalClients: 142,
    totalBuildings: 318,
    totalDevices: 5840,
    activeAlerts: 12,
    uptime: "99.8%",
    dataPointsToday: "1.2M",
  },
  clientList: [
    { id: "c1", name: "NexaTech Ltd", type: "IT Office", buildings: 2, devices: 80, status: "active", plan: "Growth" },
    { id: "c2", name: "Apex Manufacturing Co.", type: "Manufacturing", buildings: 1, devices: 124, status: "active", plan: "Growth" },
    { id: "c3", name: "James Osei", type: "Home", buildings: 1, devices: 12, status: "active", plan: "Starter" },
    { id: "c4", name: "Orion Fintech", type: "IT Office", buildings: 3, devices: 96, status: "active", plan: "Growth" },
    { id: "c5", name: "GreenLeaf Logistics", type: "Manufacturing", buildings: 4, devices: 210, status: "active", plan: "Growth" },
    { id: "c6", name: "Sunrise Retail Group", type: "Commercial", buildings: 8, devices: 340, status: "warning", plan: "Growth" },
    { id: "c7", name: "DataCore Systems", type: "IT Office", buildings: 2, devices: 88, status: "active", plan: "Starter" },
  ],
  systemAlerts: [
    { id: "s1", level: "danger", message: "Sensor offline: Sunrise Retail — Store 4 Floor 2", time: "15 min ago", client: "Sunrise Retail Group" },
    { id: "s2", level: "warning", message: "High API latency detected on EU data ingestion pipeline", time: "42 min ago", client: "Platform" },
    { id: "s3", level: "warning", message: "NexaTech Ltd — Server Room temp threshold breached", time: "1h ago", client: "NexaTech Ltd" },
    { id: "s4", level: "info", message: "Scheduled maintenance window: Sunday 02:00–04:00 UTC", time: "2h ago", client: "Platform" },
    { id: "s5", level: "info", message: "Monthly usage reports generated for 142 clients", time: "6h ago", client: "Platform" },
  ],
  weeklyPlatformEnergy: [
    { day: "Mon", kwh: 84200 },
    { day: "Tue", kwh: 91400 },
    { day: "Wed", kwh: 88100 },
    { day: "Thu", kwh: 95600 },
    { day: "Fri", kwh: 89300 },
    { day: "Sat", kwh: 52100 },
    { day: "Sun", kwh: 38400 },
  ],
};

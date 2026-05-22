# mini-mes-demo

A lightweight industrial IoT / MES dashboard demo built with:

* Vue3
* TypeScript
* uni-app
* WebSocket
* Pinia
* ECharts
* Node.js

This project demonstrates a modern cross-platform industrial monitoring application for:

* Smart manufacturing
* Device monitoring
* IoT dashboard
* MES visualization
* Real-time telemetry systems

---

# Features

## Realtime Device Monitoring

* WebSocket realtime updates
* Device online/offline status
* Temperature & humidity monitoring
* Battery monitoring

---

## Industrial Dashboard

* KPI cards
* Device status grid
* Alarm panel
* Realtime charts
* Dark industrial UI

---

## Cross Platform

Built with uni-app:

* H5
* Android
* iOS
* Mini Program (extendable)

---

## TypeScript Architecture

* Vue3 Composition API
* Strict TypeScript
* Modular service architecture
* Pinia state management

---

# Tech Stack

| Layer      | Technology     |
| ---------- | -------------- |
| Frontend   | uni-app + Vue3 |
| Language   | TypeScript     |
| State      | Pinia          |
| Charts     | ECharts        |
| Realtime   | WebSocket      |
| Backend    | Node.js        |
| WS Server  | ws             |
| Build Tool | Vite           |
| IDE        | HBuilderX      |

---

# Project Structure

```text
src/
├── api/
├── components/
│   └── dashboard/
├── mock/
├── pages/
│   ├── dashboard/
│   ├── devices/
│   └── device-detail/
├── services/
├── store/
├── types/
└── utils/

server/
└── index.ts
```

---

# Screenshots

## Dashboard

```text
+--------------------------------------------------+
| KPI Cards                                        |
+--------------------------------------------------+
| Device Grid       | Temperature Trend            |
+--------------------------------------------------+
| Alarm Panel       | Energy Consumption           |
+--------------------------------------------------+
```

---

# Getting Started

# 1. Install Frontend Dependencies

```bash
npm install
```

Install additional packages:

```bash
npm install pinia echarts mqtt
```

---

# 2. Install Backend Dependencies

Navigate to:

```text
src/server
```

Install packages:

```bash
npm install ws
npm install -D typescript tsx @types/ws
```

---

# 3. Start WebSocket Server

```bash
npx tsx index.ts
```

Expected output:

```text
WebSocket server started
```

---

# 4. Configure WebSocket URL

Update:

```text
src/config/env.ts
```

Example:

```ts
export const WS_URL =
  'ws://192.168.3.9:8080'
```

Replace IP with your local machine IP.

---

# 5. Run Frontend

Open project using:

* HBuilderX

Run:

```text
Run → Run to Browser
```

or:

```text
Run → Run to Android
```

---

# WebSocket Architecture

```text
[Mock Device Simulator]
          ↓
   Node.js WebSocket Server
          ↓
      uni-app Client
          ↓
    Realtime Dashboard
```

---

# Device Data Model

```ts
export interface Device {
  id: number
  name: string
  temperature: number
  humidity: number
  online: boolean
  battery: number
  lastUpdate: string
}
```

---

# Realtime Features

## Current

* Device realtime updates
* Alarm monitoring
* KPI calculation

---

## Planned

* Auto reconnect
* MQTT support
* Historical storage
* Device control
* AI anomaly detection

---

# Dashboard Modules

| Module        | Description                |
| ------------- | -------------------------- |
| KPI Cards     | Overall production metrics |
| Device Grid   | Device realtime status     |
| Alarm Panel   | Active alarms              |
| Trend Chart   | Historical telemetry       |
| Footer Status | System health              |

---

# Backend Example

```ts
import { WebSocketServer } from 'ws'

const wss = new WebSocketServer({
  port: 8080
})

setInterval(() => {
  const data = {
    id: 1,
    name: 'Pump-01',
    temperature: Math.random() * 100
  }

  wss.clients.forEach(client => {
    client.send(JSON.stringify(data))
  })
}, 2000)
```

---

# Recommended Next Features

## Industrial Features

* PLC simulator
* OPC-UA gateway
* Shift management
* Production reporting
* Device topology
* Alarm history

---

## Technical Features

* MQTT integration
* Docker deployment
* REST API backend
* Role permission system
* Historical database
* Grafana integration

---

# Development Roadmap

| Phase   | Goal               |
| ------- | ------------------ |
| Phase 1 | Dashboard UI       |
| Phase 2 | WebSocket realtime |
| Phase 3 | Charts             |
| Phase 4 | Alarm system       |
| Phase 5 | Historical trends  |
| Phase 6 | MQTT               |
| Phase 7 | AI analytics       |

---

# Common Issues

## WebSocket Cannot Connect

### Check:

* local firewall
* LAN IP
* frontend WS URL
* backend server status

Use:

```text
ws://YOUR_LOCAL_IP:8080
```

NOT:

```text
ws://localhost:8080
```

when testing on mobile devices.

---

## uni-app Socket API

uni-app uses:

```ts
uni.onSocketOpen()
uni.onSocketMessage()
```

instead of browser-native:

```ts
socket.onopen
socket.onmessage
```

---

# Future Architecture

```text
                +----------------+
                |   MQTT Broker  |
                +----------------+
                        ↓
+-------------+   +------------+   +-------------+
| PLC Devices |→→ | Backend API| → | uni-app App |
+-------------+   +------------+   +-------------+
```

---

# License

MIT

---

# Author

mini-mes-demo

Industrial IoT / MES visualization demo project built with modern TypeScript architecture.

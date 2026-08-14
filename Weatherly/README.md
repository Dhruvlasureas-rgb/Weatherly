# 🌤️ Weatherly — Atmospheric Clarity Weather Dashboard

**Weatherly** is a minimal, polished, and responsive real-time weather dashboard built with Google Stitch aesthetics, modern glassmorphism, vanilla JavaScript, and a lightweight Node.js backend connected to the OpenWeatherMap API.

---

## ✨ Features

- **Real-Time Weather**: Live temperature, weather conditions, humidity, wind speed & direction, feels-like temperature, and visibility.
- **5-Day Meteorological Forecast**: Daily weather summaries with high/low temperatures and animated icons.
- **Instant City Search Autocomplete**:
  - Intelligent typeahead matching for popular Indian and global cities.
  - Keyboard navigation (`ArrowUp`, `ArrowDown`, `Enter`, `Escape`).
  - Smooth click-to-select and search execution.
- **Atmospheric Clarity Design**:
  - High-end glassmorphism with multi-layer frosted blur panels (`backdrop-filter: blur(16px)`).
  - Modern typography using **Plus Jakarta Sans** and **Inter**.
  - Dynamic gradient fills and animated humidity progress indicators.
- **Secure Backend Architecture**:
  - Zero exposed API keys on the frontend.
  - Backend proxy securely parses `.env` configuration.
  - Zero external dependency runtime footprint.
- **Fully Responsive**: Optimized for Desktop, Tablet, and Mobile screens with a mobile navigation bar and expandable search bar.

---

## 🛠️ Architecture

```
[ User Input / City Search ]
             │
             ▼
[ Frontend: index.html + app.js ] ── GET /api/weather?city=Pune
             │
             ▼
[ Node.js Backend: server.js ] ──── (Reads OPENWEATHER_API_KEY from .env)
             │
             ▼
[ OpenWeatherMap API ] ──────────── (Fetches current weather & 5-day forecast)
             │
             ▼
[ Node.js Backend: server.js ] ──── (Transforms & sanitizes metrics)
             │
             ▼
[ Frontend: index.html + app.js ] ── (Renders UI with smooth glassmorphism transitions)
```

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/LunarHush19/WEATHERLY.git
cd WEATHERLY
```

### 2. Configure Environment Variables
Create a `.env` file in the root directory (or copy from `.env.example`):
```env
PORT=3000
OPENWEATHER_API_KEY=your_openweathermap_api_key_here
```

### 3. Start the Server
```bash
npm start
# or directly with Node:
node server.js
```

### 4. Open in Browser
Visit **[http://localhost:3000](http://localhost:3000)** to view the dashboard.

---

## 📁 Project Structure

```
Weatherly/
├── .env                # Local secrets (ignored in git)
├── .env.example        # Environment template
├── .gitignore          # Git ignore rules
├── index.html          # Main dashboard markup
├── code.html           # Stitch template sync
├── app.js              # Client controller, autocomplete & animations
├── server.js           # Lightweight Node.js server & API proxy
├── package.json        # Project metadata and scripts
├── DESIGN.md           # Atmospheric Clarity design specifications
└── README.md           # Project documentation
```

---

## 📄 License
This project is open-source under the [ISC License](LICENSE).

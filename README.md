# 🌦 WeatherPro | Professional Weather Forecast Dashboard

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Tech](https://img.shields.io/badge/tech-Vanilla%20JS-yellow.svg)
![Design](https://img.shields.io/badge/design-Glassmorphism-purple.svg)

**WeatherPro** is a modern, high-performance weather dashboard featuring a premium glassmorphic interface. It provides real-time atmospheric insights, interactive radar tracking, and multi-day forecasts for any location worldwide.

---

## ✨ Key Features

- 🛰 **Interactive Radar**: Real-time weather map powered by Leaflet.js.
- 🌫 **Air Quality Index (AQI)**: Detailed monitoring of local air quality and health recommendations.
- 🌡 **Smart Unit Conversion**: Seamlessly toggle between Celsius and Fahrenheit.
- 📍 **Geolocation Support**: Instantly detect and fetch weather for your current position.
- 🌑 **Dynamic Themes**: Beautiful light and dark modes with high-contrast optimization.
- 📱 **Fully Responsive**: Optimized for desktop, tablet, and mobile devices (PWA Ready).
- 🕒 **Extended Forecasts**: Comprehensive hourly and 7-day predictive data.
- 🎨 **Aesthetic Design**: Glassmorphic UI with smooth transitions and Outfit typography.

---

## 🛠 Tech Stack

- **Frontend**: HTML5, CSS3 (Modern Flexbox/Grid), Vanilla JavaScript (ES6+)
- **Map Engine**: [Leaflet.js](https://leafletjs.com/)
- **Data Provider**: [OpenWeatherMap API](https://openweathermap.org/api)
- **Typography**: [Google Fonts (Outfit)](https://fonts.google.com/specimen/Outfit)
- **Icons**: SVG-based iconography for sharpness and performance.

---

## 📂 Project Structure

```text
weather_app/
├── assets/              # Icons and static image assets
├── config/
│   └── config.js        # API configuration and keys
├── css/
│   ├── base.css         # Global variables and resets
│   ├── layout.css       # Core structural components
│   └── index.css        # Main stylesheet (Glassmorphism)
├── js/
│   ├── api.js           # API request handling
│   ├── app.js           # Main application logic
│   ├── storage.js       # Local storage management
│   ├── background.js    # Background effects / service logic
│   └── ui.js            # DOM manipulation and transitions
├── index.html           # Main entry point
├── manifest.json        # PWA configuration
└── service-worker.js    # Progressive Web App service worker
```

---

## 🚀 Getting Started

### Prerequisites

To run this project locally, you will need an API key from [OpenWeatherMap](https://openweathermap.org/api).

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/mahidertsidik/weather_app.git
   cd weather_app
   ```

2. **Configure API Key**:
   Open `config/config.js` and replace the placeholder if necessary:
   ```javascript
   const CONFIG = {
       API_KEY: "YOUR_API_KEY_HERE",
       BASE_URL: "https://api.openweathermap.org/data/2.5",
   };
   ```

3. **Launch the app**:
   Since it's a Vanilla JS project, you can simply open `index.html` in your browser, or use a local development server like VS Code Live Server.

---

## 📱 Desktop vs Mobile

WeatherPro is built with a mobile-first approach, ensuring that the glassmorphic panels and interactive maps scale beautifully across all screen sizes.

---

## 📜 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🤝 Contact

**Mahider Tsidik** - [Your GitHub Profile](https://github.com/mahidertsidik)

*Project Link: [https://github.com/mahidertsidik/weather_app](https://github.com/mahidertsidik/weather_app)*

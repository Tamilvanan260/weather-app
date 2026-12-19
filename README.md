# 🌤️ SkyPulse — Weather Report App

A clean, responsive real-time weather dashboard built with **React**, **Tailwind CSS**, and **Axios**, powered by the **OpenWeatherMap API**. Search any city worldwide or use quick city shortcuts to view live weather conditions, atmospheric metrics, and Air Quality Index (AQI).

---

## ✨ Features

- **Default City Auto-Load:** Automatically loads live weather data for London on initial page load using `useEffect`.
- **City Search & Quick Shortcuts:** Search any city via the search bar (supports Enter key submit) or switch instantly using quick city pills (`London`, `Chennai`, `Coimbatore`, `Tokyo`, `New York`).
- **Instant °C / °F Unit Toggle:** Converts temperatures between Celsius and Fahrenheit on the client side without making extra API calls.
- **Live Air Quality Index (AQI):** Fetches real-time air pollution data (`1–5` OpenWeatherMap AQI scale) using city coordinates (`lat`, `lon`) with color-coded risk indicators.
- **Detailed Weather Metrics:**
  - **Hero Card:** City & country, current temperature, weather condition icon, feels-like temperature, and daily high/low.
  - **6 Metric Cards:** Humidity (with progress bar), Wind Speed (`km/h` with breeze status), Air Quality (AQI), Visibility (`km`), Atmospheric Pressure (`hPa`), and Sunrise time.
- **Loading & Error Handling:** Displays loading feedback and friendly error messages for empty or invalid city searches.
- **Responsive Design:** Adapts cleanly across mobile and desktop screens using Tailwind CSS.

---

## 🛠️ Tech Stack

- **Frontend:** React 19
- **Styling:** Tailwind CSS
- **HTTP Client:** Axios
- **Icons:** FontAwesome (`@fortawesome/react-fontawesome`)
- **APIs:** OpenWeatherMap Current Weather API & Air Pollution API

---

## 📁 Project Structure

```text
weather-app/
├── public/
├── src/
│   ├── Componentes/
│   │   ├── Nav.js        # Navbar, city search, quick cities, date & °C/°F toggle
│   │   └── weather.js    # Hero weather card & 6 metric cards
│   ├── App.js            # Central state management & API calls
│   ├── App.css
│   └── index.js
└── package.json
```

---

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd weather-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure your API Key**
   - Get a free API key from [OpenWeatherMap](https://openweathermap.org/api).
   - Replace `API_KEY` in `src/App.js` with your key (for production, store it in an environment variable like `REACT_APP_WEATHER_API_KEY`).

4. **Start the development server**
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🙏 Acknowledgements

- Weather & Air Pollution data provided by [OpenWeatherMap](https://openweathermap.org/).
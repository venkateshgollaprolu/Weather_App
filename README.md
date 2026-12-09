# 🌦️ Weather App — Live Weather Forecast

A modern, responsive weather application built using **HTML, CSS, and JavaScript**, integrated with the **Open-Meteo API** to retrieve real-time weather conditions and seven-day forecasts for cities around the world.

The application features a premium glassmorphism interface, city search, current location detection, recent search history, and dark/light theme support.

---

## 🌐 Live Demo

🚀 **Live Website:** https://venkateshgollaprolu.github.io/Weather_App/

💻 **GitHub Repository:** https://github.com/venkateshgollaprolu/Weather_App

---

## 📌 Project Overview

The Weather App allows users to search for a city and retrieve its current weather conditions and upcoming seven-day forecast.

It uses asynchronous JavaScript and REST API integration to retrieve, process, and dynamically display weather information without requiring a page reload.

### Key Objectives

- Understand REST API integration using JavaScript.
- Implement asynchronous operations using `async/await`.
- Retrieve and process JSON responses.
- Work with browser Geolocation and Local Storage APIs.
- Build a responsive and interactive user interface.
- Handle API errors and user input validation.

---

## ✨ Features

### 1. City-Based Weather Search
- Search weather information by city name.
- Retrieve geographical coordinates using the Geocoding API.
- Fetch weather information for the selected city.
- Display city name and country.

### 2. Current Weather Information
Displays:
- Current temperature (°C).
- Weather condition and icon.
- Feels-like temperature.
- Relative humidity (%).
- Wind speed (km/h).
- Local date and time.

### 3. Seven-Day Weather Forecast
- Displays a seven-day forecast.
- Shows the day and date.
- Displays weather icons and descriptions.
- Shows maximum and minimum temperatures.

### 4. Current Location Detection
- Detect the user's location through the browser Geolocation API.
- Retrieve weather information using geographical coordinates.
- Requires user permission to access location.
- Works in secure browser contexts such as HTTPS.

### 5. Recent Search History
- Stores up to five recent city searches.
- Displays previously searched locations.
- Allows users to retrieve weather information by selecting a recent search.
- Maintains search history using Local Storage.

### 6. Dark and Light Theme
- Modern dark-mode interface.
- Clean light-mode interface.
- Theme preference is saved in Local Storage.
- Selected theme persists after refreshing the page.

### 7. Responsive Design
- Desktop-friendly layout.
- Tablet compatibility.
- Mobile-friendly interface.
- Responsive forecast cards.
- Optimized layouts for smaller screens.

### 8. Error Handling
- Invalid city name handling.
- Empty search validation.
- API request error handling.
- Incomplete weather data handling.
- Geolocation permission and availability errors.
- Loading states during API requests.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layout |
| JavaScript (ES6+) | Application logic |
| REST API | Weather data retrieval |
| Fetch API | HTTP requests |
| JSON | API response processing |
| Async/Await | Asynchronous programming |
| Open-Meteo API | Weather data provider |
| Browser Geolocation API | Current location detection |
| Local Storage | Theme and recent search persistence |
| Git & GitHub | Version control and project hosting |
| GitHub Pages | Website deployment |

---

## 🔗 API Integration

This project uses Open-Meteo, a weather API provider.

**No API key is required** for the free, non-commercial API access used in this project.

### 1. Geocoding API

Converts a city name into geographical coordinates.

**Endpoint:**

`https://geocoding-api.open-meteo.com/v1/search`

**Example:**

`https://geocoding-api.open-meteo.com/v1/search?name=Hyderabad&count=1&language=en&format=json`

The response provides information such as:
- City name.
- Country.
- Latitude.
- Longitude.
- Time zone.

### 2. Weather Forecast API

Retrieves current weather conditions and daily forecast information.

**Endpoint:**

`https://api.open-meteo.com/v1/forecast`

**Weather parameters used:**

**Current Weather:**
- `temperature_2m`
- `relative_humidity_2m`
- `apparent_temperature`
- `is_day`
- `precipitation`
- `weather_code`
- `wind_speed_10m`

**Daily Forecast:**
- `weather_code`
- `temperature_2m_max`
- `temperature_2m_min`

**Forecast configuration:**
- Temperature unit: Celsius.
- Wind speed unit: km/h.
- Time zone: Automatic.
- Forecast duration: 7 days.

**Official API Documentation:**  
https://open-meteo.com/en/docs

**Geocoding Documentation:**  
https://open-meteo.com/en/docs/geocoding-api

---

## 📂 Project Structure

```text
Weather_App/
│
├── index.html
│   └── Main HTML structure
│
├── style.css
│   └── Styling and responsive design
│
├── script.js
│   └── Application logic and API integration
│
└── README.md
    └── Project documentation
```

---

## ⚙️ How It Works

The application follows this workflow:

```text
       USER
         |
         v
   Enter City Name
         |
         v
   Geocoding API
         |
         v
  Retrieve Coordinates
   (Latitude, Longitude)
         |
         v
  Open-Meteo Weather API
         |
         v
    JSON Response
         |
         v
  JavaScript Processing
         |
         +-------------------+
         |                   |
         v                   v
   Current Weather      7-Day Forecast
         |                   |
         +---------+---------+
                   |
                   v
           Update Dashboard
```

### Application Workflow

1. The user enters a city name.
2. JavaScript sends a request to the Geocoding API.
3. The API returns the geographical coordinates.
4. JavaScript sends another request to the Weather Forecast API.
5. The API returns current weather and daily forecast data.
6. JavaScript processes the JSON response.
7. The dashboard dynamically displays the weather information.

---

## 🚀 Getting Started

### Prerequisites

- A modern web browser.
- Internet connection.
- Basic understanding of HTML, CSS, and JavaScript.

### Installation

**Step 1: Clone the repository**

```bash
git clone https://github.com/venkateshgollaprolu/Weather_App.git
```

**Step 2: Open the project folder**

```bash
cd Weather_App
```

**Step 3: Open the application**

Open `index.html` in your browser.

Alternatively, use a local development server.

No API key or additional package installation is required.

---

## 🧪 Testing Checklist

| Test Case | Expected Result |
|---|---|
| Search for Hyderabad | Display Hyderabad weather |
| Search for Bengaluru | Display Bengaluru weather |
| Search for Mumbai | Display Mumbai weather |
| Search for Delhi | Display Delhi weather |
| Enter an invalid city | Display city not found message |
| Submit an empty search | Display validation message |
| Click current location | Request browser location permission |
| Select recent search | Retrieve that location's weather |
| Refresh the application | Preserve saved theme and search history |
| Toggle theme | Switch between dark and light modes |
| Open on mobile | Display responsive layout |

---

## 🔐 Privacy and Data Handling

- No account registration is required.
- No API key or password is collected.
- Browser location is requested only when the user clicks the current location button.
- Location access depends on browser permission.
- Theme preference and recent city searches are stored locally in the browser.
- No backend database is implemented in this project.

---

## 📸 Screenshots

Add your actual application screenshots here after deployment.

Suggested screenshots:

1. Main Weather Dashboard
2. Current Weather Information
3. Seven-Day Forecast
4. Dark Theme
5. Light Theme
6. Mobile Responsive View
7. Recent Search History

Example Markdown:

```markdown
![Weather Dashboard](screenshots/weather-dashboard.png)
```

---

## 🔮 Future Improvements

Potential enhancements for future versions:

- Hourly weather forecast.
- Weather charts and temperature graphs.
- Automatic location-based city identification.
- Multiple weather units (°C and °F).
- Weather alerts and severe-weather notifications.
- Sunrise and sunset information.
- Air quality index.
- Weather search autocomplete.
- More detailed weather icons.
- Improved forecast visualizations.

---

## 📚 Learning Outcomes

Through this project, I practised:

- Building a complete front-end web application.
- Integrating third-party REST APIs.
- Working with asynchronous JavaScript.
- Fetching and processing JSON data.
- Using browser Geolocation.
- Implementing Local Storage.
- Manipulating the DOM dynamically.
- Creating responsive interfaces using CSS Grid and Flexbox.
- Handling API failures and user input errors.
- Deploying a project using GitHub Pages.

---

## 👨‍💻 Author

**Venkatesh Gollaprolu**

B.Sc. Computer Science Student | Web Development Learner

GitHub:  
https://github.com/venkateshgollaprolu

---

## 📄 License

This project is created for educational and portfolio purposes.

Weather information is provided by [Open-Meteo](https://open-meteo.com/). Refer to its official documentation and terms for applicable usage and attribution requirements.

---

⭐ If you find this project useful, consider giving the repository a star!

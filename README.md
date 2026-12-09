# 🌦️ Weather App — Live Weather Forecast

A modern, responsive weather application built using **HTML5, CSS3, and JavaScript**, integrated with the **Open-Meteo API** to retrieve current weather conditions and seven-day forecasts for cities around the world.

Featuring a premium glassmorphism interface, city search, current location detection, recent search history, and dark/light themes.

\<p align="center">   \<a href="[https://venkateshgollaprolu.github.io/Weather_App/](https://venkateshgollaprolu.github.io/Weather_App/)">     \<strong>🚀 Live Demo\</strong>   \</a>   \&nbsp; | \&nbsp;   \<a href="[https://github.com/venkateshgollaprolu/Weather_App](https://github.com/venkateshgollaprolu/Weather_App)">     \<strong>💻 GitHub Repository\</strong>   \</a> \</p>

---

## 📌 Project Overview

The Weather App provides users with real-time weather information and a seven-day weather forecast through a simple and interactive interface.

Users can search for cities, retrieve weather information based on their current location, switch between dark and light themes, and revisit previously searched locations.

The application uses asynchronous JavaScript and REST API integration to retrieve, process, and dynamically display weather information without requiring a page reload.

### 🎯 Project Objectives

- Understand REST API integration using JavaScript.
- Implement asynchronous operations using `async/await`.
- Retrieve and process JSON responses.
- Work with browser Geolocation and Local Storage APIs.
- Develop responsive user interfaces.
- Implement dynamic DOM manipulation.
- Practise error handling and input validation.
- Deploy a front-end application using GitHub Pages.

---

## ✨ Features

### 1. City-Based Weather Search

- Search weather information using city names.
- Convert city names into geographical coordinates.
- Retrieve weather information for the selected location.
- Display city name and country.

### 2. Current Weather Information

Displays the following weather details:

- Current temperature (°C).
- Weather condition and corresponding icon.
- Feels-like temperature.
- Relative humidity (%).
- Wind speed (km/h).
- Local date and time.

### 3. Seven-Day Weather Forecast

- Displays a seven-day weather forecast.
- Shows the day and date.
- Displays weather icons and condition descriptions.
- Shows daily maximum and minimum temperatures.

### 4. Current Location Detection

- Detect the user's current location through the browser Geolocation API.
- Retrieve weather information using geographical coordinates.
- Requests location permission only when the user selects the location button.
- Handles location permission denial and other location errors.

### 5. Recent Search History

- Stores up to five recently searched locations.
- Displays previously searched cities.
- Allows users to retrieve weather information by selecting a recent search.
- Maintains search history using browser Local Storage.

### 6. Dark and Light Theme

- Modern dark-mode interface.
- Clean light-mode interface.
- Theme preference saved using Local Storage.
- Selected theme persists after refreshing the page.

### 7. Responsive Design

- Desktop-friendly layout.
- Tablet compatibility.
- Mobile-friendly interface.
- Responsive forecast cards.
- Optimized layouts for smaller screen sizes.

### 8. Error Handling

- Invalid city name handling.
- Empty search validation.
- API request error handling.
- Incomplete weather data handling.
- Geolocation permission and availability errors.
- Loading states during API requests.

---

## 🖥️ Application Screenshots

Explore the application's interface across desktop and mobile devices, featuring both dark and light themes.

### Desktop — Dark Mode

\<p align="center">
&#x20; \<img src="screenshots/desktop-dark-mode1.png" width="49%" alt="Weather App Desktop Dark Mode - Screenshot 1">
&#x20; \<img src="screenshots/desktop-dark-mode2.png" width="49%" alt="Weather App Desktop Dark Mode - Screenshot 2">
\</p>

### Desktop — Light Mode

\<p align="center">   \<img src="screenshots/desktop-light-mode1.png" width="49%" alt="Weather App Desktop Light Mode - Screenshot 1">   \<img src="screenshots/desktop-light-mode2.png" width="49%" alt="Weather App Desktop Light Mode - Screenshot 2"> \</p>

### Mobile — Dark Mode

\<p align="center">   \<img src="screenshots/mobile-dark-mode1.jpeg" width="32%" alt="Weather App Mobile Dark Mode - Screenshot 1">   \<img src="screenshots/mobile-dark-mode2.jpeg" width="32%" alt="Weather App Mobile Dark Mode - Screenshot 2">   \<img src="screenshots/mobile-dark-mode3.jpeg" width="32%" alt="Weather App Mobile Dark Mode - Screenshot 3"> \</p>

### Mobile — Light Mode

\<p align="center">   \<img src="screenshots/mobile-light-mode1.jpeg" width="32%" alt="Weather App Mobile Light Mode - Screenshot 1">   \<img src="screenshots/mobile-light-mode2.jpeg" width="32%" alt="Weather App Mobile Light Mode - Screenshot 2">   \<img src="screenshots/mobile-light-mode3.jpeg" width="32%" alt="Weather App Mobile Light Mode - Screenshot 3"> \</p>

---

## 🛠️ Technologies Used

| Technology              | Purpose                             |
| ----------------------- | ----------------------------------- |
| HTML5                   | Application structure               |
| CSS3                    | Styling and responsive layouts      |
| JavaScript (ES6+)       | Application logic                   |
| REST API                | Weather data retrieval              |
| Fetch API               | HTTP requests                       |
| JSON                    | API response processing             |
| Async/Await             | Asynchronous programming            |
| Open-Meteo API          | Weather data provider               |
| Browser Geolocation API | Current location detection          |
| Local Storage           | Theme and recent search persistence |
| Git & GitHub            | Version control and project hosting |
| GitHub Pages            | Website deployment                  |

---

## 🔗 API Integration

This application uses **Open-Meteo**, a weather API provider.

The free, non-commercial API access used in this project does not require an API key.

### 1. Geocoding API

The Geocoding API converts a city name into geographical coordinates.

**Endpoint:**

```text
https://geocoding-api.open-meteo.com/v1/search
```

**Example request:**

```text
https://geocoding-api.open-meteo.com/v1/search?name=Hyderabad&count=1&language=en&format=json
```

**Information retrieved:**

- City name.
- Country.
- Latitude.
- Longitude.
- Time zone.

### 2. Weather Forecast API

The Weather Forecast API retrieves current weather conditions and daily forecast information.

**Endpoint:**

```text
https://api.open-meteo.com/v1/forecast
```

**Current weather parameters:**

- `temperature_2m`
- `relative_humidity_2m`
- `apparent_temperature`
- `is_day`
- `precipitation`
- `weather_code`
- `wind_speed_10m`

**Daily forecast parameters:**

- `weather_code`
- `temperature_2m_max`
- `temperature_2m_min`

**Forecast configuration:**

| Parameter         | Configuration |
| ----------------- | ------------- |
| Temperature unit  | Celsius       |
| Wind speed unit   | km/h          |
| Time zone         | Automatic     |
| Forecast duration | 7 days        |

**Official API documentation:**

- [Open-Meteo Weather API](https://open-meteo.com/en/docs)
- [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)

---

## ⚙️ How It Works

The application follows a two-step API request process.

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
      Weather Forecast API
               |
               v
          JSON Response
               |
               v
      JavaScript Processing
               |
          +----+----+
          |         |
          v         v
     Current     Seven-Day
     Weather     Forecast
          |         |
          +----+----+
               |
               v
       Update Dashboard
```

### Application Workflow

1. The user enters a city name.
2. JavaScript sends a request to the Geocoding API.
3. The API returns the geographical coordinates.
4. JavaScript sends a request to the Weather Forecast API.
5. The API returns current weather and daily forecast data.
6. JavaScript processes the JSON response.
7. The dashboard dynamically displays the retrieved information.

For current location searches, the browser Geolocation API supplies the coordinates instead of the city search process.

---

## 📂 Project Structure

```text
Weather_App/
│
├── screenshots/
│   ├── desktop-dark-mode1.png
│   ├── desktop-dark-mode2.png
│   ├── desktop-light-mode1.png
│   ├── desktop-light-mode2.png
│   ├── mobile-dark-mode1.jpeg
│   ├── mobile-dark-mode2.jpeg
│   ├── mobile-dark-mode3.jpeg
│   ├── mobile-light-mode1.jpeg
│   ├── mobile-light-mode2.jpeg
│   └── mobile-light-mode3.jpeg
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

## 🚀 Getting Started

### Prerequisites

- A modern web browser.
- An active internet connection.
- Basic knowledge of HTML, CSS, and JavaScript.

### Installation

**Step 1: Clone the repository**

```bash
git clone https://github.com/venkateshgollaprolu/Weather_App.git
```

**Step 2: Navigate to the project folder**

```bash
cd Weather_App
```

**Step 3: Open the application**

Open `index.html` in your web browser.

Alternatively, use a local development server.

No API key or additional package installation is required for the API integration used in this project.

---

## 🧪 Testing and Verification

The application was tested for the following functionality:

| Test Case                | Expected Result                         |
| ------------------------ | --------------------------------------- |
| Search for Hyderabad     | Display Hyderabad weather               |
| Search for Bengaluru     | Display Bengaluru weather               |
| Search for Mumbai        | Display Mumbai weather                  |
| Search for Delhi         | Display Delhi weather                   |
| Enter an invalid city    | Display an error message                |
| Submit an empty search   | Display validation message              |
| Select current location  | Request browser location permission     |
| Deny location permission | Display an appropriate error message    |
| Select a recent search   | Retrieve that location's weather        |
| Refresh the application  | Preserve saved theme and search history |
| Toggle theme             | Switch between dark and light modes     |
| Open on mobile           | Display responsive layout               |

**Responsive testing viewports:**

| Device       | Viewport Width |
| ------------ | -------------: |
| Desktop      |         1440px |
| Laptop       |         1024px |
| Tablet       |          768px |
| Mobile       |          375px |
| Small Mobile |          320px |

---

## 🔐 Privacy and Data Handling

- No user account registration is required.
- No API key or password is collected.
- Browser location is requested only when the user clicks the current location button.
- Location access depends on browser permission.
- Theme preference and recent city searches are stored locally in the browser.
- No backend database is implemented in this project.

---

## 📚 Learning Outcomes

Through this project, I gained practical experience in:

- Building a complete front-end web application.
- Integrating third-party REST APIs.
- Implementing asynchronous JavaScript using `async/await`.
- Fetching and processing JSON data.
- Using browser Geolocation.
- Implementing Local Storage.
- Performing dynamic DOM manipulation.
- Creating responsive layouts using CSS Grid and Flexbox.
- Handling API errors and user input validation.
- Deploying a web application using GitHub Pages.

---

## 🔮 Future Improvements

Potential enhancements for future versions include:

- Hourly weather forecasts.
- Temperature charts and weather graphs.
- Automatic city identification from geographical coordinates.
- Celsius and Fahrenheit unit switching.
- Sunrise and sunset information.
- Air Quality Index (AQI).
- Weather alerts and severe-weather notifications.
- Weather search autocomplete.
- Enhanced weather icons and forecast visualizations.

---

## 👨‍💻 Author

**Venkatesh Gollaprolu**

B.Sc. Computer Science Student | Web Development Learner

**GitHub:** [@venkateshgollaprolu](https://github.com/venkateshgollaprolu)

**Project Repository:** [Weather_App](https://github.com/venkateshgollaprolu/Weather_App)

**Live Application:** [Weather App](https://venkateshgollaprolu.github.io/Weather_App/)

---

## 📄 License and Attribution

This project was developed for educational and portfolio purposes.

Weather information is provided by [Open-Meteo](https://open-meteo.com/). Refer to the official Open-Meteo documentation and applicable terms for data attribution and usage requirements.

---

⭐ **If you find this project useful, consider giving the repository a star!**

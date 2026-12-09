
"use strict";

/* ==========================================
   PROJECT 04 — WEATHER APP
   Complete JavaScript Implementation
   API: Open-Meteo
========================================== */


/* ==========================================
   1. API CONFIGURATION
========================================== */

const GEOCODING_API =
    "https://geocoding-api.open-meteo.com/v1/search";

const WEATHER_API =
    "https://api.open-meteo.com/v1/forecast";

const RECENT_SEARCHES_KEY = "weatherAppRecentSearches";
const THEME_KEY = "weatherAppTheme";

const MAX_RECENT_SEARCHES = 5;


/* ==========================================
   2. GLOBAL VARIABLES
========================================== */

let currentWeatherData = null;
let currentLocationData = null;


/* ==========================================
   3. DOM ELEMENTS
========================================== */

const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const searchButton = document.getElementById("searchButton");

const locationButton = document.getElementById("locationButton");
const themeToggle = document.getElementById("themeToggle");

const statusMessage = document.getElementById("statusMessage");

const weatherSection = document.getElementById("weatherSection");

const cityName = document.getElementById("cityName");
const weatherDate = document.getElementById("weatherDate");
const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const weatherDescription =
    document.getElementById("weatherDescription");

const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const feelsLikeDetail =
    document.getElementById("feelsLikeDetail");

const forecastContainer =
    document.getElementById("forecastContainer");


/* ==========================================
   4. UTILITY FUNCTIONS
========================================== */

// Display status messages

function showStatus(message) {
    if (statusMessage) {
        statusMessage.textContent = message;
    }
}


// Safely format numbers

function formatTemperature(value) {
    return `${Math.round(value)}°C`;
}


// Format date without timezone shifting

function formatForecastDate(dateString) {

    const [year, month, day] = dateString
        .split("-")
        .map(Number);

    const date = new Date(year, month - 1, day);

    return {
        date,
        formatted: new Intl.DateTimeFormat("en-IN", {
            day: "numeric",
            month: "short"
        }).format(date)
    };
}


/* ==========================================
   5. CITY GEOCODING API
========================================== */

async function getCityCoordinates(city) {

    const params = new URLSearchParams({
        name: city,
        count: "1",
        language: "en",
        format: "json"
    });

    const response = await fetch(
        `${GEOCODING_API}?${params.toString()}`
    );

    if (!response.ok) {
        throw new Error(
            `Location request failed. HTTP ${response.status}.`
        );
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error(
            "City not found. Please check the city name."
        );
    }

    const location = data.results[0];

    return {
        name: location.name,
        country: location.country || "",
        admin1: location.admin1 || "",
        latitude: location.latitude,
        longitude: location.longitude,
        timezone: location.timezone || "auto"
    };
}


/* ==========================================
   6. WEATHER API
========================================== */

async function getWeatherData(location) {

    const params = new URLSearchParams({

        latitude: String(location.latitude),
        longitude: String(location.longitude),

        current: [
            "temperature_2m",
            "relative_humidity_2m",
            "apparent_temperature",
            "is_day",
            "precipitation",
            "weather_code",
            "wind_speed_10m"
        ].join(","),

        daily: [
            "weather_code",
            "temperature_2m_max",
            "temperature_2m_min"
        ].join(","),

        temperature_unit: "celsius",
        wind_speed_unit: "kmh",
        timezone: "auto",
        forecast_days: "7"
    });

    const response = await fetch(
        `${WEATHER_API}?${params.toString()}`
    );

    if (!response.ok) {
        throw new Error(
            `Weather request failed. HTTP ${response.status}.`
        );
    }

    const data = await response.json();

    if (!data.current || !data.daily) {
        throw new Error("Weather data is incomplete.");
    }

    return data;
}


/* ==========================================
   7. WEATHER CODE INTERPRETATION
========================================== */

function getWeatherInfo(code, isDay) {

    const weatherConditions = {

        0: ["Clear Sky", isDay ? "☀️" : "🌙"],

        1: ["Mainly Clear", isDay ? "🌤️" : "🌙"],
        2: ["Partly Cloudy", "⛅"],
        3: ["Overcast", "☁️"],

        45: ["Foggy", "🌫️"],
        48: ["Rime Fog", "🌫️"],

        51: ["Light Drizzle", "🌦️"],
        53: ["Moderate Drizzle", "🌦️"],
        55: ["Dense Drizzle", "🌧️"],

        56: ["Freezing Drizzle", "🌧️"],
        57: ["Heavy Freezing Drizzle", "🌧️"],

        61: ["Light Rain", "🌦️"],
        63: ["Moderate Rain", "🌧️"],
        65: ["Heavy Rain", "🌧️"],

        66: ["Freezing Rain", "🌧️"],
        67: ["Heavy Freezing Rain", "🌧️"],

        71: ["Light Snow", "🌨️"],
        73: ["Moderate Snow", "❄️"],
        75: ["Heavy Snow", "❄️"],
        77: ["Snow Grains", "❄️"],

        80: ["Light Rain Showers", "🌦️"],
        81: ["Moderate Rain Showers", "🌧️"],
        82: ["Violent Rain Showers", "⛈️"],

        85: ["Snow Showers", "🌨️"],
        86: ["Heavy Snow Showers", "❄️"],

        95: ["Thunderstorm", "⛈️"],
        96: ["Thunderstorm with Hail", "⛈️"],
        99: ["Heavy Thunderstorm with Hail", "⛈️"]
    };

    return weatherConditions[code] ||
        ["Unknown Conditions", "🌡️"];
}


/* ==========================================
   8. DISPLAY CURRENT WEATHER
========================================== */

function displayCurrentWeather(location, weather) {

    const current = weather.current;

    const weatherInfo = getWeatherInfo(
        current.weather_code,
        current.is_day
    );

    // City and country

    cityName.textContent =
        `${location.name}, ${location.country}`;

    // Local date and time

    const date = new Date(current.time);

    weatherDate.textContent = new Intl.DateTimeFormat(
        "en-IN",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            timeZone: weather.timezone
        }
    ).format(date);

    // Main weather information

    weatherIcon.textContent = weatherInfo[1];

    temperature.textContent =
        formatTemperature(current.temperature_2m);

    weatherDescription.textContent = weatherInfo[0];

    // Weather details

    feelsLike.textContent =
        formatTemperature(current.apparent_temperature);

    feelsLikeDetail.textContent =
        formatTemperature(current.apparent_temperature);

    humidity.textContent =
        `${current.relative_humidity_2m}%`;

    windSpeed.textContent =
        `${current.wind_speed_10m} km/h`;

    // Make weather section visible

    if (weatherSection) {
        weatherSection.hidden = false;
    }
}


/* ==========================================
   9. DISPLAY SEVEN-DAY FORECAST
========================================== */

function displayForecast(weather) {

    const daily = weather.daily;

    forecastContainer.innerHTML = "";

    for (let i = 0; i < daily.time.length; i++) {

        const dateInfo = formatForecastDate(daily.time[i]);

        const dayName = i === 0
            ? "Today"
            : new Intl.DateTimeFormat("en-IN", {
                weekday: "short"
            }).format(dateInfo.date);

        const weatherInfo = getWeatherInfo(
            daily.weather_code[i],
            true
        );

        const maxTemp = Math.round(
            daily.temperature_2m_max[i]
        );

        const minTemp = Math.round(
            daily.temperature_2m_min[i]
        );

        // Create forecast card

        const card = document.createElement("div");
        card.className = "forecast-card";

        const day = document.createElement("p");
        day.className = "forecast-day";
        day.textContent = dayName;

        const date = document.createElement("p");
        date.className = "forecast-date";
        date.textContent = dateInfo.formatted;

        const icon = document.createElement("div");
        icon.className = "forecast-icon";
        icon.textContent = weatherInfo[1];

        const condition = document.createElement("p");
        condition.className = "forecast-condition";
        condition.textContent = weatherInfo[0];

        const temperatures = document.createElement("div");
        temperatures.className = "forecast-temperatures";

        const max = document.createElement("span");
        max.className = "forecast-max";
        max.textContent = `${maxTemp}°`;

        const min = document.createElement("span");
        min.className = "forecast-min";
        min.textContent = `${minTemp}°`;

        temperatures.append(max, min);

        card.append(
            day,
            date,
            icon,
            condition,
            temperatures
        );

        forecastContainer.appendChild(card);
    }
}


/* ==========================================
   10. UPDATE WEATHER DASHBOARD
========================================== */

function updateWeatherDashboard(location, weather) {

    currentLocationData = location;
    currentWeatherData = weather;

    displayCurrentWeather(location, weather);
    displayForecast(weather);
}


/* ==========================================
   11. RECENT SEARCH HISTORY
========================================== */

function getRecentSearches() {

    try {
        const searches = JSON.parse(
            localStorage.getItem(RECENT_SEARCHES_KEY)
        );

        return Array.isArray(searches) ? searches : [];

    } catch (error) {
        console.error("Search history error:", error);
        return [];
    }
}


function saveRecentSearch(location) {

    const searches = getRecentSearches();

    const newSearch = {
        name: location.name,
        country: location.country,
        latitude: location.latitude,
        longitude: location.longitude,
        timezone: location.timezone
    };

    // Remove duplicate city and coordinates

    const filteredSearches = searches.filter(item =>
        item.latitude !== newSearch.latitude ||
        item.longitude !== newSearch.longitude
    );

    filteredSearches.unshift(newSearch);

    const updatedSearches = filteredSearches.slice(
        0,
        MAX_RECENT_SEARCHES
    );

    localStorage.setItem(
        RECENT_SEARCHES_KEY,
        JSON.stringify(updatedSearches)
    );

    renderRecentSearches();
}


// Create recent search section dynamically

function renderRecentSearches() {

    let historyContainer =
        document.getElementById("recentSearches");

    if (!historyContainer) {

        historyContainer = document.createElement("section");

        historyContainer.id = "recentSearches";
        historyContainer.className = "recent-searches";

        const searchSection = searchForm?.parentElement;

        if (searchSection) {
            searchSection.appendChild(historyContainer);
        } else {
            return;
        }
    }

    const searches = getRecentSearches();

    historyContainer.innerHTML = "";

    if (searches.length === 0) {
        return;
    }

    const heading = document.createElement("h3");
    heading.textContent = "Recent Searches";

    historyContainer.appendChild(heading);

    const list = document.createElement("div");
    list.className = "recent-search-list";

    searches.forEach(location => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "recent-search-item";

        button.textContent =
            `${location.name}, ${location.country}`;

        button.addEventListener("click", () => {
            loadWeatherForLocation(location);
        });

        list.appendChild(button);
    });

    historyContainer.appendChild(list);
}


/* ==========================================
   12. LOAD WEATHER FOR SAVED LOCATION
========================================== */

async function loadWeatherForLocation(location) {

    setLoadingState(true);

    showStatus(
        `Fetching weather for ${location.name}...`
    );

    try {

        const weather = await getWeatherData(location);

        updateWeatherDashboard(location, weather);

        showStatus(
            `Weather updated successfully for ${location.name}.`
        );

    } catch (error) {

        showStatus(error.message);

        console.error("Weather Error:", error);

    } finally {

        setLoadingState(false);
    }
}


/* ==========================================
   13. LOADING STATE
========================================== */

function setLoadingState(isLoading) {

    if (searchButton) {

        searchButton.disabled = isLoading;

        searchButton.textContent =
            isLoading ? "LOADING..." : "SEARCH";
    }

    if (locationButton) {
        locationButton.disabled = isLoading;
    }
}


/* ==========================================
   14. CITY SEARCH
========================================== */

async function searchWeather(city) {

    const searchCity = city.trim();

    if (!searchCity) {

        showStatus("Please enter a city name.");

        cityInput.focus();

        return;
    }

    setLoadingState(true);

    showStatus(
        `Fetching weather information for ${searchCity}...`
    );

    try {

        const location = await getCityCoordinates(searchCity);

        const weather = await getWeatherData(location);

        updateWeatherDashboard(location, weather);

        saveRecentSearch(location);

        showStatus(
            `Weather updated successfully for ${location.name}.`
        );

        console.log("Location Data:", currentLocationData);
        console.log("Weather Data:", currentWeatherData);

    } catch (error) {

        showStatus(error.message);

        console.error("Weather API Error:", error);

    } finally {

        setLoadingState(false);
    }
}


/* ==========================================
   15. CURRENT LOCATION DETECTION
========================================== */

function getCurrentLocation() {

    if (!navigator.geolocation) {

        showStatus(
            "Geolocation is not supported by your browser."
        );

        return;
    }

    setLoadingState(true);

    showStatus("Detecting your current location...");

    navigator.geolocation.getCurrentPosition(

        async function (position) {

            try {

                const location = {
                    name: "Your Location",
                    country: "",
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude,
                    timezone: "auto"
                };

                const weather = await getWeatherData(location);

                updateWeatherDashboard(location, weather);

                showStatus(
                    "Current location weather retrieved successfully."
                );

            } catch (error) {

                showStatus(error.message);

                console.error("Location Weather Error:", error);

            } finally {

                setLoadingState(false);
            }
        },

        function (error) {

            let message = "Unable to detect your location.";

            if (error.code === 1) {
                message =
                    "Location permission denied. Please allow location access.";
            } else if (error.code === 2) {
                message = "Your location is currently unavailable.";
            } else if (error.code === 3) {
                message = "Location request timed out.";
            }

            showStatus(message);

            setLoadingState(false);
        },

        {
            enableHighAccuracy: false,
            timeout: 10000,
            maximumAge: 300000
        }
    );
}


/* ==========================================
   16. DARK AND LIGHT THEME
========================================== */

function applyTheme(theme) {

    document.body.dataset.theme = theme;

    if (themeToggle) {

        themeToggle.textContent =
            theme === "dark" ? "☀️" : "🌙";

        themeToggle.setAttribute(
            "aria-label",
            theme === "dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
        );
    }

    localStorage.setItem(THEME_KEY, theme);
}


function initializeTheme() {

    const savedTheme = localStorage.getItem(THEME_KEY);

    const theme =
        savedTheme === "light" || savedTheme === "dark"
            ? savedTheme
            : "dark";

    applyTheme(theme);
}


function toggleTheme() {

    const currentTheme =
        document.body.dataset.theme || "dark";

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);
}


/* ==========================================
   17. EVENT LISTENERS
========================================== */

// Search form

searchForm.addEventListener("submit", function (event) {

    event.preventDefault();

    searchWeather(cityInput.value);

});


// Current location button

if (locationButton) {

    locationButton.addEventListener("click", function () {

        getCurrentLocation();

    });
}


// Theme toggle button

if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        toggleTheme();

    });
}


/* ==========================================
   18. INITIALIZE APPLICATION
========================================== */

function initializeApp() {

    initializeTheme();

    renderRecentSearches();

    console.log("Weather App initialized successfully.");

}

initializeApp();

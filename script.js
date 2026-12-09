
"use strict";

// ==========================================
// 1. API CONFIGURATION
// ==========================================

const GEOCODING_API =
    "https://geocoding-api.open-meteo.com/v1/search";

const WEATHER_API =
    "https://api.open-meteo.com/v1/forecast";

// ==========================================
// 2. GLOBAL VARIABLES
// ==========================================

let currentWeatherData = null;
let currentLocationData = null;

// ==========================================
// 3. DOM ELEMENTS
// ==========================================

const searchForm = document.getElementById("searchForm");
const cityInput = document.getElementById("cityInput");
const searchButton = document.getElementById("searchButton");
const statusMessage = document.getElementById("statusMessage");

const cityName = document.getElementById("cityName");
const weatherDate = document.getElementById("weatherDate");
const weatherIcon = document.getElementById("weatherIcon");
const temperature = document.getElementById("temperature");
const weatherDescription = document.getElementById("weatherDescription");

const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const feelsLikeDetail = document.getElementById("feelsLikeDetail");

// ==========================================
// 4. CITY GEOCODING API
// ==========================================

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
        throw new Error("Unable to find city.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("City not found. Please check the city name.");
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

// ==========================================
// 5. WEATHER API
// ==========================================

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
        throw new Error("Unable to retrieve weather information.");
    }

    const data = await response.json();

    if (!data.current || !data.daily) {
        throw new Error("Weather data is incomplete.");
    }

    return data;
}

// ==========================================
// 6. WEATHER CODE INTERPRETATION
// ==========================================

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

    return weatherConditions[code] || ["Unknown Conditions", "🌡️"];
}

// ==========================================
// 7. DISPLAY CURRENT WEATHER
// ==========================================

function displayCurrentWeather(location, weather) {

    const current = weather.current;

    const weatherInfo = getWeatherInfo(
        current.weather_code,
        current.is_day
    );

    // City and country
    cityName.textContent =
        `${location.name}, ${location.country}`;

    // Date and time from API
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
        `${Math.round(current.temperature_2m)}°C`;

    weatherDescription.textContent = weatherInfo[0];

    // Weather details
    feelsLike.textContent =
        `${Math.round(current.apparent_temperature)}°C`;

    feelsLikeDetail.textContent =
        `${Math.round(current.apparent_temperature)}°C`;

    humidity.textContent =
        `${current.relative_humidity_2m}%`;

    windSpeed.textContent =
        `${current.wind_speed_10m} km/h`;
}

// ==========================================
// 8. SEARCH WEATHER
// ==========================================

async function searchWeather(city) {

    const searchCity = city.trim();

    if (!searchCity) {
        statusMessage.textContent = "Please enter a city name.";
        cityInput.focus();
        return;
    }

    searchButton.disabled = true;
    searchButton.textContent = "LOADING...";

    statusMessage.textContent =
        `Fetching weather information for ${searchCity}...`;

    try {

        const location = await getCityCoordinates(searchCity);

        const weather = await getWeatherData(location);

        currentLocationData = location;
        currentWeatherData = weather;

        // Display weather on dashboard
        displayCurrentWeather(location, weather);

        statusMessage.textContent =
            `Weather updated successfully for ${location.name}.`;

        console.log("Location Data:", currentLocationData);
        console.log("Weather Data:", currentWeatherData);

    } catch (error) {

        statusMessage.textContent = error.message;

        console.error("Weather API Error:", error);

    } finally {

        searchButton.disabled = false;
        searchButton.textContent = "SEARCH";
    }
}

// ==========================================
// 9. SEARCH FORM EVENT
// ==========================================

searchForm.addEventListener("submit", function (event) {

    event.preventDefault();

    searchWeather(cityInput.value);

});

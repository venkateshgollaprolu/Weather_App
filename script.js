
"use strict";

// ==========================================
// WEATHER APP
// STAGE 04: OPEN-METEO API INTEGRATION
// ==========================================


// ==========================================
// API CONFIGURATION
// ==========================================

const GEOCODING_API =
    "https://geocoding-api.open-meteo.com/v1/search";

const WEATHER_API =
    "https://api.open-meteo.com/v1/forecast";


// ==========================================
// GLOBAL VARIABLES
// ==========================================

let currentWeatherData = null;

let currentLocationData = null;


// ==========================================
// DOM ELEMENTS
// ==========================================

const searchForm = document.getElementById("searchForm");

const cityInput = document.getElementById("cityInput");

const searchButton = document.getElementById("searchButton");

const statusMessage = document.getElementById("statusMessage");


// ==========================================
// API 1: CITY GEOCODING
// Convert city name into coordinates
// ==========================================

async function getCityCoordinates(city) {

    const params = new URLSearchParams({

        name: city,

        count: "1",

        language: "en",

        format: "json"

    });

    const url = `${GEOCODING_API}?${params.toString()}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(
            `Geocoding request failed. HTTP ${response.status}.`
        );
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
// API 2: FETCH WEATHER DATA
// Retrieve current weather and forecast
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

    const url = `${WEATHER_API}?${params.toString()}`;

    const response = await fetch(url);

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


// ==========================================
// MAIN FUNCTION: SEARCH WEATHER
// ==========================================

async function searchWeather(city) {

    const searchCity = city.trim();

    if (!searchCity) {

        statusMessage.textContent =
            "Please enter a city name.";

        cityInput.focus();

        return;

    }

    // Show loading state
    searchButton.disabled = true;

    searchButton.textContent = "LOADING...";

    statusMessage.textContent =
        `Fetching weather information for ${searchCity}...`;

    try {

        // Step 1: Get city coordinates
        const location = await getCityCoordinates(searchCity);

        // Step 2: Fetch weather using coordinates
        const weather = await getWeatherData(location);

        // Store successful API responses
        currentLocationData = location;

        currentWeatherData = weather;

        // Display successful retrieval message
        statusMessage.textContent =
            `Weather data retrieved successfully for ${location.name}, ${location.country}.`;

        // Log data for development verification
        console.log("Location Data:", currentLocationData);

        console.log("Weather Data:", currentWeatherData);

    } catch (error) {

        // Handle API and network errors
        currentWeatherData = null;

        currentLocationData = null;

        statusMessage.textContent = error.message;

        console.error("Weather API Error:", error);

    } finally {

        // Restore search button
        searchButton.disabled = false;

        searchButton.textContent = "SEARCH";

    }

}


// ==========================================
// SEARCH FORM EVENT
// ==========================================

searchForm.addEventListener("submit", function (event) {

    event.preventDefault();

    searchWeather(cityInput.value);

});

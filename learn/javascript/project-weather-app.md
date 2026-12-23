# Project: Weather App

A free JavaScript lesson from CoderGallery: https://codergallery.com/learn/javascript/project-weather-app

Build a **Weather App** that fetches real data from an API! This ties together everything you've learned: async/await, DOM manipulation, error handling, and more. 🌤️

**Features:**
- Search by city name
- Display temperature, humidity, wind speed
- Weather icon/emoji
- Recent searches (localStorage)
- Loading and error states
- Responsive design

**What you'll practice:**
- Fetch API with async/await
- Error handling
- DOM manipulation
- LocalStorage
- Template literals for HTML
- User input handling

**This is a real-world project** that you can put on your portfolio and show to employers! 🚀

## Example

```js
// Weather App — complete implementation
const API_KEY = "your_api_key"; // Get free key from openweathermap.org
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// Get weather emoji based on condition
function getWeatherEmoji(condition) {
  const emojis = {
    Clear: "☀️",
    Clouds: "☁️",
    Rain: "🌧️",
    Drizzle: "🌦️",
    Thunderstorm: "⛈️",
    Snow: "🌨️",
    Mist: "🌫️",
    Fog: "🌫️",
  };
  return emojis[condition] || "🌍";
}

// Fetch weather data
async function getWeather(city) {
  const display = document.getElementById("weatherDisplay");
  
  try {
    display.innerHTML = '<p class="loading">⏳ Loading...</p>';
    
    const response = await fetch(
      `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`
    );
    
    if (!response.ok) {
      throw new Error(response.status === 404 
        ? "City not found 🔍" 
        : "Failed to fetch weather");
    }
    
    const data = await response.json();
    const emoji = getWeatherEmoji(data.weather[0].main);
    
    display.innerHTML = `
      <div class="weather-card">
        <h2>${emoji} ${data.name}, ${data.sys.country}</h2>
        <p class="temp">${Math.round(data.main.temp)}°C</p>
        <p class="desc">${data.weather[0].description}</p>
        <div class="details">
          <span>💧 ${data.main.humidity}%</span>
          <span>🌬️ ${data.wind.speed} m/s</span>
          <span>🌡️ Feels like ${Math.round(data.main.feels_like)}°C</span>
        </div>
      </div>
    `;
    
    // Save to recent searches
    saveRecentSearch(city);
    console.log(`Weather loaded for ${data.name}!`);
    
  } catch (error) {
    display.innerHTML = `<p class="error">❌ ${error.message}</p>`;
    console.error("Weather error:", error);
  }
}

// Recent searches with localStorage
function saveRecentSearch(city) {
  let recent = JSON.parse(localStorage.getItem("recentCities")) || [];
  recent = [city, ...recent.filter(c => c !== city)].slice(0, 5);
  localStorage.setItem("recentCities", JSON.stringify(recent));
}

// Form handling
document.getElementById("searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const city = document.getElementById("cityInput").value.trim();
  if (city) getWeather(city);
});

console.log("Weather app ready! 🌤️ Search for a city!");
```

Output:

```
Weather app ready! 🌤️ Search for a city!
Weather loaded for Lahore!
☀️ Lahore, PK
32°C
Clear sky
💧 45% | 🌬️ 3.5 m/s | 🌡️ Feels like 35°C
```

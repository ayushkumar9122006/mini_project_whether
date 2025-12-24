// 🌦️ WeatherNow App - Uses fetch, async/await, DOM, and events

const API_KEY = "31f31f1ec2a85c52532710aaacb4483e"; // 🔑 Replace with your OpenWeatherMap API key
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResult");

// 🌐 Fetch Weather Data using async/await
async function fetchWeather(city) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city},IN&appid=${API_KEY}&units=metric`
    );
    
    // Wait for promise to resolve to JSON
    const data = await response.json();
    console.log(data);
    
    // Check if valid city
    if (data.cod !== 200) {
      throw new Error(data.message);
    }

    displayWeather(data);
  } catch (error) {
    weatherResult.innerHTML = `<p style="color:red;">❌ ${error.message}</p>`;
  }
}

// 🧱 DOM Update Function
function displayWeather(data) {
  const { name, main, weather, wind ,sys} = data;
  const sunrise=new Date(sys.sunrise*1000).toLocaleTimeString()
  weatherResult.innerHTML = `
    <h2>${name}</h2>
    <img src="https://openweathermap.org/img/wn/${weather[0].icon}@2x.png" />
    <p><strong>${weather[0].main}</strong> - ${weather[0].description}</p>
    <p>🌡️ Temp: ${main.temp} °C</p>
    <p>💧 Humidity: ${main.humidity}%</p>
    <p>🌬️ Wind: ${wind.speed} m/s</p>
    <p> &#x1F305 sunrise time: ${sunrise} </p>
  `;
}

// ⚡ Event Listener
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    weatherResult.innerHTML = `<p>Loading...</p>`;
    fetchWeather(city); // trigger async call
  } else {
    weatherResult.innerHTML = `<p style="color:red;">Please enter a city name.</p>`;
  }
});

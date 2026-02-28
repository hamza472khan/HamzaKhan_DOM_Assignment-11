const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const resultDiv = document.getElementById("result");

const API_KEY = "YOUR_API_KEY";

// Fetch weather function
async function getWeather(city) {
  resultDiv.innerHTML = "";
  resultDiv.className = "";

  const loadingText = document.createElement("p");
  loadingText.textContent = "Loading...";
  loadingText.classList.add("loading");
  resultDiv.appendChild(loadingText);

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    displayWeather(data);

    localStorage.setItem("lastCity", city);
  } catch (error) {
    showError("City not found");
  }
}

// Display weather data
function displayWeather(data) {
  resultDiv.innerHTML = "";
  resultDiv.classList.add("success");

  const cityName = document.createElement("h2");
  cityName.textContent = data.name;

  const temperature = document.createElement("p");
  temperature.textContent = `Temperature: ${data.main.temp} °C`;

  const description = document.createElement("p");
  description.textContent = `Description: ${data.weather[0].description}`;

  const humidity = document.createElement("p");
  humidity.textContent = `Humidity: ${data.main.humidity}%`;

  resultDiv.appendChild(cityName);
  resultDiv.appendChild(temperature);
  resultDiv.appendChild(description);
  resultDiv.appendChild(humidity);
}

// Show error
function showError(message) {
  resultDiv.innerHTML = "";
  resultDiv.classList.add("error");

  const errorText = document.createElement("p");
  errorText.textContent = message;

  resultDiv.appendChild(errorText);
}

// Button click
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city !== "") {
    getWeather(city);
  }
});

// Enter key support
cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    searchBtn.click();
  }
});

// Load last searched city
window.addEventListener("load", () => {
  const lastCity = localStorage.getItem("lastCity");
  if (lastCity) {
    cityInput.value = lastCity;
    getWeather(lastCity);
  }
});

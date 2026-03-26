const API_KEY = "596ac9040c0340990c3ce477b4653fa9";

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const resultCard = document.getElementById("weatherResult");
  const errorMsg = document.getElementById("errorMsg");

  resultCard.classList.add("hidden");
  errorMsg.classList.add("hidden");

  if (!city) return;

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.cod !== 200) {
      errorMsg.classList.remove("hidden");
      return;
    }

    document.getElementById("cityName").textContent
      = `${data.name}, ${data.sys.country}`;
    document.getElementById("description").textContent
      = data.weather[0].description;
    document.getElementById("temperature").textContent
      = `${Math.round(data.main.temp)}°C`;
    document.getElementById("humidity").textContent
      = `💧 Humidity: ${data.main.humidity}%`;
    document.getElementById("wind").textContent
      = `💨 Wind: ${data.wind.speed} km/h`;

    resultCard.classList.remove("hidden");

  } catch (err) {
    errorMsg.classList.remove("hidden");
  }
}

document.getElementById("cityInput")
  .addEventListener("keydown", e => {
    if (e.key === "Enter") getWeather();
  });
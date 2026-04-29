
const apiKey = "760d2c557088ff7f4bd590c18f9c390d";

async function getWeather() {
    const city = document.getElementById("city").value.trim();
    const weatherBox = document.getElementById("weatherBox");

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    try {
        weatherBox.innerHTML = `<p class="default-text">Loading...</p>`;

        const res = await fetch(url);
        const data = await res.json();

        if (data.cod !== 200) {
            weatherBox.innerHTML = `<p class="default-text">City not found...</p>`;
            return;
        }

        const temp = Math.round(data.main.temp);
        const desc = data.weather[0].description;
        const humidity = data.main.humidity;
        const wind = data.wind.speed;
        const icon = data.weather[0].icon;

        weatherBox.innerHTML = `
            <img src="https://openweathermap.org/img/wn/${icon}@2x.png" class="weather-icon">
            <div class="temp">${temp}°C</div>
            <div class="city-name">${data.name}</div>
            <div class="desc">${desc}</div>

            <div class="extra-info">
                <div class="info-box">
                    <h4>Humidity</h4>
                    <p>${humidity}%</p>
                </div>
                <div class="info-box">
                    <h4>Wind</h4>
                    <p>${wind} km/h</p>
                </div>
            </div>
        `;
    } catch (error) {
        weatherBox.innerHTML = `<p class="default-text">Error fetching weather data</p>`;
    }
}

// Enter key support
document.getElementById("city").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        getWeather();
    }
});
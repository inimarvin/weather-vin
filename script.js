const apiKey = "587e91670891565a13d876a47ac45cac";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    try {
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        
        if (!response.ok) {
            throw new Error("Kota tidak ditemukan");
        }

        const data = await response.json();

        // Update Informasi Teks
        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + " km/j";
        document.querySelector(".description").innerHTML = data.weather[0].description;

        // Logika Penggantian Ikon Berdasarkan Kondisi
        const condition = data.weather[0].main;
        weatherIcon.className = "weather-icon la la-5x"; // Reset class

        if (condition === "Clouds") {
            weatherIcon.classList.add("la-cloud");
        } else if (condition === "Clear") {
            weatherIcon.classList.add("la-sun");
        } else if (condition === "Rain") {
            weatherIcon.classList.add("la-cloud-showers-heavy");
        } else if (condition === "Drizzle") {
            weatherIcon.classList.add("la-cloud-rain");
        } else if (condition === "Mist" || condition === "Haze") {
            weatherIcon.classList.add("la-smog");
        } else if (condition === "Thunderstorm") {
            weatherIcon.classList.add("la-bolt");
        }

    } catch (error) {
        alert(error.message);
    }
}

searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

searchBox.addEventListener("keypress", (e) => {
    if (e.key === "Enter") checkWeather(searchBox.value);
});
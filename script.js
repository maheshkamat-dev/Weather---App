const apiKey = "fd13b491375fb3f4dbba215f22d35c4d";

async function getWeather() {

    const city = document.getElementById("city").value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    document.getElementById("weather").innerHTML = `
        <h2>⏳ Loading...</h2>
    `;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        if (data.cod != 200) {

            document.getElementById("weather").innerHTML = `
            <h2>❌ City Not Found</h2>
            <p>Check spelling and try again.</p>
            `;
            return;
        }

        const icon = data.weather[0].icon;

        document.getElementById("weather").innerHTML = `

        <h2>📍 ${data.name}</h2>

        <img src="https://openweathermap.org/img/wn/${icon}@4x.png">

        <h1>${Math.round(data.main.temp)}°C</h1>

        <p>🌡️ Feels Like : ${Math.round(data.main.feels_like)}°C</p>

        <p>☁️ ${data.weather[0].description}</p>

        <p>💧 Humidity : ${data.main.humidity}%</p>

        <p>🌬️ Wind : ${data.wind.speed} m/s</p>

        <p>📊 Pressure : ${data.main.pressure} hPa</p>

        <p>👁️ Visibility : ${(data.visibility/1000).toFixed(1)} km</p>

        `;
    }

    catch(error){

        document.getElementById("weather").innerHTML=`
        <h2>⚠️ Something Went Wrong</h2>
        `;

    }

}

document.getElementById("city").addEventListener("keypress",function(event){

    if(event.key==="Enter"){

        getWeather();

    }

});
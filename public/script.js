async function getWeather() {

    const city = document.getElementById("city").value;

    const result = document.getElementById("result");

    if(city===""){

        result.innerHTML="Please enter city.";

        return;

    }

    try{

        const response = await fetch(`/weather?city=${city}`);

        const data = await response.json();

        if(data.message){

            result.innerHTML=data.message;

            return;

        }

        result.innerHTML=`

        <h2>${data.name}</h2>

        <p>🌡 Temperature : ${data.main.temp} °C</p>

        <p>☁ Weather : ${data.weather[0].main}</p>

        <p>💧 Humidity : ${data.main.humidity}%</p>

        <p>🌬 Wind : ${data.wind.speed} m/s</p>

        `;

    }

    catch{

        result.innerHTML="Unable to fetch weather.";

    }

}
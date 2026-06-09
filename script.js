async function getWeather(){

    const city = document.getElementById("city").value;

    const apiKey = "d79afd34f4e4ebd0cf0cf3c8c42c699e";

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(url);

        const data = await response.json();

        document.getElementById("cityName").innerText =
        data.name;

        document.getElementById("temp").innerText =
        data.main.temp;

        document.getElementById("humidity").innerText =
        data.main.humidity;

        document.getElementById("wind").innerText =
        data.wind.speed;

        document.getElementById("condition").innerText =
        data.weather[0].main;

    }
    catch(error){

        alert("City not found");

    }
}

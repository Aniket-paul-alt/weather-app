const w_city = document.querySelector(".weather_city")
const w_dt = document.querySelector(".weather_date_time")
const w_forecast = document.querySelector(".weather_forecast")
const w_icon = document.querySelector(".weather_icon")
const w_temp = document.querySelector(".weather_temperature")
const w_min_temp = document.querySelector(".weather_min")
const w_max_temp = document.querySelector(".weather_max")
const w_feels = document.querySelector(".weather_feelsLike")
const w_humidity = document.querySelector(".weather_humidity")
const w_wind = document.querySelector(".weather_wind")
const w_pressure = document.querySelector(".weather_pressure")
const w_sunrise = document.querySelector(".weather_sunrise")
const w_sunset = document.querySelector(".weather_sunset")
let formattedDate, sunriseTime, sunsetTime
let city = "howrah"


function getCountryName(countryCode) {
    return new Intl.DisplayNames(['en'], { type: 'region' }).of(countryCode)
}

function getTimeAndDate(dt, sunrise, sunset) {
    const curDate = new Date(dt * 1000); // Convert seconds to milliseconds
    const curSunrise = new Date(sunrise * 1000); 
    const curSunset = new Date(sunset * 1000); 
    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
    };
    const optionsSun = {
        hour: "numeric",
        minute: "numeric",
    };

    const formatter = new Intl.DateTimeFormat("en-US", options);
    const formatterSunrise = new Intl.DateTimeFormat("en-US", optionsSun);
    const formatterSunset = new Intl.DateTimeFormat("en-US", optionsSun);
    formattedDate = formatter.format(curDate);
    sunriseTime = formatterSunrise.format(curSunrise);
    sunsetTime = formatterSunset.format(curSunset);
    return {formattedDate, sunriseTime, sunsetTime}
    // return formattedDate;
}

function convertKelvinToCelcius(temp){
    return temp.toFixed() - 273
}

function convertMeterSecToKMPH(speed){
    const convertedSpeed = (speed*3600)/1000
    return convertedSpeed.toFixed(2)
}

function convertHPAToATM(pressure){
    return (pressure*0.000987).toFixed(2)
}

document.querySelector(".weather_search").addEventListener("submit",(e)=>{
    e.preventDefault()
    const cityName = document.querySelector(".city_name")
    city = cityName.value
    getWeatherData()
    cityName.value = ""
})


const getWeatherData = async () => {
    try {
        // const API = `http://api.weatherapi.com/v1/current.json?key=e8cee2c8541142dfb8464328240209&q=howrah&aqi=yes`
        const API = `https://api.openweathermap.org/data/2.5/weather?q=${city}&APPID=adbef470a819cb83d857bffc6a2a4f1d`
        const res = await fetch(API)
        const data = await res.json()
        // console.log(data);

        const { dt, main, name, sys, weather, wind } = data
        console.log(dt);
        console.log(main);
        console.log(name);
        console.log(sys);
        console.log(weather);
        console.log(wind);

        const {formattedDate, sunriseTime, sunsetTime} = getTimeAndDate(dt, sys.sunrise, sys.sunset)

        w_city.innerHTML = `${name}, ${getCountryName(sys.country)}`
        w_dt.innerHTML = `${formattedDate} IST`

        w_temp.innerHTML = `${convertKelvinToCelcius(main.temp)}&#176C`
        w_max_temp.innerHTML = `Max : ${convertKelvinToCelcius(main.temp_max)}&#176C`
        w_min_temp.innerHTML = `Min : ${convertKelvinToCelcius(main.temp_min)}&#176C`

        w_feels.innerHTML = `${convertKelvinToCelcius(main.feels_like)}&#176C`
        w_humidity.innerHTML = `${main.humidity}%`
        w_wind.innerHTML = `${convertMeterSecToKMPH(wind.speed)} km/h`
        w_pressure.innerHTML = `${convertHPAToATM(main.pressure)} atm`

        w_sunrise.innerHTML = `Sunrise : ${sunriseTime} IST 🌄`
        w_sunset.innerHTML = `Sunset : ${sunsetTime} IST 🌇`

        w_forecast.innerHTML = `${weather[0].description}`
        w_icon.innerHTML = `<img src="http://openweathermap.org/img/wn/${weather[0].icon}@4x.png" />`

    } catch (error) {
        console.error(error);
        
    }
}



document.body.addEventListener("load", getWeatherData())
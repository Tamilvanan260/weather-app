import { useEffect, useState } from "react";
import axios from "axios";

import Weather from "./Componentes/weather";
import Nav from "./Componentes/Nav";

import "./App.css";



function App() {

    const [city, setCity] = useState("")

    const [weatherData, setWeatherData] = useState(null);
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const [unit, setUnit] = useState("C");
    const [aqi, setAqi] = useState(null);

    const API_KEY = "79ea3e7d796dbc6fddf57701a64108aa";

    function handleCity(evt) {
        setCity(evt.target.value)
    }

    function getWeather(searchCity) {
        if (!searchCity.trim()) {
            setError("Please enter a city name.")
            return;
        }
        setLoading(true)
        setError("")

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${searchCity.trim()}&appid=${API_KEY}&units=metric`;

        axios
            .get(url)
            .then(function (response) {
                setWeatherData(response.data)
                setLoading(false)
                const { lat, lon } = response.data.coord;
                const aqiUrl = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`;

                axios
                    .get(aqiUrl)
                    .then(function (aqiRes) {
                        setAqi(aqiRes.data.list[0].main.aqi);
                    })
                    .catch(function () {
                        setAqi(null);
                    });
            })
            .catch(function () {
                setError("City not found! Please check the spelling.")
                setLoading(false)
            })

    }

    function handleSubmit(evt) {
        evt.preventDefault(); // Page reload aagama thadukkum
        getWeather(city);
    }

    function handleQuickCity(cityName) {
        setCity(cityName);
        getWeather(cityName);
    }

    // Page open aagumpothu default-aa "London" load aagum
    useEffect(function () {
        getWeather("London");
    }, []);

    return (
        <>
            <Nav
                city={city}
                handleCity={handleCity}
                handleSubmit={handleSubmit}
                unit={unit}
                setUnit={setUnit}
                handleQuickCity={handleQuickCity} />


            <main>
                <Weather
                    weatherData={weatherData}
                    loading={loading}
                    error={error}
                    unit={unit}
                    aqi={aqi} />
            </main>



            <footer className="text-center text-xs text-gray-500 py-4">
                Data from OpenWeatherMap
            </footer>


        </>
    );

}


export default App;

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faDroplet,
    faWind,
    faEye,
    faGaugeHigh,
    faSun,
    faLeaf,
} from "@fortawesome/free-solid-svg-icons";

function Weather({ weatherData, unit, loading, error, aqi }) {
    const formatTemp = (temp) =>
        temp === "" ? "" : unit === "C" ? `${Math.round(temp)} °C` : `${((temp * 9) / 5 + 32).toFixed(1)} °F`;

    function formatTime(timestamp) {
        return new Date(timestamp * 1000).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });
    }
    if (loading) {
        return <p className="text-center mt-10 text-gray-500">Loading weather...</p>;
    }

    if (!weatherData) {
        return error ? (
            <p className="text-center mt-10 text-red-600">{error}</p>
        ) : null;
    }

    const windKmh = Math.round(weatherData.wind.speed * 3.6);

    const aqiInfo = {
        1: { text: "Good • Low risk", color: "bg-emerald-500" },
        2: { text: "Fair • Low risk", color: "bg-lime-500" },
        3: { text: "Moderate", color: "bg-yellow-500" },
        4: { text: "Poor", color: "bg-orange-500" },
        5: { text: "Very Poor", color: "bg-red-500" },
    };

    return (

        <section className="max-w-6xl mx-auto p-5">

            {
                error && (
                    <div className="bg-red-100 text-red-700 px-4 py-2 rounded-lg text-sm">
                        {error}
                    </div>
                )}


            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Main Hero Card */}
                <div className="bg-gradient-to-br from-sky-100 to-blue-200 rounded-2xl p-6 my-4 lg:my-12 shadow-sm flex flex-col justify-between ">
                    <div className="mb-5">
                        <h1 className="font-bold text-xl mb-1">{weatherData.name}, {weatherData.sys.country}</h1>
                        <p className="text-sm ">Updated just now</p>
                    </div>
                    <div className="mb-5 flex items-center justify-between ">
                        <div >
                            <h1 className="text-5xl font-bold mb-1">{formatTemp(weatherData.main.temp)}</h1>
                            <p className="text-sm font-medium text-gray-700 capitalize mt-1">{weatherData.weather[0].description}</p>
                        </div>
                        <img
                            src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
                            alt={weatherData.weather[0].description}
                            className="w-28 h-28"
                        />
                    </div>

                    <p className="text-sm text-gray-700">
                        Feels like {formatTemp(weatherData.main.feels_like)} |
                        H:{" "} {formatTemp(weatherData.main.temp_max)}•
                        L:{" "} {formatTemp(weatherData.main.temp_min)}</p>

                </div>


                {/* 6 Metric Cards */}
                <div className="grid grid-cols-2 gap-4 lg:col-span-2 sm:grid-cols-3 my-10 ">

                    {/* 1. Humidity */}
                    <div className="bg-white p-4 rounded-xl shadow-md ">
                        <p className="text-xs text-gray-500 mb-5">
                            <FontAwesomeIcon icon={faDroplet} className="text-blue-500 mr-1" />
                            Humidity</p>
                        <p className="text-2xl font-bold">{weatherData.main.humidity}%</p>
                        <div className="broder w-full bg-gray-300 h-2 rounded-full mt-4">
                            <p className="bg-indigo-500 h-2 rounded-full"
                                style={{ width: `${weatherData.main.humidity}%` }}></p>
                        </div>
                    </div>

                    {/* 2. Wind Speed */}
                    <div className="bg-white p-4 rounded-xl shadow-md ">
                        <p className="text-xs text-gray-500 mb-5">
                            <FontAwesomeIcon icon={faWind} className="text-sky-500 mr-1" />
                            Wind Speed</p>
                        <p className="text-2xl font-bold">{windKmh} km/h</p>
                        <p className="text-xs text-gray-500 mt-4 ">
                            {windKmh < 10
                                ? "Light breeze"
                                : windKmh <= 25
                                    ? "Moderate breeze"
                                    : "Strong wind"}
                        </p>
                    </div>

                    {/* 3. Air Quality (AQI) */}
                    <div className="bg-white p-4 rounded-xl shadow-md">
                        <p className="text-xs text-gray-500 mb-5">
                            <FontAwesomeIcon icon={faLeaf} className="text-emerald-500 mr-1" />
                            Air Quality
                        </p>
                        <p className="text-2xl font-bold">{aqi ? `${aqi} / 5 AQI` : "--"}</p>
                        <div className="w-full bg-gray-200 h-2 rounded-full mt-3">
                            <div
                                className={`${aqiInfo[aqi]?.color || "bg-gray-300"} h-2 rounded-full`}
                                style={{ width: aqi ? `${aqi * 20}%` : "0%" }}
                            />
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                            {aqiInfo[aqi]?.text || "Unavailable"}
                        </p>
                    </div>

                    {/* 4. Visibility */}
                    <div className="bg-white p-4 rounded-xl shadow-md ">
                        <p className="text-xs text-gray-500 mb-5">
                            <FontAwesomeIcon icon={faEye} className="text-purple-500 mr-1" />
                            Visibility</p>
                        <p className="text-2xl font-bold">{(weatherData.visibility / 1000).toFixed(1)} km</p>
                        <p className="text-xs text-gray-500 mt-4 ">{weatherData.visibility >= 5000 ? "Clear View" : "Low Visibility"}</p>

                    </div>


                    {/* 5. Pressure */}
                    <div className="bg-white p-4 rounded-xl shadow-md ">
                        <p className="text-xs text-gray-500 mb-5">
                            <FontAwesomeIcon icon={faGaugeHigh} className="text-teal-500 mr-1" />
                            Pressure</p>
                        <p className="text-2xl font-bold">{weatherData.main.pressure} hPa</p>
                        <p className="text-xs text-gray-500 mt-4 ">{weatherData.main.pressure < 1005
                            ? "Low pressure"
                            : weatherData.main.pressure <= 1020
                                ? "Stable"
                                : "High pressure"}</p>

                    </div>


                    {/* 6. Sunrise */}
                    <div className="bg-white p-4 rounded-xl shadow-md ">
                        <p className="text-xs text-gray-500 mb-5">
                            <FontAwesomeIcon icon={faSun} className="text-amber-500 mr-1" />
                            Sunrise</p>
                        <p className="text-2xl font-bold">{formatTime(weatherData.sys.sunrise)}</p>
                        <p className="text-xs text-gray-500 mt-4 ">Morning</p>

                    </div>

                </div>
            </div>
        </section>
    )
}

export default Weather; 
import logo from "../assests/images/logo.webp"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";


const QUICK_CITIES = ["London", "Chennai", "Coimbatore", "Tokyo", "New York"];

// getDate 
function Nav({ city, handleCity, handleSubmit, unit, setUnit, handleQuickCity }) {
    const today = new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
        year: "numeric",
    });

    return (
        <header className="sticky top-0 z-50 bg-gradient-to-r from-white/90 via-sky-50/90 to-white/90 backdrop-blur-md shadow-sm border-b border-slate-200">
            <nav className="p-3 md:p-4 md:flex md:justify-between md:items-center relative">
                {/* Header */}
                <div className="flex items-center  mb-3 md:mb-0 ">
                    <img src={logo} alt="logo" className="h-9 w-auto"></img>
                    <div className="ml-2">
                        <h1 className="font-bold text-lg  ">SkyPulse / Weather Report</h1>
                        <p className="md:block md:text-sm hidden">Live forecast for your location  </p>
                    </div>
                </div>

                <div>
                    {/* Search */}
                    <form onSubmit={handleSubmit} className="flex items-center gap-2 pr-24 md:pr-0 mb-2">
                        <div className="flex-1 min-w-0">
                            <input
                                type="text"
                                placeholder="Search city..."
                                className="bg-slate-100 border w-full border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-sky-400"
                                value={city}
                                onChange={handleCity}
                            />
                        </div>
                        <button
                            type="submit"
                            className="bg-sky-500 hover:bg-sky-600 text-white px-3 md:px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-1.5 transition shrink-0"
                        >
                            <FontAwesomeIcon icon={faMagnifyingGlass} />Search
                        </button>
                    </form>

                    {/* Quick cities */}
                    <div className="flex items-center gap-2 overflow-x-auto pb-1 mt-5   ">
                        <p className="text-xs text-gray-400 shrink-0">Quick cities:</p>
                        {
                            QUICK_CITIES.map((cityName) => {
                                return (
                                    <button
                                        type="button"
                                        onClick={() => handleQuickCity(cityName)}
                                        key={cityName}
                                        className="text-xs border p-1  bg-slate-100  hover:bg-sky-100 hover:text-sky-700 text-gray-700 px-3 py-1 rounded-full transition shrink-0"
                                    >
                                        {cityName}
                                    </button>
                                )
                            })
                        }
                    </div>
                </div>

                {/* Date and Unit  */}
                <div className="text-right absolute md:relative top-[62px] right-3 md:top-0 md:right-0">
                    <p className="font-medium md:block hidden">{today}</p>
                    <div className="inline-flex items-center bg-slate-100 p-1 rounded-xl border border-gray-200 md:mt-1">
                        <span
                            onClick={() => setUnit("C")}
                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${unit === "C" ? "bg-white font-bold text-sky-600 shadow-sm" : "text-gray-500 hover:text-gray-800"}`}
                        >
                            °C
                        </span>

                        <span
                            onClick={() => setUnit("F")}
                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${unit === "F" ? "bg-white font-bold text-sky-600 shadow-sm" : "text-gray-500 hover:text-gray-800"}`}
                        >
                            °F
                        </span>
                    </div>
                </div>


            </nav>
        </header>
    )
}

export default Nav;
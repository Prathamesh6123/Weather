import sun from "../assets/sun.png";
import Clock from "./Clock";
import sunrise from "../assets/sunrise.png";
import sunset from "../assets/sunset.png";
import sunny from "../assets/sunny.png";
import humidity from "../assets/humidity.png";
import Pressure from "../assets/pressure.png";
import Wind from "../assets/windspeed.png";
import uv from "../assets/uv.png";
import ForeCast from "./ForeCast";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";

const CityAndTime = ({ cityName, lat, lon, setLat, setLon }) => {
  const [weatherData, setWeatherData] = useState(null);
  const [foreCastData, setForeCastData] = useState(null);
  const [uvIndex, setuvIndex] = useState(null);

  const fetchData = async () => {
    try {
      const encodeCity = cityName ? encodeURIComponent(cityName) : "";
      let url;

      if (encodeCity) {
        url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeCity}&units=metric&appid=047674ffdb768c0015998fbc78c99ee9`;
      } else if (lat && lon) {
        url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=047674ffdb768c0015998fbc78c99ee9`;
      } else {
        toast.error("Missing City name or Coordinates");
        return;
      }

      const currentWeather = await axios.get(url);
      setWeatherData(currentWeather.data);

      const { coord } = currentWeather.data;+
      setLat(coord.lat);
      setLon(coord.lon);

      const forecast = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${coord.lat}&lon=${coord.lon}&units=metric&appid=047674ffdb768c0015998fbc78c99ee9`
      );
      setForeCastData(forecast.data);

      const uvx = await axios.get(
        `https://api.openweathermap.org/data/2.5/uvi?lat=${coord.lat}&lon=${coord.lon}&appid=047674ffdb768c0015998fbc78c99ee9`
      );
      setuvIndex(uvx.data.value);
    } catch (error) {
      console.error(error);
      toast.error("Unable to fetch weather data");
    }
  };

  useEffect(() => {
    if (!cityName && (!lat || !lon)) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setLat(latitude);
          setLon(longitude);
          fetchData(latitude, longitude);
        },
        (error) => {
          console.log("Geolocation error:", error);
          toast.error("Location access denied. Please enter a city manually");
        }
      );
    } else {
      fetchData(lat, lon);
    }
  }, [cityName, lat, lon]);

  if (!weatherData || !foreCastData) {
    return (
      <div className="flex items-center justify-center text-white text-2xl md:text-6xl">
        Loading......
      </div>
    );
  }

  const { main, weather, sys, wind } = weatherData;
  const { list } = foreCastData;

  return (
    <>
      <div className="flex flex-col xl:flex-row gap-4">
        {/* Left */}
        <div className="w-full xl:w-1/3 h-auto md:h-72 bg-[#2ad5d5de] shadow-2xl shadow-black rounded-lg text-white p-4 flex flex-col justify-between items-center">
          <h1 className="text-2xl md:text-3xl font-bold">
            {cityName || weatherData.name}
          </h1>
          <img src={sun} alt="weatherImage" className="w-24 select-none" />
          <Clock  />
        </div>

        {/* Right */}
        <div className="flex flex-grow h-auto md:h-72 bg-[#2ad5d5de] shadow-2xl rounded-lg text-white p-4 flex flex-col md:flex-row justify-around items-center md:items-stretch gap-4">
          <div className="flex flex-col items-center justify-between xl:justify-center gap-6 md:gap-4">
            <h1 className="text-5xl md:text-7xl font-bold">
              {main.temp}℃
            </h1>
            <p className="text-center">
              Feels like:
              <span className="text-lg md:text-xl ml-2 font-bold">
                {main.feels_like}℃
              </span>
            </p>

            <div className="flex xl:flex-col md:flex-row items-center gap-4">
              <div className="flex items-center gap-2">
                <img src={sunrise} alt="sunrise" className="h-8 md:h-10" />
                <div className="text-center">
                  <h6>Sunrise</h6>
                  <p>{new Date(sys.sunrise * 1000).toLocaleTimeString()}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <img src={sunset} alt="sunset" className="h-8 md:h-10" />
                <div className="text-center">
                  <h6>Sunset</h6>
                  <p>{new Date(sys.sunset * 1000).toLocaleTimeString()}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center items-center">
            <img src={sunny} alt="Sun" className="w-36 h-36 md:w-52 md:h-52" />
            <p className="font-bold text-xl md:text-3xl">
              {weather[0].description}
            </p>
          </div>

          <div className="md:grid md:grid-cols-2 flex flex-row justify-between gap-4 md:p-4">
            <div className="flex flex-col items-center gap-2">
              <img src={humidity} className="h-8 md:h-10" />
              <p>{main.humidity}</p>
              <h6>Humidity</h6>
            </div>

            <div className="flex flex-col items-center gap-2">
              <img src={Wind} className="h-8 md:h-10" />
              <p>{wind.speed} km/hr</p>
              <h6>Wind Speed</h6>
            </div>

            <div className="flex flex-col items-center gap-2">
              <img src={Pressure} className="h-8 md:h-10" />
              <p>{main.pressure} hPa</p>
              <h6>Pressure</h6>
            </div>

            <div className="flex flex-col items-center gap-2">
              <img src={uv} className="h-8 md:h-10" />
              <p>{uvIndex !== null ? uvIndex : "N/A"}</p>
              <h6>UV</h6>
            </div>
          </div>
        </div>
      </div>

      <ForeCast forecast={list} />
    </>
  );
};

export default CityAndTime;

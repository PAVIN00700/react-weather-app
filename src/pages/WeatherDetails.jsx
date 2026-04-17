import React, { useContext } from 'react';
import { WeatherContext } from '../context/WeatherContext';
import Loader from '../components/Loader';
import SearchBar from '../components/SearchBar';
import { useNavigate } from 'react-router-dom';
import { MdArrowBack } from 'react-icons/md';
import './WeatherDetails.css';

const WeatherDetails = () => {
  const { weatherData, forecastData, loading, error } = useContext(WeatherContext);
  const navigate = useNavigate();

  if (loading) return <Loader />;
  if (error) return <div className="error-message">{error} <br/><SearchBar/></div>;
  if (!weatherData) return <div className="error-message">Search a city to start. <br/><SearchBar/></div>;

  const temp = Math.round(weatherData.main.temp);
  const maxTemp = Math.round(weatherData.main.temp_max);
  const minTemp = Math.round(weatherData.main.temp_min);
  const desc = weatherData.weather[0].main; // e.g. "Rain", "Clouds"

  // Get next 4 periods for the hourly forecast row
  const hourlyData = forecastData ? forecastData.list.slice(0, 4) : [];

  return (
    <div className="weather-details-page animate-fade-in flex-col">
      <div className="search-wrapper">
         <SearchBar />
      </div>

      <div className="weather-details-content">
        <div className="main-weather flex-col flex-center">
          <img src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@4x.png`} alt="Weather Icon" className="main-cloud-img animate-float" />
          <h1 className="main-temp">{temp}°</h1>
          <p className="main-desc">{desc}</p>
          <p className="main-minmax">Max: {maxTemp}°   Min: {minTemp}°</p>
        </div>
      </div>

      <div className="hourly-glass-card glass-panel">
        <div className="hourly-header flex-between">
          <span className="font-semibold">Today</span>
          <span className="font-light text-sm">{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
        </div>
        <div className="hourly-divider"></div>
        <div className="hourly-items flex-between">
          {hourlyData.map((item, index) => {
            const time = new Date(item.dt * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            return (
              <div key={index} className="hourly-item flex-col flex-center">
                <span className="hourly-temp">{Math.round(item.main.temp)}°C</span>
                <img src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`} alt="icon" className="hourly-icon" />
                <span className="hourly-time">{time}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WeatherDetails;

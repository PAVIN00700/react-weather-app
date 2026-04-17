import React, { useContext } from 'react';
import { WeatherContext } from '../context/WeatherContext';
import Loader from '../components/Loader';
import { MdOutlineAir, MdWbSunny, MdGpsFixed, MdArrowBack } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import './Forecast.css';

const Forecast = () => {
  const { weatherData, forecastData, airQuality, loading, error } = useContext(WeatherContext);
  const navigate = useNavigate();

  if (loading) return <Loader />;
  if (error) return <div className="error-message">{error}</div>;
  if (!weatherData || !forecastData) return <div className="error-message">No forecast data available. Start by searching a city in the home page.</div>;

  const city = weatherData.name;
  const sys = weatherData.sys;
  const maxTemp = Math.round(weatherData.main.temp_max);
  const minTemp = Math.round(weatherData.main.temp_min);

  // Group 3-hour forecast into daily forecasts
  const getDailyForecast = () => {
    if (!forecastData) return [];
    const daily = {};
    forecastData.list.forEach(item => {
      const date = new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' });
      if (!daily[date]) {
        daily[date] = item;
      }
    });
    return Object.values(daily).slice(0, 5); // Take 5 days
  };

  const dailyForecasts = getDailyForecast();

  // Air Quality
  const aqiIndex = airQuality?.list[0]?.main?.aqi || 3; 
  const aqiMap = { 1: 'Good', 2: 'Fair', 3: 'Moderate', 4: 'Poor', 5: 'Very Poor' };
  const aqiText = aqiMap[aqiIndex] || 'Moderate';

  // Sunrise / Sunset
  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
  };
  const sunrise = formatTime(sys.sunrise);
  const sunset = formatTime(sys.sunset);

  return (
    <div className="forecast-page animate-fade-in flex-col">
      <div className="forecast-header flex-col flex-center">
        <h2>{city}, {sys.country}</h2>
        <p className="main-minmax">Max: {maxTemp}°   Min: {minTemp}°</p>
      </div>

      <div className="section-title">
        <h3>5-Days Forecasts</h3>
      </div>

      <div className="horizontal-scroll-container">
        {dailyForecasts.map((day, idx) => {
          const dateStr = new Date(day.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' });
          const temp = Math.round(day.main.temp);
          return (
            <div key={idx} className="forecast-pill glass-pill flex-col flex-center">
              <span className="pill-temp">{temp}°C</span>
              <img src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`} alt="icon" className="pill-icon" />
              <span className="pill-day">{dateStr}</span>
            </div>
          );
        })}
      </div>

      <div className="aqi-card glass-panel flex-col">
        <div className="card-header flex-between">
          <span className="card-title"><MdGpsFixed style={{marginRight: '8px'}} /> AIR QUALITY</span>
        </div>
        <h3 className="aqi-value">{aqiIndex}-{aqiText} Health Risk</h3>
        <div className="aqi-action flex-between">
          <span>See more</span>
          <span>&gt;</span>
        </div>
      </div>

      <div className="grid-cards row">
        <div className="small-card glass-panel flex-col">
          <span className="card-title"><MdWbSunny style={{marginRight: '8px'}}/> SUNRISE</span>
          <h3 className="card-value">{sunrise}</h3>
          <span className="card-subtitle">Sunset: {sunset}</span>
        </div>

        <div className="small-card glass-panel flex-col">
          <span className="card-title"><MdOutlineAir style={{marginRight: '8px'}}/> UV INDEX</span>
          <h3 className="card-value">4</h3>
          <span className="card-subtitle">Moderate</span>
        </div>
      </div>
    </div>
  );
};

export default Forecast;

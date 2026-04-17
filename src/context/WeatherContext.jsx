import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const WeatherContext = createContext();

export const WeatherProvider = ({ children }) => {
  const [city, setCity] = useState(''); // Default will be set or fetched via geolocation
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [airQuality, setAirQuality] = useState(null);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [theme, setTheme] = useState('dark');

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || import.meta.env.REACT_APP_WEATHER_API_KEY;
  const BASE_URL = 'https://api.openweathermap.org/data/2.5';

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const fetchWeatherByCoords = async (lat, lon) => {
    setLoading(true);
    setError(null);
    try {
      // Current Weather
      const weatherRes = await axios.get(`${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
      setWeatherData(weatherRes.data);
      setCity(weatherRes.data.name);

      // Forecast (5 day / 3 hour)
      const forecastRes = await axios.get(`${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
      setForecastData(forecastRes.data);

      // Air Quality
      const aqiRes = await axios.get(`https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`);
      setAirQuality(aqiRes.data);
      
      setLoading(false);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch weather data. Please check your API key.');
      setLoading(false);
    }
  };

  const fetchWeatherByCity = async (cityName) => {
    setLoading(true);
    setError(null);
    try {
      // First get coords
      const geoRes = await axios.get(`https://api.openweathermap.org/geo/1.0/direct?q=${cityName}&limit=1&appid=${API_KEY}`);
      if (geoRes.data.length === 0) {
        setError('City not found');
        setLoading(false);
        return;
      }
      
      const { lat, lon } = geoRes.data[0];
      await fetchWeatherByCoords(lat, lon);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch data');
      setLoading(false);
    }
  };

  useEffect(() => {
    // Initial load: Instantly fetch a default city so data is always populated
    fetchWeatherByCity('London');

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
        },
        (err) => {
          console.log("Geolocation bypassed or denied");
        }
      );
    }
  }, []);

  return (
    <WeatherContext.Provider value={{
      city,
      weatherData,
      forecastData,
      airQuality,
      loading,
      error,
      theme,
      toggleTheme,
      fetchWeatherByCity
    }}>
      {children}
    </WeatherContext.Provider>
  );
};

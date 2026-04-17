import React, { useState, useContext } from 'react';
import { MdSearch } from 'react-icons/md';
import { WeatherContext } from '../context/WeatherContext';
import { useNavigate } from 'react-router-dom';
import './SearchBar.css';

const SearchBar = ({ onSearchComplete }) => {
  const [input, setInput] = useState('');
  const { fetchWeatherByCity } = useContext(WeatherContext);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (input.trim() !== '') {
      fetchWeatherByCity(input);
      if (onSearchComplete) onSearchComplete();
      navigate('/weather');
    }
  };

  return (
    <form className="search-bar-container glass-pill" onSubmit={handleSearch}>
      <button type="submit" className="search-btn">
        <MdSearch size={26} />
      </button>
      <input
        type="text"
        placeholder="Search city..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="search-input"
      />
    </form>
  );
};

export default SearchBar;

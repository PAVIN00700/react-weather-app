import React from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-page animate-fade-in flex-col flex-center">
      <div className="home-text">
        <h1 className="title-bold">Weather</h1>
        <h1 className="title-highlight">ForeCasts</h1>
      </div>

      <div className="home-action">
        <button className="get-started-btn" onClick={() => navigate('/weather')}>
          Get Start
        </button>
      </div>

      <div className="home-search">
        <p className="search-hint">Or search a city first:</p>
        <SearchBar />
      </div>
    </div>
  );
};

export default Home;

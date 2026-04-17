import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import WeatherDetails from './pages/WeatherDetails';
import Forecast from './pages/Forecast';
import Navbar from './components/Navbar';
import './App.css';

// A wrapper to hide navbar on splash screen if desired
const AppContent = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="app-container">
      <div className="content-wrap">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/weather" element={<WeatherDetails />} />
          <Route path="/forecast" element={<Forecast />} />
        </Routes>
      </div>
      {!isHome && <Navbar />}
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;

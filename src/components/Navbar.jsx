import React, { useContext, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { MdLocationOn, MdAddCircleOutline } from 'react-icons/md';
import { HiMenuAlt4 } from 'react-icons/hi';
import { BsMoonStarsFill, BsSunFill } from 'react-icons/bs';
import { WeatherContext } from '../context/WeatherContext';
import Sidebar from './Sidebar';
import './Navbar.css';

const Navbar = () => {
  const { theme, toggleTheme } = useContext(WeatherContext);
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="navbar glass-panel">
      <NavLink to="/weather" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
        <MdLocationOn size={26} />
      </NavLink>
      
      <NavLink to="/forecast" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
        <MdAddCircleOutline size={26} />
      </NavLink>
      
      <div className="nav-item" onClick={toggleTheme} style={{cursor: 'pointer'}}>
        {theme === 'dark' ? <BsSunFill size={24} color="#facc15" /> : <BsMoonStarsFill size={22} />}
      </div>
      
      <div className="nav-item" onClick={() => setIsSidebarOpen(true)} style={{cursor: 'pointer'}}>
        <HiMenuAlt4 size={26} />
      </div>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </div>
  );
};

export default Navbar;

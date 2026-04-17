import React from 'react';
import { MdClose, MdSettings, MdInfoOutline, MdHome, MdPerson, MdMap } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  const handleNav = (path) => {
    navigate(path);
    onClose();
  };

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'show' : ''}`} onClick={onClose}></div>
      
      <div className={`sidebar glass-panel ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header flex-between">
          <h2 className="sidebar-title">Menu</h2>
          <MdClose size={24} className="close-icon" onClick={onClose} />
        </div>
        
        <div className="sidebar-links flex-col">
          <div className="sidebar-link" onClick={() => handleNav('/')}>
            <MdHome size={22} />
            <span>Home</span>
          </div>
          <div className="sidebar-link" onClick={() => { alert('Map feature coming soon!'); onClose(); }}>
            <MdMap size={22} />
            <span>Map</span>
          </div>
          <div className="sidebar-link" onClick={() => { alert('Profile coming soon!'); onClose(); }}>
            <MdPerson size={22} />
            <span>Profile</span>
          </div>
          <div className="sidebar-link" onClick={() => { alert('Settings area is coming soon!'); onClose(); }}>
            <MdSettings size={22} />
            <span>Settings</span>
          </div>
          <div className="sidebar-link" onClick={() => { alert('Premium Weather App v1.0\nBuilt meticulously perfectly matched UI requirements!'); onClose(); }}>
            <MdInfoOutline size={22} />
            <span>About</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;

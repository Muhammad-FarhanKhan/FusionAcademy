import React, { useState, useEffect } from 'react';
import './settings.css';

const Settings = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: ''
  });

  const [theme, setTheme] = useState(localStorage.getItem('appTheme') || 'light');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
      setFormData({
        fullName: currentUser.fullName || '',
        email: currentUser.email || '',
        phone: currentUser.phone || ''
      });
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleToggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    
    const root = document.documentElement;
    root.setAttribute('data-theme', nextTheme);
    document.body.setAttribute('data-theme', nextTheme);
    
    if (nextTheme === 'dark') {
      root.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      root.classList.remove('dark');
      document.body.classList.remove('dark');
    }
    localStorage.setItem('appTheme', nextTheme);
  };

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    setSuccess('');

    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers')) || [];

    if (!currentUser) return;

    const updatedUserInstance = {
      ...currentUser,
      fullName: formData.fullName,
      phone: formData.phone
    };

    const updatedUsersList = registeredUsers.map(user => {
      if (user.email === currentUser.email) {
        return { ...user, fullName: formData.fullName, phone: formData.phone };
      }
      return user;
    });

    localStorage.setItem('currentUser', JSON.stringify(updatedUserInstance));
    localStorage.setItem('registeredUsers', JSON.stringify(updatedUsersList));

    setSuccess('Profile details updated successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  return (
    <div className="settings-page-wrapper">
      <header className="settings-header-section">
        <h1>Account Settings ⚙️</h1>
        <p>Manage your profile configurations and interface themes</p>
      </header>

      {success && <div className="settings-success-alert">{success}</div>}

      <div className="settings-grid-layout">
        <div className="settings-card profile-form-card">
          <h3>Update Personal Profile</h3>
          <form onSubmit={handleProfileUpdate} className="settings-profile-form">
            <div className="settings-form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="settings-form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                disabled
                className="disabled-input-field"
              />
              <span className="input-helper-text">Email identifier cannot be modified</span>
            </div>

            <div className="settings-form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
              />
            </div>

            <button type="submit" className="btn-save-settings">Save Configurations</button>
          </form>
        </div>

        <div className="settings-card preference-card">
          <h3>Platform Preferences</h3>
          <p className="pref-subtext">Customize your visual interface interactions</p>
          
          <div className="theme-toggle-row-item">
            <div className="theme-meta-label">
              <h4>Interface Theme Mode</h4>
              <p>Switch between light spectrums and dark space dynamics</p>
            </div>
            
            <button 
              type="button" 
              className={`custom-switch-track ${theme === 'dark' ? 'switch-track-dark-active' : ''}`}
              onClick={handleToggleTheme}
            >
              <div className="custom-switch-thumb">
                {theme === 'light' ? '☀️' : '🌙'}
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;

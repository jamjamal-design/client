import React, { useState } from 'react';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faCog, faEnvelope,faMoon } from '@fortawesome/free-solid-svg-icons';

const API = 'http://localhost:8081';

const Settings = ({ user, onBack, onUpdateSuccess }) => {
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [phone, setPhone] = useState(user.phone || '');
  const [address, setAddress] = useState(user.address || '');
//   const [securityPin, setSecurityPin] = useState('');
  const [darkMode, setDarkMode] = useState(user.settings.darkMode);
  const [emailNotifications, setEmailNotifications] = useState(user.settings.notifications.email);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const getToken = () => localStorage.getItem('token');

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const headers = { Authorization: `Bearer ${getToken()}` };
      const response = await axios.put(`${API}/me`, {
        firstName,
        lastName,
        phone,
        address
      }, { headers });

      // Check if the request was successful
      if (response.status === 200) {
        // Use the data from the response to update your user state
        // For example, if you have a setUser function in your parent component
        // you could pass the updated user data to it.
        onUpdateSuccess(response.data); 

        setMessage('Profile updated successfully!');
        setIsSuccess(true);
      } else {
        // Handle cases where the response is not a 200 OK
        setMessage('Failed to update profile.');
        setIsSuccess(false);
      }
    } catch (err) {
      // Handle API errors
      console.error('Update profile error:', err.response?.data?.message || err.message);
      setMessage(err.response?.data?.message || 'Failed to update profile.');
      setIsSuccess(false);
    } finally {
      setLoading(false);
    }
};

  const handleUpdateSettings = async () => {
    setLoading(true);
    setMessage('');
    try {
      const headers = { Authorization: `Bearer ${getToken()}` };
      await axios.put(`${API}/settings`, {
        settings: {
          darkMode,
          notifications: { email: emailNotifications }
        }
      }, { headers });
      setMessage('Settings updated!');
      setIsSuccess(true);
      onUpdateSuccess();
    } catch (err) {
      setMessage('Failed to update settings.');
      setIsSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="settings-container">
      <div className="header">
        <button onClick={onBack} className="back-btn"><FontAwesomeIcon icon={faArrowLeft} /></button>
        <h3><FontAwesomeIcon icon={faCog} /> Account Settings</h3>
      </div>

      <div className="settings-section">
        <h4>Profile Information</h4>
        <form onSubmit={handleUpdateProfile}>
          <div className="form-group">
            <label>First Name</label>
            <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Last Name</label>
            <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Address</label>
            <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>
          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? 'Updating...' : 'Save Profile'}
          </button>
        </form>
      </div>

      <div className="settings-section">
        <h4>App Settings</h4>
        <div className="setting-item">
          <div className="setting-label">
            <FontAwesomeIcon icon={faMoon} /> Dark Mode
          </div>
          <label className="switch">
            <input type="checkbox" checked={darkMode} onChange={(e) => setDarkMode(e.target.checked)} />
            <span className="slider round" onClick={handleUpdateSettings}></span>
          </label>
        </div>
        <div className="setting-item">
          <div className="setting-label">
            <FontAwesomeIcon icon={faEnvelope} /> Email Notifications
          </div>
          <label className="switch">
            <input type="checkbox" checked={emailNotifications} onChange={(e) => setEmailNotifications(e.target.checked)} />
            <span className="slider round" onClick={handleUpdateSettings}></span>
          </label>
        </div>
      </div>

      <div className="settings-section">
        <h4>Change Password</h4>
        <form>
          <div className="form-group">
            <label>Old Password</label>
            <input type="password" />
          </div>
          <div className="form-group">
            <label>New Password</label>
            <input type="password" />
          </div>
          <button type="submit" className="submit-btn">Change Password</button>
        </form>
      </div>

      {message && <div className={`update-message ${isSuccess ? 'success' : 'error'}`}>{message}</div>}

      <style>{`
        .settings-container { padding: 1.5rem 1rem; background: #fff; border-radius: 12px; margin-top: 1.5rem; }
        .settings-container .header { display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem; }
        .settings-container .header h3 { margin: 0; font-size: 1.5rem; }
        .settings-section { margin-bottom: 2rem; }
        .settings-section h4 { border-bottom: 2px solid #e2e8f0; padding-bottom: 0.5rem; margin-bottom: 1.5rem; color: #6366f1; }
        .form-group { margin-bottom: 1rem; }
        .form-group label { display: block; margin-bottom: 0.5rem; font-weight: 600; color: #4a5568; }
        .form-group input { width: 100%; padding: 0.8rem; border: 1px solid #e2e8f0; border-radius: 8px; }
        .submit-btn { width: 100%; padding: 0.9rem; background: #6366f1; color: #fff; border: none; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; }
        .setting-item { display: flex; justify-content: space-between; align-items: center; padding: 1rem 0; border-bottom: 1px solid #e2e8f0; }
        .setting-item:last-child { border-bottom: none; }
        .setting-label svg { margin-right: 0.5rem; color: #6366f1; }
        .switch { position: relative; display: inline-block; width: 50px; height: 28px; }
        .switch input { opacity: 0; width: 0; height: 0; }
        .slider { position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: #ccc; transition: .4s; border-radius: 28px; }
        .slider:before { position: absolute; content: ""; height: 20px; width: 20px; left: 4px; bottom: 4px; background-color: white; transition: .4s; border-radius: 50%; }
        input:checked + .slider { background-color: #6366f1; }
        input:checked + .slider:before { transform: translateX(22px); }
        .update-message { padding: 1rem; border-radius: 8px; margin-top: 1rem; font-weight: 600; text-align: center; }
        .update-message.success { background-color: #d1f7e0; color: #22c55e; }
        .update-message.error { background-color: #ffcccc; color: #ef4444; }
      `}</style>
    </div>
  );
};

export default Settings;
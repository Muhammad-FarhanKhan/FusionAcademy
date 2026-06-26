import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './login.css';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const existingUsers = JSON.parse(localStorage.getItem('registeredUsers')) || [];
    const matchedUser = existingUsers.find(user => user.email === formData.email && user.password === formData.password);

    if (!matchedUser) {
      setError('Invalid email or password!');
      return;
    }

    localStorage.setItem('currentUser', JSON.stringify(matchedUser));
    setSuccess('Login successful! Loading dashboard...');
    
    setTimeout(() => {
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="login-body">
      <div className="login-container">
        <div className="login-header">
          <h2>Welcome Back</h2>
          <p>Enter your credentials to access your dashboard</p>
        </div>

        {error && <div className="alert-message error-alert">{error}</div>}
        {success && <div className="alert-message success-alert">{success}</div>}

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="student@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className="eye-toggle-icon"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '👁️' : '🙈'}
              </button>
            </div>
          </div>

          <button type="submit" className="btn-login">Sign In</button>
        </form>

        <div className="login-footer">
          Don't have an account? <a href="/signup">Register Here</a>
        </div>
      </div>
    </div>
  );
};

export default Login;

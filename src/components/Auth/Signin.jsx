
import React, { useState } from 'react';
import axios from 'axios';

const Signin = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:8080/signin', form);
      localStorage.setItem('token', res.data.token);
      setError('');
      window.location.href = '/dashboard';
    } catch (err) {
      setError(err.response?.data?.message || 'Signin failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-icon">
        <i className="fas fa-sign-in-alt"></i>
      </div>
      <h2>Sign In</h2>
      <form onSubmit={handleSubmit} autoComplete="off">
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required autoFocus />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
        <button type="submit" disabled={loading}>
          {loading ? (
            <span><i className="fas fa-spinner fa-spin"></i> Signing in...</span>
          ) : (
            <span><i className="fas fa-arrow-right"></i> Sign In</span>
          )}
        </button>
      </form>
      {error && <div className="error">{error}</div>}
    </div>
  );
};

export default Signin;

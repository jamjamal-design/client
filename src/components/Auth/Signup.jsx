
import React, { useState } from 'react';
import axios from 'axios';

const Signup = () => {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:8080/signup', form);
      setSuccess(res.data.message || 'Signup successful!');
      setForm({ firstName: '', lastName: '', email: '', password: '', confirmPassword: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Signup failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-icon">
        <i className="fas fa-user-plus"></i>
      </div>
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit} autoComplete="off">
        <input name="firstName" placeholder="First Name" value={form.firstName} onChange={handleChange} required autoFocus />
        <input name="lastName" placeholder="Last Name" value={form.lastName} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
        <input name="confirmPassword" type="password" placeholder="Confirm Password" value={form.confirmPassword} onChange={handleChange} required />
        <button type="submit" disabled={loading}>
          {loading ? (
            <span><i className="fas fa-spinner fa-spin"></i> Signing up...</span>
          ) : (
            <span><i className="fas fa-arrow-right"></i> Sign Up</span>
          )}
        </button>
      </form>
      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}
    </div>
  );
};

export default Signup;

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Signup from './components/Auth/Signup';
import Signin from './components/Auth/Signin';
import Dashboard from './components/Dashboard'; // Assuming Dashboard.jsx is in components
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Checks if a user is authenticated by looking for the token
const isAuthenticated = () => {
  return localStorage.getItem('token') !== null;
};

// Protected Route: Only allows access if the user is authenticated
const ProtectedRoute = ({ children }) => {
  if (!isAuthenticated()) {
    // If not authenticated, redirect to the signup page
    return <Navigate to="/" replace />;
  }
  return children;
};

// Public Route: Redirects to dashboard if the user is already authenticated
const PublicRoute = ({ children }) => {
  if (isAuthenticated()) {
    // If authenticated, redirect to the dashboard
    return <Navigate to="/dashboard" replace />;
  }
  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Default route redirects to signup */}
        <Route path="/" element={<Navigate to="/signup" replace />} />

        {/* Public routes (for non-authenticated users) */}
        <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />
        <Route path="/signin" element={<PublicRoute><Signin /></PublicRoute>} />
        
        {/* Protected routes (for authenticated users) */}
        <Route 
          path="/dashboard/*" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        
        {/* Catch-all route redirects to signin */}
        <Route path="*" element={<Navigate to="/signin" replace />} />
      </Routes>
    </Router>
  );
}

export default App;






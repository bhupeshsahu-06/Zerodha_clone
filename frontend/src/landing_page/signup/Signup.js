import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // For toast styling

const Signup = () => { // Keep the component name as Signup for easy import
  const navigate = useNavigate();
  const [isSignupMode, setIsSignupMode] = useState(true); // true = signup form, false = login form
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    username: "", // Only shown/required for signup
  });

  const { email, password, username } = formData;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleError = (errMsg) =>
    toast.error(errMsg, {
      position: "bottom-left",
    });

  const handleSuccess = (msg) =>
    toast.success(msg, {
      position: "bottom-right",
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isSignupMode ? "/signup" : "/login"; // Match your backend routes
    const requestBody = isSignupMode 
      ? { ...formData, createdAt: new Date() } 
      : { email, password };

    try {
      const { data } = await axios.post(`http://localhost:8080${endpoint}`, requestBody, { 
        // withCredentials: true // For JWT cookies
      });
      const { success, message } = data;
      if (success) {
        handleSuccess(message);
        setTimeout(() => {
          window.location.href = "http://localhost:3001"; // Redirect to landing page (adjust if needed, e.g., "/dashboard")
        }, 1500);
      } else {
        handleError(message);
      }
    } catch (error) {
      handleError(error.response?.data?.message || "An error occurred!");
    }

    // Reset form on submit
    setFormData({
      ...formData,
      email: "",
      password: "",
      username: "",
    });
  };

  return (
    <div className="auth-container" style={{ 
      maxWidth: "400px", 
      margin: "50px auto", 
      padding: "20px", 
      background: "#1a1a1a", // Dark theme like Zerodha
      color: "#fff", 
      borderRadius: "8px" 
    }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        {isSignupMode ? "Create Your Zerodha Account" : "Login to Zerodha"}
      </h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label htmlFor="email" style={{ display: "block", marginBottom: "5px" }}>
            Email
          </label>
          <input
            type="email"
            name="email"
            value={email}
            placeholder="Enter your email"
            onChange={handleInputChange}
            required
            style={{ 
              width: "100%", 
              padding: "10px", 
              borderRadius: "4px", 
              border: "1px solid #ccc",
              background: "#2a2a2a",
              color: "#fff"
            }}
          />
        </div>
        {isSignupMode && (
          <div style={{ marginBottom: "15px" }}>
            <label htmlFor="username" style={{ display: "block", marginBottom: "5px" }}>
              Username
            </label>
            <input
              type="text"
              name="username"
              value={username}
              placeholder="Enter your username"
              onChange={handleInputChange}
              required
              style={{ 
                width: "100%", 
                padding: "10px", 
                borderRadius: "4px", 
                border: "1px solid #ccc",
                background: "#2a2a2a",
                color: "#fff"
              }}
            />
          </div>
        )}
        <div style={{ marginBottom: "15px" }}>
          <label htmlFor="password" style={{ display: "block", marginBottom: "5px" }}>
            Password
          </label>
          <input
            type="password"
            name="password"
            value={password}
            placeholder="Enter your password"
            onChange={handleInputChange}
            required
            style={{ 
              width: "100%", 
              padding: "10px", 
              borderRadius: "4px", 
              border: "1px solid #ccc",
              background: "#2a2a2a",
              color: "#fff"
            }}
          />
        </div>
        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            background: "#007bff", // Zerodha-inspired blue
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            marginBottom: "15px",
            fontSize: "16px"
          }}
        >
          {isSignupMode ? "Sign Up" : "Login"}
        </button>
      </form>
      <p style={{ textAlign: "center", fontSize: "14px" }}>
        {isSignupMode 
          ? "Already have an account? " 
          : "Don't have an account? "
        }
        <button
          type="button"
          onClick={() => setIsSignupMode(!isSignupMode)}
          style={{ 
            background: "none", 
            border: "none", 
            color: "#007bff", 
            cursor: "pointer", 
            textDecoration: "underline" 
          }}
        >
          {isSignupMode ? "Login here" : "Sign up here"}
        </button>
      </p>
      <ToastContainer /> {/* Toast notifications */}
    </div>
  );
};

export default Signup;
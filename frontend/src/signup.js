// src/Signup.js
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signupUser } from "./Api";
import Navbar from "./Navbar";
import "./App.css";

function Signup() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(""); //  success alert
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const result = await signupUser(formData.name, formData.email, formData.password);

    if (result.success) {
      setSuccess("🎉 Signup successful! Redirecting to login...");
      setTimeout(() => {
        navigate("/login");
      }, 2000); 
    } else {
      setError(result.msg || "Signup failed");
    }
  };

  return (
    <div>
      <Navbar />
      <div className="form-container">
        <h2>Create Account</h2>

        {/* Success alert */}
        {success && <div className="alert success">{success}</div>}

        {/* Error alert */}
        {error && <div className="alert error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <label>Name:</label>
          <input type="text" name="name" required value={formData.name} onChange={handleChange} />

          <label>Email:</label>
          <input type="email" name="email" required value={formData.email} onChange={handleChange} />

          <label>Create Password:</label>
          <input type="password" name="password" required minLength="6" value={formData.password} onChange={handleChange} />

          <div className="form-row">
            <label className="remember">
              <input type="checkbox" /> Remember me
            </label>
            <p className="forgot">Forgot password?</p>
          </div>

          <button type="submit">Sign Up</button>
        </form>

        <div className="bottom-link">
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;

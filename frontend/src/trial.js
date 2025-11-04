// src/components/Trial.js
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import "./App.css";

function Trial() {
  return (
    <div>
      <Navbar />

      <header className="hero">
        <h1>Welcome to Jarvis Authentication</h1>
        <p>
          Secure and modern authentication system for effortless sign-up and
          login.
        </p>
        <div className="button-group">
          <Link className="button" to="/signup">Get Started</Link>
          <Link className="button secondary" to="/login">Login</Link>
        </div>
      </header>

      <section className="about-us">
        <h2>About Us</h2>
        <p>
          Our authentication system ensures secure access to your account with
          an elegant, modern interface built for clarity and simplicity.
        </p>
      </section>

      <section className="contact-section" id="contact">
        <h2>Contact Us</h2>
        <form className="contact-form">
          <label>Name</label>
          <input type="text" placeholder="Enter your name" required />

          <label>Email</label>
          <input type="email" placeholder="Enter your email" required />

          <label>Message</label>
          <textarea placeholder="Enter your message" required></textarea>

          <button type="submit">Submit</button>
        </form>
      </section>

      <footer className="footer">
        <p>© 2025 Jarvis Authentication. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default Trial;

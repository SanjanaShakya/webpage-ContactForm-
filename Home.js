import React from "react";
import ContactForm from "./ContactForm";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <header className="hero">
        <h1>Welcome to Our Website</h1>
        <p>Your satisfaction is our priority. Let’s connect!</p>
        <a href="#contact" className="btn">Contact Us</a>
      </header>

      {/* About Section */}
      <section className="about">
        <h2>About Us</h2>
        <p>
          We are a team dedicated to delivering quality solutions with passion and innovation.
        </p>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="contact-section">
        <h2>Get in Touch</h2>
        <ContactForm />
      </section>
    </div>
  );
};

export default Home;
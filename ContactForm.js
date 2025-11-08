import React, { useState } from "react";
import "./ContactForm.css";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState(""); // message for success/error
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation: all fields required
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      setStatus("Please fill in all fields before submitting.");
      return;
    }

    try {
      setLoading(true);
      setStatus("");

      const response = await fetch("https://vernanbackend.ezlab.in/api/contact-us/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.status === 200) {
        setStatus("Form submitted successfully.");
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("Something went wrong. Please try again later.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>Name</label>
      <input
        type="text"
        name="name"
        placeholder="Enter your name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <label>Email</label>
      <input
        type="email"
        name="email"
        placeholder="Enter your email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <label>Phone</label>
      <input
        type="tel"
        name="phone"
        placeholder="Enter your phone number"
        value={formData.phone}
        onChange={handleChange}
        required
      />

      <label>Message</label>
      <textarea
        name="message"
        placeholder="Type your message"
        value={formData.message}
        onChange={handleChange}
        required
      ></textarea>

      <button type="submit" className="submit-btn" disabled={loading}>
        {loading ? "Submitting..." : "Send Message"}
      </button>

      {status && <p className="status-msg">{status}</p>}
    </form>
  );
};

export default ContactForm;
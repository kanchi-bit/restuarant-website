import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.name || !formData.email || !formData.message) {
    alert("Please fill all fields");
    return;
  }

  if (!formData.email.includes("@")) {
    alert("Enter a valid email");
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (response.ok) {
      setSuccess(true);
      setFormData({
        name: "",
        email: "",
        message: "",
      });
      setTimeout(() => setSuccess(false), 3000);
    } else {
      alert(data.error || "Something went wrong");
    }
  } catch (error) {
    alert("Failed to send message. Server error.");
  }
};


  return (
    <div className="contact-container">
      <h1>Contact Us</h1>
      <p>We would love to hear from you!</p>

      <div className="contact-card">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
          ></textarea>

          <button type="submit">Send Message</button>
        </form>

        {success && (
          <div className="success">
            Message Sent Successfully!
          </div>
        )}
      </div>

      <div className="info-section">
        <h3>Get In Touch</h3>
        <p>📍 MG Road, City Center</p>
        <p>📞 +91 9876543210</p>
        <p>📧 info@vishnupark.com</p>
      </div>
    </div>
  );
};

export default Contact;

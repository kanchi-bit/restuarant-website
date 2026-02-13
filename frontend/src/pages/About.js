import React from "react";
import "./About.css";

const About = () => (
  <div className="about-page">
    <div className="about-header">
      <h1>About Vishnu Park</h1>
      <p>Experience the taste of tradition</p>
    </div>

    <div className="about-container">
      <h2>Our Story</h2>
      <p>We serve authentic and delicious food with premium ambience.</p>

      <h2>Why Choose Us</h2>
      <ul>
        <li>Fresh Ingredients</li>
        <li>Expert Chefs</li>
        <li>Great Atmosphere</li>
      </ul>
    </div>
  </div>
);

export default About;

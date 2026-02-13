import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-column brand">
          <h2>Vishnu Park</h2>
          <p>
            Premium dining experience with delicious food and elegant ambience.
          </p>

          <div className="social-icons">
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-youtube"></i></a>
          </div>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Menu</li>
            <li>Gallery</li>
            <li>Reservations</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className="footer-column">
          <h3>Contact Us</h3>
          <p>📍 MG Road, City Center</p>
          <p>📞 +91 9876543210</p>
          <p>✉ info@vishnupark.com</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 Vishnu Park Restaurant. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;

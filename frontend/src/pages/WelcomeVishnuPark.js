// src/pages/WelcomeVishnuPark.js
import React from 'react';
import './WelcomeVishnuPark.css';

const WelcomeVishnuPark = () => {
    return (
        <div className="welcome-vishnu-park">
            {/* Hero Section */}
            <section className="vishnu-park-hero">
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <div className="container">
                        <div className="hero-text">
                            <h6 className="hero-pre-title">Welcome to</h6>
                            <h1 className="hero-title">Vishnu Park</h1>
                            <p className="hero-subtitle">
                                Experience culinary excellence with our curated menu of delicious dishes
                            </p>
                            <button className="explore-btn">
                                <i className="fas fa-utensils"></i>
                                <span>Explore Menu</span>
                            </button>
                        </div>
                        
                        {/* Feature Cards */}
                        <div className="feature-cards">
                            <div className="feature-card">
                                <div className="feature-icon">
                                    <i className="fas fa-leaf"></i>
                                </div>
                                <h3>Fresh Ingredients</h3>
                                <p>Locally sourced, premium quality ingredients</p>
                            </div>
                            
                            <div className="feature-card">
                                <div className="feature-icon">
                                    <i className="fas fa-chef-hat"></i>
                                </div>
                                <h3>Expert Chefs</h3>
                                <p>Master chefs with decades of experience</p>
                            </div>
                            
                            <div className="feature-card">
                                <div className="feature-icon">
                                    <i className="fas fa-star"></i>
                                </div>
                                <h3>Award Winning</h3>
                                <p>Recognized for culinary excellence</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Decorative Divider */}
            <div className="decorative-divider">
                <div className="divider-line"></div>
                <div className="divider-icon">
                    <i className="fas fa-utensil-spoon"></i>
                </div>
                <div className="divider-line"></div>
            </div>

            {/* Info Bar */}
            <div className="info-bar">
                <div className="container">
                    <div className="info-content">
                        <div className="info-item">
                            <i className="fas fa-clock"></i>
                            <div>
                                <span className="info-label">Open Today</span>
                                <span className="info-value">11AM - 11PM</span>
                            </div>
                        </div>
                        <div className="info-item">
                            <i className="fas fa-phone"></i>
                            <div>
                                <span className="info-label">Reservations</span>
                                <span className="info-value">+1 (555) 123-4567</span>
                            </div>
                        </div>
                        <div className="info-item">
                            <i className="fas fa-map-marker-alt"></i>
                            <div>
                                <span className="info-label">Location</span>
                                <span className="info-value">Vishnu Park Complex</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WelcomeVishnuPark;
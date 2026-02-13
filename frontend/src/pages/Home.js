import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthService from '../auth';
import { motion } from "framer-motion";
import './Home.css';

const Home = () => {

    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        if (!AuthService.isAuthenticated()) {
            navigate('/login');
            return;
        }

        const currentUser = AuthService.getCurrentUser();
        setUser(currentUser);

    }, [navigate]);

    const handleMenuNavigation = () => {
        navigate('/menu');
    };

    const handleBookingNavigation = () => {
        navigate('/reservations');
    };

    if (!user) {
        return <div className="loading">Loading...</div>;
    }

    return (
        <div className="home">

            {/* HERO SECTION */}
            <section className="hero">
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                >
                    <h1>Welcome to Vishnu Park</h1>

                    <p>
                        Where tradition meets modern flavors in every dish
                    </p>

                    <motion.div
                        className="hero-buttons"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        <button
                            className="btn-primary"
                            onClick={handleMenuNavigation}
                        >
                            View Menu
                        </button>

                        <button
                            className="btn-outline"
                            onClick={handleBookingNavigation}
                        >
                            Book a Table
                        </button>
                    </motion.div>
                </motion.div>
            </section>


            {/* FEATURES SECTION */}
            <section className="features">
                <div className="container">

                    <div className="section-title">
                        <h2>Why Choose Us</h2>
                        <p>
                            We serve fresh, tasty and high quality food with best ambience
                        </p>
                    </div>

                    <div className="features-grid">

                        <div className="feature-card">
                            <div className="feature-icon">🍽️</div>
                            <h3>Premium Menu</h3>
                            <p>
                                Wide variety of delicious dishes prepared by expert chefs
                            </p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">📅</div>
                            <h3>Easy Reservations</h3>
                            <p>
                                Book your table in seconds with our online system
                            </p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">🏆</div>
                            <h3>Quality Service</h3>
                            <p>
                                We provide top class dining experience with friendly staff
                            </p>
                        </div>

                    </div>
                </div>
            </section>


            {/* RESERVATION CTA */}
            <section className="reservation-section">
                <h2>Experience the Best Dining in Town</h2>

                <p>
                    Reserve your table now and enjoy a memorable meal with us
                </p>

                <button
                    className="reservation-btn"
                    onClick={handleBookingNavigation}
                >
                    Make a Reservation
                </button>
            </section>

        </div>
    );
};

export default Home;

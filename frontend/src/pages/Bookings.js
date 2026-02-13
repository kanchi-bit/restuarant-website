// frontend/src/pages/Bookings.js
import React, { useState } from 'react';
import './Bookings.css';

const Bookings = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        seatType: '',
        guests: 1,
        specialRequests: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    // Seat options with prices
    const seatOptions = [
        { time: '11:00 AM', seatType: '1st row - VIP', price: '$99', available: true },
        { time: '11:30 AM', seatType: '2nd row - VIP', price: '$99', available: true },
        { time: '12:00 PM', seatType: '3rd row - VIP', price: '$99', available: true },
        { time: '12:30 PM', seatType: '4th row - VIP', price: '$99', available: true },
        { time: '01:00 PM', seatType: 'Standard', price: '$49', available: true },
        { time: '01:30 PM', seatType: 'Standard', price: '$49', available: true },
        { time: '06:00 PM', seatType: 'VIP Lounge', price: '$149', available: true },
        { time: '06:30 PM', seatType: 'VIP Lounge', price: '$149', available: false },
        { time: '07:00 PM', seatType: '1st row - VIP', price: '$99', available: true },
        { time: '07:30 PM', seatType: '2nd row - VIP', price: '$99', available: true },
        { time: '08:00 PM', seatType: '3rd row - VIP', price: '$99', available: true },
        { time: '08:30 PM', seatType: '4th row - VIP', price: '$99', available: true },
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSeatSelect = (seat) => {
        if (seat.available) {
            setFormData(prev => ({
                ...prev,
                time: seat.time,
                seatType: seat.seatType
            }));
        }
    };

    const handleGuestChange = (operation) => {
        setFormData(prev => ({
            ...prev,
            guests: operation === 'increase' 
                ? Math.min(prev.guests + 1, 10)
                : Math.max(prev.guests - 1, 1)
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate processing delay
        setTimeout(() => {
            console.log('Booking submitted:', formData);
            setIsSubmitted(true);
            setIsSubmitting(false);
        }, 1500);
    };

    const resetForm = () => {
        setFormData({
            name: '',
            email: '',
            phone: '',
            date: '',
            time: '',
            seatType: '',
            guests: 1,
            specialRequests: ''
        });
        setIsSubmitted(false);
    };

    return (
        <div className="bookings-page">
            <div className="container">
                <div className="bookings-header">
                    <h1>Book a Table</h1>
                    <p>Please select your preferred seat in advance and pick up</p>
                </div>

                {isSubmitted ? (
                    <div className="booking-confirmation">
                        <div className="confirmation-icon">
                            <i className="fas fa-check"></i>
                        </div>
                        <h2>Booking Confirmed!</h2>
                        <p>Your reservation has been successfully submitted. We'll send a confirmation email shortly.</p>
                        
                        <div className="booking-details">
                            <div className="detail-item">
                                <span className="detail-label">Booking Reference:</span>
                                <span className="detail-value">RES-{Date.now().toString().slice(-6)}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Name:</span>
                                <span className="detail-value">{formData.name}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Date:</span>
                                <span className="detail-value">{formData.date}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Time & Seat:</span>
                                <span className="detail-value">{formData.time} - {formData.seatType}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Guests:</span>
                                <span className="detail-value">{formData.guests} person(s)</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">Total Price:</span>
                                <span className="detail-value">
                                    {(() => {
                                        const seat = seatOptions.find(s => 
                                            s.time === formData.time && s.seatType === formData.seatType
                                        );
                                        if (seat) {
                                            const price = parseInt(seat.price.replace('$', ''));
                                            return `$${price * formData.guests}`;
                                        }
                                        return '$0';
                                    })()}
                                </span>
                            </div>
                        </div>

                        <div className="confirmation-actions">
                            <button className="btn submit-btn" onClick={resetForm}>
                                <i className="fas fa-calendar-plus"></i>
                                Make Another Booking
                            </button>
                            <button className="btn btn-outline" onClick={() => window.print()}>
                                <i className="fas fa-print"></i>
                                Print Confirmation
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="booking-container">
                        <div className="booking-content">
                            <form onSubmit={handleSubmit} className="booking-form">
                                <div className="form-group">
                                    <label htmlFor="name">
                                        <i className="fas fa-user"></i> Full Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        placeholder="Enter your full name"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">
                                        <i className="fas fa-envelope"></i> Email Address
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="your@email.com"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="phone">
                                        <i className="fas fa-phone"></i> Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        placeholder="+1 (234) 567-8900"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="date">
                                        <i className="fas fa-calendar"></i> Date
                                    </label>
                                    <input
                                        type="date"
                                        id="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleInputChange}
                                        required
                                        min={new Date().toISOString().split('T')[0]}
                                    />
                                </div>

                                <div className="form-group">
                                    <label>
                                        <i className="fas fa-users"></i> Number of Guests
                                    </label>
                                    <div className="guest-counter">
                                        <button
                                            type="button"
                                            className="counter-btn"
                                            onClick={() => handleGuestChange('decrease')}
                                            disabled={formData.guests <= 1}
                                        >
                                            <i className="fas fa-minus"></i>
                                        </button>
                                        <span className="guest-count">{formData.guests}</span>
                                        <button
                                            type="button"
                                            className="counter-btn"
                                            onClick={() => handleGuestChange('increase')}
                                            disabled={formData.guests >= 10}
                                        >
                                            <i className="fas fa-plus"></i>
                                        </button>
                                    </div>
                                </div>

                                <div className="form-group-full">
                                    <label>
                                        <i className="fas fa-chair"></i> Select Time & Seat
                                    </label>
                                    <div className="seats-table-container">
                                        <table className="seats-table">
                                            <thead>
                                                <tr>
                                                    <th>Time</th>
                                                    <th>Seat Type</th>
                                                    <th>Price per Person</th>
                                                    <th>Status</th>
                                                    <th>Select</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {seatOptions.map((seat, index) => (
                                                    <tr 
                                                        key={index}
                                                        className={`
                                                            ${seat.available ? '' : 'unavailable'}
                                                            ${formData.time === seat.time && formData.seatType === seat.seatType ? 'selected' : ''}
                                                        `}
                                                    >
                                                        <td>{seat.time}</td>
                                                        <td>{seat.seatType}</td>
                                                        <td>{seat.price}</td>
                                                        <td>
                                                            <span className={`status-badge ${seat.available ? 'available' : 'booked'}`}>
                                                                {seat.available ? 'Available' : 'Booked'}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            <button
                                                                type="button"
                                                                className={`select-seat-btn ${!seat.available ? 'disabled' : ''}`}
                                                                onClick={() => handleSeatSelect(seat)}
                                                                disabled={!seat.available}
                                                            >
                                                                {formData.time === seat.time && formData.seatType === seat.seatType ? (
                                                                    <>
                                                                        <i className="fas fa-check-circle"></i> Selected
                                                                    </>
                                                                ) : (
                                                                    'Select'
                                                                )}
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                    {formData.time && formData.seatType && (
                                        <div className="selected-seat-info">
                                            <i className="fas fa-check-circle"></i>
                                            <span>
                                                Selected: <strong>{formData.time}</strong> - {formData.seatType} 
                                                (Total: ${(() => {
                                                    const seat = seatOptions.find(s => 
                                                        s.time === formData.time && s.seatType === formData.seatType
                                                    );
                                                    if (seat) {
                                                        const price = parseInt(seat.price.replace('$', ''));
                                                        return price * formData.guests;
                                                    }
                                                    return 0;
                                                })()})
                                            </span>
                                        </div>
                                    )}
                                </div>

                                <div className="form-group-full">
                                    <label htmlFor="specialRequests">
                                        <i className="fas fa-star"></i> Special Requests (Optional)
                                    </label>
                                    <textarea
                                        id="specialRequests"
                                        name="specialRequests"
                                        value={formData.specialRequests}
                                        onChange={handleInputChange}
                                        placeholder="Any dietary restrictions, allergies, or special requirements..."
                                        rows="3"
                                    />
                                </div>

                                <div className="form-group-full terms-group">
                                    <label className="terms-label">
                                        <input type="checkbox" required />
                                        <span>
                                            I agree to the <a href="/terms">Terms & Conditions</a> and understand that 
                                            a cancellation fee may apply if cancelled within 24 hours of booking.
                                        </span>
                                    </label>
                                </div>

                                <div className="booking-submit">
                                    <button
                                        type="submit"
                                        className={`submit-btn ${isSubmitting ? 'loading' : ''}`}
                                        disabled={isSubmitting || !formData.time || !formData.seatType}
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <i className="fas fa-spinner fa-spin"></i>
                                                Processing...
                                            </>
                                        ) : (
                                            <>
                                                <i className="fas fa-calendar-check"></i>
                                                Confirm Booking - ${(() => {
                                                    if (formData.time && formData.seatType) {
                                                        const seat = seatOptions.find(s => 
                                                            s.time === formData.time && s.seatType === formData.seatType
                                                        );
                                                        if (seat) {
                                                            const price = parseInt(seat.price.replace('$', ''));
                                                            return price * formData.guests;
                                                        }
                                                    }
                                                    return '0';
                                                })()}
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                <div className="booking-info">
                    <h3>Booking Information</h3>
                    <div className="info-cards">
                        <div className="info-card">
                            <i className="fas fa-clock"></i>
                            <h4>Opening Hours</h4>
                            <p>Monday - Sunday: 11:00 AM - 10:00 PM</p>
                        </div>
                        <div className="info-card">
                            <i className="fas fa-phone"></i>
                            <h4>Call Us</h4>
                            <p>+1 (234) 567-8900</p>
                        </div>
                        <div className="info-card">
                            <i className="fas fa-info-circle"></i>
                            <h4>Important Notes</h4>
                            <p>Please arrive 15 minutes before your reservation time</p>
                        </div>
                        <div className="info-card">
                            <i className="fas fa-credit-card"></i>
                            <h4>Payment Policy</h4>
                            <p>Full payment required at time of booking</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Bookings;
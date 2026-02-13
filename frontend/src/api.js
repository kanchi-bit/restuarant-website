// frontend/src/api.js - FIXED VERSION (without Axios)
// Remove axios import and create mock API functions

// Mock API functions for development
export const api = {
  // Mock login function
  login: async (email, password) => {
    console.log('Mock login API called with:', { email, password });
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock successful response for admin@gmail.com
    if (email === 'admin@gmail.com' && password === 'admin123') {
      return {
        success: true,
        data: {
          token: 'mock-jwt-token-12345',
          user: {
            id: 1,
            name: 'Admin User',
            email: email,
            role: 'admin'
          }
        }
      };
    }
    
    // Mock error for other credentials
    return {
      success: false,
      error: 'Invalid credentials'
    };
  },

  // Mock booking function
  createBooking: async (bookingData) => {
    console.log('Mock createBooking API called with:', bookingData);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      success: true,
      data: {
        id: Date.now(),
        reference: `RES-${Date.now().toString().slice(-6)}`,
        ...bookingData
      }
    };
  },

  // Mock get bookings function
  getBookings: async () => {
    console.log('Mock getBookings API called');
    
    await new Promise(resolve => setTimeout(resolve, 800));
    
    return {
      success: true,
      data: [
        {
          id: 1,
          name: 'John Doe',
          email: 'john@example.com',
          date: '2024-01-15',
          time: '19:00',
          guests: 4,
          status: 'confirmed'
        },
        {
          id: 2,
          name: 'Jane Smith',
          email: 'jane@example.com',
          date: '2024-01-16',
          time: '20:00',
          guests: 2,
          status: 'pending'
        }
      ]
    };
  },

  // Mock contact function
  sendContactMessage: async (contactData) => {
    console.log('Mock sendContactMessage API called with:', contactData);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      success: true,
      message: 'Message sent successfully'
    };
  }
};

// Alternative: If you want to completely remove api.js, 
// just delete the file and remove any imports from other files
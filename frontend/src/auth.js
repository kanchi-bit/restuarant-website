// Authentication service for the restaurant website
const AuthService = {
    // Check if user is logged in
    isAuthenticated: function() {
        const token = localStorage.getItem('restaurant_token');
        const user = localStorage.getItem('restaurant_user');
        return token && user;
    },
    
    // Login user
    login: async function(email, password) {
        // Validate email
        if (!this.validateEmail(email)) {
            return { 
                success: false, 
                message: 'Please enter a valid email address' 
            };
        }
        
        // Validate password
        if (password.length < 6) {
            return { 
                success: false, 
                message: 'Password must be at least 6 characters' 
            };
        }
        
        // In a real app, this would be an API call to your backend
        try {
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // Demo credentials
            const demoUsers = [
                { email: 'admin@restaurant.com', password: 'admin123', role: 'admin', name: 'Admin User' },
                { email: 'user@example.com', password: 'password123', role: 'customer', name: 'John Doe' }
            ];
            
            const user = demoUsers.find(u => u.email === email && u.password === password);
            
            if (user) {
                // Generate a mock token
                const token = 'restaurant_' + Math.random().toString(36).substr(2);
                
                // Store in localStorage
                localStorage.setItem('restaurant_token', token);
                localStorage.setItem('restaurant_user', JSON.stringify({
                    email: user.email,
                    role: user.role,
                    name: user.name
                }));
                localStorage.setItem('restaurant_login_time', new Date().toISOString());
                
                return { 
                    success: true, 
                    message: 'Login successful!',
                    user: user
                };
            } else {
                return { 
                    success: false, 
                    message: 'Invalid email or password' 
                };
            }
        } catch (error) {
            return { 
                success: false, 
                message: 'Login failed. Please try again.' 
            };
        }
    },
    
    // Logout user
    logout: function() {
        localStorage.removeItem('restaurant_token');
        localStorage.removeItem('restaurant_user');
        localStorage.removeItem('restaurant_login_time');
        return true;
    },
    
    // Get current user
    getCurrentUser: function() {
        if (!this.isAuthenticated()) return null;
        
        try {
            const user = localStorage.getItem('restaurant_user');
            return JSON.parse(user);
        } catch (error) {
            return null;
        }
    },
    
    // Check if user is admin
    isAdmin: function() {
        const user = this.getCurrentUser();
        return user && user.role === 'admin';
    },
    
    // Validate email
    validateEmail: function(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
};

export default AuthService;
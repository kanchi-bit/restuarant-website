import React, { useState } from "react";
import { api } from "../api"; // Import your mock API

export default function Order() {
  const [order, setOrder] = useState({
    customer: "",
    items: "",
    total: ""
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setOrder({
      ...order,
      [name]: value
    });
    // Clear errors when user starts typing
    if (error) setError("");
  };

  const validateOrder = () => {
    if (!order.customer.trim()) {
      setError("Please enter your name");
      return false;
    }
    if (!order.items.trim()) {
      setError("Please enter items");
      return false;
    }
    if (!order.total || isNaN(order.total) || Number(order.total) <= 0) {
      setError("Please enter a valid total amount");
      return false;
    }
    return true;
  };

  const placeOrder = async (e) => {
    e.preventDefault();
    
    if (!validateOrder()) return;
    
    setLoading(true);
    setError("");
    setSuccess("");
    
    try {
      // Simulate API call - you can add this to your api.js if needed
      console.log("Placing order:", order);
      
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate delay
      
      // Mock successful response
      const mockResponse = {
        success: true,
        data: {
          id: Date.now(),
          orderNumber: `ORD-${Date.now().toString().slice(-6)}`,
          customer: order.customer,
          items: order.items.split(',').map(item => item.trim()),
          total: parseFloat(order.total),
          date: new Date().toISOString(),
          status: 'processing'
        }
      };
      
      if (mockResponse.success) {
        setSuccess(`Order placed successfully! Order #: ${mockResponse.data.orderNumber}`);
        
        // Reset form
        setOrder({
          customer: "",
          items: "",
          total: ""
        });
        
        // Show success message for 5 seconds
        setTimeout(() => setSuccess(""), 5000);
      }
      
    } catch (err) {
      console.error("Order Error:", err);
      setError("Failed to place order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card p-4 shadow">
            <h3 className="mb-4 text-center">Place Order</h3>
            
            {success && (
              <div className="alert alert-success alert-dismissible fade show" role="alert">
                {success}
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setSuccess("")}
                  aria-label="Close"
                ></button>
              </div>
            )}
            
            {error && (
              <div className="alert alert-danger alert-dismissible fade show" role="alert">
                {error}
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setError("")}
                  aria-label="Close"
                ></button>
              </div>
            )}
            
            <form onSubmit={placeOrder}>
              <div className="mb-3">
                <label htmlFor="customer" className="form-label">
                  <i className="fas fa-user me-2"></i>
                  Your Name
                </label>
                <input
                  type="text"
                  id="customer"
                  name="customer"
                  className="form-control"
                  placeholder="Enter your name"
                  value={order.customer}
                  onChange={handleInputChange}
                  disabled={loading}
                  required
                />
              </div>
              
              <div className="mb-3">
                <label htmlFor="items" className="form-label">
                  <i className="fas fa-utensils me-2"></i>
                  Items to Order
                </label>
                <textarea
                  id="items"
                  name="items"
                  className="form-control"
                  placeholder="e.g., Margherita Pizza, Caesar Salad, Coke"
                  value={order.items}
                  onChange={handleInputChange}
                  disabled={loading}
                  rows="3"
                  required
                ></textarea>
                <div className="form-text">Separate items with commas</div>
              </div>
              
              <div className="mb-4">
                <label htmlFor="total" className="form-label">
                  <i className="fas fa-dollar-sign me-2"></i>
                  Total Amount ($)
                </label>
                <div className="input-group">
                  <span className="input-group-text">$</span>
                  <input
                    type="number"
                    id="total"
                    name="total"
                    className="form-control"
                    placeholder="0.00"
                    value={order.total}
                    onChange={handleInputChange}
                    min="0"
                    step="0.01"
                    disabled={loading}
                    required
                  />
                </div>
                <div className="form-text">Enter the total amount for your order</div>
              </div>
              
              <button 
                type="submit" 
                className="btn btn-success w-100 py-2"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Placing Order...
                  </>
                ) : (
                  <>
                    <i className="fas fa-check-circle me-2"></i>
                    Confirm Order
                  </>
                )}
              </button>
            </form>
            
            <div className="mt-4">
              <h5 className="mb-3">Popular Items:</h5>
              <div className="d-flex flex-wrap gap-2">
                <button 
                  type="button" 
                  className="btn btn-outline-primary btn-sm"
                  onClick={() => setOrder({...order, items: order.items + (order.items ? ', ' : '') + 'Margherita Pizza'})}
                  disabled={loading}
                >
                  Pizza
                </button>
                <button 
                  type="button" 
                  className="btn btn-outline-primary btn-sm"
                  onClick={() => setOrder({...order, items: order.items + (order.items ? ', ' : '') + 'Cheese Burger'})}
                  disabled={loading}
                >
                  Burger
                </button>
                <button 
                  type="button" 
                  className="btn btn-outline-primary btn-sm"
                  onClick={() => setOrder({...order, items: order.items + (order.items ? ', ' : '') + 'Caesar Salad'})}
                  disabled={loading}
                >
                  Salad
                </button>
                <button 
                  type="button" 
                  className="btn btn-outline-primary btn-sm"
                  onClick={() => setOrder({...order, items: order.items + (order.items ? ', ' : '') + 'Coke'})}
                  disabled={loading}
                >
                  Drink
                </button>
              </div>
            </div>
            
            <div className="mt-3 text-center">
              <small className="text-muted">
                <i className="fas fa-info-circle me-1"></i>
                Orders are typically ready within 30 minutes
              </small>
            </div>
          </div>
          
          {/* Recent Orders Preview (optional) */}
          <div className="card mt-4 p-3 shadow-sm">
            <h6 className="mb-3">
              <i className="fas fa-history me-2"></i>
              Sample Order Format
            </h6>
            <div className="small text-muted">
              <p className="mb-1"><strong>Customer:</strong> John Doe</p>
              <p className="mb-1"><strong>Items:</strong> Pizza, Burger, Fries, Coke</p>
              <p className="mb-1"><strong>Total:</strong> $45.99</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
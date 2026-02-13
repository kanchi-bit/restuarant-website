import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Menu from "./pages/Menu";
import Bookings from "./pages/Bookings";
import Contact from "./pages/Contact";
import Orders from "./pages/Orders";
import Gallery from "./pages/Gallery";
import Reservations from "./pages/Reservations";
import About from "./pages/About";
import Admin from "./pages/admin/Admin";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminReservations from "./pages/admin/AdminReservations";
import AdminNotifications from "./pages/admin/AdminNotifications";

import ProtectedRoute from "./components/ProtectedRoute";
import PageTransition from "./components/PageTransition";

import "./App.css";


// This component handles animated routing
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>

        {/* Public Routes */}
        <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
        <Route path="/admin/login" element={<PageTransition><AdminLogin /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
        <Route path="/menu" element={<PageTransition><Menu /></PageTransition>} />
        <Route path="/gallery" element={<PageTransition><Gallery /></PageTransition>} />
        <Route path="/reservations" element={<PageTransition><Reservations /></PageTransition>} />
        <Route path="/about" element={<PageTransition><About /></PageTransition>} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/reservations" element={<AdminReservations />} />
        <Route path="/admin/notifications" element={<AdminNotifications />} />

        <Route path="/admin" element={<Admin />} />


        {/* Protected User Routes */}
        <Route path="/" element={
  <PageTransition>
    <Home />
  </PageTransition>
} />

<Route path="/home" element={
  <PageTransition>
    <Home />
  </PageTransition>
} />


        <Route path="/bookings" element={
          <ProtectedRoute>
            <PageTransition>
              <Bookings />
            </PageTransition>
          </ProtectedRoute>
        } />

        <Route path="/orders" element={
          <ProtectedRoute>
            <PageTransition>
              <Orders />
            </PageTransition>
          </ProtectedRoute>
        } />

        {/* Admin Routes */}
        <Route path="/admin" element={
          <ProtectedRoute requireAdmin={true}>
            <PageTransition>
              <Admin />
            </PageTransition>
          </ProtectedRoute>
        } />

        <Route path="/admin/dashboard" element={
          <ProtectedRoute requireAdmin={true}>
            <PageTransition>
              <AdminDashboard />
            </PageTransition>
          </ProtectedRoute>
        } />
        <Route
  path="/admin/reservations"
  element={
    <ProtectedRoute requireAdmin={true}>
      <PageTransition>
        <AdminReservations />
      </PageTransition>
    </ProtectedRoute>
  }
/>



        {/* 404 Page */}
        <Route path="*" element={
          <PageTransition>
            <div className="not-found">
              <h1>404 - Page Not Found</h1>
              <p>The page you're looking for doesn't exist.</p>
              <button onClick={() => window.location.href = '/'}>
                Go to Home
              </button>
            </div>
          </PageTransition>
        } />

      </Routes>
    </AnimatePresence>
  );
}


function App() {
  return (
      <Router>
        <div className="app">
          <Navbar />

          <div className="main-content">
            <AnimatedRoutes />
          </div>

          <Footer />
        </div>
      </Router>
  );
}

export default App;

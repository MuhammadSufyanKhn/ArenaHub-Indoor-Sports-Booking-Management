import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { CustomerLayout } from './layouts/CustomerLayout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Booking } from './pages/Booking';
import { Gallery } from './pages/Gallery';
import { CustomerReviews } from './pages/CustomerReviews';
import { TurfDetails } from './pages/TurfDetails';
import { AdminLayout } from './layouts/AdminLayout';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';
import './styles/main.css';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Customer Application Routes */}
        <Route path="/" element={<CustomerLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="booking" element={<Booking />} />
          <Route path="turfs/:id" element={<TurfDetails />} />
          <Route path="turf/:id" element={<TurfDetails />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="customer-reviews" element={<CustomerReviews />} />
        </Route>


        {/* Isolated Protected Admin Portal Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

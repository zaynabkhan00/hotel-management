import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PublicLayout from './layouts/WebLayout';
import AdminLayout from './layouts/AdminLayout';
import StaffLayout from './layouts/StaffLayout';
import GuestLayout from './layouts/GuestLayout';
import Home from './pages/website/Home';
import Rooms from './pages/website/Rooms';
import About from './pages/website/About';
import Services from './pages/website/Services';
import Contact from './pages/website/Contact';
import Login from './pages/auth/Login';
import ForgotPassword from './pages/auth/ForgotPassword';

import Book from './pages/website/Book';
import RoomDetails from './pages/website/RoomDetails';
import AdminHome from './pages/dashboard/admin/AdminHome';
import Users from './pages/dashboard/admin/Users';
import RoomsAdmin from './pages/dashboard/admin/RoomsAdmin';
import EditRoom from './pages/dashboard/admin/EditRoom';
import Bookings from './pages/dashboard/admin/Bookings';
import EditInvoice from './pages/dashboard/admin/EditInvoice';
import Invoices from './pages/dashboard/admin/Invoices';
import StaffHome from './pages/dashboard/staff/StaffHome';
import StaffRooms from './pages/dashboard/staff/StaffRooms';
import StaffTasks from './pages/dashboard/staff/StaffTasks';
import StaffRequests from './pages/dashboard/staff/StaffRequests';
import StaffAttendance from './pages/dashboard/staff/StaffAttendance';
import GuestHome from './pages/dashboard/guest/GuestHome';
import GuestBookings from './pages/dashboard/guest/GuestBookings';
import GuestServices from './pages/dashboard/guest/GuestServices';
import GuestBilling from './pages/dashboard/guest/GuestBilling';
import Register from './pages/auth/Register';
import AddRoomForm from './pages/dashboard/admin/AddRoom';
import AddInvoice from './pages/dashboard/admin/AddInvoice';
import GuestFeedbackForm from './pages/dashboard/guest/GuestFeedback';
import AdminFeedbackTable from './pages/dashboard/admin/ShowGuestFeedback';
import ProfileSettings from './pages/dashboard/guest/ProfileSettings';
import AdminProfile from './pages/dashboard/admin/AdminProfile';
import AdminTaskBoard from './pages/dashboard/admin/AdminTaskBoard';
import ServiceRequests from './pages/dashboard/admin/ServiceRequests';
import Messages from './pages/dashboard/admin/Messages';
import StaffIssueReport from './pages/dashboard/staff/StaffIssueReport';
import OperationalAlerts from './components/notifications/OperationalAlerts';
import RouteProtection from './components/RouteProtection';
import axios from 'axios';

// Configure Axios Defaults
const token = sessionStorage.getItem('token');
if (token) {
  axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

// Interceptor to handle token changes if necessary
axios.interceptors.request.use((config) => {
  const currentToken = sessionStorage.getItem('token');
  if (currentToken) {
    config.headers.Authorization = `Bearer ${currentToken}`;
  }
  return config;
});

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <OperationalAlerts />
        <Routes>
          {/* Website Routes */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/rooms/:id" element={<RoomDetails />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
            {/* Update your /book route here */}
            <Route path="/book" element={
              <RouteProtection>
                <Book />
              </RouteProtection>
            } />

            {/* Auth Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin/*" element={
            <RouteProtection>
              <AdminLayout>
                <Routes>
                  <Route path="/dashboard" element={<AdminHome />} />
                  <Route path="/rooms" element={<RoomsAdmin />} />
                  <Route path="/add-rooms" element={<AddRoomForm />} />
                  <Route path="/edit-rooms/:id" element={<EditRoom />} />
                  <Route path="/bookings" element={<Bookings />} />
                  <Route path="/invoices" element={<Invoices />} />
                  <Route path="/add-invoices" element={<AddInvoice />} />
                  <Route path="/edit-invoice/:id" element={<EditInvoice />} />
                  <Route path="/users" element={<Users />} />
                  <Route path="/profile" element={<AdminProfile />} />
                  <Route path="/service-requests" element={<ServiceRequests />} />
                  <Route path="/messages" element={<Messages />} />
                  <Route path="/task-board" element={<AdminTaskBoard />} />
                  <Route path="/show-feedback" element={<AdminFeedbackTable />} />
                </Routes>
              </AdminLayout>
            </RouteProtection>
          } />
          {/* Staff Routes */}
          <Route path="/staff/*" element={
            <StaffLayout>
              <Routes>
                <Route path="/" element={<StaffHome />} />
                <Route path="/rooms" element={<StaffRooms />} />
                <Route path="/tasks" element={<StaffTasks />} />
                <Route path="/requests" element={<StaffRequests />} />
                <Route path="/report-issue" element={<StaffIssueReport />} />
                <Route path="/attendance" element={<StaffAttendance />} />
              </Routes>
            </StaffLayout>
          } />
          {/* Guest Routes */}
          <Route path="/guest/*" element={
            <GuestLayout>
              <Routes>
                <Route path="/" element={<GuestHome />} />
                <Route path="/bookings" element={<GuestBookings />} />
                <Route path="/profile" element={<ProfileSettings />} />
                <Route path="/services" element={<GuestServices />} />
                <Route path="/feedback" element={<GuestFeedbackForm />} />
                <Route path="/billing" element={<GuestBilling />} />
                <Route path="/history" element={<GuestBookings />} />
              </Routes>
            </GuestLayout>
          } />

        </Routes>
      </div>
    </Router>
  );
}

export default App;

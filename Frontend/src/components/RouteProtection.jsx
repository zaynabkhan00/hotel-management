import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'

const RouteProtection = ({ children }) => {
    const isAuth = !!sessionStorage.getItem("userId");
    const role = sessionStorage.getItem("role");
    let location = useLocation();

    // 1. If not logged in, send to login
    if (!isAuth) {
        // We pass the current location so we can redirect back after login
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // 2. Logic for Admin-only routes
    if (location.pathname.startsWith('/admin')) {
        if (role?.toLowerCase() === 'admin') {
            return children;
        } else {
            return <Navigate to="/" replace />;
        }
    }

    // 3. Logic for Staff-only routes
    if (location.pathname.startsWith('/staff')) {
        if (role?.toLowerCase() === 'staff' || role?.toLowerCase() === 'admin') {
            return children;
        } else {
            return <Navigate to="/" replace />;
        }
    }

    // 4. Logic for Guest-only routes
    if (location.pathname.startsWith('/guest')) {
        if (role?.toLowerCase() === 'guest' || role?.toLowerCase() === 'admin') {
            return children;
        } else {
            return <Navigate to="/" replace />;
        }
    }

    // 5. Logic for General Protected Routes (like /book)
    return children;
}

export default RouteProtection
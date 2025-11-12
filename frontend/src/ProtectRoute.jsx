// components/auth/ProtectedRoute.jsx
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    // 1. Check if the token exists in local storage
    const token = localStorage.getItem('userToken');

    if (!token) {
        // 2. If no token, redirect them to the login page
        // The state ensures they are sent back to their original destination after login
        return <Navigate to="/login" replace state={{ from: window.location.pathname }} />;
    }

    // 3. If token exists, render the child component (the target page)
    return children;
};

export default ProtectedRoute;
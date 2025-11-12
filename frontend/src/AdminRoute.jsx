// components/auth/AdminRoute.jsx
import { Navigate } from 'react-router-dom';
// You might need a function to decode the token or retrieve user context
// const user = useAuthContext(); 

const AdminRoute = ({ children }) => {
    const token = localStorage.getItem('userToken');
    // A simple placeholder for a real admin check:
    const isAdmin = localStorage.getItem('userRole') === 'admin'; 

    if (!token) {
        return <Navigate to="/login" replace />; // Must be logged in
    }
    
    // ⚠️ CRITICAL: Implement a true check here based on your user data/token payload
    if (!isAdmin) {
        return <Navigate to="/" replace />; // Logged in, but not an admin
    }

    return children;
};

export default AdminRoute;
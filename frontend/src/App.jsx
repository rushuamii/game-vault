import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/common/Header';

// 🔑 Import the new route guards
import ProtectedRoute from './ProtectRoute'; 
import AdminRoute from './AdminRoute'; 

// Public Pages
import Home from './pages/public/Home';
import Browse from './pages/public/Browse';
import AccountDetail from './pages/public/AccountDetail';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import VerifyEmail from './pages/auth/VerifyEmail';
import NotFound from './pages/public/NotFound';
import Cart from './pages/public/Cart';

// Protected User Pages
import Profile from './pages/user/Profile';
import MyOrders from './pages/user/MyOrders';

// Protected Admin Pages
import Dashboard from './pages/admin/Dashboard';
import AdminLogin from './pages/admin/AdminLogin';
import About from './pages/public/aboutus';
import Contact from './pages/public/Contact';


export const backendUrl = import.meta.env.VITE_BACKEND_URL;

const App= () => {
  return (
    <>
      <Header/>
      <Routes>
        {/* Public Routes */}
        <Route index element={<Home />} />
        <Route path="browse" element={<Browse />} />
        <Route path="account/:id" element={<AccountDetail />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="verify/:token" element={<VerifyEmail />} />
        <Route path="cart" element={<Cart />} />
        <Route path="*" element={<NotFound />} />
      <Route path="about" element = { <About />} />
    <Route path="contact" element={<Contact />} />


        {/* --- 🛡️ USER PROTECTED ROUTES --- */}
        <Route path="profile" element={
            <ProtectedRoute>
                <Profile />
            </ProtectedRoute>
        } />
        <Route path="my-orders" element={
            <ProtectedRoute>
                <MyOrders />
            </ProtectedRoute>
        } />

        {/* --- 👑 ADMIN ROUTES --- */}
        <Route path="admin" element={<AdminLogin />} /> 
        <Route path="admin/dashboard" element={
            <AdminRoute>
                <Dashboard />
            </AdminRoute>
        } />
        
      </Routes>
    </>
  );
};

export default App;
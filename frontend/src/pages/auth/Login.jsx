import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, Send } from "lucide-react";
import { toast } from "react-hot-toast";
// FIX: Reverting path back to "../../store/authStore" based on new file location (src/pages/auth)
import useAuthStore from "../../store/authStore"; 
import { useContext } from "react";
// FIX: Reverting path back to "../../context/AuthContext" based on new file location (src/pages/auth)
import { shopContext } from "../../context/AuthContext";

// Define backendUrl since it's used in the fetch call
const backendUrl = "http://localhost:4000"; 

const Login = () => {
    const { setuserLogin } = useContext(shopContext);
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // NEW STATE: To show the resend email prompt
    const [showResendPrompt, setShowResendPrompt] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleResendEmail = async () => {
        if (!formData.email) {
            toast.error("Please enter your email to resend the link.");
            return;
        }

        setIsLoading(true);
        setShowResendPrompt(false); // Hide the prompt while processing

        try {
            // NOTE: You must implement this specific endpoint on your backend
            const res = await fetch(`${backendUrl}/api/auth/resend-verification`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email: formData.email }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message);

            toast.success(data.message || "Verification email sent! Check your inbox.");

        } catch (error) {
            // Display any resend-specific error
            toast.error(error.message || "Failed to resend email. Please try again later.");
        } finally {
            setIsLoading(false);
        }
    }


    // ✅ Real backend login
    const handleSubmit = async (e) => {
        e.preventDefault();
        setShowResendPrompt(false); // Reset prompt on new login attempt
        setIsLoading(true);

        try {
            const res = await fetch(`${backendUrl}/api/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await res.json();
            
            // Check if the response was not OK and throw the error
            if (!res.ok) {
                // Check for the specific unverified message (Backend must send this)
                if (data.message && data.message.includes("verify your email")) {
                    setShowResendPrompt(true); // Set state to show resend button
                }
                throw new Error(data.message);
            }

            // Successful Login
            useAuthStore.getState().login(data.user, data.token);
            setuserLogin(true);
            toast.success("Login successful!");
            navigate("/browse");

        } catch (error) {
            // This toast shows the "Please verify your email..." message
            toast.error(error.message || "Login failed");
        } finally {
            setIsLoading(false);
        }
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        // Hide the resend prompt if user starts typing again
        if (showResendPrompt) setShowResendPrompt(false); 
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-slate-900">
            <div className="w-full max-w-md">
                <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8 backdrop-blur-sm shadow-xl">
                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-extrabold text-white mb-2">Welcome Back</h1>
                        <p className="text-slate-400">Sign in to your account</p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Email Address
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 transition duration-200"
                                    placeholder="you@example.com"
                                    required
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Password
                            </label>
                            <div className="relative">
            1                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <input
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-12 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 transition duration-200"
                                    placeholder="••••••••"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition duration-200"
                                >
                                    {showPassword ? (
                                        <EyeOff className="w-5 h-5" />
                                    ) : (
                                        <Eye className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Remember & Forgot */}
                        <div className="flex items-center justify-between">
                            <label className="flex items-center space-x-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="rounded bg-slate-900 border-slate-700 text-purple-500 focus:ring-purple-500"
                                />
                                <span className="text-sm text-slate-400">Remember me</span>
                            </label>
                            <Link
                                to="/forgot-password"
                                className="text-sm text-purple-400 hover:text-purple-300 font-semibold transition duration-200"
                            >
                                Forgot password?
                            </Link>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? 'Processing...' : 'Sign In'}
                        </button>
                        
                        {/* NEW: Conditional Resend Prompt */}
                        {showResendPrompt && (
                            <div className="pt-4 space-y-3 border-t border-slate-700 mt-6">
                                <p className="text-sm text-yellow-400 text-center">
                                    Your account is unverified.
                                </p>
                                <button
                                    type="button"
                                    onClick={handleResendEmail}
                                    disabled={isLoading}
                                    className="w-full flex items-center justify-center space-x-2 bg-slate-700 text-white py-2.5 rounded-lg font-medium hover:bg-slate-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <Send className="w-4 h-4" />
                                    <span>{isLoading ? 'Sending...' : 'Resend Verification Email'}</span>
                                </button>
                            </div>
                        )}
                    </form>

                    {/* Register Link */}
                    <p className="text-center text-slate-400 mt-6">
                        Don't have an account?{" "}
                        <Link
                            to="/register"
                            className="text-purple-400 hover:text-purple-300 font-semibold"
                        >
                            Sign up
                        </Link>
                    </p>
                </div>
                {/* Background effect for aesthetic */}
                <div className="absolute inset-0 -z-10 overflow-hidden">
                    <div className="h-64 w-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 absolute top-10 left-1/4 animate-blob"></div>
                    <div className="h-64 w-64 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 absolute bottom-10 right-1/4 animate-blob animation-delay-2000"></div>
                </div>
            </div>
        </div>
    );
};

export default Login;

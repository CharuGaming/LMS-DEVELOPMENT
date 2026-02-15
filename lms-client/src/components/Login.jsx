import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';
import { useNavigate } from 'react-router-dom';
import axios from '../api/axios';
import { User, Lock, ArrowRight, Shield } from 'lucide-react';
import loginBg from '../assets/login-bg.png';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // 1. Firebase Login
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // 2. Get Token
            const token = await user.getIdToken();
            localStorage.setItem('token', token);

            // 3. Verify Role with Backend
            const response = await axios.get('/auth/verify', {
                headers: { Authorization: `Bearer ${token}` }
            });

            const { role } = response.data.user;

            // 4. Role-Based Redirect
            if (role === 'admin') {
                navigate('/admin/users');
            } else if (role === 'teacher') {
                navigate('/teacher-dashboard');
            } else {
                navigate('/'); // Student Dashboard
            }

        } catch (err) {
            console.error('Login Error:', err);
            setError(err.response?.data?.message || 'Failed to login. Please check your credentials.');
            await auth.signOut();
            localStorage.removeItem('token');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex w-full h-screen bg-black overflow-hidden relative">

            {/* Left Side - Visual & Curve */}
            <div className="hidden lg:block w-[55%] h-full relative">
                {/* Background Image */}
                <div
                    className="absolute inset-0 w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${loginBg})` }}
                >
                    <div className="absolute inset-0 bg-black/20" /> {/* Subtle overlay */}
                </div>

                {/* The "Curve" - SVG Shape Overlay matching the reference style */}
                <div className="absolute top-0 right-0 h-full w-[150px] translate-x-[1px] z-10">
                    <svg
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                        className="h-full w-full text-black fill-current"
                    >
                        <path d="M0 0 C 50 20, 50 80, 0 100 L 100 100 L 100 0 Z" />
                    </svg>
                </div>

                {/* Floating Elements (Atmosphere) */}
                <div className="absolute bottom-20 left-20 z-20 glass-panel p-6 max-w-[300px] border-white/10 animate-[float_6s_infinite_ease-in-out]">
                    <h3 className="text-xl font-bold text-white mb-2">Future Learning</h3>
                    <p className="text-sm text-gray-300">Experience a new era of digital education with our premium LMS platform.</p>
                </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="w-full lg:w-[45%] h-full flex flex-col justify-center items-center p-8 z-20">
                <div className="w-full max-w-[400px] flex flex-col gap-6">

                    {/* Header */}
                    <div className="text-center mb-4">
                        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl font-bold text-black mx-auto mb-6 shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                            L
                        </div>
                        <h1 className="text-3xl font-bold text-white tracking-tight uppercase">Welcome</h1>
                        <p className="text-gray-400 mt-2">Sign into your account</p>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-3 rounded-xl flex items-center gap-2">
                            <Shield size={16} /> {error}
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleLogin} className="flex flex-col gap-5">

                        {/* Username/Email Input */}
                        <div className="relative group">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-white transition-colors">
                                <User size={20} />
                            </div>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-[#1c1c1e] text-white border-2 border-transparent focus:border-[#2997ff] rounded-2xl py-4 pl-12 pr-4 outline-none transition-all placeholder:text-gray-600 font-medium"
                                placeholder="Email Address"
                            />
                        </div>

                        {/* Password Input */}
                        <div className="relative group">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-white transition-colors">
                                <Lock size={20} />
                            </div>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-[#1c1c1e] text-white border-2 border-transparent focus:border-[#2997ff] rounded-2xl py-4 pl-12 pr-4 outline-none transition-all placeholder:text-gray-600 font-medium"
                                placeholder="Password"
                            />
                        </div>

                        <div className="flex justify-end">
                            <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Forgot Password?</a>
                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 text-white transition-all transform
                                ${loading
                                    ? 'bg-gray-800 cursor-not-allowed opacity-70'
                                    : 'bg-gradient-to-r from-[#2997ff] to-[#00c6ff] hover:opacity-90 hover:scale-[1.02] shadow-[0_10px_30px_rgba(0,122,255,0.3)]'}`}
                        >
                            {loading ? 'Logging in...' : 'LOGIN'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;

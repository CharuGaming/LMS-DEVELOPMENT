import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';
import { useNavigate } from 'react-router-dom';
import axios from '../api/axios';
import { Shield } from 'lucide-react';

const TeacherLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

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

            // 4. Role Check
            if (role !== 'teacher' && role !== 'admin') {
                setError('Please use the Student Portal to login.');
                await auth.signOut();
                localStorage.removeItem('token');
                return;
            }

            // 5. Success
            navigate('/'); // Redirect to Dashboard
        } catch (err) {
            console.error('Login Error:', err);
            setError(err.response?.data?.message || 'Failed to login.');
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-[var(--bg-color)]">
            <div className="glass-panel w-full max-w-md p-8 flex flex-col items-center border-[var(--accent-color)]/30">
                <div className="w-16 h-16 bg-transparent border-2 border-[var(--accent-color)] rounded-2xl flex items-center justify-center mb-6 text-[var(--accent-color)] shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                    <Shield size={32} />
                </div>

                <h2 className="text-2xl font-bold mb-2">Teacher & Staff</h2>
                <p className="text-[var(--text-secondary)] mb-8 text-center">Secure access for instructors</p>

                {error && (
                    <div className="w-full bg-red-500/10 border border-red-500/20 text-red-500 p-3 rounded-lg mb-6 text-sm text-center">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="w-full flex flex-col gap-4">
                    <div>
                        <label className="text-sm font-medium text-[var(--text-secondary)] mb-1 block">Work Email</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-white/5 border border-[var(--glass-border)] rounded-xl px-4 py-3 outline-none focus:border-[var(--accent-color)] transition-colors text-white"
                            placeholder="instructor@institution.edu"
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium text-[var(--text-secondary)] mb-1 block">Password</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-white/5 border border-[var(--glass-border)] rounded-xl px-4 py-3 outline-none focus:border-[var(--accent-color)] transition-colors text-white"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        className="mt-4 w-full bg-transparent border border-[var(--accent-color)] text-[var(--accent-color)] font-bold py-3.5 rounded-xl hover:bg-[var(--accent-color)] hover:text-black transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-[var(--accent-color)]/20"
                    >
                        Access Portal
                    </button>
                </form>

                <div className="mt-6 text-sm text-[var(--text-secondary)]">
                    Are you a student? <a href="/student-login" className="text-[var(--accent-color)] hover:underline">Login here</a>
                </div>
            </div>
        </div>
    );
};

export default TeacherLogin;

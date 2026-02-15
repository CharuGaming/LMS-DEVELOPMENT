import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from '../api/axios';
import { useNavigate } from 'react-router-dom';
import { User, Shield, AlertTriangle, LogOut, Trash2 } from 'lucide-react';

const Settings = () => {
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const handleDeleteAccount = async () => {
        if (!window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
            return;
        }

        // Second confirmation
        const confirmation = window.prompt('Type "DELETE" to confirm account deletion:');
        if (confirmation !== 'DELETE') return;

        setLoading(true);
        try {
            // Get token for request
            const token = await currentUser.getIdToken();

            // Delete from backend (MongoDB + Firebase Admin)
            await axios.delete('/auth/me', {
                headers: { Authorization: `Bearer ${token}` }
            });

            // Sign out from client
            await logout();
            navigate('/login');
            alert('Your account has been deleted.');
        } catch (error) {
            console.error('Delete Account Error:', error);
            alert('Failed to delete account. ' + (error.response?.data?.message || error.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col gap-6 p-8 pb-32 h-full overflow-y-auto w-full max-w-4xl mx-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
                <div>
                    <h1 className="text-3xl font-bold text-[#1d1d1f] mb-2">Settings</h1>
                    <p className="text-[var(--text-secondary)]">Manage your profile and account preferences</p>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-8">

                {/* Profile Section */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-black/5 flex flex-col gap-6">
                    <div className="flex items-center gap-3 text-[#007aff]">
                        <User size={24} />
                        <h2 className="text-xl font-semibold text-[#1d1d1f]">Profile</h2>
                    </div>

                    <div className="flex items-center gap-6">
                        <img
                            src={currentUser?.photoURL || `https://ui-avatars.com/api/?name=${currentUser?.displayName}&background=random`}
                            alt="Profile"
                            className="w-24 h-24 rounded-full border border-black/10 shadow-sm"
                        />
                        <div>
                            <h3 className="text-xl font-bold text-[#1d1d1f]">{currentUser?.displayName || 'User'}</h3>
                            <p className="text-[#86868b]">{currentUser?.email}</p>
                            <span className="inline-block mt-2 px-3 py-1 bg-[#f5f5f7] rounded-full text-xs text-[#1d1d1f] border border-black/5 font-medium">
                                Student Account
                            </span>
                        </div>
                    </div>

                    <div className="mt-4 pt-6 border-t border-black/5">
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 text-[#ff3b30] bg-[#ff3b30]/10 hover:bg-[#ff3b30]/20 px-5 py-3 rounded-xl transition-all font-medium"
                        >
                            <LogOut size={18} />
                            Sign Out
                        </button>
                    </div>
                </div>

                {/* Danger Zone */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#ff3b30]/30 flex flex-col gap-6 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-[#ff3b30]"></div>

                    <div className="flex items-center gap-3 text-[#ff3b30]">
                        <AlertTriangle size={24} />
                        <h2 className="text-xl font-semibold text-[#1d1d1f]">Danger Zone</h2>
                    </div>

                    <p className="text-[#86868b] text-sm">
                        These actions are destructive and cannot be undone. Please be certain.
                    </p>

                    <div className="bg-[#ff3b30]/5 border border-[#ff3b30]/20 p-5 rounded-2xl flex items-center justify-between gap-4">
                        <div>
                            <h4 className="text-[#1d1d1f] font-bold mb-1">Wipe All Data</h4>
                            <p className="text-xs text-[#ff3b30]">Permanently delete your account and all progress.</p>
                        </div>
                        <button
                            onClick={handleDeleteAccount}
                            disabled={loading}
                            className="flex items-center gap-2 bg-[#ff3b30] text-white px-4 py-2 rounded-lg hover:bg-[#d72f25] transition-all text-sm font-bold shadow-lg shadow-red-500/30"
                        >
                            <Trash2 size={16} />
                            {loading ? 'Deleting...' : 'Delete Account'}
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Settings;

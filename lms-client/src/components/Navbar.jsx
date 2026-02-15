import React from 'react';
import { Grid, Calendar, BookOpen, Clipboard, MessageCircle, Settings, LogOut, User } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
    const { currentUser, userRole, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-[90%] md:max-w-fit pointer-events-none flex justify-center">
            <nav className="pointer-events-auto glass-panel px-2 py-2 flex items-center gap-1 rounded-full bg-[#1c1c1e]/90 backdrop-blur-xl border border-white/10 shadow-2xl overflow-x-auto max-w-full no-scrollbar">

                {/* Profile Avatar (Left) */}
                <div className="relative group shrink-0">
                    <img
                        src={currentUser?.photoURL || `https://ui-avatars.com/api/?name=${currentUser?.displayName || 'User'}&background=random`}
                        alt="Profile"
                        className="w-10 h-10 rounded-full border-2 border-white/20 ml-2 cursor-pointer"
                    />
                    {/* Tooltip for Logout */}
                    <div className="absolute bottom-full left-0 mb-3 hidden group-hover:block">
                        <button
                            onClick={handleLogout}
                            className="bg-red-500 text-white text-xs px-3 py-1.5 rounded-lg flex items-center gap-1 shadow-lg whitespace-nowrap"
                        >
                            <LogOut size={12} /> Sign Out
                        </button>
                    </div>
                </div>

                {/* Navigation Links */}
                <ul className="flex items-center gap-1 shrink-0">
                    <NavItem to="/" label="Dashboard" />
                    <NavItem to="/calendar" label="Calendar" />
                    <NavItem to="/classes" label="Classes" />
                    <NavItem to="/assignments" label="Assignments" />

                    {/* Role Based Links */}
                    {userRole === 'teacher' && <NavItem to="/teacher-dashboard" label="Teach" />}
                    {userRole === 'admin' && <NavItem to="/admin/users" label="Admin" />}

                    <NavItem to="/settings" label="Settings" />
                </ul>

                <div className="w-[1px] h-6 bg-white/10 mx-1 shrink-0"></div>

                {/* Theme Toggle */}
                <div className="shrink-0">
                    <ThemeToggle />
                </div>

                {/* Sign Out (Explicit, on the right) */}
                <button
                    onClick={handleLogout}
                    className="ml-1 px-3 py-2 text-xs font-medium text-gray-400 hover:text-white transition-colors border-l border-white/10 pl-3 shrink-0 hidden md:block"
                >
                    Sign Out
                </button>
            </nav>
        </div>
    );
};

// Minimal Text-Based Nav Item
const NavItem = ({ to, label }) => (
    <li>
        <NavLink
            to={to}
            className={({ isActive }) => `
                px-3 md:px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap block
                ${isActive
                    ? 'bg-white text-black shadow-sm'
                    : 'text-gray-400 hover:text-white hover:bg-white/10'}
            `}
        >
            {label}
        </NavLink>
    </li>
);

export default Navbar;

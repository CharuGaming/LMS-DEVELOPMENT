import React from 'react';
import { Plus, Folder } from 'lucide-react';
import CourseCard from '../components/CourseCard';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
    const { currentUser } = useAuth();

    // Mock Data for "Recent Classes"
    // In a real app, you'd fetch this from the API
    const recentClasses = [
        // Example: { id: 1, title: 'UI Design', ... }
    ];

    return (
        <main className="flex-1 flex flex-col items-center justify-center p-8 pb-32 overflow-y-auto">

            {/* Hero Section */}
            <div className="text-center mb-16 animate-fade-in text-[#1d1d1f]">
                <h1 className="text-5xl font-bold mb-4 tracking-tight leading-tight">
                    Your Learning.<br />
                    Reimagined.
                </h1>
                <p className="text-[var(--text-secondary)] text-lg mb-8 max-w-md mx-auto">
                    Access your study materials, recordings, and assignments in one beautiful space.
                </p>
                <button className="bg-[#007aff] text-white px-6 py-2.5 rounded-full font-medium shadow-lg hover:bg-[#0062cc] transition-transform hover:scale-105 active:scale-95 flex items-center gap-2 mx-auto">
                    <Plus size={18} /> New Class
                </button>
            </div>

            {/* Recent Classes / Empty State */}
            <section className="w-full max-w-5xl">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-[#1d1d1f]">Recent Classes</h2>
                    {recentClasses.length > 0 && (
                        <a href="/classes" className="text-[#007aff] text-sm hover:underline">See All</a>
                    )}
                </div>

                {recentClasses.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Map your classes here */}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-16 bg-white/50 rounded-3xl border border-black/5">
                        <Folder size={48} className="text-gray-300 mb-4" />
                        <h3 className="text-gray-900 font-medium">No classes yet</h3>
                        <p className="text-gray-400 text-sm">Upload your first PDF or Video to get started.</p>
                    </div>
                )}
            </section>

        </main>
    );
};

export default Dashboard;

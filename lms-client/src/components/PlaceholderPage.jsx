import React from 'react';

const PlaceholderPage = ({ title, icon }) => {
    return (
        <div className="glass-panel flex-1 p-10 flex flex-col items-center justify-center text-center gap-5">
            <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center text-[var(--accent-color)] text-4xl">
                {icon}
            </div>
            <h1 className="text-3xl font-bold text-[var(--text-primary)]">{title}</h1>
            <p className="text-[var(--text-secondary)] max-w-md">
                This feature is currently under development. Check back later for updates!
            </p>
        </div>
    );
};

export default PlaceholderPage;

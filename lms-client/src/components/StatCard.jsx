import React from 'react';

const StatCard = ({ icon, title, value, color }) => {
    return (
        <div className="glass-card flex items-center gap-4">
            <div className={`w-12 h-12 rounded-[14px] flex items-center justify-center ${color === 'red' ? 'bg-white/15 text-[var(--accent-color)]' : 'bg-white/10 text-white'}`}>
                {icon}
            </div>
            <div>
                <h3 className="text-sm text-[var(--text-secondary)] m-0 mb-1">{title}</h3>
                <p className="text-lg font-bold m-0">{value}</p>
            </div>
        </div>
    );
};

export default StatCard;

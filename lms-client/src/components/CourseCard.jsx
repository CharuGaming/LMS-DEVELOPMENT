import React from 'react';
import { Layout, Code, TrendingUp } from 'lucide-react';

const CourseCard = ({ title, progress, icon: Icon, gradient }) => {
    return (
        <div className="glass-card flex flex-col gap-4">
            {/* Course Image/Icon */}
            <div className={`h-[120px] rounded-2xl flex items-center justify-center text-3xl text-white ${gradient}`}>
                <Icon size={32} />
            </div>

            {/* Details */}
            <div className="flex flex-col">
                <h3 className="text-base font-semibold mb-1">{title}</h3>
                <p className="text-xs text-[var(--text-secondary)] mb-3">{progress}% Complete</p>

                {/* Progress Bar */}
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-[var(--accent-color)] rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>
        </div>
    );
};

export default CourseCard;

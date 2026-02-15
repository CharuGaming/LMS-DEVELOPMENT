import React from 'react';
import { PenTool, Terminal } from 'lucide-react';

const RightSidebar = () => {
    return (
        <aside className="flex flex-col gap-5">
            {/* Assignments Card */}
            <div className="glass-card">
                <h3 className="text-base mb-5 font-semibold">Upcoming Assignments</h3>
                <ul className="flex flex-col gap-4 list-none">
                    <TaskItem
                        icon={<PenTool size={18} />}
                        title="Design System Update"
                        date="Due Apr 23"
                    />
                    <TaskItem
                        icon={<Terminal size={18} />}
                        title="JavaScript Project"
                        date="Due Apr 27"
                    />
                </ul>
            </div>

            {/* Schedule Card */}
            <div className="glass-card">
                <h3 className="text-base mb-5 font-semibold">Today's Schedule</h3>
                <ul className="flex flex-col gap-4 list-none p-0">
                    <ScheduleItem time="10:00 AM" event="UI/UX Design Class" />
                    <ScheduleItem time="01:00 PM" event="Team Meeting" />
                </ul>
            </div>
        </aside>
    );
};

const TaskItem = ({ icon, title, date }) => (
    <li className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-[10px] bg-white/5 flex items-center justify-center text-[var(--text-secondary)]">
            {icon}
        </div>
        <div className="flex flex-col">
            <h4 className="text-sm font-medium m-0">{title}</h4>
            <span className="text-xs text-[var(--text-secondary)]">{date}</span>
        </div>
    </li>
);

const ScheduleItem = ({ time, event }) => (
    <li className="flex gap-4 text-sm">
        <span className="text-[var(--text-secondary)] text-xs w-[60px]">{time}</span>
        <span className="font-medium">{event}</span>
    </li>
);

export default RightSidebar;

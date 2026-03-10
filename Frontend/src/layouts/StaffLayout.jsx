import React, { useState } from 'react';
import StaffSidebar from '../components/dashboard/staff/StaffSidebar';
import StaffHeader from '../components/dashboard/staff/StaffHeader';

const StaffLayout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-white flex font-sans">
            <StaffSidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="flex-1 md:ml-64 flex flex-col min-h-screen transition-all duration-300">
                <StaffHeader onMenuClick={() => setSidebarOpen(true)} />
                <main className="flex-1 p-4 md:p-6 bg-gray-50 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default StaffLayout;

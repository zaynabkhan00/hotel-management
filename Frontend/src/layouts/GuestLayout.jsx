import React, { useState } from 'react';
import GuestSidebar from '../components/dashboard/guest/GuestSidebar';
import GuestHeader from '../components/dashboard/guest/GuestHeader';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const GuestLayout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[#F9FAFB] flex font-sans text-[#0B1C2D]">
            <GuestSidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="flex-1 md:ml-64 flex flex-col min-h-screen transition-all duration-300">
                {/* Simple Fixed Header */}
                <GuestHeader onMenuClick={() => setSidebarOpen(true)} />

                <main className="flex-1 p-6 md:p-10 lg:p-12 overflow-y-auto">
                    <div className="max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>

            {/* Simple Concierge Contact */}
            <button
                className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-[#0B1C2D] text-[#C9A24D] rounded-full shadow-lg flex items-center justify-center border border-white/10 hover:bg-[#C9A24D] hover:text-[#0B1C2D] transition-all active:scale-95"
            >
                <MessageCircle size={24} />
            </button>
        </div>
    );
};

export default GuestLayout;

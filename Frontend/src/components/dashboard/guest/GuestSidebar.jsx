import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    CalendarCheck,
    User,
    MessageSquare,
    CreditCard,
    LogOut,
    X,
    Hotel,
    Sparkles,
    Home,
    LayoutDashboard
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const GuestSidebar = ({ isOpen, onClose }) => {
    // Dashboard removed as per user request (redundant with profile/overview)
    const links = [
        { name: 'Dashboard', path: '/guest/', icon: LayoutDashboard },
        { name: 'My Stays', path: '/guest/bookings', icon: CalendarCheck },
        { name: 'My Profile', path: '/guest/profile', icon: User },
        { name: 'Services', path: '/guest/services', icon: Sparkles },
        { name: 'Billing', path: '/guest/billing', icon: CreditCard },
        { name: 'Feedback', path: '/guest/feedback', icon: MessageSquare },
    ];

    const SidebarContent = () => (
        <div className="flex flex-col h-full bg-[#0B1C2D] text-white shadow-2xl border-r border-white/5 font-sans">
            {/* Website-Style Branding */}
            <div className="p-8 flex items-center justify-between border-b border-white/5">
                <div className="flex items-center gap-3">
                    <Hotel className="w-8 h-8 text-[#C9A24D]" />
                    <span className="text-xl font-bold tracking-tight text-white">LuxuryStay</span>
                </div>
                <button onClick={onClose} className="md:hidden text-white/50 hover:text-white transition-colors">
                    <X className="w-6 h-6" />
                </button>
            </div>

            {/* Navigation Menu */}
            <nav className="flex-1 px-4 py-8 space-y-1 overflow-y-auto">
                {links.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-4 px-5 py-4 rounded-lg transition-all duration-300 group ${isActive
                                ? 'bg-[#C9A24D] text-white font-bold shadow-lg'
                                : 'text-gray-400 hover:bg-white/5 hover:text-white'
                            }`
                        }
                    >
                        <item.icon className={`w-5 h-5 transition-colors`} />
                        <span className="tracking-wide text-[13px] uppercase font-bold tracking-widest">{item.name}</span>
                    </NavLink>
                ))}
            </nav>

            {/* Go Back to Website Section */}
            <div className="p-6 border-t border-white/5">
                <NavLink
                    to="/"
                    className="w-full flex items-center justify-center gap-3 py-3 text-[11px] font-bold tracking-widest text-[#C9A24D] hover:bg-[#C9A24D]/10 rounded-lg transition-all uppercase"
                >
                    <Home className="w-4 h-4" />
                    <span>Go Back to LuxuryStay</span>
                </NavLink>
            </div>
        </div>
    );

    return (
        <>
            <aside className="hidden md:block fixed left-0 top-0 h-full w-64 z-40">
                <SidebarContent />
            </aside>

            <AnimatePresence>
                {isOpen && (
                    <div className="md:hidden fixed inset-0 z-50">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                            onClick={onClose}
                        />
                        <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="absolute left-0 top-0 h-full w-72 shadow-2xl"
                        >
                            <SidebarContent />
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
};

export default GuestSidebar;

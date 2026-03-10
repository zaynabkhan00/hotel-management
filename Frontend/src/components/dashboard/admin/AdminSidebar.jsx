import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, User, BedDouble, CalendarRange, FileText, Settings, LogOut, X, CirclePlus, FilePlus, Monitor, ClipboardList, ShieldCheck, BarChart3, ShieldAlert, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminSidebar = ({ isOpen, onClose }) => {
    const links = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
        { name: 'Rooms', icon: BedDouble, path: '/admin/rooms' },
        { name: 'Bookings', icon: CalendarRange, path: '/admin/bookings' },
        { name: 'Users', icon: Users, path: '/admin/users' },
        { name: 'Profile', icon: User, path: '/admin/profile' },
        { name: 'Invoices', icon: FileText, path: '/admin/invoices' },
        { name: 'Service Requests', icon: ClipboardList, path: '/admin/service-requests' },
        { name: 'Messages', icon: MessageSquare, path: '/admin/messages' },
        { name: 'Feedback', icon: FileText, path: '/admin/show-feedback' },
        { name: 'View Website', icon: Monitor, path: '/' },
    ];

    const SidebarContent = () => (
        <div className="flex flex-col h-full bg-[#0B1C2D] text-white">
            <div className="p-6 flex items-center justify-between border-b border-[#162a3d]">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded bg-[#C9A24D] flex items-center justify-center text-[#0B1C2D] font-bold">
                        A
                    </div>
                    <span className="text-xl font-bold">Admin Panel</span>
                </div>
                <button onClick={onClose} className="md:hidden text-gray-400 hover:text-white">
                    <X className="w-6 h-6" />
                </button>
            </div>

            <nav className="flex-1 overflow-y-auto py-4">
                <ul className="space-y-1 px-3">
                    {links.map((item) => (
                        <li key={item.path}>
                            <NavLink
                                to={item.path}
                                end={item.path === '/admin'}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-3 py-3 rounded-md transition-all duration-200 ${isActive
                                        ? 'bg-[#C9A24D] text-[#0B1C2D] font-medium shadow-lg'
                                        : 'text-gray-400 hover:bg-[#162a3d] hover:text-white'
                                    }`
                                }
                            >
                                <item.icon className="w-5 h-5" />
                                <span>{item.name}</span>
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );

    return (
        <>
            <div className="hidden md:block w-64 h-screen fixed left-0 top-0 border-r border-[#162a3d] z-40">
                <SidebarContent />
            </div>
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.5 }}
                            exit={{ opacity: 0 }}
                            onClick={onClose}
                            className="md:hidden fixed inset-0 bg-black z-40"
                        />
                        <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'tween', duration: 0.3 }}
                            className="md:hidden fixed top-0 left-0 h-full w-64 z-50 shadow-xl"
                        >
                            <SidebarContent />
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default AdminSidebar;

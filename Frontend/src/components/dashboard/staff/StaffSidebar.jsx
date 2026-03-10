import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BedDouble, ClipboardList, Bell, LogOut, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const StaffSidebar = ({ isOpen, onClose }) => {
    const navigate = useNavigate();
    const userName = sessionStorage.getItem('name') || 'Staff Member';
    const userRole = sessionStorage.getItem('role') || 'Staff';
    const userImage = sessionStorage.getItem('userImage');
    const userInitials = userName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

    const links = [
        { name: 'Dashboard', icon: LayoutDashboard, path: '/staff' },
        { name: 'Room Status', icon: BedDouble, path: '/staff/rooms' },
        { name: 'Tasks', icon: ClipboardList, path: '/staff/tasks' },
        { name: 'Requests', icon: Bell, path: '/staff/requests' },
    ];

    const handleLogout = () => {
        sessionStorage.clear();
        navigate('/login');
    };

    const SidebarContent = () => (
        <div className="flex flex-col h-full bg-[#0B1C2D] text-white">
            <div className="p-6 flex items-center justify-between border-b border-[#162a3d]">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded bg-[#C9A24D] flex items-center justify-center text-[#0B1C2D] font-bold">
                        S
                    </div>
                    <span className="text-xl font-bold">Staff Portal</span>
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
                                end={item.path === '/staff'}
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

                    {/* View Website Link */}
                    <li>
                        <NavLink
                            to="/"
                            className="flex items-center gap-3 px-3 py-3 rounded-md transition-all duration-200 text-gray-400 hover:bg-[#162a3d] hover:text-white border-t border-[#162a3d] mt-2 pt-4"
                        >
                            <Globe className="w-5 h-5" />
                            <span>View Website</span>
                        </NavLink>
                    </li>
                </ul>
            </nav>

            <div className="p-4 border-t border-[#162a3d] bg-[#0d2136]">
                <div className="flex items-center gap-3 mb-4 px-2">
                    <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center border-2 border-[#C9A24D] overflow-hidden">
                        {userImage ? (
                            <img src={`http://localhost:3000${userImage}`} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                            <span className="text-white font-bold text-sm">{userInitials}</span>
                        )}
                    </div>
                    <div>
                        <p className="text-sm font-medium text-[#C9A24D] truncate">{userName.split(' ')[0]}</p>
                        <p className="text-xs text-gray-400">{userRole}</p>
                    </div>
                </div>
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 text-red-400 hover:bg-red-500/10 rounded-md transition-colors text-sm"
                >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                </button>
            </div>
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

export default StaffSidebar;

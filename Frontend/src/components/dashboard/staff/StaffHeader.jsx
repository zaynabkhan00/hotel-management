import React, { useState, useRef, useEffect } from 'react';
import { Menu, Bell, Search, LogOut, User, ChevronDown, ClipboardList, LayoutDashboard, Globe } from 'lucide-react';
import NotificationDropdown from '../NotificationDropdown';
import SearchDropdown from '../../ui/SearchDropdown';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

const StaffHeader = ({ onMenuClick }) => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);
    const navigate = useNavigate();

    const userName = sessionStorage.getItem('name') || 'Staff Member';
    const userRole = sessionStorage.getItem('role') || 'Staff';
    const userImage = sessionStorage.getItem('userImage');
    const userInitials = userName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLogout = () => {
        sessionStorage.clear();
        navigate('/login');
    };

    const [searchTerm, setSearchTerm] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [showSearch, setShowSearch] = useState(false);
    const [searching, setSearching] = useState(false);
    const staffId = sessionStorage.getItem('userId');

    useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            if (searchTerm.length > 1) {
                setSearching(true);
                setShowSearch(true);

                let results = [];
                const term = searchTerm.toLowerCase();

                // 1. Static Page Search
                const pages = [
                    { title: 'Dashboard', type: 'Page', link: '/staff' },
                    { title: 'My Tasks', type: 'Page', link: '/staff/tasks' },
                    { title: 'Room Status', type: 'Page', link: '/staff/rooms' },
                    { title: 'Requests', type: 'Page', link: '/staff/requests' },
                    { title: 'Report Issue', type: 'Page', link: '/staff/report-issue' },
                ];
                results = [...results, ...pages.filter(p => p.title.toLowerCase().includes(term))];

                try {
                    // 2. Dynamic Task Search
                    const tasksRes = await axios.get(`http://localhost:3000/tasks/getalltasks`);
                    if (tasksRes.data?.data) {
                        // Filter for this staff member AND matching term
                        const matchTasks = tasksRes.data.data.filter(t =>
                            (t.taskAssign === userName || t.taskAssign === 'All') &&
                            (t.taskTitle.toLowerCase().includes(term) || t.roomNumber.toString().includes(term))
                        ).slice(0, 3).map(t => ({
                            title: t.taskTitle,
                            type: 'Task',
                            subtitle: `Room ${t.roomNumber} - ${t.taskPriority}`,
                            link: '/staff/tasks'
                        }));
                        results = [...results, ...matchTasks];
                    }
                } catch (e) {
                    console.error("Search failed", e);
                }

                setSearchResults(results);
                setSearching(false);
            } else {
                setSearchResults([]);
                setShowSearch(false);
            }
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm]);

    return (
        <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 h-16 flex items-center justify-between px-4 sticky top-0 z-30 shadow-sm">
            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuClick}
                    className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-md"
                >
                    <Menu className="w-6 h-6" />
                </button>
                <h2 className="text-lg font-serif font-bold text-[#0B1C2D] tracking-wide hidden sm:block">
                    Staff Operations
                </h2>
            </div>

            <div className="flex items-center gap-4">
                {/* Search */}
                <div className="hidden md:flex flex-col relative w-64">
                    <div className="flex items-center bg-gray-50 px-3 py-2 rounded-full border border-gray-200 focus-within:border-[#C9A24D] transition-all">
                        <Search className="w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search tasks..."
                            className="bg-transparent border-none text-sm ml-2 w-full focus:outline-none text-[#0B1C2D]"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onFocus={() => setShowSearch(true)}
                        />
                    </div>
                    <SearchDropdown
                        results={searchResults}
                        isVisible={showSearch && searchTerm.length > 0}
                        onClose={() => setShowSearch(false)}
                        loading={searching}
                        searchTerm={searchTerm}
                    />
                </div>

                {/* Notifications */}
                {/* Notifications */}
                <NotificationDropdown />

                {/* Profile Dropdown */}
                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="flex items-center gap-2 hover:bg-gray-50 p-1.5 rounded-full transition-colors border border-transparent hover:border-gray-100"
                    >
                        <div className="w-8 h-8 rounded-full bg-[#0B1C2D] flex items-center justify-center text-[#C9A24D] font-bold text-xs ring-2 ring-offset-1 ring-[#C9A24D] shadow-sm overflow-hidden">
                            {userImage ? (
                                <img src={`http://localhost:3000${userImage}`} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                userInitials
                            )}
                        </div>
                        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180 text-[#C9A24D]' : ''}`} />
                    </button>

                    <AnimatePresence>
                        {isDropdownOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden z-50"
                            >
                                <div className="px-4 py-3 border-b border-gray-100">
                                    <p className="text-sm font-semibold text-[#0B1C2D] truncate">{userName}</p>
                                    <p className="text-xs text-gray-500 truncate">{userRole}</p>
                                </div>

                                <div className="py-1">
                                    <Link
                                        to="/staff/tasks"
                                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                        onClick={() => setIsDropdownOpen(false)}
                                    >
                                        <ClipboardList className="w-4 h-4 text-[#C9A24D]" />
                                        <span>My Tasks</span>
                                    </Link>
                                    <Link
                                        to="/staff/"
                                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                        onClick={() => setIsDropdownOpen(false)}
                                    >
                                        <LayoutDashboard className="w-4 h-4 text-[#C9A24D]" />
                                        <span>Dashboard</span>
                                    </Link>
                                    <Link
                                        to="/"
                                        className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                        onClick={() => setIsDropdownOpen(false)}
                                    >
                                        <Globe className="w-4 h-4 text-[#C9A24D]" />
                                        <span>View Website</span>
                                    </Link>
                                </div>

                                <div className="border-t border-gray-100 py-1">
                                    <button
                                        onClick={handleLogout}
                                        className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors font-semibold"
                                    >
                                        <LogOut className="w-4 h-4" />
                                        <span>Sign Out</span>
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </header>
    );
};

export default StaffHeader;

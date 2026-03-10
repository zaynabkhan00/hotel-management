import React, { useState, useRef, useEffect } from 'react';
import { Menu, Bell, Search, LogOut, User, Settings, ChevronDown } from 'lucide-react';
import NotificationDropdown from '../NotificationDropdown';
import SearchDropdown from '../../ui/SearchDropdown';
import { Link } from 'react-router-dom';
import axios from 'axios';

const AdminHeader = ({ onMenuClick }) => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);
    const [userid, setuserid] = useState(sessionStorage.getItem('userId') || '');
    const name = sessionStorage.getItem("name");
    const email = sessionStorage.getItem("email");
    const status = sessionStorage.getItem("status");
    const userRole = sessionStorage.getItem("role");
    const userImage = sessionStorage.getItem("userImage");

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handlerlogout = async () => {
        sessionStorage.clear();
        window.location.href = "/login"
    }

    const [searchTerm, setSearchTerm] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [showSearch, setShowSearch] = useState(false);
    const [searching, setSearching] = useState(false);

    // Search Logic
    useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            if (searchTerm.length > 1) {
                setSearching(true);
                setShowSearch(true);

                let results = [];
                const term = searchTerm.toLowerCase();

                // 1. Static Page Search
                const pages = [
                    { title: 'Dashboard', type: 'Page', link: '/admin/dashboard' },
                    { title: 'Rooms Management', type: 'Page', link: '/admin/rooms' },
                    { title: 'Bookings', type: 'Page', link: '/admin/bookings' },
                    { title: 'User Management', type: 'Page', link: '/admin/users' },
                    { title: 'Invoices', type: 'Page', link: '/admin/invoices' },
                    { title: 'Messages', type: 'Page', link: '/admin/messages' },
                    { title: 'Service Requests', type: 'Page', link: '/admin/service-requests' },
                ];
                results = [...results, ...pages.filter(p => p.title.toLowerCase().includes(term))];

                try {
                    // 2. Dynamic Data Search (Mocked for speed, ideally separate robust search API)
                    // Users
                    const usersRes = await axios.get('http://localhost:3000/users/getusers');
                    if (usersRes.data?.data) {
                        const matchUsers = usersRes.data.data.filter(u =>
                            u.name.toLowerCase().includes(term) || u.email.toLowerCase().includes(term)
                        ).slice(0, 3).map(u => ({
                            title: u.name,
                            type: 'User',
                            subtitle: u.role,
                            link: '/admin/users' // Ideally link to edit user
                        }));
                        results = [...results, ...matchUsers];
                    }

                    // Rooms
                    const roomsRes = await axios.get('http://localhost:3000/rooms/getallrooms');
                    if (roomsRes.data) { // Assuming rooms array is direct or in data
                        const roomsArray = Array.isArray(roomsRes.data) ? roomsRes.data : roomsRes.data.rooms;
                        if (roomsArray) {
                            const matchRooms = roomsArray.filter(r =>
                                r.roomNumber.toString().includes(term) || r.roomType.toLowerCase().includes(term)
                            ).slice(0, 3).map(r => ({
                                title: `Room ${r.roomNumber}`,
                                type: 'Room',
                                subtitle: `${r.roomType} - ${r.roomStatus}`,
                                link: `/admin/edit-rooms/${r._id}`
                            }));
                            results = [...results, ...matchRooms];
                        }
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

    // No need to fetch all users just to get one ID
    useEffect(() => {
        if (!userid || userid === 'null') {
            const storedId = sessionStorage.getItem('userId');
            if (storedId) setuserid(storedId);
        }
    }, [userid]);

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
                    Dashboard Overview
                </h2>
            </div>

            <div className="flex items-center gap-4">
                <div className="hidden md:flex flex-col relative w-64">
                    <div className="flex items-center bg-gray-50 px-3 py-2 rounded-full border border-gray-200 focus-within:border-[#C9A24D] transition-all">
                        <Search className="w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search system..."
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

                <NotificationDropdown />

                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="flex items-center gap-2 hover:bg-gray-100 p-1.5 rounded-lg transition-all border border-transparent active:scale-95"
                    >
                        <div className="w-8 h-8 rounded-full bg-[#0B1C2D] flex items-center justify-center text-[#C9A24D] font-bold text-xs ring-2 ring-offset-1 ring-[#C9A24D] shadow-sm overflow-hidden">
                            {userImage ? (
                                <img
                                    src={`http://localhost:3000${userImage}`}
                                    alt="Profile"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <span>AD</span>
                            )}
                        </div>
                        <ChevronDown
                            className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180 text-[#C9A24D]' : 'rotate-0'
                                }`}
                        />
                    </button>

                    {isDropdownOpen && (
                        <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 z-50 transform origin-top-right animate-fade-in">
                            <div className="px-4 py-3 mb-1 border-b border-gray-50">
                                <p className="text-sm font-bold text-[#0B1C2D]">{name}</p>
                                <p className="text-[11px] text-gray-400 font-medium truncate">{email}</p>
                                <div className="flex items-center gap-1.5 mt-1">
                                    <span className={`w-2 h-2 rounded-full ${status === "Active" ? "bg-green-500 animate-pulse" : "bg-red-500"}`}></span>
                                    <span className={`text-[10px] font-bold uppercase tracking-wider ${status === "Active" ? "text-green-600" : "text-red-600"}`}>
                                        {status === "Active" ? "Online" : "Offline"}
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-0.5">
                                <Link
                                    to={`/admin/settings/${userid}`}
                                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50 hover:text-[#C9A24D] transition-colors"
                                    onClick={() => setIsDropdownOpen(false)}
                                >
                                    <span>Account Settings</span>
                                </Link>
                            </div>

                            <div className="mt-2 pt-2 border-t border-gray-50">
                                <Link
                                    to="#"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setIsDropdownOpen(false);
                                        handlerlogout();
                                    }}
                                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors font-semibold"
                                >
                                    <span>Log Out</span>
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default AdminHeader;
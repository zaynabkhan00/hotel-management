import React, { useState, useRef, useEffect } from 'react';
import { Bell, Menu, User, ChevronDown, LogOut, Settings, Search } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import SearchDropdown from '../../ui/SearchDropdown';
import axios from 'axios';

const CalendarRange = ({ size, className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
);

const GuestHeader = ({ onMenuClick }) => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);
    const navigate = useNavigate();

    const guestName = sessionStorage.getItem('name') || 'Guest';
    const guestFirstName = guestName?.toString().split(' ')[0] || 'Guest';
    const userImage = sessionStorage.getItem('userImage');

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
    const userId = sessionStorage.getItem('userId');

    useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            if (searchTerm.length > 1) {
                setSearching(true);
                setShowSearch(true);

                let results = [];
                const term = searchTerm.toLowerCase();

                // 1. Static Page Search
                const pages = [
                    { title: 'Home', type: 'Page', link: '/guest' },
                    { title: 'My Stays', type: 'Page', link: '/guest/bookings' },
                    { title: 'Services', type: 'Page', link: '/guest/services' },
                    { title: 'Billing', type: 'Page', link: '/guest/billing' },
                    { title: 'Profile', type: 'Page', link: '/guest/profile' },
                    { title: 'Contact Support', type: 'Page', link: '/contact' },
                ];
                results = [...results, ...pages.filter(p => p.title.toLowerCase().includes(term))];

                try {
                    // 2. Search My Bookings
                    if (userId) {
                        const staysRes = await axios.get(`http://localhost:3000/reservations/user/${userId}`);
                        if (staysRes.data?.data) {
                            const matchStays = staysRes.data.data.filter(s =>
                                s.status.toLowerCase().includes(term) ||
                                (s.roomId && s.roomId.roomType.toLowerCase().includes(term))
                            ).slice(0, 3).map(s => ({
                                title: `${s.roomId?.roomType} Stay`,
                                type: 'Booking',
                                subtitle: `${new Date(s.checkInDate).toLocaleDateString()} - ${s.status}`,
                                link: '/guest/bookings'
                            }));
                            results = [...results, ...matchStays];
                        }
                    }

                    // 3. Search Services (Mocking dynamic services list based on what usually exists)
                    const services = [
                        { name: 'Spa Treatment', cat: 'Wellness' },
                        { name: 'Room Service', cat: 'Dining' },
                        { name: 'Housekeeping', cat: 'Service' },
                        { name: 'Cab Booking', cat: 'Travel' }
                    ];
                    const matchServices = services.filter(s => s.name.toLowerCase().includes(term)).map(s => ({
                        title: s.name,
                        type: 'Service',
                        subtitle: s.cat,
                        link: '/guest/services'
                    }));
                    results = [...results, ...matchServices];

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
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-6 md:px-10 sticky top-0 z-30 shadow-sm">
            <div className="flex items-center gap-6">
                <button
                    onClick={onMenuClick}
                    className="p-2.5 hover:bg-gray-50 rounded-lg md:hidden text-[#0B1C2D] border border-gray-100"
                >
                    <Menu size={20} />
                </button>
                <div className="flex flex-col">
                    <h2 className="text-xl md:text-2xl font-serif font-bold text-[#0B1C2D] tracking-tight">
                        Welcome back, <span className="text-[#C9A24D]">{guestFirstName}</span>
                    </h2>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] leading-none mt-1 hidden sm:block">
                        Heritage Plaza • LuxuryStay Premium
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-4 md:gap-7">
                {/* Search - Added for Guests */}
                <div className="hidden md:flex flex-col relative w-64">
                    <div className="flex items-center bg-gray-50 px-3 py-2 rounded-full border border-gray-200 focus-within:border-[#C9A24D] transition-all">
                        <Search className="w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Find services or bookings..."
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

                <button className="relative p-3 text-gray-400 hover:text-[#C9A24D] hover:bg-gray-50 rounded-xl transition-all group">
                    <Bell size={20} className="group-hover:rotate-12 transition-transform" />
                    <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                <div className="w-px h-8 bg-gray-100 mx-1 hidden sm:block"></div>

                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="flex items-center gap-3 py-1.5 px-1.5 rounded-full hover:bg-gray-50 transition-all border border-transparent"
                    >
                        <div className="w-10 h-10 rounded-full border-2 border-[#C9A24D]/20 overflow-hidden shadow-sm hover:border-[#C9A24D] transition-all">
                            <img
                                src={userImage ? `http://localhost:3000${userImage}` : `https://i.pravatar.cc/150?u=${guestName}`}
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <ChevronDown size={14} className={`text-gray-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isDropdownOpen && (
                        <div className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 z-50">
                            <div className="px-5 py-4 border-b border-gray-50 bg-gray-50/50">
                                <p className="text-xs font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Accessing as</p>
                                <p className="text-sm font-bold text-[#0B1C2D] truncate">{guestName}</p>
                            </div>
                            <div className="p-1">
                                <Link to="/guest/profile" className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-600 hover:bg-[#F9F9F9] hover:text-[#0B1C2D] rounded-lg transition-colors" onClick={() => setIsDropdownOpen(false)}>
                                    <User size={16} className="text-[#C9A24D]" />
                                    <span>My Identity</span>
                                </Link>
                                <Link to="/guest/bookings" className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-600 hover:bg-[#F9F9F9] hover:text-[#0B1C2D] rounded-lg transition-colors" onClick={() => setIsDropdownOpen(false)}>
                                    <CalendarRange size={16} className="text-[#C9A24D]" />
                                    <span>My Stays</span>
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-50 rounded-lg transition-colors mt-1"
                                >
                                    <LogOut size={16} />
                                    <span>Sign Out</span>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default GuestHeader;

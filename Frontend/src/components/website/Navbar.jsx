import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Hotel, User, CalendarCheck, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isAccountOpen, setIsAccountOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const rolecheck = sessionStorage.getItem('role');
    // const name = sessionStorage.getItem('name');
    const status = sessionStorage.getItem('status');
    const userImage = sessionStorage.getItem('userImage');

    const location = useLocation();
    const dropdownRef = useRef(null);

    const isHome = location.pathname === '/';

    const handleLogout = async () => {
        sessionStorage.clear();
        window.location.href = "/login"
    }

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsAccountOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        setIsOpen(false);
        setIsAccountOpen(false);
    }, [location]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Rooms & Suites', path: '/rooms' },
        { name: 'Services', path: '/services' },
        { name: 'Contact', path: '/contact' },
    ];

    const getNavbarBg = () => {
        if (scrolled) return 'bg-[#0B1C2D] shadow-xl';
        return isHome ? 'bg-transparent' : 'bg-[#0B1C2D]';
    };

    const getTextColor = () => 'text-white';
    const getLogoColor = () => 'text-white';

    return (
        <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 py-4 ${getNavbarBg()}`}>
            <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">

                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 group">
                    <Hotel className={`w-8 h-8 transition-colors ${scrolled ? 'text-[#C9A24D]' : 'text-[#C9A24D]'}`} />
                    <span className={`text-xl md:text-2xl font-serif font-bold transition-colors ${getLogoColor()}`}>
                        LuxuryStay
                    </span>
                </Link>

                <div className="hidden md:flex items-center ms-auto me-auto gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`text-sm font-semibold transition-colors uppercase tracking-wider hover:text-[#C9A24D] ${getTextColor()}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                <div className="hidden md:flex items-center gap-6">
                    <div className="relative" ref={dropdownRef}>
                        <button
                            onClick={() => setIsAccountOpen(!isAccountOpen)}
                            className={`flex items-center gap-2 text-sm font-bold transition-colors hover:text-[#C9A24D] ${getTextColor()}`}
                        >
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 overflow-hidden ${scrolled || !isHome ? 'border-[#C9A24D]' : 'border-white'}`}>
                                {userImage ? (
                                    <img
                                        src={`http://localhost:3000${userImage}`}
                                        alt="Profile"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <User className="w-4 h-4" />
                                )}
                            </div>
                            {status === 'Active' ? (
                                <span className="capitalize">{sessionStorage.getItem('name')?.split(' ')[0] || 'Guest'}</span>
                            ) : (
                                <span>Account</span>
                            )}
                            <ChevronDown className={`w-3 h-3 transition-transform ${isAccountOpen ? 'rotate-180' : ''}`} />
                        </button>

                        <AnimatePresence>
                            {isAccountOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    className="absolute right-0 mt-4 w-48 shadow-2xl rounded-lg overflow-hidden border bg-[#0B1C2D] border-white/10 text-white"
                                >
                                    {status !== "Active" ? (
                                        <>
                                            <Link to="/login" className="block px-5 py-3 text-sm border-b border-white/5 hover:bg-[#C9A24D] hover:text-white transition-colors flex items-center gap-2">
                                                <User className="w-4 h-4" /> Member Login
                                            </Link>
                                            <Link to="/register" className="block px-5 py-3 text-sm hover:bg-[#C9A24D] hover:text-white transition-colors">Register</Link>
                                        </>
                                    ) : (
                                        <>
                                            <div className="px-5 py-3 border-b border-white/10">
                                                <p className="text-xs text-gray-400 uppercase tracking-wider">Signed in as</p>
                                                <p className="font-bold truncate text-[#C9A24D]">{sessionStorage.getItem('name')}</p>
                                            </div>

                                            {rolecheck === "Admin" ? (
                                                <Link to="/admin/dashboard" className="block px-5 py-3 text-sm border-b border-white/5 hover:bg-[#C9A24D] hover:text-white transition-colors">Admin Panel</Link>
                                            ) : ['Receptionist', 'Housekeeping', 'Concierge', 'Staff'].includes(rolecheck) ? (
                                                <Link to="/staff" className="block px-5 py-3 text-sm border-b border-white/5 hover:bg-[#C9A24D] hover:text-white transition-colors">Staff Dashboard</Link>
                                            ) : (
                                                <Link to="/guest" className="block px-5 py-3 text-sm border-b border-white/5 hover:bg-[#C9A24D] hover:text-white transition-colors">My Dashboard</Link>
                                            )}

                                            <button
                                                onClick={handleLogout}
                                                className="w-full text-left block px-5 py-3 text-sm text-red-400 hover:bg-red-600 hover:text-white transition-colors"
                                            >
                                                Logout
                                            </button>
                                        </>
                                    )}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <Link
                        to="/book"
                        className={`px-7 py-2.5 rounded-sm text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-2 shadow-lg ${(isHome && !scrolled)
                            ? 'bg-white text-[#0B1C2D] hover:bg-[#C9A24D] hover:text-white'
                            : 'bg-[#C9A24D] text-white hover:bg-white hover:text-[#0B1C2D]'
                            }`}
                    >
                        <CalendarCheck className="w-4 h-4" />
                        Book Now
                    </Link>
                </div>

                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className={`md:hidden ${getTextColor()}`}
                >
                    {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
                </button>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        className="fixed inset-0 top-0 left-0 w-full h-screen bg-[#0B1C2D] text-white md:hidden flex flex-col z-50 p-8 pt-24"
                    >
                        <button onClick={() => setIsOpen(false)} className="absolute top-6 right-6">
                            <X className="w-8 h-8" />
                        </button>
                        <div className="flex flex-col gap-8">
                            {navLinks.map((link) => (
                                <Link key={link.name} to={link.path} className="text-2xl font-serif border-b border-white/10 pb-4">
                                    {link.name}
                                </Link>
                            ))}

                            {status === "Active" ? (
                                <>
                                    {rolecheck === "Admin" && (
                                        <Link to="/admin/dashboard" className="text-2xl font-serif border-b border-white/10 pb-4">Admin Panel</Link>
                                    )}
                                    {/* Added staff dashboard link for mobile menu */}
                                    {['Receptionist', 'Housekeeping', 'Concierge', 'Staff'].includes(rolecheck) && (
                                        <Link to="/staff" className="text-2xl font-serif border-b border-white/10 pb-4">Staff Dashboard</Link>
                                    )}
                                    {/* Added guest dashboard link for mobile menu */}
                                    {rolecheck === "Guest" && (
                                        <Link to="/guest" className="text-2xl font-serif border-b border-white/10 pb-4">My Dashboard</Link>
                                    )}
                                    <button onClick={handleLogout} className="text-2xl font-serif text-red-400 text-left border-b border-white/10 pb-4">Logout</button>
                                </>
                            ) : (
                                <Link to="/login" className="text-2xl font-serif border-b border-white/10 pb-4">Member Login</Link>
                            )}

                            <Link to="/book" className="bg-[#C9A24D] text-white py-4 rounded-sm text-center font-bold uppercase">
                                Book Now
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
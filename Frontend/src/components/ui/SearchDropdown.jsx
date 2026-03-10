import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronRight, User, BedDouble, FileText, Calendar, Settings, Sparkles, ClipboardList } from 'lucide-react';
import { Link } from 'react-router-dom';

const SearchDropdown = ({ results, isVisible, onClose, loading, searchTerm }) => {
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                onClose();
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [onClose]);

    if (!isVisible) return null;

    const getIcon = (type) => {
        switch (type) {
            case 'User': return <User size={14} className="text-blue-500" />;
            case 'Room': return <BedDouble size={14} className="text-emerald-500" />;
            case 'Page': return <FileText size={14} className="text-purple-500" />;
            case 'Booking': return <Calendar size={14} className="text-amber-500" />;
            case 'Setting': return <Settings size={14} className="text-gray-500" />;
            case 'Service': return <Sparkles size={14} className="text-pink-500" />;
            case 'Task': return <ClipboardList size={14} className="text-indigo-500" />;
            default: return <Search size={14} className="text-gray-400" />;
        }
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                ref={dropdownRef}
                className="absolute top-full left-0 w-full mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50 max-h-96 overflow-y-auto"
            >
                {loading ? (
                    <div className="p-4 text-center text-gray-400 text-xs py-8">
                        <div className="w-5 h-5 border-2 border-[#C9A24D] border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                        Searching...
                    </div>
                ) : results.length > 0 ? (
                    <div>
                        <div className="px-4 py-2 bg-gray-50 border-b border-gray-100 text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                            Best Matches
                        </div>
                        {results.map((result, index) => (
                            <Link
                                key={index}
                                to={result.link}
                                onClick={onClose}
                                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0 group"
                            >
                                <div className="p-2 bg-gray-100 rounded-lg group-hover:bg-white group-hover:shadow-sm transition-all">
                                    {getIcon(result.type)}
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-semibold text-[#0B1C2D] group-hover:text-[#C9A24D] transition-colors">{result.title}</p>
                                    <p className="text-[10px] text-gray-400 uppercase tracking-wide">{result.subtitle || result.type}</p>
                                </div>
                                <ChevronRight size={14} className="text-gray-300 group-hover:text-[#C9A24D] group-hover:translate-x-1 transition-all" />
                            </Link>
                        ))}
                    </div>
                ) : searchTerm ? (
                    <div className="p-8 text-center bg-gray-50/50">
                        <Search className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                        <p className="text-sm font-bold text-gray-600">No results found</p>
                        <p className="text-xs text-gray-400 mt-1">Try refining your search term</p>
                    </div>
                ) : null}
            </motion.div>
        </AnimatePresence>
    );
};

export default SearchDropdown;

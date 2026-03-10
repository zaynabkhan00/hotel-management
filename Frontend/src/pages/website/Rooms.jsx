import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wifi, Tv, Coffee, Wind, Users, Loader2 } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { Link } from 'react-router-dom';
import axios from 'axios';

// Default images for fallback
import room4Img from '../../assets/webassets/images/room-4.jpg';

const Rooms = () => {
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sortOption, setSortOption] = useState('recommended');
    const [filterType, setFilterType] = useState('All');

    const categories = ['All', 'Deluxe Room', 'Luxury Suite', 'Presidential Suite', 'Garden Villa', 'Standard Room'];

    useEffect(() => {
        const fetchRooms = async () => {
            try {
                const response = await axios.get('http://localhost:3000/rooms/getrooms');
                if (response.data.success || response.data.data) {
                    setRooms(response.data.data);
                }
            } catch (error) {
                console.error("Error fetching rooms:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchRooms();
    }, []);

    const filteredRooms = rooms
        .filter(room => filterType === 'All' || room.roomType === filterType)
        .sort((a, b) => {
            const priceA = Number(a.roomPrice) || 0;
            const priceB = Number(b.roomPrice) || 0;
            if (sortOption === 'price-low') return priceA - priceB;
            if (sortOption === 'price-high') return priceB - priceA;
            return 0;
        });

    const getImageUrl = (path) => {
        if (!path) return 'https://via.placeholder.com/800x600?text=Luxury+Room';
        if (path.startsWith('http')) return path;
        return `http://localhost:3000${path}`;
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: "easeOut" }
        }
    };

    return (
        <div className="page-rooms pt-20 bg-white min-h-screen">
            {/* Header Section */}
            <section className="relative h-[40vh] md:h-[50vh] overflow-hidden">
                <img src={room4Img} alt="Luxury Accommodations" className="absolute inset-0 w-full h-full object-cover scale-105" />
                <div className="absolute inset-0 bg-black/60" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-sm md:text-lg font-medium mb-4 tracking-[0.4em] uppercase text-[#C9A24D]">Selected Sanctuaries</h2>
                        <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">Rooms & Suites</h1>
                        <div className="w-24 h-0.5 bg-[#C9A24D] mx-auto rounded-full" />
                    </motion.div>
                </div>
            </section>

            {/* Filter & Sort Controls */}
            <div className="container mx-auto px-4 mt-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto scrollbar-hide">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setFilterType(cat)}
                                className={`px-5 py-2.5 rounded-xl text-xs font-bold capitalize transition-all whitespace-nowrap border-2 ${filterType === cat
                                    ? 'bg-[#C9A24D] border-[#C9A24D] text-[#0B1C2D] shadow-md'
                                    : 'bg-transparent border-gray-100 text-gray-400 hover:border-gray-200 hover:text-gray-600'
                                    }`}
                            >
                                {cat === 'All' ? 'All Collections' : cat}
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center gap-4 w-full md:w-auto border-t md:border-t-0 pt-4 md:pt-0 border-gray-50">
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] whitespace-nowrap">Arrange By:</span>
                        <select
                            value={sortOption}
                            onChange={(e) => setSortOption(e.target.value)}
                            className="bg-gray-50 border border-gray-100 text-[#0B1C2D] text-xs rounded-xl focus:ring-[#C9A24D] focus:border-[#C9A24D] block p-3 outline-none font-bold cursor-pointer w-full md:w-48"
                        >
                            <option value="recommended">Recommended</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Room List */}
            <div className="container mx-auto px-4 py-16">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-32 space-y-4">
                        <Loader2 className="w-12 h-12 text-[#C9A24D] animate-spin" />
                        <p className="text-gray-400 font-serif italic">Curating your selection...</p>
                    </div>
                ) : (
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid gap-16"
                    >
                        {filteredRooms.length > 0 ? (
                            filteredRooms.map((room) => (
                                <motion.div key={room._id} variants={itemVariants}>
                                    <div className="group flex flex-col lg:flex-row bg-white rounded-[2rem] overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-700">
                                        {/* Image Area */}
                                        <div className="lg:w-[45%] h-72 lg:h-auto relative overflow-hidden">
                                            <img
                                                src={getImageUrl(room.roomImage)}
                                                alt={room.roomType}
                                                className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-black/20" />
                                            {room.roomStatus === 'Occupied' || room.roomStatus === 'Booked' ? (
                                                <div className="absolute inset-0 bg-black/60 flex items-center justify-center backdrop-blur-sm">
                                                    <span className="text-white font-serif font-bold text-2xl tracking-[0.3em] uppercase border-2 border-white/50 px-8 py-3">
                                                        Fully Booked
                                                    </span>
                                                </div>
                                            ) : (
                                                <div className="absolute top-8 left-8">
                                                    <span className="bg-white/90 backdrop-blur-md text-[#0B1C2D] px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl">
                                                        Available Now
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Content Area */}
                                        <div className="lg:w-[55%] p-10 lg:p-16 flex flex-col justify-between">
                                            <div>
                                                <div className="flex justify-between items-start mb-8">
                                                    <div className="text-left">
                                                        <p className="text-[#C9A24D] text-xs font-black uppercase tracking-[0.3em] mb-3">{room.roomType}</p>
                                                        <h3 className="text-3xl md:text-5xl font-serif font-bold text-[#0B1C2D]">Sanctuary No. {room.roomNumber}</h3>
                                                    </div>
                                                    <div className="text-right">
                                                        <span className="text-4xl font-serif font-bold text-[#C9A24D] block">${room.roomPrice}</span>
                                                        <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest block mt-1">Nightly Access</span>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-6 mb-8 text-gray-400">
                                                    <div className="flex items-center gap-2 border-r border-gray-100 pr-6">
                                                        <Users className="w-5 h-5 text-[#C9A24D]" />
                                                        <span className="text-xs font-bold uppercase tracking-widest">{room.capacity || '2 Adults'}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <Wind className="w-5 h-5 text-[#C9A24D]" />
                                                        <span className="text-xs font-bold uppercase tracking-widest">{room.size || '450 sq ft'}</span>
                                                    </div>
                                                </div>

                                                <p className="text-gray-500 mb-10 leading-relaxed font-light text-lg italic text-left line-clamp-2">
                                                    "{room.description || 'Experience ultimate luxury in our meticulously designed sanctuary featuring premium interiors and world-class hospitality.'}"
                                                </p>

                                                <div className="flex flex-wrap gap-3 mb-12">
                                                    {room.amenities && room.amenities.length > 0 ? (
                                                        room.amenities.slice(0, 4).map((amenity, idx) => (
                                                            <span key={idx} className="px-4 py-2 bg-gray-50 text-gray-500 rounded-lg text-[10px] font-bold uppercase tracking-widest border border-gray-100">
                                                                {amenity}
                                                            </span>
                                                        ))
                                                    ) : (
                                                        ['King Bed', 'Ocean View', 'Smart TV'].map((amenity, idx) => (
                                                            <span key={idx} className="px-4 py-2 bg-gray-50 text-gray-500 rounded-lg text-[10px] font-bold uppercase tracking-widest border border-gray-100">
                                                                {amenity}
                                                            </span>
                                                        ))
                                                    )}
                                                </div>
                                            </div>

                                            <div className="flex gap-4 border-t border-gray-50 pt-10">
                                                <Link to={`/rooms/${room._id}`} className="flex-1">
                                                    <Button variant="outline" className="w-full py-5 text-xs font-black uppercase tracking-[0.2em] border-gray-100 text-gray-400 hover:border-[#0B1C2D] hover:text-[#0B1C2D] rounded-2xl transition-all">
                                                        Explore Inside
                                                    </Button>
                                                </Link>
                                                <Link to={`/book?room=${room._id}`} className="flex-1">
                                                    <Button
                                                        className="w-full py-5 text-xs font-black uppercase tracking-[0.2em] bg-[#0B1C2D] text-white hover:bg-[#162a3d] rounded-2xl shadow-xl hover:shadow-2xl transition-all active:scale-95"
                                                        disabled={room.roomStatus === 'Occupied' || room.roomStatus === 'Booked'}
                                                    >
                                                        Secure Access
                                                    </Button>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))
                        ) : (
                            <div className="py-24 text-center">
                                <p className="text-2xl font-serif text-gray-300 italic">No sanctuaries found in this collection currently.</p>
                            </div>
                        )}
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default Rooms;

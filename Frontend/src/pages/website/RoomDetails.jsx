import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowLeft, Wifi, Tv, Coffee, Wind, Users, Maximize, ShieldCheck, Star, Loader2, MapPin, Calendar } from 'lucide-react';
import Button from '../../components/ui/Button';
import axios from 'axios';

const RoomDetails = () => {
    const { id } = useParams();
    const [room, setRoom] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        window.scrollTo(0, 0);
        fetchRoomDetails();
    }, [id]);

    const fetchRoomDetails = async () => {
        try {
            const response = await axios.get(`http://localhost:3000/rooms/findrooms/${id}`);
            if (response.data.success || response.data.data) {
                setRoom(response.data.data);
            }
        } catch (error) {
            console.error("Error fetching room details:", error);
        } finally {
            setLoading(false);
        }
    };

    const getImageUrl = (path) => {
        if (!path) return 'https://via.placeholder.com/1200x800?text=Luxury+Sanctuary';
        if (path.startsWith('http')) return path;
        return `http://localhost:3000${path}`;
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen space-y-4">
                <Loader2 className="w-12 h-12 text-[#C9A24D] animate-spin" />
                <p className="text-gray-400 font-serif italic">Revealing the sanctuary details...</p>
            </div>
        );
    }

    if (!room) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4">
                <h2 className="text-3xl font-serif font-bold text-[#0B1C2D] mb-4">Sanctuary Not Found</h2>
                <Link to="/rooms">
                    <Button variant="outline">Back to Gallery</Button>
                </Link>
            </div>
        );
    }

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 }
        }
    };

    return (
        <div className="page-room-details pt-20 pb-20 bg-white">
            {/* Gallery / Hero Section */}
            <section className="relative h-[60vh] md:h-[80vh] bg-gray-900 overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 h-full">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                        className="relative h-full overflow-hidden"
                    >
                        <img
                            src={getImageUrl(room.roomImage)}
                            alt={room.roomType}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s]"
                        />
                        <div className="absolute inset-0 bg-black/20" />
                    </motion.div>
                    <div className="hidden md:grid grid-cols-2 grid-rows-2 h-full">
                        <div className="overflow-hidden border-l border-b border-white/10 relative group bg-indigo-900/10">
                            <img src={getImageUrl(room.roomImage)} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-700 blur-[2px] group-hover:blur-0" alt="Detail 1" />
                        </div>
                        <div className="overflow-hidden border-l border-b border-white/10 relative group bg-emerald-900/10 text-center flex items-center justify-center p-8">
                            <div className="space-y-4">
                                <MapPin className="w-10 h-10 text-[#C9A24D] mx-auto" />
                                <p className="text-white font-serif text-xl">Prime Location</p>
                            </div>
                        </div>
                        <div className="overflow-hidden border-l border-white/10 relative group bg-amber-900/10 text-center flex items-center justify-center p-8">
                            <div className="space-y-4">
                                <Star className="w-10 h-10 text-[#C9A24D] mx-auto fill-[#C9A24D]" />
                                <p className="text-white font-serif text-xl">5-Star Luxury</p>
                            </div>
                        </div>
                        <div className="overflow-hidden border-l border-white/10 relative group bg-[#0B1C2D] flex items-center justify-center cursor-pointer hover:bg-[#C9A24D] transition-all">
                            <div className="text-center">
                                <Maximize className="w-10 h-10 text-white mx-auto mb-4" />
                                <span className="text-white font-black tracking-[0.3em] uppercase text-xs">View Full Screen</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/90 to-transparent pt-32 pb-16">
                    <div className="container mx-auto px-4">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            <Link to="/rooms" className="inline-flex items-center text-white/60 hover:text-white mb-8 transition-colors group text-sm font-bold uppercase tracking-widest">
                                <ArrowLeft className="w-5 h-5 mr-3 group-hover:-translate-x-1 transition-transform" />
                                Escape back to Gallery
                            </Link>
                            <p className="text-[#C9A24D] font-black uppercase tracking-[0.4em] mb-4 text-sm">{room.roomType}</p>
                            <h1 className="text-5xl md:text-8xl font-serif font-bold text-white mb-8 leading-tight">
                                Sanctuary {room.roomNumber}
                            </h1>
                            <div className="flex flex-wrap items-center gap-10 text-white/90">
                                <div className="flex items-center gap-3">
                                    <Users className="w-6 h-6 text-[#C9A24D]" />
                                    <span className="font-bold uppercase tracking-widest text-sm">{room.capacity || '2 Adults'}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Maximize className="w-6 h-6 text-[#C9A24D]" />
                                    <span className="font-bold uppercase tracking-widest text-sm">{room.size || '450 sq ft'}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <ShieldCheck className="w-6 h-6 text-[#C9A24D]" />
                                    <span className="font-bold uppercase tracking-widest text-sm font-serif italic text-[#C9A24D]">Premium Verified</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
                        {/* Main Description & Amenities */}
                        <div className="lg:col-span-2 text-left">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5 }}
                            >
                                <div className="mb-16">
                                    <h2 className="text-4xl font-serif font-bold text-[#0B1C2D] mb-8">The Sanctuary Experience</h2>
                                    <p className="text-gray-500 text-xl leading-relaxed font-light italic">
                                        "{room.description || 'Step into a world of refined elegance. This sanctuary is designed to provide an unparalleled living experience, combining modern luxury with heritage charm. Every detail, from the ambient lighting to the premium textures, has been curated to ensure your stay is nothing short of extraordinary.'}"
                                    </p>
                                </div>

                                <h3 className="text-3xl font-serif font-bold text-[#0B1C2D] mb-10 pb-4 border-b border-gray-50">Exclusive Amenities</h3>
                                <motion.div
                                    variants={containerVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    className="grid grid-cols-1 sm:grid-cols-2 gap-8"
                                >
                                    {(room.amenities && room.amenities.length > 0 ? room.amenities : ['King Size Bed', 'Ocean/City View', 'Personal Butler', 'Smart Automation', 'Mini Bar Luxury']).map((amenity, idx) => (
                                        <motion.div key={idx} variants={itemVariants} className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-[#C9A24D] border border-gray-100 shadow-sm">
                                                <Check className="w-6 h-6" />
                                            </div>
                                            <span className="text-gray-600 font-bold uppercase tracking-widest text-xs">{amenity}</span>
                                        </motion.div>
                                    ))}
                                </motion.div>
                            </motion.div>

                            {/* Trust Badges */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5 }}
                                className="mt-24 grid grid-cols-1 sm:grid-cols-2 gap-10 p-12 bg-[#0B1C2D] text-white rounded-[2.5rem] shadow-2xl"
                            >
                                <div className="flex gap-6 items-start">
                                    <div className="p-4 bg-white/10 rounded-2xl">
                                        <ShieldCheck className="w-8 h-8 text-[#C9A24D]" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold mb-3">Sanitized Excellence</h4>
                                        <p className="text-sm text-white/50 leading-relaxed font-light">Surpassing global hygiene standards with rigorous medical-grade sanitation protocols for your peace of mind.</p>
                                    </div>
                                </div>
                                <div className="flex gap-6 items-start">
                                    <div className="p-4 bg-white/10 rounded-2xl">
                                        <Calendar className="w-8 h-8 text-[#C9A24D]" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold mb-3">Flexible Privilege</h4>
                                        <p className="text-sm text-white/50 leading-relaxed font-light">Enjoy our exclusive Flexible Booking policy with zero-cost cancellations up to 48 hours prior to arrival.</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Booking Reservation Sidebar */}
                        <div className="lg:col-span-1">
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5 }}
                                className="sticky top-28 bg-white border border-gray-100 rounded-[2.5rem] p-10 text-[#0B1C2D] shadow-2xl shadow-gray-200/50 flex flex-col items-center"
                            >
                                <div className="text-center mb-12">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] mb-4">Starting From</p>
                                    <div className="flex items-baseline justify-center gap-2">
                                        <span className="text-6xl font-serif font-bold text-[#C9A24D]">${room.roomPrice}</span>
                                        <span className="text-sm text-gray-400 font-bold uppercase tracking-widest">/ Night</span>
                                    </div>
                                </div>

                                <div className="w-full space-y-6 mb-12">
                                    <div className="flex justify-between items-center py-6 border-b border-gray-50">
                                        <span className="text-xs font-black text-gray-400 uppercase tracking-widest italic">Check-in</span>
                                        <span className="font-bold text-[#0B1C2D]">After 15:00</span>
                                    </div>
                                    <div className="flex justify-between items-center py-6 border-b border-gray-50">
                                        <span className="text-xs font-black text-gray-400 uppercase tracking-widest italic">Check-out</span>
                                        <span className="font-bold text-[#0B1C2D]">Before 11:00</span>
                                    </div>
                                    <div className="flex justify-between items-center py-6">
                                        <span className="text-xs font-black text-gray-400 uppercase tracking-widest italic">Inventory Level</span>
                                        <span className={`font-black text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full ${room.roomStatus === 'Available' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                                            {room.roomStatus}
                                        </span>
                                    </div>
                                </div>

                                <Link to={`/book?room=${room._id}`} className="w-full">
                                    <Button
                                        size="lg"
                                        className="w-full py-6 rounded-2xl bg-[#0B1C2D] text-white hover:bg-[#162a3d] font-black uppercase tracking-[0.3em] text-xs shadow-xl active:scale-95 transition-all disabled:grayscale"
                                        disabled={room.roomStatus !== 'Available'}
                                    >
                                        {room.roomStatus === 'Available' ? 'RESERVE SANCTUARY' : 'CURRENTLY OCCUPIED'}
                                    </Button>
                                </Link>

                                <p className="text-center mt-8 text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em] px-4 leading-relaxed">
                                    * Secured Access protocols apply. Tax and heritage maintenance fees calculated at checkout.
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default RoomDetails;

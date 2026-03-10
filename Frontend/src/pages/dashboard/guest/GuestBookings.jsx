import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
    Calendar,
    History,
    Hotel,
    Star,
    ChevronRight,
    ArrowRight,
    Loader2
} from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const GuestBookings = () => {
    const navigate = useNavigate();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const userId = sessionStorage.getItem('userId');

    useEffect(() => {
        const fetchBookings = async () => {
            if (!userId) {
                setLoading(false);
                return;
            }
            try {
                const res = await axios.get(`http://localhost:3000/reservations/user/${userId}`);
                if (res.data && res.data.data) {
                    setBookings(res.data.data);
                }
            } catch (e) {
                console.error("Error fetching reservations:", e);
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, [userId]);

    const upcomingBookings = bookings.filter(b => ['Confirmed', 'Pending', 'CheckedIn'].includes(b.status));
    const pastBookings = bookings.filter(b => ['CheckedOut', 'Cancelled'].includes(b.status));

    const getStatusColor = (status) => {
        switch (status) {
            case 'Confirmed': return 'bg-green-100 text-green-700 border-green-200';
            case 'CheckedIn': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'Pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
            case 'Cancelled': return 'bg-red-100 text-red-700 border-red-200';
            case 'CheckedOut': return 'bg-gray-100 text-gray-700 border-gray-200';
            default: return 'bg-gray-50 text-gray-500 border-gray-100';
        }
    };

    const getImageUrl = (path) => {
        if (!path) return 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80';
        if (path.startsWith('http')) return path;
        return `http://localhost:3000${path}`;
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
                <Loader2 className="w-10 h-10 text-[#C9A24D] animate-spin" />
                <p className="text-gray-400 font-serif italic">Retrieving your stay history...</p>
            </div>
        );
    }

    return (
        <div className="p-4 space-y-12 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-left">
                    <h1 className="text-3xl font-bold text-[#0B1C2D]">My Bookings</h1>
                    <p className="text-gray-500 text-sm">View and manage your upcoming and past stays.</p>
                </div>
                {!userId ? (
                    <Button onClick={() => navigate('/login')} className="bg-[#0B1C2D] text-white px-8 py-3 rounded-lg font-bold">Sign In to View Bookings</Button>
                ) : (
                    <Button
                        onClick={() => navigate('/rooms')}
                        className="bg-[#0B1C2D] text-white hover:bg-[#162a3d] px-8 py-3 rounded-lg font-bold uppercase tracking-widest text-xs shadow-md transition-all active:scale-95"
                    >
                        Book New Room <ArrowRight size={16} className="ml-2 inline-block" />
                    </Button>
                )}
            </div>

            {/* Upcoming Bookings */}
            <section className="space-y-6">
                <h2 className="text-xl font-bold text-[#0B1C2D] flex items-center gap-2">
                    <Calendar className="text-[#C9A24D]" size={20} /> Upcoming Stays
                </h2>
                {upcomingBookings.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {upcomingBookings.map((booking) => (
                            <Card key={booking._id} className="rounded-xl border border-gray-100 shadow-sm overflow-hidden bg-white hover:shadow-lg transition-all">
                                <div className="h-48 bg-gray-200 relative">
                                    <img
                                        src={getImageUrl(booking.roomId?.roomImage)}
                                        alt="Room"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-black uppercase border shadow-md ${getStatusColor(booking.status)}`}>
                                        {booking.status}
                                    </div>
                                    <div className="absolute top-4 left-4">
                                        <span className="bg-white/90 backdrop-blur-sm text-[#0B1C2D] px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-sm">
                                            #{booking.roomId?.roomNumber || 'N/A'}
                                        </span>
                                    </div>
                                </div>
                                <CardBody className="p-6 space-y-4 text-left">
                                    <div className="flex items-center gap-1 text-[#C9A24D]">
                                        {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
                                        <span className="text-[10px] font-black text-gray-400 uppercase ml-2 tracking-widest">• {booking.roomId?.roomType}</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-[#0B1C2D]">{booking.roomId?.roomType} Experience</h3>
                                    <div className="pt-4 border-t border-gray-50 flex justify-between items-center text-sm">
                                        <div className="text-gray-500 font-semibold flex flex-col">
                                            <span className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Period</span>
                                            {new Date(booking.checkInDate).toLocaleDateString()} — {new Date(booking.checkOutDate).toLocaleDateString()}
                                        </div>
                                        <div className="text-right">
                                            <span className="text-[10px] uppercase tracking-widest text-gray-400 mb-1 block">Investment</span>
                                            <span className="font-bold text-[#0B1C2D] text-lg">${booking.totalAmount?.toLocaleString()}</span>
                                        </div>
                                    </div>
                                    <Button variant="outline" className="w-full mt-4 border-gray-100 text-[#0B1C2D] hover:border-[#0B1C2D] uppercase text-[10px] font-black tracking-widest rounded-xl transition-all">
                                        View Stay Details
                                    </Button>
                                </CardBody>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <div className="p-16 bg-gray-50 rounded-[2rem] text-center border border-dashed border-gray-200">
                        <Hotel className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                        <p className="text-gray-400 font-serif italic text-lg">Your itinerary is currently empty. Our sanctuaries await your arrival.</p>
                        <Button onClick={() => navigate('/rooms')} variant="outline" className="mt-6 border-[#C9A24D] text-[#C9A24D] hover:bg-[#C9A24D] hover:text-white rounded-xl">Explore Collections</Button>
                    </div>
                )}
            </section>

            {/* Stay History */}
            <section className="space-y-6 pt-6">
                <h2 className="text-xl font-bold text-[#0B1C2D] flex items-center gap-2">
                    <History className="text-gray-400" size={20} /> Stay History
                </h2>
                {pastBookings.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {pastBookings.map((booking) => (
                            <Card key={booking._id} className="rounded-xl border border-gray-100 p-6 bg-white hover:border-[#C9A24D]/30 transition-all text-left">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <p className="font-bold text-[#0B1C2D] text-lg">#{booking.roomId?.roomNumber}</p>
                                        <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{booking.roomId?.roomType}</p>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase border shadow-sm ${getStatusColor(booking.status)}`}>
                                        {booking.status}
                                    </span>
                                </div>
                                <div className="text-[10px] text-gray-500 font-medium mb-4">
                                    {new Date(booking.checkInDate).toLocaleDateString()} — {new Date(booking.checkOutDate).toLocaleDateString()}
                                </div>
                                <button onClick={() => navigate(`/guest/billing`)} className="text-[10px] font-black text-[#C9A24D] flex items-center gap-1 hover:underline uppercase tracking-widest">
                                    Digital Folio <ChevronRight size={12} />
                                </button>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <div className="p-8 bg-gray-50/50 rounded-2xl border border-gray-100">
                        <p className="text-gray-400 text-sm font-light italic">Your journey with LuxuryStay is just beginning.</p>
                    </div>
                )}
            </section>
        </div>
    );
};

export default GuestBookings;

import React, { useEffect, useState } from 'react';
import {
    Calendar,
    CreditCard,
    User,
    Hotel,
    Star,
    Award,
    Wifi,
    Loader2,
    Sparkles
} from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const GuestHome = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [activeStay, setActiveStay] = useState(null);
    const [loading, setLoading] = useState(true);
    const userId = sessionStorage.getItem('userId');

    useEffect(() => {
        const fetchData = async () => {
            if (!userId || userId === 'null') {
                setLoading(false);
                return;
            }
            try {
                // Get user details
                const userRes = await axios.get(`http://localhost:3000/users/finduser/${userId}`);
                if (userRes?.data?.data) {
                    setUser(userRes.data.data);
                }

                // Get user bookings
                const resRes = await axios.get(`http://localhost:3000/reservations/user/${userId}`);
                if (resRes?.data?.data && Array.isArray(resRes.data.data) && resRes.data.data.length > 0) {
                    // Find the most recent active or confirmed booking
                    const sorted = resRes.data.data.sort((a, b) => new Date(b.checkInDate) - new Date(a.checkInDate));
                    const latest = sorted[0];
                    if (latest && (latest.status === 'Confirmed' || latest.status === 'CheckedIn')) {
                        setActiveStay(latest);
                    }
                }
            } catch (e) {
                console.error("Error fetching guest data:", e);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [userId]);

    const guestName = user?.name || sessionStorage.getItem('name') || 'Guest';

    const getImageUrl = (path) => {
        if (!path) return 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80';
        if (path.startsWith('http')) return path;
        return `http://localhost:3000${path}`;
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-24 space-y-6">
                <Loader2 className="w-12 h-12 text-[#C9A24D] animate-spin" />
                <p className="text-gray-400 font-serif italic text-lg">Curating your exclusive experience...</p>
            </div>
        );
    }

    if (!activeStay) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8 py-10 bg-white rounded-[3rem] border border-gray-100 shadow-sm text-center">
                <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center text-gray-200">
                    <Hotel size={40} />
                </div>
                <div className="space-y-3">
                    <h2 className="text-3xl font-serif font-bold text-[#0B1C2D]">Welcome to Your Sanctuary, {guestName}</h2>
                    <p className="text-gray-500 max-w-sm mx-auto font-light leading-relaxed">No active stays found. We invite you to explore our curated collection of sanctuaries for your next arrival.</p>
                </div>
                <Button
                    onClick={() => navigate('/rooms')}
                    className="bg-[#0B1C2D] text-white hover:bg-[#162a3d] px-12 py-4 rounded-xl font-black uppercase tracking-[0.2em] text-[10px] shadow-xl transition-all active:scale-95"
                >
                    Reserve Now
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-12">
            {/* Welcome Header */}
            <div className="text-left">
                <h1 className="text-4xl font-serif font-bold text-[#0B1C2D]">
                    Welcome back, <span className="text-[#C9A24D]">{guestName.split(' ')[0]}</span>
                </h1>
                <p className="text-gray-500 font-light mt-2 text-lg">Your itinerary and tailored services at a glance.</p>
            </div>

            {/* Quick Links */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { title: 'My Reservations', icon: Calendar, path: '/guest/bookings' },
                    { title: 'Folio & Billing', icon: CreditCard, path: '/guest/billing' },
                    { title: 'Stay History', icon: Hotel, path: '/guest/history' },
                    { title: 'Account Settings', icon: User, path: '/guest/profile' }
                ].map((item, idx) => (
                    <div key={idx} onClick={() => navigate(item.path)} className="cursor-pointer group">
                        <Card className="border border-gray-100 bg-white hover:border-[#C9A24D] transition-all rounded-[2rem] shadow-sm hover:shadow-2xl">
                            <CardBody className="p-6 flex items-center justify-between">
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0B1C2D]">{item.title}</span>
                                <div className="p-3 bg-gray-50 rounded-xl group-hover:bg-[#C9A24D]/10 transition-colors">
                                    <item.icon size={20} className="text-[#C9A24D]" />
                                </div>
                            </CardBody>
                        </Card>
                    </div>
                ))}
            </div>

            {/* Active Stay Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-8">
                    <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] mb-6 text-left">Your Current Inhabitance</h2>
                    <Card className="rounded-[3rem] border border-gray-100 bg-white shadow-2xl shadow-gray-200/50 overflow-hidden">
                        <div className="flex flex-col md:flex-row">
                            <div className="w-full md:w-5/12 relative h-72 md:h-auto overflow-hidden">
                                <img
                                    src={getImageUrl(activeStay.roomId?.roomImage)}
                                    className="w-full h-full object-cover"
                                    alt="Stay"
                                />
                                <div className="absolute inset-0 bg-black/30" />
                                <div className="absolute bottom-8 left-8">
                                    <span className="bg-[#C9A24D] text-[#0B1C2D] px-5 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-2xl">
                                        {activeStay.status}
                                    </span>
                                </div>
                            </div>
                            <CardBody className="p-12 flex-1 text-left">
                                <div className="space-y-8">
                                    <div className="flex items-center gap-1 text-[#C9A24D]">
                                        {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
                                        <span className="text-[10px] font-black text-gray-300 uppercase ml-2 tracking-widest">• {activeStay.roomId?.roomType} Collection</span>
                                    </div>
                                    <h3 className="text-4xl font-serif font-bold text-[#0B1C2D] leading-tight">{activeStay.roomId?.roomType} Retreat</h3>

                                    <div className="grid grid-cols-2 gap-10 py-8 border-y border-gray-50">
                                        <div>
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Duration</p>
                                            <p className="text-base font-bold text-[#0B1C2D]">
                                                {new Date(activeStay.checkInDate).toLocaleDateString()} — {new Date(activeStay.checkOutDate).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Sanctuary</p>
                                            <p className="text-3xl font-serif font-bold text-[#C9A24D]">#{activeStay.roomId?.roomNumber}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between pt-6">
                                        <div className="flex items-center gap-3 text-gray-400">
                                            <div className="p-2 bg-emerald-50 rounded-lg">
                                                <Wifi size={18} className="text-emerald-600" />
                                            </div>
                                            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Connected to AirNet Premium</span>
                                        </div>
                                        <Button
                                            onClick={() => navigate('/guest/bookings')}
                                            className="bg-[#0B1C2D] text-white hover:bg-[#162a3d] px-10 py-4 rounded-xl font-black text-[10px] uppercase tracking-wider transition-all shadow-xl active:scale-95"
                                        >
                                            View Details
                                        </Button>
                                    </div>
                                </div>
                            </CardBody>
                        </div>
                    </Card>
                </div>

                {/* Membership / Rewards */}
                <div className="lg:col-span-4">
                    <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] mb-6 text-left">Privilege Status</h2>
                    <Card className="bg-white border border-[#C9A24D]/30 rounded-[3rem] p-10 h-full flex flex-col justify-between shadow-xl relative overflow-hidden group hover:shadow-2xl hover:border-[#C9A24D] transition-all duration-500">
                        {/* Decorative Background Elements */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#C9A24D]/10 to-transparent rounded-full -mr-20 -mt-20 z-0" />
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#0B1C2D]/5 rounded-full -ml-10 -mb-10 z-0" />

                        <div className="relative z-10 space-y-8">
                            {/* Header Section */}
                            <div className="flex items-start justify-between">
                                <div className="p-4 bg-[#0B1C2D] rounded-2xl text-[#C9A24D] shadow-lg">
                                    <Award size={28} strokeWidth={1.5} />
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Current Tier</p>
                                    <h4 className="text-2xl font-serif font-bold text-[#0B1C2D]">Gold Circle</h4>
                                </div>
                            </div>

                            {/* Content Section */}
                            <div className="space-y-4">
                                <p className="text-sm font-medium text-[#0B1C2D]/80 leading-relaxed italic border-l-2 border-[#C9A24D] pl-4">
                                    "Unlocking a realm of bespoke rewards, priority access, and artisan experiences."
                                </p>
                            </div>

                            {/* Progress Section */}
                            <div className="space-y-3 bg-[#F9FAFB] p-5 rounded-2xl border border-gray-100">
                                <div className="flex justify-between items-end">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Next Tier</span>
                                        <span className="text-sm font-bold text-[#0B1C2D]">Platinum</span>
                                    </div>
                                    <span className="text-2xl font-black text-[#C9A24D]">85%</span>
                                </div>
                                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                                    <div className="w-[85%] h-full bg-gradient-to-r from-[#C9A24D] to-[#b08d42] rounded-full shadow-sm"></div>
                                </div>
                            </div>
                        </div>

                        {/* Action Button */}
                        <Button className="w-full bg-[#0B1C2D] text-white hover:bg-[#162a3d] font-bold py-4 mt-8 rounded-xl text-xs uppercase tracking-[0.15em] transition-all shadow-lg hover:shadow-xl active:scale-95 flex items-center justify-center gap-2 group-hover:gap-3">
                            <span>Explore Benefits</span>
                            <Sparkles size={14} className="text-[#C9A24D]" />
                        </Button>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default GuestHome;

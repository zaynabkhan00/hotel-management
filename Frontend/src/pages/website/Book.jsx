import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Users, CreditCard, CheckCircle, BedDouble, ChevronRight, ChevronLeft, Sparkles, Coffee, Shield, Loader2 } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card, { CardBody } from '../../components/ui/Card';
import GuestCounter from '../../components/ui/GuestCounter';
import { Bounce, toast, ToastContainer } from 'react-toastify';
import axios from 'axios';

const Booking = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const roomIdParam = searchParams.get('room');
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(true);
    const [rooms, setRooms] = useState([]);

    const [formData, setFormData] = useState({
        checkIn: searchParams.get('checkin') || '',
        checkOut: searchParams.get('checkout') || '',
        guests: parseInt(searchParams.get('guests')) || 2,
        roomType: roomIdParam || '',
        name: localStorage.getItem('name') || '',
        email: localStorage.getItem('email') || '',
        phone: '',
        specialRequests: '',
        addOns: {
            airportPickup: false,
            privateButler: false,
            spaPackage: false,
        }
    });

    useEffect(() => {
        const fetchRooms = async () => {
            try {
                const response = await axios.get('http://localhost:3000/rooms/getrooms');
                if (response.data.success || response.data.data) {
                    const availableRooms = response.data.data.filter(r => r.roomStatus === 'Available' || r._id === roomIdParam);
                    setRooms(availableRooms);

                    // If no room is selected yet but we have rooms, select the first one or the param
                    if (!formData.roomType && availableRooms.length > 0) {
                        setFormData(prev => ({ ...prev, roomType: availableRooms[0]._id }));
                    }
                }
            } catch (error) {
                console.error("Error fetching rooms:", error);
                toast.error("Unable to load sanctuary collection");
            } finally {
                setFetchLoading(false);
            }
        };

        fetchRooms();
    }, []);

    // Effect to update if params change
    useEffect(() => {
        if (searchParams.get('checkin')) setFormData(prev => ({ ...prev, checkIn: searchParams.get('checkin') }));
        if (searchParams.get('checkout')) setFormData(prev => ({ ...prev, checkOut: searchParams.get('checkout') }));
        if (searchParams.get('guests')) setFormData(prev => ({ ...prev, guests: parseInt(searchParams.get('guests')) }));
        if (roomIdParam) setFormData(prev => ({ ...prev, roomType: roomIdParam }));
    }, [searchParams, roomIdParam]);

    const selectedRoom = rooms.find(r => r._id === formData.roomType);

    const calculateTotal = () => {
        if (!formData.checkIn || !formData.checkOut || !selectedRoom) return 0;
        const start = new Date(formData.checkIn);
        const end = new Date(formData.checkOut);
        const nights = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

        let basePrice = nights > 0 ? nights * (Number(selectedRoom.roomPrice) || 0) : 0;

        // Add-ons
        if (formData.addOns.airportPickup) basePrice += 150;
        if (formData.addOns.privateButler) basePrice += 300 * Math.max(1, nights);
        if (formData.addOns.spaPackage) basePrice += 250;

        return basePrice;
    };

    const handleBookingSubmit = async () => {
        const userId = sessionStorage.getItem('userId');
        if (!userId) {
            toast.error("Please login to reserve your sanctuary.");
            return;
        }

        setLoading(true);
        try {
            const totalAmount = calculateTotal();

            // 1. Create Reservation
            const reservationRes = await axios.post("http://localhost:3000/reservations/create", {
                guestId: userId,
                roomId: formData.roomType,
                checkInDate: formData.checkIn,
                checkOutDate: formData.checkOut,
                totalAmount
            });

            if (reservationRes.status === 201) {
                const reservationId = reservationRes.data.data._id;

                // 2. Create Invoice
                await axios.post("http://localhost:3000/invoices/add-invoices", {
                    guestName: formData.name,
                    guestId: userId,
                    billingDate: new Date(),
                    dueDate: new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000), // 7 days later
                    totalAmount,
                    paymentStatus: 'pending',
                    reservationId,
                    items: [
                        { description: `Sanctuary Stay: ${selectedRoom.roomType} (Room ${selectedRoom.roomNumber})`, amount: totalAmount }
                    ]
                });

                setStep(4);
                toast.success("Your sanctuary has been reserved.");
            }
        } catch (e) {
            console.error("Booking error:", e);
            toast.error(e.response?.data?.message || "Error orchestrating reservation");
        } finally {
            setLoading(false);
        }
    };

    const handleNext = () => {
        if (step === 1) {
            if (!formData.checkIn || !formData.checkOut) {
                toast.error("Please select your stay period");
                return;
            }
            if (!formData.roomType) {
                toast.error("Please select a sanctuary");
                return;
            }
        }
        if (step === 3) {
            handleBookingSubmit();
        } else {
            setStep(step + 1);
        }
    };

    const handleBack = () => setStep(step - 1);

    const getImageUrl = (path) => {
        if (!path) return 'https://via.placeholder.com/400x300?text=Luxury+Room';
        if (path.startsWith('http')) return path;
        return `http://localhost:3000${path}`;
    };

    const renderStep1 = () => (
        <div className="space-y-10">
            <div className="text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#0B1C2D]">Stay period & Sanctuary</h2>
                <p className="text-gray-500 font-light mt-1">Select your preferred dates and accommodation type.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="group relative">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 group-focus-within:text-[#C9A24D] transition-colors">Arrival Date</label>
                    <div className="relative">
                        <Calendar className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C9A24D]" />
                        <input
                            type="date"
                            className="w-full border-b border-gray-200 pl-8 py-3 focus:border-[#C9A24D] outline-none transition-all font-sans text-[#0B1C2D] bg-transparent"
                            value={formData.checkIn}
                            onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                        />
                    </div>
                </div>
                <div className="group relative">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 group-focus-within:text-[#C9A24D] transition-colors">Departure Date</label>
                    <div className="relative">
                        <Calendar className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C9A24D]" />
                        <input
                            type="date"
                            className="w-full border-b border-gray-200 pl-8 py-3 focus:border-[#C9A24D] outline-none transition-all font-sans text-[#0B1C2D] bg-transparent"
                            value={formData.checkOut}
                            onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                        />
                    </div>
                </div>
            </div>

            <div className="space-y-6">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest">Select Sanctuary</label>
                {fetchLoading ? (
                    <div className="flex items-center justify-center p-12">
                        <Loader2 className="w-8 h-8 text-[#C9A24D] animate-spin" />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {rooms.map((room) => (
                            <div
                                key={room._id}
                                onClick={() => setFormData({ ...formData, roomType: room._id })}
                                className={`group relative overflow-hidden rounded-xl cursor-pointer transition-all duration-500 border-2 ${formData.roomType === room._id
                                    ? 'border-[#C9A24D] shadow-xl shadow-[#C9A24D]/10'
                                    : 'border-gray-100 hover:border-gray-200'
                                    }`}
                            >
                                <div className="aspect-[16/9] overflow-hidden">
                                    <img src={getImageUrl(room.roomImage)} alt={room.roomType} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                </div>
                                <div className="p-4 bg-white text-left">
                                    <div className="flex justify-between items-center mb-1">
                                        <h3 className="text-sm font-bold text-[#0B1C2D]">{room.roomType} #{room.roomNumber}</h3>
                                        <span className="text-xs font-serif font-bold text-[#C9A24D]">${room.roomPrice}</span>
                                    </div>
                                    <p className="text-[10px] text-gray-400 uppercase tracking-widest">Per Night</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="max-w-xs text-left">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Guest Count</label>
                <GuestCounter
                    label="Travelers"
                    initialValue={formData.guests}
                    onChange={(val) => setFormData({ ...formData, guests: val })}
                    min={1}
                    max={6}
                />
            </div>
        </div>
    );

    const renderStep2 = () => (
        <div className="space-y-10">
            <div className="text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#0B1C2D]">Concierge & Add-ons</h2>
                <p className="text-gray-500 font-light mt-1">Personalize your journey with our bespoke services.</p>
            </div>

            <div className="space-y-6">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Luxury Add-ons</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div
                        onClick={() => setFormData({ ...formData, addOns: { ...formData.addOns, airportPickup: !formData.addOns.airportPickup } })}
                        className={`p-6 rounded-xl border-2 transition-all cursor-pointer text-center ${formData.addOns.airportPickup ? 'border-[#C9A24D] bg-[#fdfaf3]' : 'border-gray-100 bg-white'}`}
                    >
                        <Shield className={`w-8 h-8 mx-auto mb-3 ${formData.addOns.airportPickup ? 'text-[#C9A24D]' : 'text-gray-300'}`} />
                        <h4 className="text-xs font-bold text-[#0B1C2D] uppercase tracking-widest mb-2">Escort</h4>
                        <p className="text-[10px] text-gray-400">Airport Pickup ($150)</p>
                    </div>
                    <div
                        onClick={() => setFormData({ ...formData, addOns: { ...formData.addOns, privateButler: !formData.addOns.privateButler } })}
                        className={`p-6 rounded-xl border-2 transition-all cursor-pointer text-center ${formData.addOns.privateButler ? 'border-[#C9A24D] bg-[#fdfaf3]' : 'border-gray-100 bg-white'}`}
                    >
                        <Users className={`w-8 h-8 mx-auto mb-3 ${formData.addOns.privateButler ? 'text-[#C9A24D]' : 'text-gray-300'}`} />
                        <h4 className="text-xs font-bold text-[#0B1C2D] uppercase tracking-widest mb-2">Butler</h4>
                        <p className="text-[10px] text-gray-400">Private Butler ($300/nt)</p>
                    </div>
                    <div
                        onClick={() => setFormData({ ...formData, addOns: { ...formData.addOns, spaPackage: !formData.addOns.spaPackage } })}
                        className={`p-6 rounded-xl border-2 transition-all cursor-pointer text-center ${formData.addOns.spaPackage ? 'border-[#C9A24D] bg-[#fdfaf3]' : 'border-gray-100 bg-white'}`}
                    >
                        <Sparkles className={`w-8 h-8 mx-auto mb-3 ${formData.addOns.spaPackage ? 'text-[#C9A24D]' : 'text-gray-300'}`} />
                        <h4 className="text-xs font-bold text-[#0B1C2D] uppercase tracking-widest mb-2">Spa</h4>
                        <p className="text-[10px] text-gray-400">Total Indulgence ($250)</p>
                    </div>
                </div>
            </div>

            <div className="group relative text-left">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4 group-focus-within:text-[#C9A24D] transition-colors">Special Requests</label>
                <textarea
                    rows="4"
                    className="w-full border-2 border-gray-100 rounded-xl p-4 focus:border-[#C9A24D] outline-none transition-all font-sans text-[#0B1C2D] placeholder-gray-200 resize-none bg-gray-50/50"
                    placeholder="E.g. Champagne on arrival, feather-free pillows, late check-in..."
                    value={formData.specialRequests}
                    onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                ></textarea>
            </div>
        </div>
    );

    const renderStep3 = () => (
        <div className="space-y-10">
            <div className="text-center md:text-left">
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#0B1C2D]">Final confirmation</h2>
                <p className="text-gray-500 font-light mt-1">Please review your luxury reservation details.</p>
            </div>

            <div className="bg-[#0B1C2D] text-white p-8 rounded-2xl shadow-2xl relative overflow-hidden group text-left">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#C9A24D]/10 rounded-full -mr-16 -mt-16" />

                <div className="relative z-10 space-y-6">
                    <div className="flex justify-between items-start border-b border-white/10 pb-6">
                        <div>
                            <p className="text-[10px] uppercase tracking-[0.3em] text-[#C9A24D] mb-2">Your Sanctuary</p>
                            <h3 className="text-xl font-serif font-bold">{selectedRoom?.roomType} #{selectedRoom?.roomNumber}</h3>
                        </div>
                        <div className="text-right">
                            <p className="text-[10px] uppercase tracking-[0.3em] text-[#C9A24D] mb-2">Staying</p>
                            <h3 className="text-sm font-bold">{formData.checkIn} — {formData.checkOut}</h3>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-8 py-4">
                        <div>
                            <p className="text-[10px] uppercase tracking-widest text-[#C9A24D] mb-2">Travelers</p>
                            <p className="font-bold">{formData.guests} Guests</p>
                        </div>
                        <div>
                            <p className="text-[10px] uppercase tracking-widest text-[#C9A24D] mb-2">Add-ons</p>
                            <div className="flex flex-wrap gap-2">
                                {Object.entries(formData.addOns).map(([key, val]) => val && (
                                    <span key={key} className="text-[8px] bg-white/10 px-2 py-1 rounded-full uppercase tracking-widest border border-white/20">
                                        {key.replace(/([A-Z])/g, ' $1')}
                                    </span>
                                ))}
                                {!Object.values(formData.addOns).some(v => v) && <span className="text-xs text-gray-500 italic">None selected</span>}
                            </div>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-white/10 flex justify-between items-end">
                        <div className="flex items-center gap-2 text-[#C9A24D]">
                            <CreditCard className="w-5 h-5" />
                            <span className="text-xs uppercase font-bold tracking-widest">Total Investment</span>
                        </div>
                        <h2 className="text-4xl font-serif font-bold">${calculateTotal()}</h2>
                    </div>
                </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100 text-left">
                <Shield className="w-5 h-5 text-green-600 shrink-0" />
                <p className="text-[11px] text-gray-500 leading-relaxed font-light">
                    Your reservation is protected by our Platinum Guarantee. Cancellation is complimentary up to 48 luxury hours before arrival.
                </p>
            </div>
        </div>
    );

    const renderSuccess = () => (
        <div className="text-center py-16">
            <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="w-24 h-24 bg-[#C9A24D]/10 rounded-full flex items-center justify-center mx-auto mb-8 border-2 border-[#C9A24D]"
            >
                <CheckCircle className="w-12 h-12 text-[#C9A24D]" />
            </motion.div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#0B1C2D] mb-4">Sanctuary Reserved</h2>
            <p className="text-gray-500 font-light mb-12 max-w-sm mx-auto tracking-wide">
                Welcome to the circle, {formData.name}. A detailed itinerary has been dispatched to your digital mailbox.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button onClick={() => navigate('/')} className="bg-[#0B1C2D] text-white px-12 py-5 font-bold uppercase tracking-[0.2em] text-xs">Return Home</Button>
                <Button variant="outline" onClick={() => navigate('/guest')} className="border-gray-200 text-gray-600 px-12 py-5 font-bold uppercase tracking-[0.2em] text-xs">Board Dashboard</Button>
            </div>
        </div>
    );

    return (
        <div className="pt-28 min-h-screen bg-white pb-20">
            <ToastContainer position="top-right" transition={Bounce} />
            <div className="container mx-auto px-4">
                <div className="max-w-3xl mx-auto">

                    {/* Visual Stepper */}
                    {step < 4 && (
                        <div className="flex justify-between items-center mb-16 relative px-4">
                            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gray-100 -z-0" />
                            {[1, 2, 3].map((s) => (
                                <div key={s} className="relative z-10 flex flex-col items-center">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-700 ${step >= s ? 'bg-[#0B1C2D] text-[#C9A24D] shadow-2xl scale-110' : 'bg-white text-gray-300 border border-gray-100'}`}>
                                        {step > s ? <CheckCircle className="w-5 h-5" /> : `0${s}`}
                                    </div>
                                    <span className={`absolute -bottom-6 text-[8px] font-bold uppercase tracking-[0.2em] whitespace-nowrap ${step >= s ? 'text-[#0B1C2D]' : 'text-gray-300'}`}>
                                        {s === 1 ? 'Stay' : s === 2 ? 'Experience' : 'Secured'}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="bg-white rounded-3xl p-1 md:p-12 relative overflow-hidden">
                        {step === 4 ? renderSuccess() : (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={step}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        transition={{ duration: 0.5 }}
                                    >
                                        {step === 1 && renderStep1()}
                                        {step === 2 && renderStep2()}
                                        {step === 3 && renderStep3()}
                                    </motion.div>
                                </AnimatePresence>

                                <div className="flex flex-col sm:flex-row-reverse gap-4 mt-16 pt-8 border-t border-gray-100">
                                    <Button
                                        onClick={handleNext}
                                        className="bg-[#0B1C2D] hover:bg-[#1a344d] text-white flex-1 py-6 text-xs tracking-[0.3em] font-bold uppercase transition-all"
                                        disabled={loading}
                                    >
                                        {loading ? <Sparkles className="w-4 h-4 animate-spin" /> : (step === 3 ? 'Finalize Reservation' : 'Continue Experience')}
                                    </Button>

                                    {step > 1 && (
                                        <Button
                                            variant="outline"
                                            onClick={handleBack}
                                            className="border-gray-200 text-gray-500 px-10 bg-transparent hover:border-[#0B1C2D] hover:text-[#0B1C2D] transition-all text-[10px] uppercase font-bold tracking-widest"
                                        >
                                            Return
                                        </Button>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Booking;
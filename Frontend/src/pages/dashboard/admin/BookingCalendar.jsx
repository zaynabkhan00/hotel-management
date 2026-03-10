import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar as CalIcon, ChevronLeft, ChevronRight, Info, User, Key, CheckCircle } from 'lucide-react';
import axios from 'axios';
import Card, { CardBody } from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';

const BookingCalendar = () => {
    const [rooms, setRooms] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [viewDate, setViewDate] = useState(new Date());

    const generateDates = () => {
        const dates = [];
        const start = new Date(viewDate);
        start.setDate(start.getDate() - 5);
        for (let i = 0; i < 30; i++) {
            const date = new Date(start);
            date.setDate(date.getDate() + i);
            dates.push(date);
        }
        return dates;
    };

    const calendarDates = generateDates();

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [roomsRes, bookingsRes] = await Promise.all([
                    axios.get('http://localhost:3000/rooms/getrooms'),
                    axios.get('http://localhost:3000/reservations/getall')
                ]);
                setRooms(roomsRes.data.data);
                setBookings(bookingsRes.data.data);
            } catch (e) {
                console.error("Error fetching calendar data:", e);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const getBookingForRoom = (roomId, date) => {
        return bookings.find(b => {
            const start = new Date(b.checkInDate);
            const end = new Date(b.checkOutDate);
            const current = new Date(date);
            current.setHours(0, 0, 0, 0);
            start.setHours(0, 0, 0, 0);
            end.setHours(0, 0, 0, 0);
            return b.roomId?._id === roomId && current >= start && current <= end && b.status !== 'Cancelled';
        });
    };

    const isStartOfBooking = (booking, date) => {
        const start = new Date(booking.checkInDate);
        start.setHours(0, 0, 0, 0);
        const current = new Date(date);
        current.setHours(0, 0, 0, 0);
        return start.getTime() === current.getTime();
    };

    const shiftView = (days) => {
        const newDate = new Date(viewDate);
        newDate.setDate(newDate.getDate() + days);
        setViewDate(newDate);
    };

    if (loading) {
        return (
            <div className="p-20 text-center space-y-4">
                <div className="w-12 h-12 border-4 border-[#0B1C2D] border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Loading Calendar...</p>
            </div>
        );
    }

    return (
        <div className="p-4 space-y-8 max-w-7xl mx-auto">
            <header className="flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-[#0B1C2D]">Booking Calendar</h1>
                    <p className="text-gray-500 text-sm">View room occupancy and guest schedules.</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                        <button onClick={() => shiftView(-7)} className="p-3 bg-white hover:bg-gray-50 border-r border-gray-200 transition-colors">
                            <ChevronLeft size={18} />
                        </button>
                        <div className="px-6 py-3 bg-white font-bold text-[#0B1C2D] flex flex-col items-center justify-center min-w-[140px]">
                            <span className="text-[10px] text-gray-400 uppercase">View Week</span>
                            {viewDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </div>
                        <button onClick={() => shiftView(7)} className="p-3 bg-white hover:bg-gray-50 border-l border-gray-200 transition-colors">
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </header>

            <Card className="rounded-xl border border-gray-100 shadow-sm overflow-hidden bg-white">
                <CardBody className="p-0 overflow-x-auto">
                    <div className="min-w-[1200px]">
                        {/* Dates Header */}
                        <div className="flex border-b border-gray-100 bg-[#0B1C2D]">
                            <div className="w-48 p-4 border-r border-white/5 bg-[#0B1C2D] sticky left-0 z-20 flex items-center">
                                <span className="text-xs font-bold text-[#C9A24D] uppercase tracking-wider">Rooms</span>
                            </div>
                            {calendarDates.map((date, i) => {
                                const isToday = new Date().toDateString() === date.toDateString();
                                return (
                                    <div
                                        key={i}
                                        className={`flex-1 p-3 text-center border-r border-white/5 min-w-[60px] flex flex-col items-center justify-center
                                            ${isToday ? 'bg-[#C9A24D]/10' : ''}`}
                                    >
                                        <span className={`text-[10px] font-bold uppercase tracking-wider 
                                            ${isToday ? 'text-[#C9A24D]' : 'text-gray-400'}`}>
                                            {date.toLocaleDateString('en-US', { weekday: 'short' })}
                                        </span>
                                        <span className={`text-sm font-bold 
                                            ${isToday ? 'text-[#C9A24D]' : 'text-white'}`}>
                                            {date.getDate()}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Room Grid */}
                        <div className="bg-white">
                            {rooms.map((room) => (
                                <div key={room._id} className="flex border-b border-gray-50 group">
                                    <div className="w-48 p-4 border-r border-gray-50 bg-white sticky left-0 z-20 group-hover:bg-gray-50 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded bg-[#0B1C2D] flex items-center justify-center text-[#C9A24D] text-xs font-bold">
                                                {room.roomNumber}
                                            </div>
                                            <div className="truncate">
                                                <p className="text-xs font-bold text-[#0B1C2D] truncate">{room.roomType}</p>
                                                <p className="text-[10px] text-gray-400 font-semibold">${room.roomPrice}/Night</p>
                                            </div>
                                        </div>
                                    </div>

                                    {calendarDates.map((date, i) => {
                                        const booking = getBookingForRoom(room._id, date);
                                        const isStart = booking && isStartOfBooking(booking, date);
                                        const isToday = new Date().toDateString() === date.toDateString();

                                        return (
                                            <div key={i} className={`flex-1 min-w-[60px] border-r border-gray-50 relative h-16 ${isToday ? 'bg-gray-50' : ''}`}>
                                                {booking && (
                                                    <div className="absolute inset-y-1 inset-x-0 z-10 flex items-center">
                                                        <motion.div
                                                            initial={{ opacity: 0 }}
                                                            animate={{ opacity: 1 }}
                                                            className={`h-full w-full flex items-center px-3 relative truncate
                                                                ${booking.status === 'CheckedIn' ? 'bg-[#0B1C2D] text-white' :
                                                                    booking.status === 'Confirmed' ? 'bg-[#C9A24D] text-[#0B1C2D]' : 'bg-gray-100 text-gray-500'}`}
                                                            style={{
                                                                borderRadius: isStart ? '6px 0 0 6px' : '0'
                                                            }}
                                                        >
                                                            {isStart && (
                                                                <div className="flex items-center gap-2 truncate">
                                                                    <User size={12} className="shrink-0" />
                                                                    <span className="text-[10px] font-bold uppercase truncate">
                                                                        {booking.guestId?.name}
                                                                    </span>
                                                                </div>
                                                            )}
                                                        </motion.div>
                                                    </div>
                                                )}
                                                {isToday && <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#C9A24D] opacity-30 z-0" />}
                                            </div>
                                        );
                                    })}
                                </div>
                            ))}
                        </div>
                    </div>
                </CardBody>
            </Card>

            <footer className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="rounded-xl border border-gray-100 shadow-sm bg-white p-6">
                    <div className="flex flex-col gap-4">
                        <h4 className="text-xs font-bold uppercase text-gray-400">Calendar Legend</h4>
                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded bg-[#0B1C2D]" />
                                <span className="text-xs font-bold text-gray-600">Checked-In</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded bg-[#C9A24D]" />
                                <span className="text-xs font-bold text-gray-600">Confirmed</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded bg-gray-100" />
                                <span className="text-xs font-bold text-gray-400">Other</span>
                            </div>
                        </div>
                    </div>
                </Card>
                <Card className="rounded-xl border border-gray-100 shadow-sm bg-blue-50/50 p-6 flex items-start gap-4">
                    <Info className="text-blue-500 shrink-0" size={20} />
                    <p className="text-xs text-blue-800 leading-relaxed font-medium">
                        Click on a booking to see more details. All occupancy data is updated in real-time as guests check in or make reservations.
                    </p>
                </Card>
            </footer>
        </div>
    );
};

export default BookingCalendar;

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, CheckCircle, XCircle, LogIn, LogOut, Info } from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import axios from 'axios';
import { toast, ToastContainer, Bounce } from 'react-toastify';

const Bookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchBookings = async () => {
        try {
            const response = await axios.get("http://localhost:3000/reservations/getall");
            if (response.data && response.data.data) {
                setBookings(response.data.data);
            }
        } catch (error) {
            console.error("Error fetching bookings:", error);
            toast.error("Failed to load bookings");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const updateStatus = async (id, newStatus) => {
        try {
            const response = await axios.put(`http://localhost:3000/reservations/update/${id}`, { status: newStatus });
            if (response.status === 200) {
                toast.success(`Booking status updated to ${newStatus}`);
                fetchBookings();
            }
        } catch (error) {
            console.error("Error updating status:", error);
            toast.error("Failed to update status");
        }
    };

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

    return (
        <div className="p-4 space-y-8 max-w-7xl mx-auto">
            <ToastContainer position="top-right" transition={Bounce} />

            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-[#0B1C2D]">Bookings</h1>
                <p className="text-gray-500 text-sm">View and manage all guest reservations.</p>
            </div>

            {/* Bookings Table */}
            <Card className="rounded-xl border border-gray-100 shadow-sm overflow-hidden bg-white">
                <CardBody className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b border-gray-100">
                                <tr>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Booking ID</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Guest</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Dates</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase text-center">Room</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase text-center">Status</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {loading ? (
                                    <tr>
                                        <td colSpan="6" className="py-10 text-center text-gray-400">Loading bookings...</td>
                                    </tr>
                                ) : bookings.length > 0 ? (
                                    bookings.map((booking) => (
                                        <tr key={booking._id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4 font-mono text-sm font-bold text-blue-600">
                                                #{booking._id.slice(-6).toUpperCase()}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-[#0B1C2D]">{booking.guestId?.name}</span>
                                                    <span className="text-xs text-gray-500">{booking.guestId?.email}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col text-xs space-y-1">
                                                    <span className="text-green-600 font-semibold">In: {new Date(booking.checkInDate).toLocaleDateString()}</span>
                                                    <span className="text-red-600 font-semibold">Out: {new Date(booking.checkOutDate).toLocaleDateString()}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-[#0B1C2D]">#{booking.roomId?.roomNumber}</span>
                                                    <span className="text-xs text-gray-500">{booking.roomId?.roomType}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={`px-3 py-1 text-[10px] font-bold uppercase rounded-full border ${getStatusColor(booking.status)}`}>
                                                    {booking.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex justify-center gap-2">
                                                    {booking.status === 'Pending' && (
                                                        <button onClick={() => updateStatus(booking._id, 'Confirmed')} className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-all" title="Confirm Booking">
                                                            <CheckCircle size={18} />
                                                        </button>
                                                    )}
                                                    {booking.status === 'Confirmed' && (
                                                        <button onClick={() => updateStatus(booking._id, 'CheckedIn')} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all" title="Check In Guest">
                                                            <LogIn size={18} />
                                                        </button>
                                                    )}
                                                    {booking.status === 'CheckedIn' && (
                                                        <button onClick={() => updateStatus(booking._id, 'CheckedOut')} className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-all" title="Check Out Guest">
                                                            <LogOut size={18} />
                                                        </button>
                                                    )}
                                                    {(booking.status === 'Pending' || booking.status === 'Confirmed') && (
                                                        <button onClick={() => updateStatus(booking._id, 'Cancelled')} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all" title="Cancel Booking">
                                                            <XCircle size={18} />
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="py-10 text-center text-gray-400">No bookings found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardBody>
            </Card>
        </div>
    );
};

export default Bookings;
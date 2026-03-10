import { motion, AnimatePresence } from 'framer-motion';
import { BedDouble, CheckCircle, Clock, Wrench, LayoutGrid } from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { toast, ToastContainer, Bounce } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

import { useSocket } from '../../../context/SocketProvider';

const StaffRooms = () => {
    const navigate = useNavigate();
    const socket = useSocket();
    const [stats, setStats] = useState({
        counts: { Clean: 0, Occupied: 0, "Needs Cleaning": 0, Maintenance: 0, Available: 0 },
        data: { Clean: [], Occupied: [], "Needs Cleaning": [], Maintenance: [], Available: [] }
    });
    const [activeStatus, setActiveStatus] = useState('Available');
    const role = sessionStorage.getItem('role');
    const [loading, setLoading] = useState(true);

    const statusConfigs = [
        { label: 'Clean', icon: <CheckCircle className="w-4 h-4" />, style: 'bg-green-100 text-green-700 border-green-200' },
        { label: 'Occupied', icon: <BedDouble className="w-4 h-4" />, style: 'bg-blue-100 text-blue-700 border-blue-200' },
        { label: 'Needs Cleaning', icon: <Clock className="w-4 h-4" />, style: 'bg-orange-100 text-orange-700 border-orange-200' },
        { label: 'Maintenance', icon: <Wrench className="w-4 h-4" />, style: 'bg-red-100 text-red-700 border-red-200' },
        { label: 'Available', icon: <LayoutGrid className="w-4 h-4" />, style: 'bg-purple-100 text-purple-700 border-purple-200' },
    ];

    const fetchStats = async () => {
        try {
            const res = await axios.get("http://localhost:3000/roomstatus/all-stats");
            if (res.data) setStats(res.data);
        } catch (e) {
            toast.error("Failed to load room status");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();

        if (socket) {
            socket.on('room-status-changed', () => {
                fetchStats(); // Refresh data on update
                toast.info("Room status updated externally");
            });

            return () => {
                socket.off('room-status-changed');
            };
        }
    }, [socket]);

    const updateRoomStatus = async (id, newStatus) => {
        try {
            const response = await axios.put(`http://localhost:3000/rooms/updaterooms/${id}`, { roomStatus: newStatus });
            if (response.status === 200) {
                toast.success(`Room marked as ${newStatus}`);
                fetchStats();
            }
        } catch (error) {
            toast.error("Failed to update status");
        }
    };

    return (
        <div className="p-4 space-y-8 max-w-6xl mx-auto">
            <ToastContainer position="top-right" transition={Bounce} autoClose={2000} />

            <div className="text-left">
                <h1 className="text-3xl font-bold text-[#0B1C2D]">Room Management</h1>
                <p className="text-gray-500 text-sm">Update room statuses and report maintenance issues.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {statusConfigs.map((config) => (
                    <div
                        key={config.label}
                        onClick={() => setActiveStatus(config.label)}
                        className={`cursor-pointer p-4 rounded-xl border transition-all ${activeStatus === config.label
                            ? 'bg-white border-[#0B1C2D] shadow-lg ring-1 ring-[#0B1C2D]'
                            : 'bg-white border-gray-100 opacity-60 hover:opacity-100 shadow-sm'
                            }`}
                    >
                        <div className="flex flex-col items-center gap-2">
                            <div className={`p-2 rounded-lg ${config.style}`}>
                                {config.icon}
                            </div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{config.label}</p>
                            <p className="text-2xl font-bold text-[#0B1C2D]">
                                {stats?.counts?.[config.label] || 0}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="space-y-4 text-left">
                <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">
                    Showing: {activeStatus}
                </h2>

                <Card className="rounded-xl border border-gray-100 shadow-sm bg-white overflow-hidden min-h-[300px]">
                    <CardBody className="p-0">
                        {loading ? (
                            <div className="p-20 text-center text-gray-400">Loading room data...</div>
                        ) : (
                            <div className="divide-y divide-gray-50">
                                {stats?.data?.[activeStatus] && stats.data[activeStatus].length > 0 ? (
                                    stats.data[activeStatus].map((room) => (
                                        <div key={room._id} className="p-5 flex flex-col md:flex-row md:items-center justify-between hover:bg-gray-50/50 transition-colors gap-4">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center font-bold text-lg text-[#0B1C2D] border border-gray-100">
                                                    {room.roomNumber}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-[#0B1C2D]">{room.roomType}</p>
                                                    <p className="text-[10px] font-bold text-gray-400 uppercase">Rate: ${room.roomPrice}/night</p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <span className={`px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${statusConfigs.find(s => s.label === activeStatus)?.style}`}>
                                                    {room.roomStatus}
                                                </span>

                                                <div className="flex gap-2">
                                                    {/* Receptionist Actions */}
                                                    {['Receptionist', 'Admin'].includes(role) && (
                                                        <>
                                                            {room.roomStatus === 'Available' && (
                                                                <button
                                                                    onClick={() => navigate('/admin/bookings')}
                                                                    className="px-4 py-1.5 bg-[#0B1C2D] text-white rounded-lg text-[10px] font-bold uppercase hover:bg-black transition-all"
                                                                >
                                                                    Check-in
                                                                </button>
                                                            )}
                                                            {room.roomStatus === 'Occupied' && (
                                                                <button
                                                                    onClick={() => navigate('/admin/invoices')}
                                                                    className="px-4 py-1.5 bg-[#C9A24D] text-white rounded-lg text-[10px] font-bold uppercase hover:bg-[#b08d41] transition-all"
                                                                >
                                                                    Billing
                                                                </button>
                                                            )}
                                                        </>
                                                    )}

                                                    {/* Housekeeping/Common Actions */}
                                                    {room.roomStatus === 'Needs Cleaning' && (
                                                        <button
                                                            onClick={() => updateRoomStatus(room.roomNumber, 'Clean')}
                                                            className="px-4 py-1.5 bg-green-600 text-white rounded-lg text-[10px] font-bold uppercase hover:bg-green-700 transition-all flex items-center gap-1"
                                                        >
                                                            Mark Cleaned
                                                        </button>
                                                    )}
                                                    {room.roomStatus === 'Maintenance' && (
                                                        <button
                                                            onClick={() => updateRoomStatus(room._id, 'Clean')}
                                                            className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition"
                                                        >
                                                            Fixed
                                                        </button>
                                                    )}
                                                    {room.roomStatus === 'Clean' && (
                                                        <button
                                                            onClick={() => navigate('/staff/report-issue')}
                                                            className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest bg-red-50 text-red-600 border border-red-100 rounded-lg hover:bg-red-100 transition"
                                                        >
                                                            Issue
                                                        </button>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="p-20 text-center text-gray-400 italic">
                                        No rooms in this category.
                                    </div>
                                )}
                            </div>
                        )}
                    </CardBody>
                </Card>
            </div>
        </div>
    );
};

export default StaffRooms;
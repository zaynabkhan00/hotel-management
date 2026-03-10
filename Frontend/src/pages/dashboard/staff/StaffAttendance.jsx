import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, LogOut, Coffee, CheckCircle, AlertCircle, History } from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import axios from 'axios';
import { toast } from 'react-toastify';

const StaffAttendance = () => {
    const [status, setStatus] = useState(null);
    const [loading, setLoading] = useState(true);
    const [elapsedTime, setElapsedTime] = useState(0);
    const [handoverNote, setHandoverNote] = useState('');
    const [history, setHistory] = useState([]);

    const userId = sessionStorage.getItem('userId'); // Ensure userId is stored on login
    // Fallback if userId is missing (for dev) - ideally should be robust
    const storedName = sessionStorage.getItem('name');

    useEffect(() => {
        fetchStatus();
        fetchHistory();
    }, []);

    useEffect(() => {
        let interval;
        if (status?.clockIn && !status?.clockOut) {
            const startTime = new Date(status.clockIn).getTime();
            interval = setInterval(() => {
                const now = new Date().getTime();
                setElapsedTime(Math.floor((now - startTime) / 1000));
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [status]);

    const fetchStatus = async () => {
        try {
            // Need userId. If not in session, we might need to fetch profile first. 
            // Assuming userId is available or we use name for now (but schema uses ObjectId)
            // Ideally login response returns userId and we store it.
            // For now, let's assume we can get it or we made a mistake in schema requiring ObjectId without knowing if frontend has it.
            // Let's check session storage content in next step if this fails.

            // Temporary fix: If userId is missing, we might need a workaround or assume it was stored.
            if (!userId) {
                console.error("User ID not found in session");
                setLoading(false);
                return;
            }

            const res = await axios.get(`http://localhost:3000/attendance/status/${userId}`);
            setStatus(res.data.data);

            if (res.data.data?.clockIn && !res.data.data?.clockOut) {
                const start = new Date(res.data.data.clockIn).getTime();
                setElapsedTime(Math.floor((Date.now() - start) / 1000));
            }
        } catch (e) {
            console.error("Failed to fetch status");
        } finally {
            setLoading(false);
        }
    };

    const fetchHistory = async () => {
        if (!userId) return;
        try {
            const res = await axios.get(`http://localhost:3000/attendance/history/${userId}`);
            setHistory(res.data.data);
        } catch (e) {
            console.error("History fetch failed");
        }
    };

    const handleClockIn = async () => {
        try {
            const res = await axios.post("http://localhost:3000/attendance/clock-in", { userId });
            setStatus(res.data.data);
            toast.success("Clocked in successfully! Have a great shift.");
            fetchHistory();
        } catch (e) {
            toast.error(e.response?.data?.message || "Clock-in failed");
        }
    };

    const handleClockOut = async () => {
        try {
            const res = await axios.post("http://localhost:3000/attendance/clock-out", {
                userId,
                notes: handoverNote
            });
            setStatus(res.data.data);
            toast.success("Clocked out. See you tomorrow!");
            fetchHistory();
        } catch (e) {
            toast.error(e.response?.data?.message || "Clock-out failed");
        }
    };

    const formatTime = (seconds) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    if (loading) return <div className="p-20 text-center text-gray-400">Loading attendance...</div>;

    const isClockedIn = status?.clockIn && !status?.clockOut;
    const isClockedOutToday = status?.clockIn && status?.clockOut;

    return (
        <div className="p-4 space-y-8 max-w-5xl mx-auto">
            <header>
                <h1 className="text-3xl font-bold text-[#0B1C2D]">My Shift & Attendance</h1>
                <p className="text-gray-500 text-sm">Track your work hours and manage shift handovers.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Main Action Card */}
                <Card className="rounded-2xl border border-gray-100 shadow-lg bg-white overflow-hidden relative">
                    <div className={`absolute top-0 left-0 w-full h-2 ${isClockedIn ? 'bg-green-500 animate-pulse' : 'bg-gray-200'}`} />
                    <CardBody className="p-10 flex flex-col items-center justify-center text-center space-y-8 min-h-[400px]">

                        {/* Timer Display */}
                        <div className="space-y-2">
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                                {isClockedIn ? "Current Session" : "Shift Timer"}
                            </p>
                            <div className="text-6xl font-mono font-bold text-[#0B1C2D] tracking-tighter">
                                {isClockedIn ? formatTime(elapsedTime) : "00:00:00"}
                            </div>
                            {status?.clockIn && (
                                <p className="text-sm font-medium text-gray-500">
                                    Started at {new Date(status.clockIn).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </p>
                            )}
                        </div>

                        {/* Actions */}
                        <div className="w-full max-w-xs space-y-4">
                            {!status ? (
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={handleClockIn}
                                    className="w-full py-4 bg-[#0B1C2D] text-white rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl hover:bg-[#162a3d] transition-all flex items-center justify-center gap-3"
                                >
                                    <Clock /> CLOCK IN
                                </motion.button>
                            ) : isClockedIn ? (
                                <div className="space-y-4">
                                    <textarea
                                        placeholder="Add handover notes (optional)..."
                                        className="w-full p-4 rounded-lg bg-gray-50 border border-gray-200 text-sm focus:border-red-500 outline-none resize-none"
                                        rows="3"
                                        value={handoverNote}
                                        onChange={(e) => setHandoverNote(e.target.value)}
                                    />
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={handleClockOut}
                                        className="w-full py-4 bg-red-500 text-white rounded-xl font-bold text-lg shadow-xl hover:bg-red-600 transition-all flex items-center justify-center gap-3"
                                    >
                                        <LogOut /> CLOCK OUT
                                    </motion.button>
                                </div>
                            ) : (
                                <div className="p-6 bg-green-50 rounded-xl border border-green-100 text-green-700">
                                    <CheckCircle className="w-10 h-10 mx-auto mb-2" />
                                    <h3 className="font-bold text-lg">Shift Completed!</h3>
                                    <p className="text-xs opacity-80 mt-1">
                                        You worked {formatTime(Math.floor((new Date(status.clockOut) - new Date(status.clockIn)) / 1000))} today.
                                    </p>
                                </div>
                            )}
                        </div>
                    </CardBody>
                </Card>

                {/* Sidebar Info */}
                <div className="space-y-6">
                    {/* Shift Info */}
                    <Card className="rounded-xl border border-gray-100 shadow-sm bg-white">
                        <CardBody className="p-6 space-y-4">
                            <h3 className="font-bold text-[#0B1C2D] flex items-center gap-2">
                                <Coffee className="text-[#C9A24D]" size={20} /> Today's Schedule
                            </h3>
                            <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                                <div>
                                    <p className="text-xs text-gray-500 font-bold uppercase">Standard Shift</p>
                                    <p className="text-lg font-bold text-[#0B1C2D]">09:00 AM - 06:00 PM</p>
                                </div>
                                <span className="px-3 py-1 bg-blue-100 text-blue-700 text-[10px] font-bold uppercase rounded-full">
                                    Active
                                </span>
                            </div>
                        </CardBody>
                    </Card>

                    {/* History */}
                    <Card className="rounded-xl border border-gray-100 shadow-sm bg-white flex-1">
                        <CardBody className="p-6 space-y-4">
                            <h3 className="font-bold text-[#0B1C2D] flex items-center gap-2">
                                <History className="text-gray-400" size={20} /> Recent Activity
                            </h3>
                            <div className="space-y-4">
                                {history.length > 0 ? (
                                    history.map((record, idx) => (
                                        <div key={idx} className="flex justify-between items-start text-sm border-b border-gray-50 pb-3 last:border-0">
                                            <div>
                                                <p className="font-bold text-[#0B1C2D]">{record.date}</p>
                                                <p className="text-xs text-gray-400">
                                                    {new Date(record.clockIn).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} -
                                                    {record.clockOut ? new Date(record.clockOut).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '...'}
                                                </p>
                                            </div>
                                            <span className={`text-[10px] font-bold px-2 py-1 rounded ${record.status === 'Present' ? 'bg-green-50 text-green-600' : 'bg-gray-100'}`}>
                                                {record.status}
                                            </span>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-center text-gray-400 text-xs py-4">No recent history.</p>
                                )}
                            </div>
                        </CardBody>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default StaffAttendance;

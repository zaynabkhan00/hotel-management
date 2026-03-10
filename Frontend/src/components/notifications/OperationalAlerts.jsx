import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X, CalendarCheck, CheckCircle, Info } from 'lucide-react';
import axios from 'axios';

const OperationalAlerts = () => {
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        // Poll for new bookings
        const checkForNewBookings = async () => {
            try {
                const currentCount = localStorage.getItem("lastBookingCount") || "0";
                const response = await axios.get("http://localhost:3000/reservations/getall");
                const newCount = response.data.data.length;

                if (newCount > parseInt(currentCount)) {
                    const latest = response.data.data[0];
                    showAlert(`New Booking: Room ${latest.roomId?.roomNumber || 'Unknown'}`, 'success');
                    localStorage.setItem("lastBookingCount", newCount.toString());
                }
            } catch (e) {
                // Ignore polling errors
            }
        };

        const interval = setInterval(checkForNewBookings, 30000);
        return () => clearInterval(interval);
    }, []);

    const showAlert = (message, type = 'info') => {
        const id = Date.now();
        setNotifications(prev => [{ id, message, type }, ...prev]);

        // Optional notification sound
        try {
            const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
            audio.volume = 0.2;
            audio.play();
        } catch (e) {
            // Audio error ignored
        }

        setTimeout(() => removeAlert(id), 10000);
    };

    const removeAlert = (id) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    };

    return (
        <div className="fixed bottom-10 right-10 z-[100] space-y-4 pointer-events-none">
            <AnimatePresence>
                {notifications.map((n) => (
                    <motion.div
                        key={n.id}
                        initial={{ opacity: 0, x: 50, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                        className="pointer-auto"
                    >
                        <div className="w-80 bg-[#0B1C2D] border border-white/10 rounded-2xl shadow-2xl p-6 flex gap-4 items-center relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-[#C9A24D]/5 rounded-full blur-2xl" />

                            <div className={`p-3 rounded-lg flex items-center justify-center ${n.type === 'success' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-[#C9A24D]/10 text-[#C9A24D]'
                                }`}>
                                {n.type === 'success' ? <CalendarCheck size={20} /> : <Bell size={20} />}
                            </div>

                            <div className="flex-1">
                                <p className="text-[10px] font-bold text-[#C9A24D] uppercase tracking-wider">Notification</p>
                                <p className="text-sm font-bold text-white pr-4">{n.message}</p>
                            </div>

                            <button
                                onClick={() => removeAlert(n.id)}
                                className="absolute top-4 right-4 text-white/20 hover:text-white transition-colors"
                            >
                                <X size={14} />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
};

export default OperationalAlerts;

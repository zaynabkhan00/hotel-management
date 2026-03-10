import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wrench, AlertTriangle, Send, CheckCircle, Target } from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Bounce, toast, ToastContainer } from 'react-toastify';

const StaffIssueReport = () => {
    const [taskTitle, setTaskTitle] = useState('');
    const [roomNumber, setRoomNumber] = useState('');
    const [taskPriority, setTaskPriority] = useState('High');
    const [instructions, setInstructions] = useState('');
    const [roomList, setRoomList] = useState([]);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        axios.get("http://localhost:3000/rooms/getrooms")
            .then((res) => {
                const rooms = res.data.data;
                setRoomList(rooms);
                if (rooms.length > 0) setRoomNumber(rooms[0].roomNumber);
            })
            .catch((e) => console.log("Fetch error rooms:", e));
    }, []);

    const submitReport = async (e) => {
        e.preventDefault();
        setLoading(true);

        const staffName = localStorage.getItem("name") || "Staff Member";

        const data = {
            taskTitle: `Maintenance: ${taskTitle}`,
            taskAssign: "Unassigned (Admin Review)",
            taskPriority,
            taskTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            instructions: `Reported by ${staffName}: ${instructions}`,
            roomNumber,
            taskStatus: 'Pending'
        };

        try {
            const response = await axios.post("http://localhost:3000/tasks/add-tasks", data);

            // Also update room status to 'Maintenance'
            const room = roomList.find(r => r.roomNumber === roomNumber);
            if (room) {
                await axios.put(`http://localhost:3000/rooms/updaterooms/${room._id}`, { roomStatus: 'Maintenance' });
            }

            if (response.status === 200 || response.status === 201) {
                toast.success('Maintenance Protocol Manifested');
                setTimeout(() => navigate('/staff/rooms'), 1500);
            }
        } catch (e) {
            toast.error("Failed to transmit maintenance protocol");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-4 md:p-8 space-y-10 max-w-5xl mx-auto">
            <ToastContainer position="top-right" transition={Bounce} autoClose={2000} />

            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-gray-100 pb-10">
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-rose-500 text-[10px] font-black uppercase tracking-[0.4em]">
                        <AlertTriangle size={14} /> Maintenance Department
                    </div>
                    <h1 className="text-4xl font-serif font-bold text-[#0B1C2D]">Issue Reporting</h1>
                    <p className="text-slate-500 max-w-md">Report operational or aesthetic irregularities within the sanctuary for immediate administrative review.</p>
                </div>
            </header>

            <Card className="rounded-[2.5rem] border-none shadow-2xl overflow-hidden bg-white">
                <CardBody className="p-0">
                    <div className="grid grid-cols-1 lg:grid-cols-5 min-h-[600px]">
                        <div className="lg:col-span-2 bg-rose-500 p-12 text-white flex flex-col justify-between relative overflow-hidden">
                            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                            <div className="relative z-10 space-y-8">
                                <div className="p-4 bg-white/10 rounded-3xl w-fit">
                                    <Wrench className="w-8 h-8 text-white" />
                                </div>
                                <div>
                                    <h3 className="text-3xl font-serif font-bold mb-4">Urgent Reporting</h3>
                                    <p className="text-white/80 text-sm leading-relaxed font-medium">Your vigilance ensures the sanctuary remains in an impecable state of luxury.</p>
                                </div>
                                <div className="space-y-6 pt-10">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center border border-white/30"><Target size={20} /></div>
                                        <span className="text-[10px] font-black uppercase tracking-widest">Rapid Identification</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center border border-white/30"><CheckCircle size={20} /></div>
                                        <span className="text-[10px] font-black uppercase tracking-widest">Administrative Resolution</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-3 p-12 bg-white">
                            <form className="space-y-8" onSubmit={submitReport}>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] pl-1">Issue Nature</label>
                                    <input type="text" required value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} placeholder="e.g. HVAC Irregularity or Lighting Fault" className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none font-bold text-[#0B1C2D]" />
                                </div>

                                <div className="grid grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] pl-1">Target Unit</label>
                                        <select
                                            value={roomNumber}
                                            onChange={(e) => setRoomNumber(e.target.value)}
                                            className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none cursor-pointer font-bold text-[#0B1C2D]"
                                        >
                                            {roomList.map((room) => (
                                                <option key={room._id} value={room.roomNumber}>Unit {room.roomNumber} ({room.roomType})</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] pl-1">Urgency Level</label>
                                        <select value={taskPriority} onChange={(e) => setTaskPriority(e.target.value)} className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none cursor-pointer font-bold text-[#0B1C2D]">
                                            <option value="High">Emergency / Vital</option>
                                            <option value="Normal">Routine Maintenance</option>
                                            <option value="Low">Minor Aesthetic Issue</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] pl-1">Observation Details</label>
                                    <textarea rows="4" value={instructions} onChange={(e) => setInstructions(e.target.value)} placeholder="Provide specific details regarding the observation..." className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none resize-none font-medium text-sm text-gray-600"></textarea>
                                </div>

                                <Button type="submit" disabled={loading} className="w-full py-6 rounded-2xl bg-rose-500 text-white hover:bg-rose-600 text-[11px] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-3 active:scale-95 transition-all shadow-xl shadow-rose-500/20">
                                    {loading ? 'Transmitting Protocol...' : <><Send className="w-5 h-5 mb-1" /> Transmit Maintenance Report</>}
                                </Button>
                            </form>
                        </div>
                    </div>
                </CardBody>
            </Card>
        </div>
    );
};

export default StaffIssueReport;

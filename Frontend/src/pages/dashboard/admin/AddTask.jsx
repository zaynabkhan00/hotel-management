import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, Clock, Target, Send } from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import axios from 'axios';
import { Bounce, toast, ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const AddTask = () => {
    const [taskTitle, settasktitle] = useState('');
    const [taskAssign, settaskassign] = useState('');
    const [taskPriority, settaskpriority] = useState('');
    const [taskTime, settasktime] = useState('');
    const [instructions, setinstruction] = useState('');

    const [roomNumber, setRoomNumber] = useState('');
    const [roomList, setRoomList] = useState([]);
    const [staffList, setStaffList] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {
        // Fetch Rooms
        axios.get("http://localhost:3000/rooms/getrooms")
            .then((res) => {
                const rooms = res.data.data;
                setRoomList(rooms);
                if (rooms.length > 0) setRoomNumber(rooms[0].roomNumber);
            })
            .catch((e) => console.log("Fetch error rooms:", e));

        // Fetch Staff
        axios.get("http://localhost:3000/users/getstaff")
            .then((res) => {
                const staff = res.data.data;
                setStaffList(staff);
                if (staff.length > 0) settaskassign(staff[0].name);
            })
            .catch((e) => console.log("Fetch error staff:", e));
    }, []);

    const handlertasks = async (val) => {
        val.preventDefault();

        // Parse assignment choice
        let finalAssign = taskAssign;
        let finalDepartment = 'Receptionist'; // Default

        if (taskAssign.startsWith('Unassigned-')) {
            const parts = taskAssign.split('-');
            finalAssign = "Unassigned";
            finalDepartment = parts[1];
        } else {
            // Find staff role for department
            const staff = staffList.find(s => s.name === taskAssign);
            if (staff) finalDepartment = staff.role;
        }

        const data = {
            taskTitle,
            taskAssign: finalAssign,
            department: finalDepartment,
            taskPriority,
            taskTime,
            instructions,
            roomNumber,
            taskStatus: 'Pending'
        };

        const apidata = "http://localhost:3000/tasks/add-tasks";

        try {
            const response = await axios.post(apidata, data);
            if (response.status === 200 || response.status === 201) {
                toast.success('Operational Protocol Synchronized');
                setTimeout(() => navigate('/admin/calendar'), 1000); // Redirect to timeline or home
            }
        } catch (e) {
            toast.error("Protocol failure: Failed to sync task");
        }
    };

    return (
        <div className="p-4 md:p-8 space-y-10 max-w-5xl mx-auto">
            <ToastContainer position="top-right" transition={Bounce} autoClose={2000} />

            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-gray-100 pb-10">
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[#C9A24D] text-[10px] font-black uppercase tracking-[0.4em]">
                        <ClipboardList size={14} /> Operations Command
                    </div>
                    <h1 className="text-4xl font-serif font-bold text-[#0B1C2D]">Task Orchestration</h1>
                    <p className="text-slate-500 max-w-md">Orchestrate specific maintenance and housekeeping protocols across sanctuary units.</p>
                </div>
            </header>

            <Card className="rounded-[2.5rem] border-none shadow-2xl overflow-hidden bg-white">
                <CardBody className="p-0">
                    <div className="grid grid-cols-1 lg:grid-cols-5 min-h-[600px]">
                        <div className="lg:col-span-2 bg-[#0B1C2D] p-12 text-white flex flex-col justify-between relative overflow-hidden">
                            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-[#C9A24D]/5 rounded-full blur-3xl"></div>
                            <div className="relative z-10 space-y-8">
                                <div className="p-4 bg-[#C9A24D]/10 rounded-3xl w-fit">
                                    <Target className="w-8 h-8 text-[#C9A24D]" />
                                </div>
                                <div>
                                    <h3 className="text-3xl font-serif font-bold mb-4 text-white">Precision Protocols</h3>
                                    <p className="text-white/40 text-sm leading-relaxed font-medium">Define high-precision instructions to maintain the sanctuary's operational excellence.</p>
                                </div>
                                <div className="space-y-6 pt-10">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10"><CheckCircle className="w-5 h-5 text-[#C9A24D]" /></div>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Verified Execution</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10"><Clock className="w-5 h-5 text-[#C9A24D]" /></div>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Synchronized Timing</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-3 p-12 bg-white">
                            <form className="space-y-8" onSubmit={handlertasks}>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] pl-1">Protocol Title</label>
                                    <input type="text" required value={taskTitle} onChange={(e) => settasktitle(e.target.value)} placeholder="e.g. Deep Cleansing of Emerald Suite" className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#C9A24D]/20 focus:border-[#C9A24D] outline-none font-bold text-[#0B1C2D]" />
                                </div>

                                <div className="grid grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] pl-1">Assigned Personnel / Department</label>
                                        <select
                                            value={taskAssign}
                                            onChange={(e) => {
                                                settaskassign(e.target.value);
                                            }}
                                            className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#C9A24D]/20 focus:border-[#C9A24D] outline-none cursor-pointer font-bold text-[#0B1C2D]"
                                        >
                                            <option value="">Select Assignee</option>
                                            <optgroup label="General Departments (Unassigned Pool)">
                                                <option value="Unassigned-Housekeeping">Housekeeping Pool</option>
                                                <option value="Unassigned-Maintenance">Maintenance Pool</option>
                                                <option value="Unassigned-Concierge">Concierge Pool</option>
                                                <option value="Unassigned-Receptionist">Receptionist Pool</option>
                                                <option value="Unassigned-Kitchen">Kitchen Pool</option>
                                            </optgroup>
                                            <optgroup label="Specific Staff Members">
                                                {staffList.map(staff => (
                                                    <option key={staff._id} value={staff.name}>{staff.name} ({staff.role})</option>
                                                ))}
                                            </optgroup>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] pl-1">Priority Matrix</label>
                                        <select value={taskPriority} onChange={(e) => settaskpriority(e.target.value)} className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#C9A24D]/20 focus:border-[#C9A24D] outline-none cursor-pointer font-bold text-[#0B1C2D]">
                                            <option value="Normal">Normal</option>
                                            <option value="High">Emergency / High</option>
                                            <option value="Low">Maintenance / Low</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] pl-1">Target Window</label>
                                        <input type="time" required value={taskTime} onChange={(e) => settasktime(e.target.value)} className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#C9A24D]/20 focus:border-[#C9A24D] outline-none font-bold text-[#0B1C2D]" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] pl-1">Sanctuary Unit</label>
                                        <select
                                            value={roomNumber}
                                            onChange={(e) => setRoomNumber(e.target.value)}
                                            className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#C9A24D]/20 focus:border-[#C9A24D] outline-none cursor-pointer font-bold text-[#0B1C2D]"
                                        >
                                            {roomList.map((room) => (
                                                <option key={room._id} value={room.roomNumber}>Unit {room.roomNumber} ({room.roomType})</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] pl-1">Detailed Instructions</label>
                                    <textarea rows="4" value={instructions} onChange={(e) => setinstruction(e.target.value)} placeholder="Specific operational requirements..." className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#C9A24D]/20 focus:border-[#C9A24D] outline-none resize-none font-medium text-sm text-gray-600"></textarea>
                                </div>

                                <Button type="submit" className="w-full py-6 rounded-2xl bg-[#0B1C2D] text-[#C9A24D] hover:bg-[#C9A24D] hover:text-[#0B1C2D] text-[11px] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-3 active:scale-95 transition-all shadow-xl shadow-[#0B1C2D]/10">
                                    <Send className="w-5 h-5 mb-1" /> Orchestrate Operational Protocol
                                </Button>
                            </form>
                        </div>
                    </div>
                </CardBody>
            </Card>
        </div>
    );
};

export default AddTask;
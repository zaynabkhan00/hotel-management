import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bell, Coffee, Wrench, ShowerHead, CheckCircle2, PlayCircle, Loader2 } from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useSocket } from '../../../context/SocketProvider';

// Force refresh

const StaffRequests = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const socket = useSocket();
    const storedRole = sessionStorage.getItem('role');
    const storedName = sessionStorage.getItem('name');

    const fetchRequests = async () => {
        try {
            const res = await axios.get("http://localhost:3000/tasks/get-task");
            const allTasks = res.data.data;

            // Filter for (1) Guest Requests AND (2) My Department (or Unassigned dispatch for Receptionist)
            const filtered = allTasks.filter(t => {
                const isGuestRequest = t.taskTitle.startsWith("Guest Request");

                // Permission Logic
                if (storedRole === 'Receptionist' || storedRole === 'Admin') return isGuestRequest;

                // For other staff: Must be Unassigned (to pick up) OR Assigned to me
                const isMyDept = t.department === storedRole;
                const isAssignedToMe = t.taskAssign === storedName;
                const isUnassigned = t.taskAssign === "Unassigned";

                return isGuestRequest && ((isUnassigned && isMyDept) || isAssignedToMe);
            });

            // Parse title for clean display
            const parsed = filtered.map(t => ({
                ...t,
                cleanType: t.taskTitle.replace('Guest Request: ', ''),
                isNew: t.taskAssign === "Unassigned"
            }));

            setRequests(parsed);
        } catch (e) {
            console.error("Failed to load requests");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
        if (socket) {
            socket.on('task-updated', fetchRequests);
            return () => socket.off('task-updated');
        }
    }, [socket]);

    const handleAction = async (task) => {
        try {
            if (task.taskAssign === "Unassigned") {
                // Accept Task
                await axios.put(`http://localhost:3000/tasks/accept-task/${task._id}`, { staffName: storedName });
                toast.success("Request accepted!");
            } else {
                // Advance Status
                let newStatus = 'Pending';
                if (task.taskStatus === 'Pending') newStatus = 'In Progress';
                else if (task.taskStatus === 'In Progress') newStatus = 'Completed';

                await axios.put(`http://localhost:3000/tasks/updatetask/${task._id}`, { taskStatus: newStatus });
                toast.success(`Marked as ${newStatus}`);
            }
        } catch (e) {
            toast.error("Action failed");
        }
    };

    const getStatusStyle = (status, assignee) => {
        if (assignee === "Unassigned") return 'bg-red-50 text-red-600 border-red-100';
        switch (status) {
            case 'Pending': return 'bg-amber-50 text-amber-600 border-amber-100';
            case 'In Progress': return 'bg-blue-50 text-blue-600 border-blue-100';
            case 'Completed': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
            default: return 'bg-gray-50 text-gray-500 border-gray-100';
        }
    };

    const getIcon = (type = "") => {
        if (type.includes("Food") || type.includes("Dining")) return Coffee;
        if (type.includes("Maintenance") || type.includes("Repair")) return Wrench;
        if (type.includes("Towel") || type.includes("Housekeeping")) return ShowerHead;
        return Bell;
    };

    if (loading) return <div className="p-10 flex justify-center"><Loader2 className="animate-spin text-[#C9A24D]" /></div>;

    return (
        <div className="p-4 space-y-10 max-w-6xl mx-auto">
            <header className="flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-left">
                    <h1 className="text-3xl font-bold text-[#0B1C2D]">Active Guest Requests</h1>
                    <p className="text-gray-500 text-sm">Real-time alerts for guest assistance.</p>
                </div>
                <div className="flex items-center gap-2 bg-emerald-50 text-emerald-600 px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest border border-emerald-100">
                    <Loader2 className="w-3 h-3 animate-spin" /> Live Updates
                </div>
            </header>

            <Card className="rounded-xl border border-gray-100 shadow-sm bg-white overflow-hidden">
                <CardBody className="p-0">
                    <div className="overflow-x-auto text-left">
                        <table className="w-full text-sm">
                            <thead className="bg-[#0B1C2D] text-white">
                                <tr>
                                    <th className="px-6 py-4 font-bold text-[10px] uppercase tracking-wider">Request</th>
                                    <th className="px-6 py-4 font-bold text-[10px] uppercase tracking-wider text-center">Room</th>
                                    <th className="px-6 py-4 font-bold text-[10px] uppercase tracking-wider">Time</th>
                                    <th className="px-6 py-4 font-bold text-[10px] uppercase tracking-wider text-center">Status</th>
                                    <th className="px-6 py-4 font-bold text-[10px] uppercase tracking-wider text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {requests.length > 0 ? (
                                    requests.map((req) => {
                                        const Icon = getIcon(req.cleanType);
                                        return (
                                            <tr key={req._id} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-5">
                                                    <div className="flex items-center gap-4">
                                                        <div className={`p-2.5 rounded-lg ${req.taskAssign === "Unassigned" ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-400'}`}>
                                                            <Icon size={18} />
                                                        </div>
                                                        <div>
                                                            <p className="font-bold text-[#0B1C2D]">{req.cleanType}</p>
                                                            <p className="text-xs text-gray-400">{req.instructions}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-5 text-center">
                                                    <span className="bg-gray-50 text-[#0B1C2D] px-3 py-1 rounded-lg font-bold border border-gray-200">
                                                        {req.roomNumber}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-5 text-gray-400 font-semibold text-xs">
                                                    {req.taskTime}
                                                </td>
                                                <td className="px-6 py-5 text-center">
                                                    <span className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest border ${getStatusStyle(req.taskStatus, req.taskAssign)}`}>
                                                        {req.taskAssign === "Unassigned" ? "NEW REQUEST" : req.taskStatus}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-5 text-right">
                                                    {req.taskStatus !== 'Completed' && (
                                                        <div className="flex items-center justify-end gap-2">
                                                            {req.taskAssign === "Unassigned" ? (
                                                                <button
                                                                    onClick={() => handleAction(req)}
                                                                    className="px-3 py-2 rounded-lg text-white text-xs font-bold shadow-md transition-transform active:scale-95 flex items-center gap-2 bg-red-500 hover:bg-red-600"
                                                                >
                                                                    <PlayCircle size={14} /> Accept
                                                                </button>
                                                            ) : (
                                                                <select
                                                                    value={req.taskStatus}
                                                                    onChange={(e) => {
                                                                        const newStatus = e.target.value;
                                                                        axios.put(`http://localhost:3000/tasks/updatetask/${req._id}`, { taskStatus: newStatus })
                                                                            .then(() => toast.success(`Marked as ${newStatus}`))
                                                                            .catch(() => toast.error("Action failed"));
                                                                    }}
                                                                    className="px-3 py-2 rounded-lg bg-gray-50 border border-gray-200 text-xs font-bold text-[#0B1C2D] outline-none focus:border-[#C9A24D] cursor-pointer"
                                                                >
                                                                    <option value="Pending">Pending</option>
                                                                    <option value="In Progress">In Progress</option>
                                                                    <option value="Completed">Completed</option>
                                                                </select>
                                                            )}
                                                        </div>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="p-10 text-center text-gray-400">No active guest requests.</td>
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

export default StaffRequests;

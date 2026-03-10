import React, { useEffect, useState } from 'react';
import Card, { CardBody } from '../../../components/ui/Card';
import axios from 'axios';
import { toast, ToastContainer, Bounce } from 'react-toastify';
import { ClipboardList, User, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const AdminTaskBoard = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('All');

    const fetchTasks = async () => {
        try {
            const res = await axios.get("http://localhost:3000/tasks/get-task");
            setTasks(res.data.data);
        } catch (e) {
            console.error("Failed to fetch tasks");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
        // Socket listener could be added here for real-time updates
    }, []);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Pending': return 'bg-gray-100 text-gray-500 border-gray-200';
            case 'In Progress': return 'bg-amber-50 text-amber-600 border-amber-200';
            case 'Completed': return 'bg-emerald-50 text-emerald-600 border-emerald-200';
            default: return 'bg-gray-50 text-gray-500';
        }
    };

    const groupedTasks = {
        Unassigned: tasks.filter(t => t.taskAssign === 'Unassigned'),
        Assigned: tasks.filter(t => t.taskAssign !== 'Unassigned' && t.taskStatus !== 'Completed'),
        Completed: tasks.filter(t => t.taskStatus === 'Completed')
    };

    if (loading) return <div className="p-10 text-center">Loading Operations Board...</div>;

    return (
        <div className="p-8 space-y-8 max-w-7xl mx-auto">
            <ToastContainer position="top-right" transition={Bounce} />

            <header className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-[#0B1C2D]">Operations Master Board</h1>
                    <p className="text-gray-500 text-sm">Real-time oversight of all hotel tasks and staff activity.</p>
                </div>
                <div className="flex gap-2">
                    <div className="px-4 py-2 bg-red-50 text-red-600 rounded-lg font-bold border border-red-100">
                        {groupedTasks.Unassigned.length} Unassigned
                    </div>
                    <div className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg font-bold border border-blue-100">
                        {groupedTasks.Assigned.length} Active
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)] overflow-hidden">
                {/* Unassigned Column */}
                <div className="bg-gray-50 rounded-2xl p-4 flex flex-col gap-4 border border-gray-200">
                    <h2 className="font-bold text-[#0B1C2D] flex items-center gap-2">
                        <AlertCircle size={18} className="text-red-500" /> Unassigned Queue
                    </h2>
                    <div className="overflow-y-auto space-y-3 pr-2">
                        {groupedTasks.Unassigned.map(task => (
                            <Card key={task._id} className="bg-white border-l-4 border-l-red-400 shadow-sm">
                                <CardBody className="p-4 space-y-2">
                                    <div className="flex justify-between items-start">
                                        <span className="text-[10px] font-bold uppercase tracking-widest bg-gray-100 px-2 py-1 rounded">{task.department}</span>
                                        <span className="text-xs font-mono text-gray-400">{task.taskTime}</span>
                                    </div>
                                    <h3 className="font-bold text-sm text-[#0B1C2D]">{task.taskTitle}</h3>
                                    <p className="text-xs text-gray-500">Room: {task.roomNumber}</p>
                                </CardBody>
                            </Card>
                        ))}
                        {groupedTasks.Unassigned.length === 0 && <p className="text-center text-gray-400 text-xs py-10">No pending tasks</p>}
                    </div>
                </div>

                {/* Assigned / In Progress Column */}
                <div className="bg-blue-50/50 rounded-2xl p-4 flex flex-col gap-4 border border-blue-100">
                    <h2 className="font-bold text-[#0B1C2D] flex items-center gap-2">
                        <Clock size={18} className="text-blue-500" /> In Progress / Assigned
                    </h2>
                    <div className="overflow-y-auto space-y-3 pr-2">
                        {groupedTasks.Assigned.map(task => (
                            <Card key={task._id} className="bg-white border-l-4 border-l-blue-400 shadow-sm">
                                <CardBody className="p-4 space-y-2">
                                    <div className="flex justify-between items-start">
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full bg-[#0B1C2D] text-[#C9A24D] flex items-center justify-center text-xs font-bold">
                                                {task.taskAssign.charAt(0)}
                                            </div>
                                            <span className="text-xs font-bold text-[#0B1C2D]">{task.taskAssign}</span>
                                        </div>
                                        <span className={`text-[10px] px-2 py-0.5 rounded border ${getStatusColor(task.taskStatus)}`}>{task.taskStatus}</span>
                                    </div>
                                    <h3 className="font-bold text-sm text-[#0B1C2D]">{task.taskTitle}</h3>
                                    <p className="text-xs text-gray-500">Room: {task.roomNumber} • {task.department}</p>
                                </CardBody>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Completed Column */}
                <div className="bg-emerald-50/50 rounded-2xl p-4 flex flex-col gap-4 border border-emerald-100">
                    <h2 className="font-bold text-[#0B1C2D] flex items-center gap-2">
                        <CheckCircle size={18} className="text-emerald-500" /> Recently Completed
                    </h2>
                    <div className="overflow-y-auto space-y-3 pr-2">
                        {groupedTasks.Completed.map(task => (
                            <Card key={task._id} className="bg-white border-l-4 border-l-emerald-400 shadow-sm opacity-75">
                                <CardBody className="p-4 space-y-2">
                                    <div className="flex justify-between items-start">
                                        <span className="text-xs text-gray-400 line-through">{task.taskAssign}</span>
                                        <span className="text-[10px] font-bold text-emerald-600">DONE</span>
                                    </div>
                                    <h3 className="font-bold text-sm text-gray-600 line-through">{task.taskTitle}</h3>
                                </CardBody>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminTaskBoard;

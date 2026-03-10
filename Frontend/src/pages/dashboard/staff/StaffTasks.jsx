import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Circle, Clock, ClipboardList, Target } from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import axios from 'axios';
import { toast } from 'react-toastify';

import { useSocket } from '../../../context/SocketProvider';

const StaffTasks = () => {
    const [myTasks, setMyTasks] = useState([]);
    const [availableTasks, setAvailableTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [userName, setUserName] = useState('');
    const [userRole, setUserRole] = useState('');
    const socket = useSocket();

    const fetchTasks = async () => {
        const storedName = localStorage.getItem("name") || sessionStorage.getItem('name');
        const storedRole = localStorage.getItem("role") || sessionStorage.getItem('role');
        setUserName(storedName);
        setUserRole(storedRole);

        try {
            const response = await axios.get("http://localhost:3000/tasks/get-task");
            const allTasks = response.data.data;

            // Filter My Tasks
            const mine = allTasks.filter(t => t.taskAssign === storedName);
            setMyTasks(mine);

            // Filter Available Tasks
            // Receptionists see ALL unassigned tasks (Dispatch mode)
            // Other staff see only their department's tasks
            const available = allTasks.filter(t => {
                const isUnassigned = t.taskAssign === "Unassigned";

                if (storedRole === 'Receptionist' || storedRole === 'Admin') return isUnassigned;

                const isMatchingDept = (t.department === storedRole || t.department === "General" || !t.department);
                return isUnassigned && isMatchingDept;
            });

            setAvailableTasks(available);

        } catch (e) {
            console.error('Error fetching tasks:', e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();

        if (socket) {
            socket.on('task-updated', () => {
                fetchTasks();
                toast.info("Task board updated");
            });

            return () => {
                socket.off('task-updated');
            };
        }
    }, [socket]);

    const advanceStatus = async (task) => {
        let newStatus = 'Pending';
        if (task.taskStatus === 'Pending') newStatus = 'In Progress';
        else if (task.taskStatus === 'In Progress') newStatus = 'Completed';
        else if (task.taskStatus === 'Completed') newStatus = 'Pending';

        try {
            // Optimistic update
            setMyTasks(prev => prev.map(t => t._id === task._id ? { ...t, taskStatus: newStatus } : t));

            await axios.put(`http://localhost:3000/tasks/updatetask/${task._id}`, {
                taskStatus: newStatus
            });
            toast.success(`Task marked as ${newStatus}`);
        } catch (e) {
            toast.error("Failed to update status");
            fetchTasks(); // Revert on failure
        }
    };

    const acceptTask = async (task) => {
        try {
            await axios.put(`http://localhost:3000/tasks/accept-task/${task._id}`, {
                staffName: userName
            });
            toast.success("Task accepted! It's now in your list.");
            // updates will come via socket
        } catch (e) {
            toast.error(e.response?.data?.message || "Failed to accept task");
        }
    };

    const stats = {
        pending: myTasks.filter(t => t.taskStatus === "Pending").length,
        active: myTasks.filter(t => t.taskStatus === "In Progress").length,
        completed: myTasks.filter(t => t.taskStatus === "Completed").length
    };

    if (loading) return (
        <div className="p-20 text-center space-y-4">
            <div className="w-10 h-10 border-2 border-[#0B1C2D] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Loading Tasks...</p>
        </div>
    );

    return (
        <div className="p-4 space-y-10 max-w-6xl mx-auto">
            <header className="flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-left">
                    <h1 className="text-3xl font-bold text-[#0B1C2D]">My Tasks</h1>
                    <p className="text-gray-500 text-sm">Manage your assigned duties for today.</p>
                </div>
                <div className="flex gap-4">
                    <div className="px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-lg text-center min-w-[80px]">
                        <p className="text-xl font-bold text-indigo-600">{stats.pending}</p>
                        <p className="text-[8px] font-bold text-indigo-400 uppercase tracking-widest">Pending</p>
                    </div>
                    <div className="px-4 py-2 bg-amber-50 border border-amber-100 rounded-lg text-center min-w-[80px]">
                        <p className="text-xl font-bold text-amber-600">{stats.active}</p>
                        <p className="text-[8px] font-bold text-amber-400 uppercase tracking-widest">Active</p>
                    </div>
                    <div className="px-4 py-2 bg-emerald-50 border border-emerald-100 rounded-lg text-center min-w-[80px]">
                        <p className="text-xl font-bold text-emerald-600">{stats.completed}</p>
                        <p className="text-[8px] font-bold text-emerald-400 uppercase tracking-widest">Done</p>
                    </div>
                </div>
            </header>

            {/* Available Tasks Section */}
            {availableTasks.length > 0 && (
                <div className="space-y-4">
                    <h2 className="text-xl font-bold text-[#0B1C2D] flex items-center gap-2">
                        <Target className="text-[#C9A24D]" size={20} /> Available Tasks ({availableTasks.length})
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {availableTasks.map((task) => (
                            <Card key={task._id} className="rounded-xl border border-dashed border-[#C9A24D] bg-[#C9A24D]/5 hover:bg-[#C9A24D]/10 transition-all">
                                <CardBody className="p-5 flex flex-col justify-between h-full gap-4 text-left">
                                    <div>
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="px-2 py-1 bg-white rounded text-[10px] font-bold text-[#C9A24D] uppercase tracking-widest border border-[#C9A24D]/20">
                                                {task.department}
                                            </span>
                                            <span className="text-[10px] font-bold text-gray-400">{task.taskTime}</span>
                                        </div>
                                        <h3 className="font-bold text-[#0B1C2D] mb-1">{task.taskTitle}</h3>
                                        <p className="text-xs text-gray-500 line-clamp-2">{task.instructions}</p>
                                    </div>
                                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#C9A24D]/10">
                                        <span className="text-xs font-bold text-[#0B1C2D]">Room {task.roomNumber}</span>
                                        <button
                                            onClick={() => acceptTask(task)}
                                            className="px-3 py-1.5 bg-[#0B1C2D] text-white text-xs font-bold rounded-lg hover:bg-[#152e4a] transition-colors"
                                        >
                                            Accept Task
                                        </button>
                                    </div>
                                </CardBody>
                            </Card>
                        ))}
                    </div>
                </div>
            )}

            {/* My Tasks Section */}
            <div className="space-y-4">
                <h2 className="text-xl font-bold text-[#0B1C2D] flex items-center gap-2">
                    <ClipboardList className="text-[#0B1C2D]" size={20} /> My Assignments
                </h2>
                {myTasks.length > 0 ? (
                    myTasks.map((task) => (
                        <Card key={task._id} className="rounded-xl border border-gray-100 shadow-sm bg-white overflow-hidden hover:border-[#C9A24D]/30 transition-all">
                            <CardBody className="p-6 flex flex-col md:flex-row items-center gap-6 text-left">
                                <button
                                    onClick={() => advanceStatus(task)}
                                    className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${task.taskStatus === 'Completed' ? 'bg-emerald-500 text-white' :
                                        task.taskStatus === 'In Progress' ? 'bg-amber-500 text-white' :
                                            'bg-gray-100 text-gray-300 border border-gray-200 hover:border-[#C9A24D] hover:text-[#C9A24D]'
                                        }`}
                                >
                                    {task.taskStatus === 'Completed' ? <CheckCircle size={24} /> :
                                        task.taskStatus === 'In Progress' ? <Clock size={24} /> :
                                            <Circle size={24} />}
                                </button>

                                <div className="flex-1 space-y-2">
                                    <div className="flex items-center gap-3">
                                        <h3 className="text-lg font-bold text-[#0B1C2D]">{task.taskTitle}</h3>
                                        <span className={`px-3 py-0.5 rounded-full text-[8px] font-bold uppercase border tracking-widest 
                                            ${task.taskPriority === 'High' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-green-50 text-green-600 border-green-100'}`}>
                                            {task.taskPriority} Priority
                                        </span>
                                    </div>

                                    <div className="flex flex-wrap gap-4 text-xs font-semibold text-gray-500">
                                        <div className="flex items-center gap-1.5">
                                            <span className="text-gray-400">Room:</span>
                                            <span className="text-[#0B1C2D]">{task.roomNumber}</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <span className="text-gray-400">Time:</span>
                                            <span className="text-[#0B1C2D]">{task.taskTime}</span>
                                        </div>
                                    </div>

                                    {task.instructions && (
                                        <div className="mt-2 p-3 bg-gray-50 rounded-lg text-xs text-gray-600 italic border border-gray-100">
                                            "{task.instructions}"
                                        </div>
                                    )}
                                </div>
                                <div className="text-right hidden md:block">
                                    <p className="text-[10px] text-gray-400 font-bold uppercase">Status</p>
                                    <p className={`text-xs font-bold ${task.taskStatus === 'Completed' ? 'text-emerald-600' : task.taskStatus === 'In Progress' ? 'text-amber-600' : 'text-indigo-600'}`}>
                                        {task.taskStatus}
                                    </p>
                                </div>
                            </CardBody>
                        </Card>
                    ))
                ) : (
                    <div className="py-20 text-center border-2 border-dashed border-gray-100 rounded-xl">
                        <ClipboardList className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                        <p className="text-gray-400 font-medium">No tasks assigned to you today.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StaffTasks;
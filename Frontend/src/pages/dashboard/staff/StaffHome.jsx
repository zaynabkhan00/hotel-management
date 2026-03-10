import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, Bell, BedDouble, CheckCircle, Clock, Users, DollarSign, Key, Sparkles } from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import axios from 'axios';

const StaffHome = () => {
    const [gettask, setgettask] = useState([]);
    const [loading, setLoading] = useState(true);
    const [rooms, setRooms] = useState([]);
    const firstName = sessionStorage.getItem('name')?.split(' ')[0] || 'Team';
    const userRole = sessionStorage.getItem('role') || 'Staff';

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const response = await axios.get("http://localhost:3000/tasks/get-task");
                setgettask(response.data.data);
            } catch (e) {
                console.error('Error fetching tasks: ' + e);
            } finally {
                setLoading(false);
            }
        };

        const fetchRooms = async () => {
            try {
                const response = await axios.get("http://localhost:3000/rooms/getrooms");
                setRooms(response.data.data);
            } catch (e) {
                console.error('Error fetching rooms: ' + e);
            }
        };

        fetchTasks();
        fetchRooms();
    }, []);

    const stats = {
        pending: gettask.filter(t => t.taskStatus === "Pending").length,
        completed: gettask.filter(t => t.taskStatus === "Completed").length,
        urgent: gettask.filter(t => t.taskPriority === "High" && t.taskStatus !== "Completed").length
    };

    const roomStats = {
        available: rooms.filter(r => r.roomStatus === 'Available').length,
        occupied: rooms.filter(r => r.roomStatus === 'Occupied').length,
        needsCleaning: rooms.filter(r => r.roomStatus === 'Needs Cleaning').length,
        maintenance: rooms.filter(r => r.roomStatus === 'Maintenance').length
    };

    // Role-specific stats cards
    const getRoleSpecificStats = () => {
        switch (userRole) {
            case 'Receptionist':
                return [
                    { label: 'Available Rooms', value: roomStats.available, icon: BedDouble, color: 'emerald' },
                    { label: 'Occupied Rooms', value: roomStats.occupied, icon: Users, color: 'blue' },
                    { label: 'Check-ins Today', value: 5, icon: Key, color: 'purple' }
                ];
            case 'Housekeeping':
                return [
                    { label: 'Rooms to Clean', value: roomStats.needsCleaning, icon: Sparkles, color: 'orange' },
                    { label: 'Cleaned Today', value: stats.completed, icon: CheckCircle, color: 'emerald' },
                    { label: 'Urgent Tasks', value: stats.urgent, icon: Bell, color: 'red' }
                ];
            case 'Concierge':
                return [
                    { label: 'Guest Requests', value: 8, icon: Bell, color: 'blue' },
                    { label: 'Pending Tasks', value: stats.pending, icon: ClipboardList, color: 'indigo' },
                    { label: 'Completed', value: stats.completed, icon: CheckCircle, color: 'emerald' }
                ];
            default:
                return [
                    { label: 'Pending Tasks', value: stats.pending, icon: ClipboardList, color: 'indigo' },
                    { label: 'Completed', value: stats.completed, icon: CheckCircle, color: 'emerald' },
                    { label: 'Urgent Alerts', value: stats.urgent, icon: Bell, color: 'red' }
                ];
        }
    };

    const roleStats = getRoleSpecificStats();

    if (loading) return <div className="p-10 text-center text-gray-400">Loading your dashboard...</div>;

    return (
        <div className="p-4 space-y-10 max-w-6xl mx-auto">
            <header className="text-left">
                <h1 className="text-3xl font-bold text-[#0B1C2D]">Welcome back, {firstName}!</h1>
                <p className="text-gray-500 text-sm">
                    {userRole === 'Receptionist' && 'Manage check-ins, bookings, and guest services'}
                    {userRole === 'Housekeeping' && 'Keep our rooms spotless and guests happy'}
                    {userRole === 'Concierge' && 'Deliver exceptional guest experiences'}
                    {!['Receptionist', 'Housekeeping', 'Concierge'].includes(userRole) && 'Here is an overview of your assignments today.'}
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {roleStats.map((stat, index) => (
                    <Card key={index} className="bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <CardBody className="p-6 flex items-center gap-4">
                            <div className={`w-12 h-12 bg-${stat.color}-50 text-${stat.color}-600 rounded-xl flex items-center justify-center`}>
                                <stat.icon size={24} />
                            </div>
                            <div className="text-left">
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">{stat.label}</p>
                                <h3 className="text-2xl font-bold text-[#0B1C2D]">{stat.value}</h3>
                            </div>
                        </CardBody>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-left">
                <div className="space-y-4">
                    <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">
                        {userRole === 'Receptionist' && 'Today\'s Check-ins'}
                        {userRole === 'Housekeeping' && 'Cleaning Schedule'}
                        {userRole === 'Concierge' && 'Guest Requests'}
                        {!['Receptionist', 'Housekeeping', 'Concierge'].includes(userRole) && 'Upcoming Schedule'}
                    </h2>
                    <Card className="rounded-xl border border-gray-100 shadow-sm bg-white overflow-hidden">
                        <CardBody className="p-0">
                            <div className="divide-y divide-gray-50">
                                {gettask.slice(0, 5).map(task => (
                                    <div key={task._id} className="p-4 flex justify-between items-center hover:bg-gray-50 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-1.5 h-1.5 rounded-full ${task.taskPriority === 'High' ? 'bg-red-500' : 'bg-green-500'}`} />
                                            <div>
                                                <p className="font-bold text-[#0B1C2D] text-sm">{task.taskTitle}</p>
                                                <p className="text-[10px] text-gray-400 font-semibold uppercase">Room {task.roomNumber} • {task.taskTime}</p>
                                            </div>
                                        </div>
                                        <span className={`text-[9px] font-bold px-3 py-1 rounded-full border ${task.taskStatus === 'Completed' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-gray-50 text-gray-500 border-gray-100'}`}>
                                            {task.taskStatus}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </CardBody>
                    </Card>
                </div>

                <div className="space-y-4">
                    <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Quick Links</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <Card className="p-6 text-center cursor-pointer hover:border-[#C9A24D] transition-colors bg-white">
                            <BedDouble className="w-8 h-8 text-[#C9A24D] mx-auto mb-2" />
                            <p className="text-xs font-bold text-[#0B1C2D] uppercase tracking-wider">Room Status</p>
                        </Card>
                        <Card
                            onClick={() => window.location.href = '/staff/attendance'}
                            className="p-6 text-center cursor-pointer hover:border-[#C9A24D] transition-colors bg-white"
                        >
                            <Clock className="w-8 h-8 text-[#C9A24D] mx-auto mb-2" />
                            <p className="text-xs font-bold text-[#0B1C2D] uppercase tracking-wider">My Shift</p>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StaffHome;

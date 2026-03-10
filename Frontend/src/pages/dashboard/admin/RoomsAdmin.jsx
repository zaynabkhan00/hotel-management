import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Edit, Trash2, Plus, Search, Filter, LayoutGrid, List } from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const RoomsAdmin = () => {
    const navigate = useNavigate();
    const [roomdata, setRoom] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [viewMode, setViewMode] = useState('table'); // 'table' or 'grid'

    const categories = ['All', 'Deluxe Room', 'Luxury Suite', 'Presidential Suite', 'Garden Villa', 'Standard Room'];

    useEffect(() => {
        fetchRooms();
    }, []);

    const fetchRooms = () => {
        setLoading(true);
        axios.get('http://localhost:3000/rooms/getrooms')
            .then((room) => {
                setRoom(room.data.data);
                setLoading(false);
            })
            .catch((e) => {
                console.log('Error fetching rooms:', e);
                setLoading(false);
            });
    };

    const getStatusStyles = (status) => {
        switch (status) {
            case 'Available':
            case 'Clean':
                return 'bg-green-100 text-green-700 border-green-200';
            case 'Occupied':
            case 'Booked':
                return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'Maintenance':
            case 'Needs Cleaning':
                return 'bg-red-100 text-red-700 border-red-200';
            default:
                return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    const handlerdelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this room?')) {
            try {
                await axios.delete(`http://localhost:3000/rooms/deleterooms/${id}`);
                setRoom(roomdata.filter((room) => room._id !== id));
            } catch (e) {
                console.log('Error deleting room:', e);
            }
        }
    };

    const filteredRooms = roomdata.filter(room => {
        const matchesSearch = room.roomNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
            room.roomType.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || room.roomType === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const analytics = {
        total: roomdata.length,
        available: roomdata.filter(r => r.roomStatus === 'Available' || r.roomStatus === 'Clean').length,
        occupied: roomdata.filter(r => r.roomStatus === 'Occupied' || r.roomStatus === 'Booked').length,
        maintenance: roomdata.filter(r => r.roomStatus === 'Maintenance' || r.roomStatus === 'Needs Cleaning').length,
    };

    const getImageUrl = (path) => {
        if (!path) return 'https://via.placeholder.com/400x300?text=No+Image';
        if (path.startsWith('http')) return path;
        return `http://localhost:3000${path}`;
    };

    return (
        <div className="p-4 space-y-8 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="text-left">
                    <h1 className="text-3xl font-bold text-[#0B1C2D]">Room Management</h1>
                    <p className="text-gray-500 text-sm">Organize and monitor your hotel's room inventory.</p>
                </div>
                <Button
                    onClick={() => navigate('/admin/add-rooms')}
                    className="flex items-center gap-2 bg-[#0B1C2D] text-white px-8 py-4 rounded-xl hover:bg-[#162a3d] transition-all font-bold shadow-lg active:scale-95"
                >
                    <Plus className="w-5 h-5" /> Add New Room
                </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Total Inventory', val: analytics.total, bg: 'bg-white', accent: 'border-gray-200', text: 'text-[#0B1C2D]' },
                    { label: 'Available Now', val: analytics.available, bg: 'bg-emerald-50', accent: 'border-emerald-100', text: 'text-emerald-700' },
                    { label: 'Booked / Occupied', val: analytics.occupied, bg: 'bg-indigo-50', accent: 'border-indigo-100', text: 'text-indigo-700' },
                    { label: 'Off-Line', val: analytics.maintenance, bg: 'bg-rose-50', accent: 'border-rose-100', text: 'text-rose-700' },
                ].map((stat, i) => (
                    <Card key={i} className={`border-2 ${stat.accent} shadow-sm ${stat.bg}`}>
                        <CardBody className="p-5 flex flex-col items-center">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-2">{stat.label}</p>
                            <h4 className={`text-3xl font-bold ${stat.text}`}>{stat.val}</h4>
                        </CardBody>
                    </Card>
                ))}
            </div>

            {/* Controls */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="flex flex-1 gap-4 w-full md:w-auto">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search by room # or category..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-xl outline-none focus:border-[#C9A24D] text-sm font-semibold shadow-sm"
                        />
                    </div>
                    <div className="relative">
                        <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="appearance-none pl-12 pr-10 py-3 bg-white border border-gray-100 rounded-xl outline-none focus:border-[#C9A24D] text-sm font-semibold shadow-sm cursor-pointer"
                        >
                            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>
                </div>
                <div className="flex gap-2 bg-gray-100 p-1 rounded-xl">
                    <button
                        onClick={() => setViewMode('table')}
                        className={`p-2.5 rounded-lg transition-all ${viewMode === 'table' ? 'bg-white shadow-sm text-[#0B1C2D]' : 'text-gray-400'}`}
                    >
                        <List size={18} />
                    </button>
                    <button
                        onClick={() => setViewMode('grid')}
                        className={`p-2.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white shadow-sm text-[#0B1C2D]' : 'text-gray-400'}`}
                    >
                        <LayoutGrid size={18} />
                    </button>
                </div>
            </div>

            {/* Room Display */}
            <AnimatePresence mode="wait">
                {viewMode === 'table' ? (
                    <motion.div
                        key="table"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                    >
                        <Card className="rounded-xl border border-gray-100 shadow-sm overflow-hidden bg-white">
                            <CardBody className="p-0">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead className="bg-[#0B1C2D] text-white">
                                            <tr>
                                                <th className="px-6 py-5 text-[10px] font-bold uppercase tracking-widest">Sanctuary</th>
                                                <th className="px-6 py-5 text-[10px] font-bold uppercase tracking-widest text-center">Category</th>
                                                <th className="px-6 py-5 text-[10px] font-bold uppercase tracking-widest">Rate / Night</th>
                                                <th className="px-6 py-5 text-[10px] font-bold uppercase tracking-widest">Current Status</th>
                                                <th className="px-6 py-5 text-[10px] font-bold uppercase tracking-widest text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-50">
                                            {loading ? (
                                                <tr><td colSpan="5" className="py-20 text-center text-gray-400 italic">Accessing inventory...</td></tr>
                                            ) : filteredRooms.length > 0 ? (
                                                filteredRooms.map((room) => (
                                                    <tr key={room._id} className="hover:bg-gray-50/50 transition-colors">
                                                        <td className="px-6 py-5">
                                                            <div className="flex items-center gap-4">
                                                                <div className="w-16 h-12 rounded-lg overflow-hidden border border-gray-100 shadow-sm">
                                                                    <img src={getImageUrl(room.roomImage)} alt={room.roomNumber} className="w-full h-full object-cover" />
                                                                </div>
                                                                <span className="font-black text-[#0B1C2D] text-lg">#{room.roomNumber}</span>
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-5 text-center">
                                                            <span className="bg-gray-100 text-[#0B1C2D] px-3 py-1 rounded-lg text-xs font-bold border border-gray-200 uppercase tracking-tighter">
                                                                {room.roomType}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-5 font-bold text-[#0B1C2D] text-lg">${room.roomPrice}</td>
                                                        <td className="px-6 py-5">
                                                            <span className={`px-4 py-1.5 text-[9px] font-black rounded-full border-2 uppercase tracking-widest ${getStatusStyles(room.roomStatus)}`}>
                                                                {room.roomStatus}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-5">
                                                            <div className="flex justify-end gap-3">
                                                                <Link to={`/admin/edit-rooms/${room._id}`} className="p-2.5 text-indigo-600 hover:bg-indigo-50 border border-transparent hover:border-indigo-100 rounded-xl transition-all shadow-sm">
                                                                    <Edit size={18} />
                                                                </Link>
                                                                <button onClick={() => handlerdelete(room._id)} className="p-2.5 text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-100 rounded-xl transition-all shadow-sm">
                                                                    <Trash2 size={18} />
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr><td colSpan="5" className="py-20 text-center text-gray-400 italic">No rooms matching your criteria.</td></tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </CardBody>
                        </Card>
                    </motion.div>
                ) : (
                    <motion.div
                        key="grid"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                    >
                        {filteredRooms.map((room) => (
                            <Card key={room._id} className="group overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 rounded-2xl">
                                <div className="relative aspect-[16/10] overflow-hidden">
                                    <img src={getImageUrl(room.roomImage)} alt={room.roomNumber} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    <div className="absolute top-4 left-4">
                                        <span className="bg-[#0B1C2D] text-white px-3 py-1 rounded-lg font-black text-sm shadow-lg">#{room.roomNumber}</span>
                                    </div>
                                    <div className="absolute top-4 right-4">
                                        <span className={`px-3 py-1 text-[8px] font-black rounded-full border-2 uppercase tracking-widest shadow-lg ${getStatusStyles(room.roomStatus)}`}>
                                            {room.roomStatus}
                                        </span>
                                    </div>
                                </div>
                                <CardBody className="p-5 space-y-4 text-left">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="text-[10px] font-bold text-[#C9A24D] uppercase tracking-widest">{room.roomType}</p>
                                            <h3 className="text-xl font-bold text-[#0B1C2D] flex items-baseline gap-1">
                                                ${room.roomPrice} <span className="text-xs font-medium text-gray-400">/ night</span>
                                            </h3>
                                        </div>
                                    </div>
                                    <div className="flex gap-2 pt-2">
                                        <Link to={`/admin/edit-rooms/${room._id}`} className="flex-1 py-2.5 bg-indigo-50 text-indigo-700 rounded-xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-indigo-100 transition-colors">
                                            <Edit size={14} /> Update
                                        </Link>
                                        <button onClick={() => handlerdelete(room._id)} className="p-2.5 bg-rose-50 text-rose-700 rounded-xl hover:bg-rose-100 transition-colors">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </CardBody>
                            </Card>
                        ))}
                        {filteredRooms.length === 0 && !loading && (
                            <div className="col-span-full py-20 text-center text-gray-400 italic">No rooms matching your criteria.</div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default RoomsAdmin;
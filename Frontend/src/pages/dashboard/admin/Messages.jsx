import React, { useEffect, useState } from 'react';
import { Mail, Search, Clock, User, MessageSquare, Trash2, RefreshCw } from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { toast, ToastContainer, Bounce } from 'react-toastify';

const Messages = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState('All');

    const fetchMessages = async () => {
        setLoading(true);
        try {
            const res = await axios.get('http://localhost:3000/messages/get-all');
            if (res.data && res.data.data) {
                setMessages(res.data.data);
            }
        } catch (error) {
            console.error("Error fetching messages:", error);
            toast.error("Failed to retrieve inquiries.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMessages();
    }, []);

    const filteredMessages = messages.filter(msg => {
        const matchesSearch =
            msg.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            msg.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            msg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            msg.subject.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesFilter = filter === 'All' ? true : msg.subject === filter;

        return matchesSearch && matchesFilter;
    });

    const getInitials = (first, last) => {
        return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();
    };

    return (
        <div className="space-y-8">
            <ToastContainer position="top-right" transition={Bounce} />

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-[#0B1C2D]">Guest Inquiries</h1>
                    <p className="text-gray-500 mt-1">Manage correspondence from the website contact form.</p>
                </div>
                <Button
                    onClick={fetchMessages}
                    className="flex items-center gap-2 bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 px-4 py-2 rounded-lg transition-colors"
                >
                    <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
                    <span>Refresh</span>
                </Button>
            </div>

            {/* Filters & Search */}
            <Card className="bg-white border border-gray-100 shadow-sm rounded-xl">
                <CardBody className="p-4 flex flex-col md:flex-row gap-4 justify-between items-center">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search by name, email or subject..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:border-[#C9A24D] focus:ring-1 focus:ring-[#C9A24D] outline-none transition-all"
                        />
                    </div>
                    <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
                        {['All', 'General Concierge Inquiry', 'Bespoke Event Hosting', 'Corporate Partnership'].map((type) => (
                            <button
                                key={type}
                                onClick={() => setFilter(type)}
                                className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${filter === type
                                        ? 'bg-[#0B1C2D] text-white'
                                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                                    }`}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                </CardBody>
            </Card>

            {/* Messages List */}
            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                        <div key={i} className="h-64 bg-gray-100 rounded-xl animate-pulse"></div>
                    ))}
                </div>
            ) : filteredMessages.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    <AnimatePresence>
                        {filteredMessages.map((msg) => (
                            <motion.div
                                key={msg._id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                layout
                            >
                                <Card className="bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow rounded-xl overflow-hidden h-full flex flex-col">
                                    <div className="p-6 flex-1">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-[#0B1C2D] flex items-center justify-center text-[#C9A24D] font-bold text-sm">
                                                    {getInitials(msg.firstName, msg.lastName)}
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-[#0B1C2D]">
                                                        {msg.firstName} {msg.lastName}
                                                    </h3>
                                                    <a href={`mailto:${msg.email}`} className="text-xs text-blue-500 hover:underline flex items-center gap-1">
                                                        <Mail size={10} /> {msg.email}
                                                    </a>
                                                </div>
                                            </div>
                                            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 bg-gray-50 px-2 py-1 rounded-md">
                                                {new Date(msg.createdAt).toLocaleDateString()}
                                            </span>
                                        </div>

                                        <div className="mb-4">
                                            <span className="inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide bg-[#C9A24D]/10 text-[#a08036] mb-2">
                                                {msg.subject}
                                            </span>
                                            <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-wrap">
                                                "{msg.message}"
                                            </p>
                                        </div>
                                    </div>

                                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
                                        <div className="flex items-center gap-2 text-xs text-gray-400">
                                            <Clock size={12} />
                                            <span>{new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                        </div>
                                        <Button className="text-xs text-[#0B1C2D] font-bold hover:underline">
                                            Reply via Email
                                        </Button>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                        <MessageSquare className="w-8 h-8 text-gray-300" />
                    </div>
                    <h3 className="text-xl font-bold text-[#0B1C2D]">No Inquiries found</h3>
                    <p className="text-gray-500 mt-2 max-w-sm">There are no messages matching your criteria at the moment.</p>
                    {searchTerm && (
                        <button
                            onClick={() => { setSearchTerm(''); setFilter('All'); }}
                            className="mt-6 text-[#C9A24D] font-bold text-sm hover:underline"
                        >
                            Clear Filters
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

export default Messages;

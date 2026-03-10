import React, { useState } from 'react';
import {
    Clock,
    Bell,
    ShieldCheck,
    Utensils,
    Coffee,
    Truck,
    CheckCircle
} from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import axios from 'axios';
import { Bounce, toast, ToastContainer } from 'react-toastify';

import { useSocket } from '../../../context/SocketProvider';

const GuestServices = () => {
    const [request, setRequest] = useState({ service: '', room: '305', details: '' });
    const [myRequests, setMyRequests] = useState([]);
    const [loading, setLoading] = useState(false);
    const socket = useSocket();

    const guestName = sessionStorage.getItem('name') || 'Guest';
    const serviceOptions = ['Room Service', 'Laundry', 'Transport', 'Housekeeping', 'Wake-up Call'];

    const handleRequest = async (e) => {
        if (e && e.preventDefault) e.preventDefault();
        if (!request?.service) {
            toast.error("Please select a service.");
            return;
        }
        setLoading(true);
        try {
            const res = await axios.post("http://localhost:3000/roomstatus/add-roomstatus", {
                roomNumber: request?.room || '305',
                status: 'Requested',
                serviceType: request?.service,
                guestName: guestName,
                details: request?.details || 'No additional notes.'
            });
            if (res.status === 201 || res.status === 200) {
                toast.success("Request sent successfully!");
                setRequest({ service: '', room: '305', details: '' });
                fetchMyRequests(); // Refresh list
            }
        } catch (e) {
            toast.error("Failed to send request.");
        } finally {
            setLoading(false);
        }
    };

    const fetchMyRequests = async () => {
        try {
            const res = await axios.get(`http://localhost:3000/roomstatus/my-requests/${guestName}`);
            if (res.data?.data) {
                setMyRequests(res.data.data);
            }
        } catch (e) {
            console.error("Failed to fetch requests", e);
        }
    };

    React.useEffect(() => {
        fetchMyRequests();
    }, [guestName]);

    return (
        <div className="p-4 space-y-10 max-w-6xl mx-auto">
            <ToastContainer position="top-right" transition={Bounce} />

            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-[#0B1C2D]">Request Service</h1>
                    <p className="text-gray-500 text-sm">Need something? Let us know and we'll take care of it.</p>
                </div>
                <div className="flex items-center gap-2 text-blue-600 bg-blue-50 px-4 py-2 rounded-full border border-blue-100 text-xs font-bold">
                    <ShieldCheck size={16} /> 24/7 Availability
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Request Form */}
                <div className="lg:col-span-7 space-y-6">
                    <Card className="rounded-xl border border-gray-100 shadow-sm bg-white overflow-hidden">
                        <CardBody className="p-8 space-y-6">
                            <div className="flex items-center gap-4 text-[#0B1C2D]">
                                <div className="w-10 h-10 bg-[#0B1C2D] rounded-lg flex items-center justify-center text-[#C9A24D]">
                                    <Bell size={20} />
                                </div>
                                <h3 className="text-xl font-bold">New Service Request</h3>
                            </div>

                            <form onSubmit={handleRequest} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Select Service</label>
                                        <select
                                            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-[#C9A24D] outline-none transition-all font-semibold text-[#0B1C2D]"
                                            value={request?.service || ''}
                                            onChange={(e) => setRequest({ ...request, service: e.target.value })}
                                        >
                                            <option value="">What do you need?</option>
                                            {serviceOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">My Room</label>
                                        <input
                                            type="text"
                                            disabled
                                            value={`Room ${request?.room || '305'}`}
                                            className="w-full px-4 py-3 rounded-lg bg-gray-100 border border-transparent font-bold text-gray-400"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2 text-left">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Additional Notes</label>
                                    <textarea
                                        rows="4"
                                        placeholder="Any specific instructions? (e.g., Leave at door, call when outside)"
                                        className="w-full p-4 rounded-lg bg-gray-50 border border-gray-200 focus:border-[#C9A24D] outline-none transition-all font-semibold text-[#0B1C2D] resize-none"
                                        value={request?.details || ''}
                                        onChange={(e) => setRequest({ ...request, details: e.target.value })}
                                    ></textarea>
                                </div>

                                <Button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-4 bg-[#0B1C2D] text-white hover:bg-[#162a3d] rounded-lg font-bold shadow-md transition-all active:scale-95 disabled:opacity-50"
                                >
                                    {loading ? "Sending..." : "Submit Request"}
                                </Button>
                            </form>
                        </CardBody>
                    </Card>
                </div>

                {/* Status Section */}
                <div className="lg:col-span-5">
                    <Card className="rounded-xl bg-white text-[#0B1C2D] overflow-hidden shadow-lg border border-gray-100 h-full">
                        <CardBody className="p-8 space-y-8">
                            <div className="flex items-center gap-2 text-gray-400 text-xs font-bold uppercase tracking-wider">
                                <Clock size={16} /> Active Requests
                            </div>

                            <div className="bg-gray-50 rounded-xl border border-gray-100 p-6 space-y-4 max-h-[300px] overflow-y-auto">
                                {myRequests.length > 0 ? (
                                    myRequests.map((req) => (
                                        <div key={req._id} className="border-b border-gray-200 pb-3 last:border-0 last:pb-0">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <p className="font-bold text-[#0B1C2D]">{req.serviceType}</p>
                                                    <p className="text-[10px] text-gray-400 font-bold uppercase">
                                                        {new Date(req.createdAt).toLocaleString()}
                                                    </p>
                                                </div>
                                                <span className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest border
                                                    ${req.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                                        req.status === 'In Progress' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                                                            req.status === 'Cancelled' ? 'bg-red-50 text-red-700 border-red-100' :
                                                                'bg-amber-50 text-amber-700 border-amber-100'}`}>
                                                    {req.status}
                                                </span>
                                            </div>
                                            {req.status === 'In Progress' && (
                                                <div className="w-full h-1 mt-2 bg-gray-200 rounded-full overflow-hidden">
                                                    <div className="h-full w-2/3 bg-blue-500 rounded-full animate-pulse" />
                                                </div>
                                            )}
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-gray-400 text-sm italic text-center py-4">No active requests</p>
                                )}
                            </div>

                            <div className="pt-6 border-t border-gray-100 space-y-4">
                                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Service Hotline</p>
                                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-100">
                                    <Utensils size={18} className="text-[#C9A24D]" />
                                    <div>
                                        <p className="text-xs font-bold text-[#0B1C2D]">Dining & Bar</p>
                                        <p className="text-[10px] text-gray-500">Call Ext. 102</p>
                                    </div>
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default GuestServices;

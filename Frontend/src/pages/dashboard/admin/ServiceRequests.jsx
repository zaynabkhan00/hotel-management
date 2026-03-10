import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, CheckCircle, XCircle, Loader2, Bell } from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import axios from 'axios';
import { toast, ToastContainer, Bounce } from 'react-toastify';

const ServiceRequests = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchRequests = async () => {
        try {
            const res = await axios.get("http://localhost:3000/roomstatus/all-requests");
            if (res.data?.data) {
                setRequests(res.data.data);
            }
        } catch (e) {
            toast.error("Failed to load requests");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const updateStatus = async (id, newStatus) => {
        try {
            const res = await axios.put(`http://localhost:3000/roomstatus/update-status/${id}`, { status: newStatus });
            if (res.status === 200) {
                toast.success(`Request marked as ${newStatus}`);
                fetchRequests();
            }
        } catch (e) {
            toast.error("Failed to update status");
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <Loader2 className="w-10 h-10 text-[#C9A24D] animate-spin" />
            </div>
        );
    }

    return (
        <div className="p-4 space-y-6 max-w-7xl mx-auto">
            <ToastContainer position="top-right" transition={Bounce} />

            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-[#0B1C2D]">Service Requests</h1>
                    <p className="text-gray-500 text-sm">Manage guest requests and housekeeping tasks.</p>
                </div>
                <div className="bg-[#0B1C2D] text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-bold">
                    <Bell size={16} /> {requests.filter(r => r.status === 'Requested').length} Pending
                </div>
            </div>

            <Card className="rounded-xl border border-gray-100 shadow-sm bg-white overflow-hidden">
                <CardBody className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b border-gray-100">
                                <tr>
                                    <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Room</th>
                                    <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Guest</th>
                                    <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Service</th>
                                    <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Details</th>
                                    <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Time</th>
                                    <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                                    <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {requests.length > 0 ? (
                                    requests.map((req) => (
                                        <tr key={req._id} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="p-4 font-bold text-[#0B1C2D]">{req.roomNumber}</td>
                                            <td className="p-4 text-sm text-gray-600">{req.guestName}</td>
                                            <td className="p-4 font-bold text-[#C9A24D] text-sm">{req.serviceType}</td>
                                            <td className="p-4 text-sm text-gray-500 italic max-w-xs truncate">{req.details || '-'}</td>
                                            <td className="p-4 text-xs text-gray-400 font-mono">
                                                {new Date(req.createdAt).toLocaleString()}
                                            </td>
                                            <td className="p-4">
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border
                                                    ${req.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                                        req.status === 'In Progress' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                                                            req.status === 'Cancelled' ? 'bg-red-50 text-red-700 border-red-100' :
                                                                'bg-amber-50 text-amber-700 border-amber-100'}`}>
                                                    {req.status}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <div className="flex gap-2">
                                                    {req.status !== 'Completed' && req.status !== 'Cancelled' && (
                                                        <button
                                                            onClick={() => updateStatus(req._id, 'Completed')}
                                                            title="Mark as Completed"
                                                            className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-colors"
                                                        >
                                                            <CheckCircle size={16} />
                                                        </button>
                                                    )}
                                                    {req.status === 'Requested' && (
                                                        <button
                                                            onClick={() => updateStatus(req._id, 'In Progress')}
                                                            title="Mark as In Progress"
                                                            className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                                                        >
                                                            <Clock size={16} />
                                                        </button>
                                                    )}
                                                    {req.status !== 'Completed' && req.status !== 'Cancelled' && (
                                                        <button
                                                            onClick={() => updateStatus(req._id, 'Cancelled')}
                                                            title="Cancel Request"
                                                            className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                                                        >
                                                            <XCircle size={16} />
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="7" className="p-10 text-center text-gray-400 italic">
                                            No active service requests.
                                        </td>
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

export default ServiceRequests;

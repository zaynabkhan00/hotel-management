import React, { useEffect, useState } from 'react';
import { Star, User, Trash2 } from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import { toast, ToastContainer } from 'react-toastify';
import axios from 'axios';

const AdminFeedbackTable = () => {
    const [Guestfeedbackdata, setGuestfeedbackdata] = useState([]);
    const [loading, setLoading] = useState(true);

    const categoryStyles = {
        Room: "bg-blue-100 text-blue-700 border-blue-200",
        Food: "bg-orange-100 text-orange-700 border-orange-200",
        Service: "bg-purple-100 text-purple-700 border-purple-200",
        Cleanliness: "bg-green-100 text-green-700 border-green-200",
        General: "bg-gray-100 text-gray-700 border-gray-200"
    };

    const fetchFeedback = () => {
        setLoading(true);
        axios.get("http://localhost:3000/guestfeedback/getfeedback")
            .then((feeddata) => {
                setGuestfeedbackdata(feeddata.data.data);
                setLoading(false);
            })
            .catch((e) => {
                console.log('Error fetching feedback:', e);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchFeedback();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this feedback?")) {
            try {
                await axios.delete(`http://localhost:3000/guestfeedback/deletefeedback/${id}`);
                setGuestfeedbackdata(Guestfeedbackdata.filter(item => item._id !== id));
                toast.success("Feedback Deleted");
            } catch (e) {
                toast.error("Delete failed");
            }
        }
    };

    const renderStars = (count) => (
        <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className={`${i < count ? 'fill-[#C9A24D] text-[#C9A24D]' : 'text-gray-200'}`} />
            ))}
        </div>
    );

    return (
        <div className="p-4 space-y-8 max-w-7xl mx-auto">
            <ToastContainer />

            <div>
                <h1 className="text-3xl font-bold text-[#0B1C2D]">Guest Feedback</h1>
                <p className="text-gray-500 text-sm">Review feedback and ratings from our guests.</p>
            </div>

            <Card className="rounded-xl border border-gray-100 shadow-sm overflow-hidden bg-white">
                <CardBody className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b border-gray-100">
                                <tr>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Guest</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Category</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Rating</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Message</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Date</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {loading ? (
                                    <tr>
                                        <td colSpan="6" className="py-10 text-center text-gray-400">Loading feedback...</td>
                                    </tr>
                                ) : Guestfeedbackdata.length > 0 ? (
                                    Guestfeedbackdata.map((feed) => (
                                        <tr key={feed._id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                                                        <User size={16} className="text-[#0B1C2D]" />
                                                    </div>
                                                    <span className="font-bold text-[#0B1C2D]">{feed.guestName}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`px-2 py-1 text-[10px] font-bold uppercase rounded-full border ${categoryStyles[feed.category] || categoryStyles.General}`}>
                                                    {feed.category || 'General'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                {renderStars(feed.rating)}
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="text-sm text-gray-600 max-w-xs truncate" title={feed.message}>
                                                    {feed.message}
                                                </p>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                {new Date(feed.createdAt).toLocaleDateString()}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex justify-center">
                                                    <button onClick={() => handleDelete(feed._id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all">
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="py-10 text-center text-gray-400">No feedback found.</td>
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

export default AdminFeedbackTable;
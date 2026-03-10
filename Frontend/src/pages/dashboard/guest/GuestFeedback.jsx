import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Send, MessageSquare, ShieldCheck, Award, ThumbsUp } from 'lucide-react';
import Button from '../../../components/ui/Button';
import { Bounce, toast, ToastContainer } from 'react-toastify';
import axios from 'axios';
import Card, { CardBody } from '../../../components/ui/Card';

const AddFeedback = () => {
    const [guestName, setguestName] = useState(sessionStorage.getItem('name') || '');
    const [category, setcategory] = useState('');
    const [rating, setrating] = useState(0);
    const [message, setmessage] = useState('');
    const [isHoveredRating, setIsHoveredRating] = useState(0);

    const categories = ['Room', 'Service', 'Food', 'Cleanliness', 'General'];

    const handlerfeedback = async (val) => {
        val.preventDefault();

        if (rating === 0) {
            toast.error("Please provide a rating.");
            return;
        }

        const data = { guestName, category, rating, message };
        try {
            const response = await axios.post("http://localhost:3000/guestfeedback/add-feedback", data);
            if (response.status === 200 || response.status === 201) {
                toast.success("Thank you for your feedback!");
                setcategory('');
                setrating(0);
                setmessage('');
            }
        } catch (e) {
            const errorMsg = e.response?.data?.details || e.response?.data?.error || e.message;
            toast.error('Error: ' + errorMsg);
        }
    };

    return (
        <div className="p-4 space-y-10 max-w-6xl mx-auto">
            <ToastContainer position="top-right" transition={Bounce} />

            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-[#0B1C2D]">Share Your Feedback</h1>
                    <p className="text-gray-500 text-sm">Tell us about your stay. We value your honest opinion.</p>
                </div>
                <div className="flex items-center gap-2 text-yellow-600 bg-yellow-50 px-4 py-2 rounded-full border border-yellow-100 text-xs font-bold">
                    <Award size={16} /> Guest Experience
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Feedback Form */}
                <div className="lg:col-span-7 space-y-6">
                    <Card className="rounded-xl border border-gray-100 shadow-sm bg-white overflow-hidden">
                        <CardBody className="p-8 space-y-8">
                            <form onSubmit={handlerfeedback} className="space-y-6 text-left">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Your Name</label>
                                        <input
                                            type="text"
                                            required
                                            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-[#C9A24D] outline-none transition-all font-semibold text-[#0B1C2D]"
                                            value={guestName}
                                            onChange={(e) => setguestName(e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Category</label>
                                        <select
                                            required
                                            className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-[#C9A24D] outline-none transition-all font-semibold text-[#0B1C2D]"
                                            value={category}
                                            onChange={(e) => setcategory(e.target.value)}
                                        >
                                            <option value="">What are you reviewing?</option>
                                            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                        </select>
                                    </div>
                                </div>

                                <div className="space-y-4 py-6 border-y border-gray-50 text-center">
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Rate your experience</p>
                                    <div className="flex justify-center gap-2">
                                        {[1, 2, 3, 4, 5].map((num) => (
                                            <button
                                                key={num}
                                                type="button"
                                                onMouseEnter={() => setIsHoveredRating(num)}
                                                onMouseLeave={() => setIsHoveredRating(0)}
                                                onClick={() => setrating(num)}
                                                className="transition-transform active:scale-90"
                                            >
                                                <Star
                                                    size={36}
                                                    className={`transition-colors ${num <= (isHoveredRating || rating) ? 'fill-[#C9A24D] text-[#C9A24D]' : 'text-gray-100'}`}
                                                />
                                            </button>
                                        ))}
                                    </div>
                                    {rating > 0 && (
                                        <p className="text-sm font-bold text-[#C9A24D]">{rating} Star{rating > 1 ? 's' : ''}</p>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Your Message</label>
                                    <textarea
                                        required
                                        rows="5"
                                        placeholder="Describe your experience in detail..."
                                        className="w-full p-4 rounded-lg bg-gray-50 border border-gray-200 focus:border-[#C9A24D] outline-none transition-all font-semibold text-[#0B1C2D] resize-none"
                                        value={message}
                                        onChange={(e) => setmessage(e.target.value)}
                                    ></textarea>
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full py-4 bg-[#0B1C2D] text-white hover:bg-[#162a3d] rounded-lg font-bold shadow-md transition-all active:scale-95 flex items-center justify-center gap-2"
                                >
                                    Submit Feedback <Send size={16} />
                                </Button>
                            </form>
                        </CardBody>
                    </Card>
                </div>

                {/* Sidebar Info */}
                <div className="lg:col-span-5">
                    <Card className="rounded-xl bg-white text-[#0B1C2D] overflow-hidden shadow-lg border border-gray-100 h-full p-10 flex flex-col justify-between">
                        <div className="space-y-8">
                            <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-[#C9A24D]">
                                <MessageSquare size={32} />
                            </div>
                            <div className="space-y-4 text-left">
                                <h3 className="text-3xl font-bold font-serif leading-tight text-[#0B1C2D]">Your Voice <br /> Matters.</h3>
                                <p className="text-sm text-gray-500 leading-relaxed italic">
                                    "We strive for perfection in every detail. Your feedback helps us understand what we're doing right and where we can improve to make your future stays even better."
                                </p>
                            </div>
                        </div>

                        <div className="pt-8 border-t border-gray-100 flex items-center gap-4 text-left">
                            <div className="w-12 h-12 bg-[#C9A24D] rounded-full flex items-center justify-center text-[#0B1C2D]">
                                <ThumbsUp size={20} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-[#0B1C2D] uppercase tracking-wider">Direct Review</p>
                                <p className="text-[10px] text-gray-400 uppercase font-black">Guest Service Committee</p>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default AddFeedback;
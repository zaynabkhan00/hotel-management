import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer, Bounce } from 'react-toastify';
import Button from '../../components/ui/Button';
import contactHero from '../../assets/webassets/images/services.jpg';
import axios from 'axios';

const Contact = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        subject: 'General Concierge Inquiry',
        message: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        const isAuth = !!sessionStorage.getItem("userId");
        if (!isAuth) {
            toast.error("Please authenticate to engage correspondence", {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });
            setTimeout(() => {
                navigate('/login');
            }, 1500);
            return;
        }

        if (!formData.firstName || !formData.lastName || !formData.email || !formData.message) {
            toast.error("Please provide all essential details");
            return;
        }

        try {
            // Using absolute URL for consistency with existing codebase patterns
            const res = await axios.post('http://localhost:3000/messages/send-inquiry', formData);
            if (res.status === 201) {
                toast.success(res.data.success);
                setFormData({
                    firstName: '',
                    lastName: '',
                    email: '',
                    subject: 'General Concierge Inquiry',
                    message: ''
                });
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to transmit inquiry. Please try again.");
            console.error("Inquiry Error:", error);
        }
    };

    return (
        <div className="page-contact pt-20 min-h-screen bg-white">
            <ToastContainer position="top-right" transition={Bounce} />
            <section className="relative h-[40vh] md:h-[50vh] overflow-hidden">
                <img src={contactHero} alt="Concierge" className="absolute inset-0 w-full h-full object-cover scale-105" />
                <div className="absolute inset-0 bg-black/50" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-sm md:text-lg font-medium mb-4 tracking-[0.3em] uppercase text-[#C9A24D]">Personalized Care</h2>
                        <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">At Your Service</h1>
                        <div className="w-24 h-0.5 bg-[#C9A24D] mx-auto rounded-full" />
                    </motion.div>
                </div>
            </section>

            <div className="container mx-auto px-4 -mt-20 relative z-10 pb-20">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="lg:col-span-1 space-y-6"
                    >
                        <div className="bg-[#0B1C2D] text-white p-10 rounded-2xl shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#C9A24D]/10 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110" />
                            <h2 className="text-2xl font-serif font-bold mb-8 relative z-10">Direct Concierge</h2>
                            <div className="space-y-8 relative z-10">
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 rounded-full border border-[#C9A24D]/30 flex items-center justify-center text-[#C9A24D] shrink-0">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase tracking-widest text-[#C9A24D] mb-1">Global Reservations</p>
                                        <p className="text-lg font-bold">+1 (800) LUX-STAY</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 rounded-full border border-[#C9A24D]/30 flex items-center justify-center text-[#C9A24D] shrink-0">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase tracking-widest text-[#C9A24D] mb-1">Electronic Correspondence</p>
                                        <p className="text-lg font-bold">concierge@luxurystay.com</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 rounded-full border border-[#C9A24D]/30 flex items-center justify-center text-[#C9A24D] shrink-0">
                                        <MapPin className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase tracking-widest text-[#C9A24D] mb-1">The Sanctuary Address</p>
                                        <p className="text-sm font-light text-gray-300">123 Luxury Avenue, Paradise City<br />United Emirates of Elegance</p>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-12 pt-12 border-t border-white/10 text-center">
                                <p className="text-gray-400 text-xs uppercase tracking-widest flex items-center justify-center gap-2">
                                    <Clock className="w-3 h-3 text-[#C9A24D]" /> Available 24 Hours a Day
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="lg:col-span-2 bg-white p-10 md:p-16 rounded-2xl shadow-2xl border border-gray-50"
                    >
                        <div className="mb-12">
                            <h1 className="text-3xl md:text-5xl font-serif font-bold text-[#0B1C2D] mb-4">Send an Inquiry</h1>
                            <p className="text-gray-500 font-light max-w-lg">Our team carefully reviews every request. You can expect a response within the next 4 luxury hours.</p>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-10">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="group relative">
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 group-focus-within:text-[#C9A24D] transition-colors">Forename</label>
                                    <input
                                        type="text"
                                        value={formData.firstName}
                                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                        className="w-full border-b-[1.5px] border-gray-100 py-3 focus:border-[#C9A24D] outline-none transition-all font-sans text-[#0B1C2D] placeholder-gray-200"
                                        placeholder="e.g. Alexander"
                                    />
                                </div>
                                <div className="group relative">
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 group-focus-within:text-[#C9A24D] transition-colors">Surname</label>
                                    <input
                                        type="text"
                                        value={formData.lastName}
                                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                        className="w-full border-b-[1.5px] border-gray-100 py-3 focus:border-[#C9A24D] outline-none transition-all font-sans text-[#0B1C2D] placeholder-gray-200"
                                        placeholder="e.g. Sterling"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="group relative">
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 group-focus-within:text-[#C9A24D] transition-colors">Electronic Mail</label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full border-b-[1.5px] border-gray-100 py-3 focus:border-[#C9A24D] outline-none transition-all font-sans text-[#0B1C2D] placeholder-gray-200"
                                        placeholder="your@email.com"
                                    />
                                </div>
                                <div className="group relative">
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 group-focus-within:text-[#C9A24D] transition-colors">Subject of Interest</label>
                                    <select
                                        value={formData.subject}
                                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                        className="w-full border-b-[1.5px] border-gray-100 py-3 focus:border-[#C9A24D] outline-none bg-transparent transition-all font-sans text-[#0B1C2D] cursor-pointer"
                                    >
                                        <option>General Concierge Inquiry</option>
                                        <option>Bespoke Event Hosting</option>
                                        <option>Corporate Partnership</option>
                                        <option>Press & Media Relations</option>
                                    </select>
                                </div>
                            </div>
                            <div className="group relative">
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 group-focus-within:text-[#C9A24D] transition-colors">Your Message</label>
                                <textarea
                                    rows="4"
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full border-b-[1.5px] border-gray-100 py-3 focus:border-[#C9A24D] outline-none transition-all font-sans text-[#0B1C2D] placeholder-gray-200 resize-none"
                                    placeholder="How may we elevate your experience?"
                                ></textarea>
                            </div>
                            <div className="pt-6">
                                <Button type="submit" className="w-full py-6 text-sm tracking-[0.4em] font-bold uppercase transition-all bg-[#0B1C2D] hover:bg-[#152e4a]">
                                    Engage Correspondence
                                </Button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Contact;

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Hotel } from 'lucide-react';
import Button from '../../components/ui/Button';
import { Bounce, toast, ToastContainer } from 'react-toastify';
import axios from 'axios';
import heroImg2 from '../../assets/webassets/images/room-2.jpg';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [address, setAddress] = useState('');
    const [preferences, setPreferences] = useState('');
    const navigate = useNavigate();
    const registerUrl = "http://localhost:3000/users/register";

    const handlerRegister = async (e) => {
        e.preventDefault();

        if (!name || !email || !password || !confirmPassword || !phoneNumber || !address) {
            toast.error("Please provide all essential details");
            return;
        }

        if (password !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        const apiData = { name, email, password, phoneNumber, address, preferences };

        try {
            const response = await axios.post(registerUrl, apiData);
            if (response.status === 200 || response.status === 201) {
                toast.success("Welcome to the circle, " + name);
                setTimeout(() => {
                    navigate('/login')
                }, 1500)
            }
        } catch (err) {
            toast.error("Encountered an issue during registration");
        }
    }

    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-white overflow-hidden">
            <ToastContainer position="top-right" transition={Bounce} />

            {/* Left Side: Cinematic Image */}
            <div className="hidden md:block md:w-1/3 lg:w-2/5 relative overflow-hidden">
                <img
                    src={heroImg2}
                    alt="Luxury Suite"
                    className="absolute inset-0 w-full h-full object-cover scale-105 animate-slow-zoom"
                />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />

                <div className="absolute bottom-16 left-16 text-white max-w-sm">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl font-serif font-bold mb-4 leading-tight">Join Our Distinguished List</h2>
                        <p className="text-gray-300 font-light tracking-wide text-lg">Exclusive benefits and personalized service await your arrival.</p>
                    </motion.div>
                </div>
            </div>

            {/* Right Side: Refined Form */}
            <div className="flex-1 flex items-center justify-center p-8 md:p-16 overflow-y-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full max-w-md space-y-10 py-12"
                >
                    <div className="text-center md:text-left">
                        <Link to="/" className="md:hidden inline-flex items-center justify-center gap-2 mb-8">
                            <Hotel className="w-8 h-8 text-[#C9A24D]" />
                            <span className="text-2xl font-serif font-bold text-[#0B1C2D]">LuxuryStay</span>
                        </Link>
                        <h1 className="text-3xl font-serif font-bold text-[#0B1C2D] mb-4 uppercase tracking-[0.2em] text-sm text-gray-400">Registry</h1>
                        <h2 className="text-4xl font-serif font-bold text-[#0B1C2D] mb-2">Create Profile</h2>
                        <p className="text-gray-500 font-light text-sm">Experience hospitality like never before</p>
                    </div>

                    <form onSubmit={handlerRegister} className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="group">
                                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 transition-colors group-focus-within:text-[#C9A24D]">Full Name</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Enter full name"
                                    className="w-full border-b border-gray-200 py-2 focus:border-[#C9A24D] outline-none transition-all text-sm font-sans"
                                />
                            </div>
                            <div className="group">
                                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 transition-colors group-focus-within:text-[#C9A24D]">Email Address</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="your@email.com"
                                    className="w-full border-b border-gray-200 py-2 focus:border-[#C9A24D] outline-none transition-all text-sm font-sans"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="group">
                                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 transition-colors group-focus-within:text-[#C9A24D]">Password</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full border-b border-gray-200 py-2 focus:border-[#C9A24D] outline-none transition-all text-sm font-sans"
                                />
                            </div>
                            <div className="group">
                                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 transition-colors group-focus-within:text-[#C9A24D]">Confirm Password</label>
                                <input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full border-b border-gray-200 py-2 focus:border-[#C9A24D] outline-none transition-all text-sm font-sans"
                                />
                            </div>
                        </div>

                        <div className="group">
                            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 transition-colors group-focus-within:text-[#C9A24D]">Phone Number</label>
                            <input
                                type="text"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                                placeholder="Enter your contact number"
                                className="w-full border-b border-gray-200 py-2 focus:border-[#C9A24D] outline-none transition-all text-sm font-sans"
                            />
                        </div>

                        <div className="group">
                            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 transition-colors group-focus-within:text-[#C9A24D]">Residential Address</label>
                            <textarea
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                placeholder="Enter residential address"
                                rows="2"
                                className="w-full border-b border-gray-200 py-2 focus:border-[#C9A24D] outline-none transition-all text-sm font-sans resize-none"
                            />
                        </div>

                        <div className="group">
                            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 transition-colors group-focus-within:text-[#C9A24D]">Preferences (Optional)</label>
                            <input
                                type="text"
                                value={preferences}
                                onChange={(e) => setPreferences(e.target.value)}
                                placeholder="e.g., High floor, Extra pillows"
                                className="w-full border-b border-gray-200 py-2 focus:border-[#C9A24D] outline-none transition-all text-sm font-sans"
                            />
                        </div>

                        <div className="pt-6">
                            <Button type="submit" className="w-full py-5 text-xs tracking-[0.3em] font-bold uppercase transition-all hover:tracking-[0.4em] bg-[#0B1C2D] hover:bg-[#152e4a]">
                                Request Membership
                            </Button>
                        </div>
                    </form>

                    <p className="text-center text-gray-400 font-light text-sm">
                        Member of our circle? {' '}
                        <Link to="/login" className="text-[#C9A24D] font-bold hover:text-[#0B1C2D] transition-colors uppercase text-xs tracking-widest">
                            Sign in Here
                        </Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default Register;
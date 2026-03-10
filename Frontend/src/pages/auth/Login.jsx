import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Hotel } from 'lucide-react';
import Button from '../../components/ui/Button';
import { Bounce, toast, ToastContainer } from 'react-toastify';
import axios from 'axios';
import heroImg from '../../assets/webassets/images/hero.jpg';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
 const logindata = "http://localhost:3000/users/login";
    const handlerlogin = async (val) => {
        val.preventDefault();
        const apidata = { email, password };
       

        if (!email || !password) {
            toast.error("All fields are required");
            return;
        }

        try {
            const response = await axios.post(logindata, apidata);
            if (response.status === 200 || response.status === 201) {
                toast.success("Welcome back to LuxuryStay");
                sessionStorage.setItem("Auth", true);
                sessionStorage.setItem("name", response.data.name);
                sessionStorage.setItem("email", response.data.email);
                sessionStorage.setItem("status", response.data.status);
                sessionStorage.setItem("role", response.data.role);
                sessionStorage.setItem("userId", response.data._id);
                sessionStorage.setItem("token", response.data.createToken);
                if (response.data.image) {
                    sessionStorage.setItem("userImage", response.data.image);
                }
                setTimeout(() => {
                    const role = response.data.role;
                    if (['Receptionist', 'Housekeeping', 'Concierge'].includes(role)) {
                        navigate('/staff/');
                    } else if (role === 'Admin') {
                        navigate('/admin/dashboard');
                    } else {
                        navigate('/');
                    }
                }, 1000);
            }
        } catch (err) {
            toast.error(err.response?.status === 401 ? "Invalid credentials" : "Login failed");
        }
    }

    return (
        <div className="flex flex-col min-h-screen overflow-hidden bg-white md:flex-row">
            <ToastContainer position="top-right" transition={Bounce} />

            {/* Left Side: Cinematic Image */}
            <div className="relative hidden overflow-hidden md:block md:w-1/2 lg:w-3/5">
                <img
                    src={heroImg}
                    alt="Luxury Interior"
                    className="absolute inset-0 object-cover w-full h-full scale-105 animate-slow-zoom"
                />
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />

                <div className="absolute max-w-md text-white bottom-16 left-16">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <Hotel className="w-12 h-12 text-[#C9A24D] mb-6" />
                        <h2 className="mb-4 font-serif text-5xl font-bold leading-tight">Your Sanctuary <br /> Awaits</h2>
                        <p className="text-lg italic font-light tracking-wide text-gray-300">"The art of living well starts here."</p>
                    </motion.div>
                </div>
            </div>

            {/* Right Side: Refined Form */}
            <div className="flex items-center justify-center flex-1 p-8 md:p-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full max-w-sm space-y-12"
                >
                    <div className="text-center md:text-left">
                        <Link to="/" className="inline-flex items-center justify-center gap-2 mb-8 md:hidden">
                            <Hotel className="w-8 h-8 text-[#C9A24D]" />
                            <span className="text-2xl font-serif font-bold text-[#0B1C2D]">LuxuryStay</span>
                        </Link>
                        <h1 className="text-3xl font-serif font-bold text-[#0B1C2D] mb-4 uppercase tracking-[0.2em]">Sign In</h1>
                        <h2 className="text-4xl font-serif font-bold text-[#0B1C2D] mb-2">Welcome Back</h2>
                        <p className="font-light text-gray-500">Access your exclusive retreat</p>
                    </div>

                    <form onSubmit={handlerlogin} className="space-y-8">
                        <div className="space-y-6">
                            <div className="relative group">
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 transition-colors group-focus-within:text-[#C9A24D]">Email Address</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="your@email.com"
                                    className="w-full border-b-[1.5px] border-gray-200 py-3 focus:border-[#C9A24D] outline-none transition-all font-sans text-[#0B1C2D] placeholder-gray-300"
                                />
                            </div>
                            <div className="relative group">
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 transition-colors group-focus-within:text-[#C9A24D]">Password</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full border-b-[1.5px] border-gray-200 py-3 focus:border-[#C9A24D] outline-none transition-all font-sans text-[#0B1C2D] placeholder-gray-300"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-3 cursor-pointer group">
                                <input type="checkbox" className="w-4 h-4 border-[#0B1C2D] rounded-full accent-[#C9A24D]" />
                                <span className="text-sm text-gray-500 font-light group-hover:text-[#0B1C2D] transition-colors">Remember my preference</span>
                            </label>
                            <Link to="/forgot-password" className="text-xs font-bold text-[#C9A24D] uppercase tracking-widest hover:text-[#0B1C2D] transition-colors">Forgot Password?</Link>
                        </div>

                        <div className="pt-4">
                            <Button type="submit" className="w-full py-5 text-sm tracking-[0.3em] font-bold uppercase transition-all hover:tracking-[0.4em] bg-[#0B1C2D] hover:bg-[#152e4a]">
                                Authenticate
                            </Button>
                        </div>
                    </form>

                    <p className="font-light text-center text-gray-400">
                        New to our sanctuary? {' '}
                        <Link to="/register" className="text-[#C9A24D] font-bold hover:text-[#0B1C2D] transition-colors uppercase text-xs tracking-widest">
                            Request Invitation
                        </Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;

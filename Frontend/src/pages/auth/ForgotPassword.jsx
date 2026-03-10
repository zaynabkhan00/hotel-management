import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Hotel, ArrowLeft, Mail, KeyRound, ShieldCheck, CheckCircle } from 'lucide-react';
import Button from '../../components/ui/Button';
import { Bounce, toast, ToastContainer } from 'react-toastify';
import axios from 'axios';
import heroImg from '../../assets/webassets/images/hero.jpg';

const ForgotPassword = () => {
    const [step, setStep] = useState(1); // 1: Email, 2: OTP, 3: New Password, 4: Success
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Step 1: Request OTP
    const handleRequestOTP = async (e) => {
        e.preventDefault();
        if (!email) {
            toast.error("Please enter your email address");
            return;
        }

        setLoading(true);
        try {
            const response = await axios.post("http://localhost:3000/users/forgot-password", { email });
            if (response.status === 200) {
                toast.success("Verification code sent to your email");
                setStep(2);
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to send OTP");
        } finally {
            setLoading(false);
        }
    };

    // Step 2: Verify OTP
    const handleVerifyOTP = async (e) => {
        e.preventDefault();
        if (!otp || otp.length !== 6) {
            toast.error("Please enter the 6-digit verification code");
            return;
        }

        setLoading(true);
        try {
            const response = await axios.post("http://localhost:3000/users/verify-otp", { email, otp });
            if (response.status === 200) {
                toast.success("Code verified successfully");
                setStep(3);
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "Invalid verification code");
        } finally {
            setLoading(false);
        }
    };

    // Step 3: Reset Password
    const handleResetPassword = async (e) => {
        e.preventDefault();
        if (!newPassword || !confirmPassword) {
            toast.error("Please fill in all fields");
            return;
        }
        if (newPassword !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }
        if (newPassword.length < 6) {
            toast.error("Password must be at least 6 characters");
            return;
        }

        setLoading(true);
        try {
            const response = await axios.post("http://localhost:3000/users/reset-password", {
                email,
                otp,
                newPassword
            });
            if (response.status === 200) {
                toast.success("Password reset successfully!");
                setStep(4);
            }
        } catch (err) {
            toast.error(err.response?.data?.message || "Failed to reset password");
        } finally {
            setLoading(false);
        }
    };

    const stepVariants = {
        initial: { opacity: 0, x: 20 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -20 }
    };

    const renderStepIndicator = () => (
        <div className="flex items-center justify-center gap-2 mb-8">
            {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${step >= s ? 'bg-[#C9A24D] text-white' : 'bg-gray-200 text-gray-400'
                        }`}>
                        {step > s ? '✓' : s}
                    </div>
                    {s < 3 && <div className={`w-8 h-[2px] transition-all duration-300 ${step > s ? 'bg-[#C9A24D]' : 'bg-gray-200'}`} />}
                </div>
            ))}
        </div>
    );

    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-white overflow-hidden">
            <ToastContainer position="top-right" transition={Bounce} />

            {/* Left Side: Cinematic Image */}
            <div className="hidden md:block md:w-1/2 lg:w-3/5 relative overflow-hidden">
                <img
                    src={heroImg}
                    alt="Luxury Interior"
                    className="absolute inset-0 w-full h-full object-cover scale-105 animate-slow-zoom"
                />
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />

                <div className="absolute bottom-16 left-16 text-white max-w-md">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <Hotel className="w-12 h-12 text-[#C9A24D] mb-6" />
                        <h2 className="text-5xl font-serif font-bold mb-4 leading-tight">Secure Your <br />Sanctuary</h2>
                        <p className="text-gray-300 font-light tracking-wide italic text-lg">"Your privacy is our priority."</p>
                    </motion.div>
                </div>
            </div>

            {/* Right Side: Form */}
            <div className="flex-1 flex items-center justify-center p-8 md:p-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full max-w-sm space-y-8"
                >
                    {/* Back Button */}
                    {step < 4 && (
                        <Link to="/login" className="inline-flex items-center gap-2 text-gray-400 hover:text-[#0B1C2D] transition-colors text-sm">
                            <ArrowLeft className="w-4 h-4" />
                            <span>Back to Login</span>
                        </Link>
                    )}

                    {/* Mobile Logo */}
                    <div className="text-center md:text-left md:hidden">
                        <Link to="/" className="inline-flex items-center justify-center gap-2 mb-4">
                            <Hotel className="w-8 h-8 text-[#C9A24D]" />
                            <span className="text-2xl font-serif font-bold text-[#0B1C2D]">LuxuryStay</span>
                        </Link>
                    </div>

                    {step < 4 && renderStepIndicator()}

                    <AnimatePresence mode="wait">
                        {/* Step 1: Email Entry */}
                        {step === 1 && (
                            <motion.div key="step1" variants={stepVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.3 }}>
                                <div className="text-center md:text-left mb-8">
                                    <div className="w-16 h-16 bg-[#0B1C2D] rounded-full flex items-center justify-center mx-auto md:mx-0 mb-6">
                                        <Mail className="w-8 h-8 text-[#C9A24D]" />
                                    </div>
                                    <h1 className="text-3xl font-serif font-bold text-[#0B1C2D] mb-2">Forgot Password?</h1>
                                    <p className="text-gray-500 font-light">Enter your email to receive a verification code</p>
                                </div>

                                <form onSubmit={handleRequestOTP} className="space-y-6">
                                    <div className="relative group">
                                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Email Address</label>
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="your@email.com"
                                            className="w-full border-b-[1.5px] border-gray-200 py-3 focus:border-[#C9A24D] outline-none transition-all font-sans text-[#0B1C2D] placeholder-gray-300"
                                        />
                                    </div>

                                    <Button type="submit" disabled={loading} className="w-full py-4 text-sm tracking-[0.2em] font-bold uppercase bg-[#0B1C2D] hover:bg-[#152e4a] disabled:opacity-50">
                                        {loading ? 'Sending...' : 'Send Verification Code'}
                                    </Button>
                                </form>
                            </motion.div>
                        )}

                        {/* Step 2: OTP Verification */}
                        {step === 2 && (
                            <motion.div key="step2" variants={stepVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.3 }}>
                                <div className="text-center md:text-left mb-8">
                                    <div className="w-16 h-16 bg-[#0B1C2D] rounded-full flex items-center justify-center mx-auto md:mx-0 mb-6">
                                        <ShieldCheck className="w-8 h-8 text-[#C9A24D]" />
                                    </div>
                                    <h1 className="text-3xl font-serif font-bold text-[#0B1C2D] mb-2">Verify Code</h1>
                                    <p className="text-gray-500 font-light">Enter the 6-digit code sent to <span className="text-[#C9A24D]">{email}</span></p>
                                </div>

                                <form onSubmit={handleVerifyOTP} className="space-y-6">
                                    <div className="relative group">
                                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Verification Code</label>
                                        <input
                                            type="text"
                                            value={otp}
                                            onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                            placeholder="000000"
                                            maxLength={6}
                                            className="w-full border-b-[1.5px] border-gray-200 py-3 focus:border-[#C9A24D] outline-none transition-all font-sans text-[#0B1C2D] placeholder-gray-300 text-center text-2xl tracking-[0.5em]"
                                        />
                                    </div>

                                    <Button type="submit" disabled={loading} className="w-full py-4 text-sm tracking-[0.2em] font-bold uppercase bg-[#0B1C2D] hover:bg-[#152e4a] disabled:opacity-50">
                                        {loading ? 'Verifying...' : 'Verify Code'}
                                    </Button>

                                    <button type="button" onClick={() => setStep(1)} className="w-full text-sm text-gray-400 hover:text-[#C9A24D] transition-colors">
                                        Didn't receive code? Resend
                                    </button>
                                </form>
                            </motion.div>
                        )}

                        {/* Step 3: New Password */}
                        {step === 3 && (
                            <motion.div key="step3" variants={stepVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.3 }}>
                                <div className="text-center md:text-left mb-8">
                                    <div className="w-16 h-16 bg-[#0B1C2D] rounded-full flex items-center justify-center mx-auto md:mx-0 mb-6">
                                        <KeyRound className="w-8 h-8 text-[#C9A24D]" />
                                    </div>
                                    <h1 className="text-3xl font-serif font-bold text-[#0B1C2D] mb-2">Create New Password</h1>
                                    <p className="text-gray-500 font-light">Your new password must be at least 6 characters</p>
                                </div>

                                <form onSubmit={handleResetPassword} className="space-y-6">
                                    <div className="relative group">
                                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">New Password</label>
                                        <input
                                            type="password"
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                            placeholder="••••••••"
                                            className="w-full border-b-[1.5px] border-gray-200 py-3 focus:border-[#C9A24D] outline-none transition-all font-sans text-[#0B1C2D] placeholder-gray-300"
                                        />
                                    </div>

                                    <div className="relative group">
                                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Confirm Password</label>
                                        <input
                                            type="password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            placeholder="••••••••"
                                            className="w-full border-b-[1.5px] border-gray-200 py-3 focus:border-[#C9A24D] outline-none transition-all font-sans text-[#0B1C2D] placeholder-gray-300"
                                        />
                                    </div>

                                    <Button type="submit" disabled={loading} className="w-full py-4 text-sm tracking-[0.2em] font-bold uppercase bg-[#0B1C2D] hover:bg-[#152e4a] disabled:opacity-50">
                                        {loading ? 'Resetting...' : 'Reset Password'}
                                    </Button>
                                </form>
                            </motion.div>
                        )}

                        {/* Step 4: Success */}
                        {step === 4 && (
                            <motion.div key="step4" variants={stepVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.3 }}>
                                <div className="text-center mb-8">
                                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <CheckCircle className="w-10 h-10 text-green-500" />
                                    </div>
                                    <h1 className="text-3xl font-serif font-bold text-[#0B1C2D] mb-2">Password Reset!</h1>
                                    <p className="text-gray-500 font-light">Your password has been successfully updated</p>
                                </div>

                                <Button onClick={() => navigate('/login')} className="w-full py-4 text-sm tracking-[0.2em] font-bold uppercase bg-[#0B1C2D] hover:bg-[#152e4a]">
                                    Return to Login
                                </Button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
};

export default ForgotPassword;

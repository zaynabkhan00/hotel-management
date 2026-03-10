import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings as SettingsIcon, User, Shield, Bell, Globe, DollarSign, FileText } from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { Bounce, toast, ToastContainer } from 'react-toastify';

const Settings = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setpass] = useState('');
    const { id } = useParams();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('profile');

    // System Settings State
    const [taxRate, setTaxRate] = useState(10);
    const [currency, setCurrency] = useState('USD');
    const [policies, setPolicies] = useState([]);
    const [newPolicy, setNewPolicy] = useState('');

    useEffect(() => {
        // Fetch User Profile
        axios.get(`http://localhost:3000/users/finduser/${id}`).then((userupdate) => {
            const res = userupdate.data.data;
            setName(res.name);
            setEmail(res.email);
            setpass('');
        }).catch((e) => {
            console.log('error data' + e)
        });

        // Fetch System Settings
        axios.get(`http://localhost:3000/settings`).then((res) => {
            if (res.data.success && res.data.data) {
                setTaxRate(res.data.data.taxRate || 10);
                setCurrency(res.data.data.currency || 'USD');
                setPolicies(res.data.data.policies || []);
            }
        }).catch((e) => console.error("Failed to load settings", e));

    }, [id]);

    const handlerupdate = async (val) => {
        val.preventDefault();
        try {
            const response = await axios.put(`http://localhost:3000/users/updateuser/${id}`, { name, email, password });
            if (response.status === 200 || response.status === 201) {
                localStorage.setItem("name", name);
                localStorage.setItem("email", email);
                toast.success('Admin profile updated');
            }
        }
        catch (e) {
            console.log("error data" + e)
            toast.error("Failed to update profile");
        }
    }

    const handleSystemUpdate = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.put(`http://localhost:3000/settings`, { taxRate, currency, policies });
            if (response.status === 200) {
                toast.success('System settings updated');
            }
        } catch (e) {
            toast.error("Failed to update settings");
        }
    }

    const addPolicy = () => {
        if (newPolicy.trim()) {
            setPolicies([...policies, newPolicy]);
            setNewPolicy('');
        }
    }

    const removePolicy = (index) => {
        const updated = policies.filter((_, i) => i !== index);
        setPolicies(updated);
    }

    return (
        <>
            <ToastContainer position="top-right" transition={Bounce} />
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="p-4 space-y-8 md:p-0 max-w-6xl mx-auto"
            >
                <div className="flex items-center gap-4 pb-6 border-b border-gray-100">
                    <div className="p-3 bg-[#C9A24D]/10 rounded-2xl text-[#C9A24D]">
                        <SettingsIcon className="w-8 h-8" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-serif font-bold text-[#0B1C2D]">Settings</h1>
                        <p className="mt-1 text-sm text-gray-400">Manage your profile and system configurations.</p>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl w-fit">
                    <button
                        onClick={() => setActiveTab('profile')}
                        className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'profile' ? 'bg-white text-[#0B1C2D] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        Profile
                    </button>
                    <button
                        onClick={() => setActiveTab('system')}
                        className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'system' ? 'bg-white text-[#0B1C2D] shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        System Configuration
                    </button>
                </div>

                <div className="grid grid-cols-1 gap-8">
                    <AnimatePresence mode="wait">
                        {activeTab === 'profile' ? (
                            <motion.div
                                key="profile"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Card className="transition-shadow duration-300 border-none shadow-xl hover:shadow-2xl max-w-2xl">
                                    <CardBody className="p-8">
                                        <div className="flex items-center gap-3 mb-6">
                                            <User className="w-5 h-5 text-[#C9A24D]" />
                                            <h3 className="text-xl font-bold text-[#0B1C2D]">Profile Information</h3>
                                        </div>
                                        <form className="space-y-6" onSubmit={handlerupdate}>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold tracking-widest text-gray-500 uppercase">Full Name</label>
                                                <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-3 border border-gray-100 bg-gray-50/50 rounded-xl focus:ring-2 focus:ring-[#C9A24D]/20 focus:border-[#C9A24D] outline-none transition-all font-medium text-gray-700" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold tracking-widest text-gray-500 uppercase">Email</label>
                                                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 border border-gray-100 bg-gray-50/50 rounded-xl focus:ring-2 focus:ring-[#C9A24D]/20 focus:border-[#C9A24D] outline-none transition-all font-medium text-gray-700" />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold tracking-widest text-gray-500 uppercase">Password</label>
                                                <input type="password" value={password} onChange={(e) => setpass(e.target.value)} className="w-full px-4 py-3 border border-gray-100 bg-gray-50/50 rounded-xl focus:ring-2 focus:ring-[#C9A24D]/20 focus:border-[#C9A24D] outline-none transition-all font-medium text-gray-700" />
                                            </div>
                                            <Button type='submit' className="w-full py-4 rounded-xl bg-[#C9A24D] text-white hover:bg-[#b08d42] font-bold shadow-lg shadow-[#C9A24D]/20 transition-all active:scale-95">
                                                Update Profile
                                            </Button>
                                        </form>
                                    </CardBody>
                                </Card>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="system"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.3 }}
                                className="grid grid-cols-1 md:grid-cols-2 gap-8"
                            >
                                <Card className="border-none shadow-xl h-fit">
                                    <CardBody className="p-8">
                                        <div className="flex items-center gap-3 mb-6">
                                            <Globe className="w-5 h-5 text-[#C9A24D]" />
                                            <h3 className="text-xl font-bold text-[#0B1C2D]">Global Settings</h3>
                                        </div>
                                        <form onSubmit={handleSystemUpdate} className="space-y-6">
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold tracking-widest text-gray-500 uppercase">Currency Symbol</label>
                                                <div className="relative">
                                                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                                    <input type="text" value={currency} onChange={(e) => setCurrency(e.target.value)} className="w-full pl-10 pr-4 py-3 border border-gray-100 bg-gray-50/50 rounded-xl focus:ring-2 focus:ring-[#C9A24D]/20 focus:border-[#C9A24D] outline-none transition-all font-medium text-gray-700" placeholder="USD, EUR, etc." />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold tracking-widest text-gray-500 uppercase">Tax Rate (%)</label>
                                                <input type="number" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} className="w-full px-4 py-3 border border-gray-100 bg-gray-50/50 rounded-xl focus:ring-2 focus:ring-[#C9A24D]/20 focus:border-[#C9A24D] outline-none transition-all font-medium text-gray-700" />
                                            </div>
                                            <Button type='submit' className="w-full py-4 rounded-xl bg-[#0B1C2D] text-white hover:bg-[#162a3d] font-bold shadow-lg transition-all active:scale-95">
                                                Save Configuration
                                            </Button>
                                        </form>
                                    </CardBody>
                                </Card>

                                <Card className="border-none shadow-xl h-fit">
                                    <CardBody className="p-8">
                                        <div className="flex items-center gap-3 mb-6">
                                            <FileText className="w-5 h-5 text-[#C9A24D]" />
                                            <h3 className="text-xl font-bold text-[#0B1C2D]">Hotel Policies</h3>
                                        </div>
                                        <div className="space-y-4">
                                            <div className="flex gap-2">
                                                <input
                                                    type="text"
                                                    value={newPolicy}
                                                    onChange={(e) => setNewPolicy(e.target.value)}
                                                    placeholder="Add new policy..."
                                                    className="flex-1 px-4 py-2 border border-gray-100 bg-gray-50/50 rounded-xl focus:ring-2 focus:ring-[#C9A24D]/20 focus:border-[#C9A24D] outline-none transition-all font-medium text-gray-700"
                                                    onKeyPress={(e) => e.key === 'Enter' && addPolicy()}
                                                />
                                                <button onClick={addPolicy} className="px-4 py-2 bg-[#C9A24D] text-white rounded-xl font-bold hover:bg-[#b08d42]">+</button>
                                            </div>
                                            <div className="space-y-2 max-h-[300px] overflow-y-auto">
                                                {policies.map((policy, index) => (
                                                    <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg border border-gray-100 group">
                                                        <span className="text-sm font-medium text-gray-600">{policy}</span>
                                                        <button onClick={() => removePolicy(index)} className="text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity font-bold">×</button>
                                                    </div>
                                                ))}
                                                {policies.length === 0 && <p className="text-center text-gray-400 text-sm italic py-4">No policies added yet.</p>}
                                            </div>
                                            {policies.length > 0 && (
                                                <Button onClick={handleSystemUpdate} className="w-full py-2 rounded-xl border border-[#0B1C2D] text-[#0B1C2D] hover:bg-gray-50 font-bold transition-all text-sm mt-4">
                                                    Update Policies
                                                </Button>
                                            )}
                                        </div>
                                    </CardBody>
                                </Card>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </>
    );
};

export default Settings;

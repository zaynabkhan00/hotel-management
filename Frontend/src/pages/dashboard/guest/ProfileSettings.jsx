import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MapPin, ChefHat, Bed, Save, ShieldCheck, Camera, X } from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import axios from 'axios';
import { Bounce, toast, ToastContainer } from 'react-toastify';

const InputField = ({ label, value, icon: Icon, onChange, type = "text" }) => (
    <div className="space-y-2">
        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">{label}</label>
        <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <Icon size={18} />
            </div>
            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-[#C9A24D] outline-none transition-all font-semibold text-[#0B1C2D]"
            />
        </div>
    </div>
);

const ProfileSettings = () => {
    const [profile, setProfile] = useState({
        name: sessionStorage.getItem('name') || '',
        email: sessionStorage.getItem('email') || '',
        phone: '',
        address: ''
    });

    const [dietary, setDietary] = useState([]);
    const [comfort, setComfort] = useState([]);
    const [profileImage, setProfileImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const userId = sessionStorage.getItem('userId');
    const getImageUrl = (path) => {
        if (!path) return null;
        if (path.startsWith('http')) return path;
        return `http://localhost:3000${path}`;
    };

    useEffect(() => {
        const fetchUserData = async () => {
            if (!userId || userId === 'null') return;
            try {
                const res = await axios.get(`http://localhost:3000/users/finduser/${userId}`);
                if (res.data.data) {
                    const found = res.data.data;
                    setProfile({
                        name: found.name,
                        email: found.email,
                        phone: found.phoneNumber || '',
                        address: found.address || ''
                    });
                    if (found.preferences) {
                        try {
                            const prefs = typeof found.preferences === 'string'
                                ? JSON.parse(found.preferences)
                                : found.preferences;
                            if (prefs.dietary) setDietary(prefs.dietary);
                            if (prefs.comfort) setComfort(prefs.comfort);
                        } catch (e) { }
                    }
                    if (found.image) {
                        setImagePreview(getImageUrl(found.image));
                    }
                }
            } catch (e) {
                console.error("Profile fetch error:", e);
            }
        };
        fetchUserData();
    }, [userId]);

    const dietaryOptions = ['Vegan', 'Halaal', 'No Nuts', 'Gluten Free', 'Dairy Free'];
    const comfortOptions = ['Extra Towels', 'Soft Pillows', 'High Floor', 'Quiet Room'];

    const togglePreference = (list, setList, item) => {
        if (list.includes(item)) {
            setList(list.filter(i => i !== item));
        } else {
            setList([...list, item]);
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setProfileImage(file);
            const reader = new FileReader();
            reader.onloadend = () => setImagePreview(reader.result);
            reader.readAsDataURL(file);
        }
    };

    const handleSave = async () => {
        if (!userId || userId === 'null') {
            toast.error("User session expired. Please log in.");
            return;
        }
        setIsLoading(true);
        try {
            const formData = new FormData();
            formData.append('name', profile.name);
            formData.append('email', profile.email);
            formData.append('phoneNumber', profile.phone);
            formData.append('address', profile.address);
            formData.append('dietary', JSON.stringify(dietary));
            formData.append('comfort', JSON.stringify(comfort));
            if (profileImage) formData.append('profileImage', profileImage);

            const res = await axios.put(`http://localhost:3000/users/updateprofile/${userId}`, formData);

            if (res.status === 200) {
                toast.success("Profile updated successfully!");
                sessionStorage.setItem('name', profile.name);
                sessionStorage.setItem('email', profile.email);
                if (res.data.data?.image) {
                    sessionStorage.setItem('userImage', res.data.data.image);
                }
            }
        } catch (e) {
            toast.error("Failed to update profile");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="p-4 space-y-8 max-w-5xl mx-auto">
            <ToastContainer position="top-right" transition={Bounce} />

            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-[#0B1C2D]">My Profile</h1>
                    <p className="text-gray-500 text-sm">Manage your personal information and preferences.</p>
                </div>
                <div className="flex items-center gap-2 text-green-600 bg-green-50 px-4 py-2 rounded-full border border-green-100 text-xs font-bold">
                    <ShieldCheck size={16} /> Profile Verified
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Information */}
                <div className="lg:col-span-2 space-y-6">
                    <Card className="rounded-xl border border-gray-100 shadow-sm bg-white overflow-hidden">
                        <CardBody className="p-8 space-y-8">
                            <div className="flex items-center gap-6">
                                <div className="relative group">
                                    <div className="w-24 h-24 rounded-full overflow-hidden bg-gray-100 border-2 border-white shadow-md">
                                        {imagePreview ? (
                                            <img src={imagePreview} alt="Profile" className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-gray-400">
                                                <User size={40} />
                                            </div>
                                        )}
                                    </div>
                                    <input type="file" id="p-upload" hidden onChange={handleImageChange} />
                                    <label htmlFor="p-upload" className="absolute bottom-0 right-0 p-1.5 bg-[#0B1C2D] text-white rounded-full cursor-pointer shadow-lg hover:bg-[#C9A24D] transition-colors">
                                        <Camera size={14} />
                                    </label>
                                </div>
                                <div className="space-y-1">
                                    <h2 className="text-xl font-bold text-[#0B1C2D]">{profile.name}</h2>
                                    <p className="text-sm text-gray-500">{profile.email}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                                <InputField label="Full Name" value={profile.name} icon={User} onChange={(v) => setProfile({ ...profile, name: v })} />
                                <InputField label="Email Address" value={profile.email} icon={Mail} onChange={(v) => setProfile({ ...profile, email: v })} />
                                <InputField label="Phone Number" value={profile.phone} icon={Phone} onChange={(v) => setProfile({ ...profile, phone: v })} />
                                <InputField label="Address" value={profile.address} icon={MapPin} onChange={(v) => setProfile({ ...profile, address: v })} />
                            </div>

                            <div className="pt-6 border-t border-gray-50 flex justify-end">
                                <Button onClick={handleSave} disabled={isLoading} className="bg-[#0B1C2D] text-white hover:bg-[#162a3d] px-8 py-3 rounded-lg font-bold shadow-md">
                                    {isLoading ? 'Saving...' : 'Save Profile Changes'}
                                </Button>
                            </div>
                        </CardBody>
                    </Card>
                </div>

                {/* Preferences */}
                <div className="space-y-6">
                    <Card className="rounded-xl border border-gray-100 shadow-sm bg-gray-50 overflow-hidden h-full">
                        <CardBody className="p-8 space-y-8">
                            <div className="space-y-6">
                                <div className="space-y-3">
                                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                                        <ChefHat size={14} /> Dietary Preferences
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {dietaryOptions.map(opt => (
                                            <button
                                                key={opt}
                                                onClick={() => togglePreference(dietary, setDietary, opt)}
                                                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border transition-all
                                                    ${dietary.includes(opt) ? 'bg-[#0B1C2D] text-white border-[#0B1C2D]' : 'bg-white text-gray-500 border-gray-200'}`}
                                            >
                                                {opt}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                                        <Bed size={14} /> Stay Preferences
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {comfortOptions.map(opt => (
                                            <button
                                                key={opt}
                                                onClick={() => togglePreference(comfort, setComfort, opt)}
                                                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border transition-all
                                                    ${comfort.includes(opt) ? 'bg-[#0B1C2D] text-white border-[#0B1C2D]' : 'bg-white text-gray-500 border-gray-200'}`}
                                            >
                                                {opt}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <p className="text-[10px] text-gray-400 italic leading-relaxed text-center mt-auto pt-8 border-t border-gray-200">
                                These preferences help us make your stay more comfortable and personalized.
                            </p>
                        </CardBody>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default ProfileSettings;

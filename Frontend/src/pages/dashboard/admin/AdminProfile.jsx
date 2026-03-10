import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Camera, Save, Trash2, ShieldCheck } from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import axios from 'axios';
import { toast, ToastContainer, Bounce } from 'react-toastify';

const AdminProfile = () => {
    const [user, setUser] = useState({
        name: '',
        email: '',
        image: ''
    });
    const [password, setPassword] = useState('');
    const [profileImage, setProfileImage] = useState(null);
    const [imagePreview, setImagePreview] = useState('');
    const [loading, setLoading] = useState(true);

    const userId = sessionStorage.getItem('userId');

    useEffect(() => {
        fetchUserProfile();
    }, []);

    const fetchUserProfile = async () => {
        try {
            const response = await axios.get(`http://localhost:3000/users/finduser/${userId}`);
            const userData = response.data.data;
            setUser({
                name: userData.name,
                email: userData.email,
                image: userData.image
            });
            if (userData.image) {
                const imgUrl = userData.image.startsWith('http') ? userData.image : `http://localhost:3000${userData.image}`;
                setImagePreview(imgUrl);
            }
            setLoading(false);
        } catch (error) {
            toast.error("Error fetching profile");
            setLoading(false);
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setProfileImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('name', user.name);
        formData.append('email', user.email);
        if (password) formData.append('password', password);
        if (profileImage) formData.append('profileImage', profileImage);

        try {
            const response = await axios.put(`http://localhost:3000/users/updateprofile/${userId}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            if (response.status === 200) {
                toast.success("Profile updated successfully!");
                const updatedUser = response.data.data;
                sessionStorage.setItem('name', updatedUser.name);
                sessionStorage.setItem('email', updatedUser.email);
                if (updatedUser.image) sessionStorage.setItem('userImage', updatedUser.image);

                setPassword('');
                setProfileImage(null);
                // Refresh local state
                setUser({
                    name: updatedUser.name,
                    email: updatedUser.email,
                    image: updatedUser.image
                });
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Update failed");
        }
    };

    const deleteProfileImage = async () => {
        if (window.confirm("Delete profile picture?")) {
            try {
                await axios.delete(`http://localhost:3000/users/deleteprofileimage/${userId}`);
                setImagePreview('');
                setUser({ ...user, image: '' });
                localStorage.removeItem('image');
                toast.success("Picture removed");
            } catch (error) {
                toast.error("Failed to remove picture");
            }
        }
    };

    if (loading) return <div className="p-10 text-center text-gray-400">Loading profile...</div>;

    return (
        <div className="p-4 max-w-4xl mx-auto space-y-8">
            <ToastContainer position="top-right" transition={Bounce} />

            <header className="text-left flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-[#0B1C2D]">Profile Settings</h1>
                    <p className="text-gray-500 text-sm">Update your administrative credentials and identity.</p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-lg border border-emerald-100 mb-1">
                    <ShieldCheck className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Verified Admin</span>
                </div>
            </header>

            <form onSubmit={handleUpdate} className="grid grid-cols-1 md:grid-cols-12 gap-8">
                {/* Left: Avatar Management */}
                <div className="md:col-span-4 space-y-6">
                    <Card className="bg-white border border-gray-100 shadow-sm rounded-2xl overflow-hidden">
                        <CardBody className="p-8 flex flex-col items-center gap-6">
                            <div className="relative group w-32 h-32">
                                <div className="w-full h-full rounded-full overflow-hidden border-4 border-gray-50 shadow-inner bg-gray-100 flex items-center justify-center">
                                    {imagePreview ? (
                                        <img src={imagePreview} alt="Avatar" className="w-full h-full object-cover" />
                                    ) : (
                                        <User className="w-12 h-12 text-gray-300" />
                                    )}
                                </div>
                                <label className="absolute bottom-0 right-0 p-2 bg-[#0B1C2D] text-white rounded-full cursor-pointer shadow-lg hover:bg-[#C9A24D] transition-colors">
                                    <Camera size={16} />
                                    <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" />
                                </label>
                            </div>
                            <div className="text-center">
                                <p className="font-bold text-[#0B1C2D]">{user.name}</p>
                                <p className="text-xs text-gray-400 font-semibold uppercase tracking-tighter">{user.email}</p>
                            </div>
                            {imagePreview && (
                                <button
                                    type="button"
                                    onClick={deleteProfileImage}
                                    className="flex items-center gap-2 text-rose-500 text-[10px] font-bold uppercase hover:text-rose-700 transition-colors"
                                >
                                    <Trash2 size={12} /> Remove Picture
                                </button>
                            )}
                        </CardBody>
                    </Card>
                </div>

                {/* Right: Form Fields */}
                <div className="md:col-span-8 space-y-6">
                    <Card className="bg-white border border-gray-100 shadow-sm rounded-2xl">
                        <CardBody className="p-8 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2 text-left">
                                    <label className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                        <User className="w-3 h-3" /> Full Name
                                    </label>
                                    <input
                                        type="text"
                                        value={user.name}
                                        onChange={(e) => setUser({ ...user, name: e.target.value })}
                                        className="w-full px-4 py-3 border border-gray-100 bg-gray-50 rounded-xl outline-none focus:border-[#C9A24D] font-bold text-[#0B1C2D]"
                                    />
                                </div>
                                <div className="space-y-2 text-left">
                                    <label className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                        <Mail className="w-3 h-3" /> Email Address
                                    </label>
                                    <input
                                        type="email"
                                        value={user.email}
                                        onChange={(e) => setUser({ ...user, email: e.target.value })}
                                        className="w-full px-4 py-3 border border-gray-100 bg-gray-50 rounded-xl outline-none focus:border-[#C9A24D] font-bold text-[#0B1C2D]"
                                    />
                                </div>
                                <div className="space-y-2 text-left md:col-span-2">
                                    <label className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                        <Lock className="w-3 h-3" /> New Password
                                    </label>
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-100 bg-gray-50 rounded-xl outline-none focus:border-[#C9A24D] font-bold"
                                        placeholder="Leave blank to keep current"
                                    />
                                </div>
                            </div>

                            <div className="pt-6 border-t border-gray-50">
                                <Button
                                    type="submit"
                                    className="w-full py-4 rounded-xl bg-[#0B1C2D] text-white hover:bg-[#162a3d] font-bold flex items-center justify-center gap-3 transition-all shadow-md active:scale-95"
                                >
                                    <Save className="w-5 h-5" /> Save Changes
                                </Button>
                            </div>
                        </CardBody>
                    </Card>
                </div>
            </form>
        </div>
    );
};

export default AdminProfile;

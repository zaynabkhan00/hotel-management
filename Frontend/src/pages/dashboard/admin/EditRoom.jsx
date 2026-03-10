import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Card, { CardBody } from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import { Save, Image as ImageIcon, Plus, X, List, Maximize, Users, FileText, ArrowLeft } from 'lucide-react';
import axios from 'axios';
import { Bounce, toast, ToastContainer } from 'react-toastify';
import { useParams, useNavigate } from 'react-router-dom';

const EditRoom = () => {
    const [roomNumber, setroomNumber] = useState('');
    const [roomType, setroomType] = useState('Deluxe Room');
    const [roomPrice, setroomPrice] = useState('');
    const [roomStatus, setroomStatus] = useState('Available');
    const [roomImage, setroomImage] = useState(null);
    const [imagePreview, setImagePreview] = useState('');

    // New fields
    const [description, setDescription] = useState('');
    const [size, setSize] = useState('');
    const [capacity, setCapacity] = useState('');
    const [amenities, setAmenities] = useState([]);
    const [newAmenity, setNewAmenity] = useState('');

    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        fetchRoomDetails();
    }, [id]);

    const fetchRoomDetails = async () => {
        try {
            const response = await axios.get(`http://localhost:3000/rooms/findrooms/${id}`);
            const res = response.data.data;
            setroomNumber(res.roomNumber);
            setroomType(res.roomType);
            setroomPrice(res.roomPrice);
            setroomStatus(res.roomStatus);
            setDescription(res.description || '');
            setSize(res.size || '');
            setCapacity(res.capacity || '');
            setAmenities(res.amenities || []);

            if (res.roomImage) {
                const imgUrl = res.roomImage.startsWith('http') ? res.roomImage : `http://localhost:3000${res.roomImage}`;
                setImagePreview(imgUrl);
            }
        } catch (error) {
            toast.error("Failed to load room data");
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setroomImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const addAmenity = () => {
        if (newAmenity.trim() && !amenities.includes(newAmenity.trim())) {
            setAmenities([...amenities, newAmenity.trim()]);
            setNewAmenity('');
        }
    };

    const removeAmenity = (index) => {
        setAmenities(amenities.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('roomNumber', roomNumber);
        formData.append('roomType', roomType);
        formData.append('roomPrice', roomPrice);
        formData.append('roomStatus', roomStatus);
        if (roomImage) formData.append('roomImage', roomImage);
        formData.append('description', description);
        formData.append('size', size);
        formData.append('capacity', capacity);
        formData.append('amenities', JSON.stringify(amenities));

        try {
            const response = await axios.put(`http://localhost:3000/rooms/updaterooms/${id}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            if (response.status === 200) {
                toast.success('Room updated successfully');
                setTimeout(() => navigate('/admin/rooms'), 1500);
            }
        } catch (e) {
            const errorMsg = e.response?.data?.message || 'Error updating room';
            toast.error(errorMsg);
        }
    };

    return (
        <div className="p-4 max-w-5xl mx-auto space-y-8 text-left">
            <ToastContainer position="top-right" transition={Bounce} autoClose={2000} />

            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-[#0B1C2D]">Update Room Details</h1>
                    <p className="text-gray-500 text-sm">Modify information for Sanctuary #{roomNumber}.</p>
                </div>
                <Button
                    onClick={() => navigate('/admin/rooms')}
                    className="flex items-center gap-2 border border-gray-100 bg-white text-gray-500 hover:text-[#0B1C2D] px-4 py-2 rounded-lg transition-all"
                >
                    <ArrowLeft size={16} /> Back
                </Button>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Column: Image & Basic Info */}
                <div className="lg:col-span-4 space-y-6">
                    <Card className="overflow-hidden bg-white border border-gray-100 shadow-sm rounded-xl">
                        <CardBody className="p-6">
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Current Image</label>
                            <div className="relative group aspect-[4/3] rounded-xl overflow-hidden bg-gray-50 border-2 border-dashed border-gray-200 hover:border-[#C9A24D] transition-all flex items-center justify-center">
                                {imagePreview ? (
                                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="text-center space-y-2">
                                        <ImageIcon className="w-10 h-10 text-gray-300 mx-auto" />
                                        <p className="text-xs font-bold text-gray-400 uppercase">Click to Choose</p>
                                    </div>
                                )}
                                <input
                                    type="file"
                                    onChange={handleImageChange}
                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                    accept="image/*"
                                />
                            </div>
                        </CardBody>
                    </Card>

                    <Card className="bg-white border border-gray-100 shadow-sm rounded-xl">
                        <CardBody className="p-6 space-y-4">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Category</label>
                                <select
                                    value={roomType}
                                    onChange={(e) => setroomType(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-100 bg-gray-50 rounded-lg outline-none focus:border-[#C9A24D] font-bold text-[#0B1C2D]"
                                >
                                    <option value="Deluxe Room">Deluxe Room</option>
                                    <option value="Luxury Suite">Luxury Suite</option>
                                    <option value="Presidential Suite">Presidential Suite</option>
                                    <option value="Garden Villa">Garden Villa</option>
                                    <option value="Standard Room">Standard Room</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Operational Status</label>
                                <select
                                    value={roomStatus}
                                    onChange={(e) => setroomStatus(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-100 bg-gray-50 rounded-lg outline-none focus:border-[#C9A24D] font-bold text-[#0B1C2D]"
                                >
                                    <option value="Available">Available</option>
                                    <option value="Occupied">Occupied</option>
                                    <option value="Needs Cleaning">Needs Cleaning</option>
                                    <option value="Maintenance">Maintenance</option>
                                </select>
                            </div>
                        </CardBody>
                    </Card>
                </div>

                {/* Right Column: Detailed Specs */}
                <div className="lg:col-span-8 space-y-6">
                    <Card className="bg-white border border-gray-100 shadow-sm rounded-xl">
                        <CardBody className="p-8 space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="space-y-2">
                                    <label className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                        Room Number
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={roomNumber}
                                        onChange={(e) => setroomNumber(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-100 bg-gray-50 rounded-lg outline-none focus:border-[#C9A24D] font-bold"
                                        placeholder="e.g. 305"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                        Rate ($)
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        value={roomPrice}
                                        onChange={(e) => setroomPrice(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-100 bg-gray-50 rounded-lg outline-none focus:border-[#C9A24D] font-bold"
                                        placeholder="250"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                        Capacity
                                    </label>
                                    <input
                                        type="text"
                                        value={capacity}
                                        onChange={(e) => setCapacity(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-100 bg-gray-50 rounded-lg outline-none focus:border-[#C9A24D] font-bold"
                                        placeholder="2 Persons"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                    <FileText className="w-3 h-3" /> Description
                                </label>
                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    rows={4}
                                    className="w-full px-4 py-3 border border-gray-100 bg-gray-50 rounded-lg outline-none focus:border-[#C9A24D] font-medium text-sm"
                                    placeholder="Enter a detailed description..."
                                />
                            </div>

                            <div className="space-y-4">
                                <label className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                    <Plus className="w-3 h-3" /> Features
                                </label>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={newAmenity}
                                        onChange={(e) => setNewAmenity(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addAmenity())}
                                        className="flex-1 px-4 py-2 border border-gray-100 bg-gray-50 rounded-lg outline-none focus:border-[#C9A24D] text-sm"
                                        placeholder="Add feature"
                                    />
                                    <button
                                        type="button"
                                        onClick={addAmenity}
                                        className="px-4 py-2 bg-[#0B1C2D] text-white rounded-lg transition-all font-bold text-xs"
                                    >
                                        Add
                                    </button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {amenities.map((amenity, idx) => (
                                        <span key={idx} className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 text-[#0B1C2D] rounded-full text-[10px] font-bold">
                                            {amenity}
                                            <X className="w-3 h-3 cursor-pointer hover:text-red-500" onClick={() => removeAmenity(idx)} />
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-6 border-t border-gray-50">
                                <Button
                                    type="submit"
                                    className="w-full py-4 rounded-xl bg-[#0B1C2D] text-white hover:bg-[#162a3d] font-bold flex items-center justify-center gap-3 transition-all shadow-lg active:scale-95"
                                >
                                    <Save className="w-5 h-5" /> Commit Changes
                                </Button>
                            </div>
                        </CardBody>
                    </Card>
                </div>
            </form>
        </div>
    );
};

export default EditRoom;
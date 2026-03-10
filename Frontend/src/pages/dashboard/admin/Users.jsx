import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Edit, Shield } from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import axios from 'axios';
import { toast, ToastContainer, Bounce } from 'react-toastify';
import Button from '../../../components/ui/Button';

const Users = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editUser, setEditUser] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showCredentialsModal, setShowCredentialsModal] = useState(false);
    const [staffCredentials, setStaffCredentials] = useState(null);
    const [newStaff, setNewStaff] = useState({
        name: '',
        email: '',
        password: '',
        role: 'Receptionist',
        phoneNumber: '',
        address: ''
    });

    const fetchUsers = async () => {
        try {
            const token = sessionStorage.getItem('token');
            const userRole = sessionStorage.getItem('role');

            // Validate token and role before making request
            if (!token) {
                toast.error("Authentication required. Please login again.");
                setLoading(false);
                return;
            }

            if (userRole !== 'Admin') {
                toast.error("Access denied. Admin privileges required.");
                setLoading(false);
                return;
            }

            const response = await axios.get("http://localhost:3000/users/getusers", {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.data && response.data.data) {
                setUsers(response.data.data);
            }
        } catch (error) {
            console.error("Error fetching users:", error);

            // Handle specific error cases
            if (error.response?.status === 403) {
                toast.error("Access denied. Your session may have expired. Please login again.");
                // Optionally redirect to login
                setTimeout(() => {
                    sessionStorage.clear();
                    window.location.href = '/login';
                }, 2000);
            } else if (error.response?.status === 401) {
                toast.error("Authentication failed. Please login again.");
                setTimeout(() => {
                    sessionStorage.clear();
                    window.location.href = '/login';
                }, 2000);
            } else {
                toast.error(error.response?.data?.message || "Failed to load users");
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handlerDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this user?")) {
            try {
                const token = sessionStorage.getItem('token');
                await axios.delete(`http://localhost:3000/users/deleteuser/${id}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                setUsers(users.filter(user => user._id !== id));
                toast.success("User deleted successfully");
            } catch (error) {
                console.error("Error deleting user:", error);
                if (error.response?.status === 403 || error.response?.status === 401) {
                    toast.error("Session expired. Please login again.");
                } else {
                    toast.error("Failed to delete user");
                }
            }
        }
    }

    const handlerAddStaff = async (e) => {
        e.preventDefault();
        try {
            const token = sessionStorage.getItem('token');
            const response = await axios.post("http://localhost:3000/users/add-staff", newStaff, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (response.status === 201) {
                // Show credentials modal instead of toast
                setStaffCredentials(response.data.data);
                setShowAddModal(false);
                setShowCredentialsModal(true);
                setNewStaff({ name: '', email: '', password: '', role: 'Receptionist', phoneNumber: '', address: '' });
                fetchUsers();
            }
        } catch (error) {
            console.error("Error adding staff:", error);
            if (error.response?.status === 403 || error.response?.status === 401) {
                toast.error("Session expired. Please login again.");
            } else {
                toast.error(error.response?.data?.message || "Failed to add staff");
            }
        }
    };

    const handlerUpdate = async (e) => {
        e.preventDefault();
        if (!editUser) return;

        try {
            const token = sessionStorage.getItem('token');
            const response = await axios.put(`http://localhost:3000/users/updateuser/${editUser._id}`, {
                name: editUser.name,
                email: editUser.email,
                password: editUser.newPassword, // Send new password if set
                role: editUser.role,
                status: editUser.status,
                phoneNumber: editUser.phoneNumber,
                address: editUser.address,
                idProof: editUser.idProof,
                preferences: editUser.preferences
            }, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.status === 200) {
                toast.success("User updated successfully");
                setEditUser(null);
                fetchUsers();
            }
        } catch (error) {
            console.error("Error updating user:", error);
            if (error.response?.status === 403 || error.response?.status === 401) {
                toast.error("Session expired. Please login again.");
            } else {
                toast.error("Failed to update user");
            }
        }
    };

    const getUserStatusColor = (status) => {
        switch (status) {
            case 'Active': return 'bg-green-100 text-green-700 border-green-200';
            case 'InActive': return 'bg-red-100 text-red-700 border-red-200';
            default: return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    return (
        <div className="p-4 space-y-8 max-w-7xl mx-auto">
            <ToastContainer position="top-right" transition={Bounce} />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-[#0B1C2D]">User Management</h1>
                    <p className="text-gray-500 text-sm">Manage staff and guest account access and roles.</p>
                </div>
                <Button
                    onClick={() => setShowAddModal(true)}
                    className="bg-[#0B1C2D] hover:bg-[#152e4a] w-max"
                >
                    + Add Staff Member
                </Button>
            </div>

            <Card className="rounded-xl border border-gray-100 shadow-sm overflow-hidden bg-white">
                <CardBody className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b border-gray-100">
                                <tr>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">User</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase">Email</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase text-center">Status</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase text-center">Role</th>
                                    <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {loading ? (
                                    <tr>
                                        <td colSpan="5" className="py-10 text-center text-gray-400">Loading users...</td>
                                    </tr>
                                ) : users.length > 0 ? (
                                    users.map((user) => (
                                        <tr key={user._id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-4">
                                                    <img
                                                        src={user.image ? `http://localhost:3000${user.image}` : `https://ui-avatars.com/api/?name=${user.name}&background=0B1C2D&color=C9A24D`}
                                                        alt={user.name}
                                                        className="w-10 h-10 rounded-full border border-gray-200"
                                                    />
                                                    <span className="font-bold text-[#0B1C2D]">{user.name}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-gray-600 font-mono text-sm">{user.email}</td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={`px-3 py-1 text-[10px] font-bold uppercase rounded-full border ${getUserStatusColor(user.status || 'Active')}`}>
                                                    {user.status || 'Active'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={`px-3 py-1 text-[10px] font-bold uppercase rounded-full border flex items-center justify-center gap-1 w-max mx-auto
                                                    ${user.role === 'Admin' ? 'bg-[#0B1C2D] text-[#C9A24D]' : 'bg-gray-50 text-gray-500'}`}>
                                                    {user.role === 'Admin' && <Shield size={10} />}
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex justify-center gap-2">
                                                    <button onClick={() => setEditUser(user)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                                                        <Edit size={18} />
                                                    </button>
                                                    <button onClick={() => handlerDelete(user._id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all">
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="py-10 text-center text-gray-400">No users found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardBody>
            </Card>

            {/* Add Staff Modal */}
            <AnimatePresence>
                {showAddModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-2xl"
                        >
                            <h2 className="text-2xl font-bold text-[#0B1C2D] mb-6">Register New Staff</h2>
                            <form onSubmit={handlerAddStaff} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Full Name</label>
                                        <input
                                            required
                                            type="text"
                                            value={newStaff.name}
                                            onChange={(e) => setNewStaff({ ...newStaff, name: e.target.value })}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-[#C9A24D] font-semibold"
                                            placeholder="Enter full name"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Email Address</label>
                                        <input
                                            required
                                            type="email"
                                            value={newStaff.email}
                                            onChange={(e) => setNewStaff({ ...newStaff, email: e.target.value })}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-[#C9A24D] font-semibold"
                                            placeholder="staff@luxurystay.com"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Permanent Password</label>
                                        <input
                                            required
                                            type="text"
                                            value={newStaff.password}
                                            onChange={(e) => setNewStaff({ ...newStaff, password: e.target.value })}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-[#C9A24D] font-semibold"
                                            placeholder="Create a secure password"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Role</label>
                                        <select
                                            value={newStaff.role}
                                            onChange={(e) => setNewStaff({ ...newStaff, role: e.target.value })}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-[#C9A24D] font-semibold"
                                        >
                                            <option value="Receptionist">Receptionist</option>
                                            <option value="Housekeeping">Housekeeping</option>
                                            <option value="Concierge">Concierge</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Phone Number</label>
                                        <input
                                            type="text"
                                            value={newStaff.phoneNumber}
                                            onChange={(e) => setNewStaff({ ...newStaff, phoneNumber: e.target.value })}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-[#C9A24D] font-semibold"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Address</label>
                                        <input
                                            type="text"
                                            value={newStaff.address}
                                            onChange={(e) => setNewStaff({ ...newStaff, address: e.target.value })}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-[#C9A24D] font-semibold"
                                        />
                                    </div>
                                </div>
                                <div className="flex justify-end gap-3 mt-6">
                                    <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 text-sm font-bold text-gray-500">Cancel</button>
                                    <Button type="submit" className="bg-[#0B1C2D] hover:bg-[#152e4a]">Register Staff</Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Credentials Display Modal */}
            <AnimatePresence>
                {showCredentialsModal && staffCredentials && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-md"
                        >
                            <h2 className="text-2xl font-bold text-[#0B1C2D] mb-4">✅ Staff Added Successfully</h2>
                            <p className="text-sm text-gray-500 mb-6">Share these credentials with the staff member:</p>

                            <div className="bg-gray-50 border-2 border-[#C9A24D] rounded-lg p-6 space-y-3">
                                <div>
                                    <p className="text-xs font-bold text-gray-400 uppercase">Name</p>
                                    <p className="text-lg font-bold text-[#0B1C2D]">{staffCredentials.name}</p>
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-gray-400 uppercase">Role</p>
                                    <p className="text-lg font-bold text-[#C9A24D]">{staffCredentials.role}</p>
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-gray-400 uppercase">Email (Login ID)</p>
                                    <p className="text-sm font-mono bg-white px-3 py-2 rounded border">{staffCredentials.email}</p>
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-gray-400 uppercase">Password</p>
                                    <p className="text-sm font-mono bg-white px-3 py-2 rounded border">{staffCredentials.password}</p>
                                </div>
                            </div>

                            <div className="mt-6 flex justify-end">
                                <Button
                                    onClick={() => {
                                        setShowCredentialsModal(false);
                                        setStaffCredentials(null);
                                    }}
                                    className="bg-[#0B1C2D] hover:bg-[#152e4a]"
                                >
                                    Done
                                </Button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Edit User Modal */}
            <AnimatePresence>
                {editUser && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-md"
                        >
                            <h2 className="text-2xl font-bold text-[#0B1C2D] mb-6">Edit User</h2>
                            <form onSubmit={handlerUpdate} className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Full Name</label>
                                    <input
                                        type="text"
                                        value={editUser.name}
                                        onChange={(e) => setEditUser({ ...editUser, name: e.target.value })}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-[#C9A24D] font-semibold"
                                    />
                                </div>

                                {/* Email & Password fields - Show for Staff roles only */}
                                {['Receptionist', 'Housekeeping', 'Concierge', 'Staff'].includes(editUser.role) && (
                                    <>
                                        <div>
                                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Email Address</label>
                                            <input
                                                type="email"
                                                value={editUser.email}
                                                onChange={(e) => setEditUser({ ...editUser, email: e.target.value })}
                                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-[#C9A24D] font-semibold"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">
                                                New Password <span className="text-gray-400 font-normal">(leave blank to keep current)</span>
                                            </label>
                                            <input
                                                type="text"
                                                value={editUser.newPassword || ''}
                                                onChange={(e) => setEditUser({ ...editUser, newPassword: e.target.value })}
                                                placeholder="Enter new password"
                                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-[#C9A24D] font-semibold"
                                            />
                                        </div>
                                    </>
                                )}

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Role</label>
                                        <select
                                            value={editUser.role}
                                            onChange={(e) => setEditUser({ ...editUser, role: e.target.value })}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-[#C9A24D] font-semibold"
                                        >
                                            <option value="Guest">Guest</option>
                                            <option value="User">User</option>
                                            <option value="Receptionist">Receptionist</option>
                                            <option value="Housekeeping">Housekeeping</option>
                                            <option value="Concierge">Concierge</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Status</label>
                                        <select
                                            value={editUser.status || 'Active'}
                                            onChange={(e) => setEditUser({ ...editUser, status: e.target.value })}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-[#C9A24D] font-semibold"
                                        >
                                            <option value="Active">Active</option>
                                            <option value="InActive">InActive</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="flex justify-end gap-3 mt-6">
                                    <button type="button" onClick={() => setEditUser(null)} className="px-4 py-2 text-sm font-bold text-gray-500">Cancel</button>
                                    <Button type="submit">Update User</Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Users;
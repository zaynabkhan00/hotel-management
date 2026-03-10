import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, BarChart, Bar, Legend
} from 'recharts';
import { TrendingUp, Users, BedDouble, FileText, Target, PieChart as PieIcon, BarChart3 } from 'lucide-react';
import Card, { CardBody } from '../../../components/ui/Card';
import axios from 'axios';

const Analytics = () => {
    const [revenueData, setRevenueData] = useState([]);
    const [occupancyData, setOccupancyData] = useState([]);
    const [stats, setStats] = useState({ users: 0, rooms: 0, bookings: 0, invoices: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [rev, occ, intelligence] = await Promise.all([
                    axios.get("http://localhost:3000/analytics/revenue-trends"),
                    axios.get("http://localhost:3000/analytics/occupancy-stats"),
                    axios.get("http://localhost:3000/analytics/operational-intelligence")
                ]);

                setRevenueData(rev.data.data);
                setOccupancyData(occ.data.data);
                setStats(intelligence.data.data);
            } catch (e) {
                console.error("Intelligence fetch error:", e);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const COLORS = ['#C9A24D', '#0B1C2D', '#22C55E', '#EF4444', '#6366F1'];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    if (loading) return (
        <div className="p-20 text-center space-y-4">
            <div className="w-12 h-12 border-2 border-[#C9A24D] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest italic">Decrypting Establishment Intelligence...</p>
        </div>
    );

    return (
        <div className="p-4 md:p-8 space-y-10 max-w-7xl mx-auto">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-gray-100 pb-10">
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[#C9A24D] text-[10px] font-black uppercase tracking-[0.4em]">
                        <BarChart3 size={14} /> Intelligence Suite
                    </div>
                    <h1 className="text-4xl font-serif font-bold text-[#0B1C2D]">Operational Analytics</h1>
                    <p className="text-slate-500 max-w-md">Transforming sanctuary operational data into actionable financial narratives.</p>
                </div>
            </header>

            {/* Quick Metrics */}
            <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Directory Size', val: stats.users, icon: Users, color: 'indigo' },
                    { label: 'Unit Inventory', val: stats.rooms, icon: BedDouble, color: 'emerald' },
                    { label: 'Protocols Active', val: stats.bookings, icon: Target, color: 'rose' },
                    { label: 'Fiscal Manifests', val: stats.invoices, icon: FileText, color: 'amber' },
                ].map((stat, i) => (
                    <motion.div key={i} variants={itemVariants}>
                        <Card className="h-full border-none shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden relative group">
                            <div className={`absolute top-0 left-0 w-1 h-full bg-${stat.color}-500`} />
                            <CardBody className="p-8">
                                <div className="flex items-start justify-between">
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-black tracking-widest text-gray-400 uppercase opacity-60">{stat.label}</p>
                                        <h3 className="text-3xl font-serif font-bold text-[#0B1C2D] tabular-nums">{stat.val}</h3>
                                    </div>
                                    <div className={`p-4 text-${stat.color}-600 rounded-2xl bg-${stat.color}-50 group-hover:scale-110 transition-transform`}><stat.icon size={24} /></div>
                                </div>
                            </CardBody>
                        </Card>
                    </motion.div>
                ))}
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Revenue Trend */}
                <motion.div variants={itemVariants} initial="hidden" animate="visible" className="lg:col-span-2">
                    <Card className="rounded-[2.5rem] border-none shadow-2xl bg-white overflow-hidden h-[500px]">
                        <CardBody className="p-10 h-full flex flex-col">
                            <div className="flex justify-between items-center mb-10">
                                <h3 className="text-xl font-serif font-bold text-[#0B1C2D] flex items-center gap-3">
                                    <TrendingUp className="text-[#C9A24D]" /> Revenue Narrative
                                </h3>
                                <div className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Monthly Settlement Trend</div>
                            </div>
                            <div className="flex-1 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={revenueData}>
                                        <defs>
                                            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#C9A24D" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#C9A24D" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                                        <XAxis
                                            dataKey="name"
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: '#94A3B8', fontSize: 10, fontWeight: 800 }}
                                            dy={10}
                                        />
                                        <YAxis
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: '#94A3B8', fontSize: 10, fontWeight: 800 }}
                                            tickFormatter={(val) => `$${val.toLocaleString()}`}
                                        />
                                        <Tooltip
                                            contentStyle={{
                                                borderRadius: '20px',
                                                border: 'none',
                                                boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                                                fontSize: '12px',
                                                fontWeight: '700'
                                            }}
                                        />
                                        <Area type="monotone" dataKey="revenue" stroke="#C9A24D" strokeWidth={4} fillOpacity={1} fill="url(#colorRevenue)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </CardBody>
                    </Card>
                </motion.div>

                {/* Occupancy Pie */}
                <motion.div variants={itemVariants} initial="hidden" animate="visible">
                    <Card className="rounded-[2.5rem] border-none shadow-2xl bg-[#0B1C2D] text-white overflow-hidden h-[500px]">
                        <CardBody className="p-10 h-full flex flex-col">
                            <h3 className="text-xl font-serif font-bold text-white mb-10 flex items-center gap-3">
                                <PieIcon className="text-[#C9A24D]" /> Occupancy Heatmap
                            </h3>
                            <div className="flex-1 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={occupancyData}
                                            innerRadius={80}
                                            outerRadius={120}
                                            paddingAngle={8}
                                            dataKey="value"
                                        >
                                            {occupancyData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} cornerRadius={10} />
                                            ))}
                                        </Pie>
                                        <Tooltip
                                            contentStyle={{ color: '#000', borderRadius: '15px' }}
                                        />
                                        <Legend
                                            verticalAlign="bottom"
                                            align="center"
                                            iconType="circle"
                                            formatter={(value) => <span className="text-[10px] font-black uppercase tracking-widest text-white/60 ml-2">{value}</span>}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </CardBody>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
};

export default Analytics;

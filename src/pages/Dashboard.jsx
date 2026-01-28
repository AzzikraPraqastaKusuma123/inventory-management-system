import React, { useMemo } from 'react';
import StatCard from '../components/StatCard';
import { Laptop, Mouse, DollarSign, ShoppingBag, AlertCircle, TrendingUp, Package, ArrowRight, Wallet, Activity, Plus } from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { useData } from '../context/DataContext';

const Dashboard = () => {
    const { stats, accessories, getMonthlyRevenue, orders } = useData();

    // Get REAL data from logic
    const revenueData = useMemo(() => getMonthlyRevenue(), [getMonthlyRevenue]);

    // Find low stock items dynamically
    const stockAlerts = accessories
        .filter(item => item.stock <= 5)
        .map(item => ({
            name: item.name,
            status: item.stock === 0 ? 'Habis' : 'Stok Menipis',
            stock: item.stock,
            color: item.stock === 0 ? 'text-red-600 bg-red-50' : 'text-orange-600 bg-orange-50'
        }))
        .slice(0, 3);

    const formatCurrency = (val) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumSignificantDigits: 3 }).format(val);
    };

    const recentOrders = orders.slice(0, 4);

    return (
        <div className="flex flex-col gap-8 fade-in pb-12">

            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-indigo-600 to-violet-600 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10 flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">Selamat Datang, Admin! 👋</h1>
                        <p className="opacity-90">Berikut adalah ringkasan performa bisnis Anda hari ini.</p>
                    </div>
                    <div className="flex gap-3">
                        <button className="btn btn-ghost flex items-center gap-2">
                            <Activity size={18} /> Laporan Harian
                        </button>
                        <button className="btn btn-white font-bold flex items-center gap-2">
                            <Plus size={18} /> Input Barang
                        </button>
                    </div>
                </div>
                {/* Decorative Shapes via CSS would be here, simulated with absolute divs */}
                <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '200px', height: '200px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%' }}></div>
                <div style={{ position: 'absolute', bottom: '-20px', left: '20%', width: '100px', height: '100px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }}></div>
            </div>

            {/* Stats Cards */}
            <div className="grid gap-6" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
                <StatCard
                    title="Total Pendapatan"
                    value={formatCurrency(stats.totalRevenue)}
                    icon={Wallet}
                    trend="up"
                    trendValue="+12.5%"
                    color="indigo"
                />
                <StatCard
                    title="Laptop Terjual"
                    value={stats.totalLaptopSold}
                    icon={ShoppingBag}
                    trend="up"
                    trendValue="+5 Order"
                    color="green"
                />
                <StatCard
                    title="Stok Ready"
                    value={stats.totalLaptopReady}
                    icon={Laptop}
                    trend="neutral"
                    trendValue="Available"
                    color="blue"
                />
                <StatCard
                    title="Stok Menipis"
                    value={stats.itemsLowStock}
                    icon={AlertCircle}
                    trend={stats.itemsLowStock > 0 ? "down" : "neutral"}
                    trendValue="Perlu Restock"
                    color="orange"
                />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

                {/* Main Chart Section */}
                <div className="xl:col-span-2 flex flex-col gap-6">
                    <div className="card flex-col" style={{ minHeight: '440px', padding: '24px' }}>
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <h3 className="heading-md text-gray-900">Analisis Pendapatan</h3>
                                <p className="text-sm text-secondary">Grafik pemasukan 5 bulan terakhir secara real-time.</p>
                            </div>
                            <select className="bg-gray-50 border border-gray-200 rounded-lg p-2 text-sm font-medium outline-none cursor-pointer hover:bg-gray-100 transition">
                                <option>6 Bulan Terakhir</option>
                                <option>Tahun Ini</option>
                            </select>
                        </div>

                        <div style={{ flex: 1, width: '100%', minHeight: '300px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={revenueData}>
                                    <defs>
                                        <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.15} />
                                            <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 13, fontWeight: 500 }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 13 }} tickFormatter={(value) => `${value / 1000000}M`} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                                        formatter={(value) => [formatCurrency(value), "Pendapatan"]}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="revenue"
                                        stroke="#4f46e5"
                                        strokeWidth={3}
                                        fillOpacity={1}
                                        fill="url(#colorSales)"
                                        activeDot={{ r: 6, strokeWidth: 0, fill: '#4f46e5' }}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Right Sidebar Section */}
                <div className="flex flex-col gap-6">

                    {/* Actionable Alerts */}
                    <div className="card flex-col">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="heading-md flex items-center gap-2">
                                <AlertCircle size={20} className="text-orange-500" />
                                Perlu Perhatian
                            </h3>
                            <span className="text-xs font-bold bg-orange-100 text-orange-700 px-2 py-1 rounded-full">{stockAlerts.length}</span>
                        </div>

                        <div className="flex flex-col gap-3">
                            {stockAlerts.length > 0 ? stockAlerts.map((item, idx) => (
                                <div key={idx} className="flex items-center justify-between p-3 rounded-xl border border-dashed border-gray-200 hover:bg-gray-50 transition">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-2 h-2 rounded-full ${item.status === 'Habis' ? 'bg-red-500' : 'bg-orange-500'}`}></div>
                                        <div>
                                            <div className="font-semibold text-sm text-gray-900">{item.name}</div>
                                            <div className="text-xs text-secondary">Sisa Stok: <span className="font-bold text-gray-900">{item.stock}</span></div>
                                        </div>
                                    </div>
                                    <button className="btn-link text-xs font-bold">Restock</button>
                                </div>
                            )) : (
                                <div className="py-8 text-center bg-green-50 rounded-xl border border-green-100">
                                    <p className="text-sm font-medium text-green-700">Semua Stok Aman 👍</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Recent Transactions */}
                    <div className="card flex-col flex-1">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="heading-md">Transaksi Baru</h3>
                            <ArrowRight size={18} className="text-gray-400 cursor-pointer hover:text-indigo-600 transition" />
                        </div>

                        <div className="flex flex-col gap-0">
                            {recentOrders.map((order, idx) => (
                                <div key={order.id} className={`flex items-center gap-4 py-3 ${idx !== recentOrders.length - 1 ? 'border-b border-gray-50' : ''}`}>
                                    <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-sm">
                                        {order.customer.charAt(0)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="text-sm font-bold text-gray-900 truncate">{order.customer}</div>
                                        <div className="text-xs text-secondary truncate">{order.items}</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-sm font-bold text-indigo-600">{formatCurrency(order.total).split(',')[0]}</div>
                                        <div className="text-[10px] text-gray-400">{order.dateString || 'Hari ini'}</div>
                                    </div>
                                </div>
                            ))}
                            {recentOrders.length === 0 && <div className="text-center py-4 text-gray-400 text-sm">Belum ada transaksi</div>}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Dashboard;

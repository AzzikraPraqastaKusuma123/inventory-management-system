import React, { useMemo } from 'react';
import { FileText, Download, TrendingUp, DollarSign, Package, Calendar } from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
    PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import { useData } from '../context/DataContext';

const Reports = () => {
    const { getMonthlyRevenue, laptops, accessories, orders } = useData();

    // 1. Revenue Data
    const revenueData = useMemo(() => getMonthlyRevenue(), [getMonthlyRevenue]);

    // 2. Inventory Value by Category
    const inventoryValue = useMemo(() => {
        const laptopValue = laptops.reduce((acc, l) => acc + (l.status === 'Ready' ? l.price : 0), 0);
        const accValue = accessories.reduce((acc, a) => acc + (a.stock * a.price), 0);

        return [
            { name: 'Laptop Ready', value: laptopValue, color: '#6366F1' },
            { name: 'Aksesoris', value: accValue, color: '#10B981' }
        ];
    }, [laptops, accessories]);

    // 3. Sales Performance
    const salesPerformance = useMemo(() => {
        const delivered = orders.filter(o => o.status === 'Delivered').length;
        const ordered = orders.filter(o => o.status === 'Ordered').length;
        const cancelled = orders.filter(o => o.status === 'Cancelled').length;

        return [
            { name: 'Delivered', value: delivered, color: '#10B981' },
            { name: 'Processing', value: ordered, color: '#3B82F6' },
            { name: 'Cancelled', value: cancelled, color: '#EF4444' }
        ];
    }, [orders]);

    const formatCurrency = (val) => new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumSignificantDigits: 3
    }).format(val);

    const totalAssets = inventoryValue.reduce((sum, item) => sum + item.value, 0);
    const totalRevenue = revenueData.reduce((sum, item) => sum + item.revenue, 0);

    return (
        <div className="flex flex-col gap-8 fade-in pb-12">

            {/* Header Section */}
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="heading-lg mb-2">Laporan & Analitik Bisnis</h2>
                    <p className="text-secondary">Ringkasan performa dan insight data real-time</p>
                </div>
                <div className="flex gap-3">
                    <button className="btn btn-secondary flex items-center gap-2">
                        <Calendar size={18} />
                        Filter Periode
                    </button>
                    <button className="btn btn-primary flex items-center gap-2 shadow-lg">
                        <Download size={18} />
                        Export PDF
                    </button>
                </div>
            </div>

            {/* Key Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card" style={{ background: 'linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 100%)', border: 'none' }}>
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <p className="text-sm font-medium text-gray-600 mb-1">Total Pendapatan</p>
                            <h3 className="text-2xl font-bold text-gray-900">{formatCurrency(totalRevenue)}</h3>
                        </div>
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #6366F1, #4F46E5)' }}>
                            <DollarSign size={24} color="white" />
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                        <span className="text-green-600 font-bold flex items-center gap-1">
                            <TrendingUp size={14} /> +12.5%
                        </span>
                        <span className="text-gray-500">vs bulan lalu</span>
                    </div>
                </div>

                <div className="card" style={{ background: 'linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)', border: 'none' }}>
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <p className="text-sm font-medium text-gray-600 mb-1">Nilai Aset Stok</p>
                            <h3 className="text-2xl font-bold text-gray-900">{formatCurrency(totalAssets)}</h3>
                        </div>
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #10B981, #059669)' }}>
                            <Package size={24} color="white" />
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                        <span className="text-green-600 font-bold">Inventaris Aktif</span>
                    </div>
                </div>

                <div className="card" style={{ background: 'linear-gradient(135deg, #FFF7ED 0%, #FFEDD5 100%)', border: 'none' }}>
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <p className="text-sm font-medium text-gray-600 mb-1">Total Transaksi</p>
                            <h3 className="text-2xl font-bold text-gray-900">{orders.length}</h3>
                        </div>
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #F59E0B, #D97706)' }}>
                            <FileText size={24} color="white" />
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                        <span className="text-blue-600 font-bold">{orders.filter(o => o.status === 'Delivered').length} Selesai</span>
                    </div>
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Revenue Trend */}
                <div className="card">
                    <div className="card-header">
                        <h3 className="heading-md">Tren Pendapatan Bulanan</h3>
                        <p className="text-sm text-secondary mt-1">Performa penjualan 5 bulan terakhir</p>
                    </div>
                    <ResponsiveContainer width="100%" height={320}>
                        <BarChart data={revenueData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                            <XAxis
                                dataKey="name"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#9CA3AF', fontSize: 12, fontWeight: 500 }}
                                dy={10}
                            />
                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#9CA3AF', fontSize: 12 }}
                                tickFormatter={(val) => `${val / 1000000}M`}
                            />
                            <Tooltip
                                cursor={{ fill: 'rgba(99, 102, 241, 0.05)' }}
                                contentStyle={{
                                    borderRadius: '12px',
                                    border: 'none',
                                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                                    padding: '12px'
                                }}
                                formatter={(val) => [formatCurrency(val), "Pendapatan"]}
                            />
                            <Bar
                                dataKey="revenue"
                                fill="url(#colorRevenue)"
                                radius={[8, 8, 0, 0]}
                                maxBarSize={60}
                            />
                            <defs>
                                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#6366F1" stopOpacity={1} />
                                    <stop offset="100%" stopColor="#4F46E5" stopOpacity={0.8} />
                                </linearGradient>
                            </defs>
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Inventory Distribution */}
                <div className="card">
                    <div className="card-header">
                        <h3 className="heading-md">Distribusi Nilai Inventaris</h3>
                        <p className="text-sm text-secondary mt-1">Breakdown aset berdasarkan kategori</p>
                    </div>
                    <ResponsiveContainer width="100%" height={320}>
                        <PieChart>
                            <Pie
                                data={inventoryValue}
                                cx="50%"
                                cy="50%"
                                innerRadius={70}
                                outerRadius={110}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {inventoryValue.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                                formatter={(val) => formatCurrency(val)}
                            />
                            <Legend
                                verticalAlign="bottom"
                                height={36}
                                iconType="circle"
                                wrapperStyle={{ fontSize: '14px', fontWeight: 500 }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                {/* Sales Status */}
                <div className="card lg:col-span-2">
                    <div className="card-header">
                        <h3 className="heading-md">Status Pesanan</h3>
                        <p className="text-sm text-secondary mt-1">Distribusi status transaksi</p>
                    </div>
                    <div className="grid grid-cols-3 gap-6 mt-4">
                        {salesPerformance.map((item, idx) => (
                            <div key={idx} className="flex flex-col items-center p-6 rounded-xl border-2 border-dashed hover:border-solid transition-all" style={{ borderColor: item.color }}>
                                <div className="w-16 h-16 rounded-full flex items-center justify-center mb-3" style={{ background: `${item.color}15` }}>
                                    <span className="text-3xl font-bold" style={{ color: item.color }}>{item.value}</span>
                                </div>
                                <p className="text-sm font-semibold text-gray-700">{item.name}</p>
                                <p className="text-xs text-gray-500 mt-1">{((item.value / orders.length) * 100).toFixed(1)}% dari total</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Summary Footer */}
            <div className="card" style={{ background: 'linear-gradient(135deg, #F8FAFC 0%, #EEF2FF 100%)', border: 'none' }}>
                <div className="flex items-center justify-between">
                    <div>
                        <h4 className="heading-sm mb-2">Laporan Terakhir Diperbarui</h4>
                        <p className="text-sm text-secondary">
                            {new Date().toLocaleDateString('id-ID', {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                            })}
                        </p>
                    </div>
                    <button className="btn btn-primary flex items-center gap-2">
                        <Download size={18} />
                        Download Laporan Lengkap
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Reports;

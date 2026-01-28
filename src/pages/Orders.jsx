import React, { useState } from 'react';
import { Package, CheckCircle, XCircle, Search, Eye, Trash2, Plus, Calendar, User, Box, X } from 'lucide-react';
import { useData } from '../context/DataContext';

const Orders = () => {
    const { orders, addOrder, updateOrder, deleteOrder, laptops, accessories } = useData();
    const [filterStatus, setFilterStatus] = useState('All');
    const [showModal, setShowModal] = useState(false);
    const [showDetailModal, setShowDetailModal] = useState(null);

    const [customerName, setCustomerName] = useState('');
    const [selectedItemType, setSelectedItemType] = useState('accessory');
    const [selectedItemId, setSelectedItemId] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [notes, setNotes] = useState('');

    const formatCurrency = (val) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumSignificantDigits: 3 }).format(val);
    const filteredOrders = orders.filter(order => filterStatus === 'All' || order.status === filterStatus);

    const handleCreateOrder = (e) => {
        e.preventDefault();
        let itemPrice = 0;
        let itemName = '';
        const itemIdNum = Number(selectedItemId);

        if (selectedItemType === 'laptop') {
            const laptop = laptops.find(l => l.id === itemIdNum);
            if (!laptop) return;
            itemPrice = laptop.price;
            itemName = `${laptop.brand} ${laptop.model} (S/N: ${laptop.serial})`;
        } else {
            const acc = accessories.find(a => a.id === itemIdNum);
            if (!acc) return;
            itemPrice = acc.price;
            itemName = acc.name;
        }

        addOrder({
            customer: customerName,
            items: itemName,
            qty: Number(quantity),
            total: itemPrice * Number(quantity),
            status: 'Ordered',
            itemType: selectedItemType,
            itemId: itemIdNum,
            notes: notes
        });

        setShowModal(false);
        setCustomerName('');
        setQuantity(1);
        setSelectedItemId('');
        setNotes('');
    };

    return (
        <div className="flex flex-col gap-6 fade-in relative pb-10">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="heading-lg">Manajemen Pesanan</h2>
                    <p className="text-secondary text-sm">Kelola transaksi dan status pengiriman.</p>
                </div>
                <button onClick={() => setShowModal(true)} className="btn btn-primary">
                    <Plus size={20} />
                    Buat Pesanan
                </button>
            </div>

            <div className="card p-0 overflow-hidden shadow-sm">
                <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row justify-between items-center bg-white gap-4">
                    <div className="flex gap-1 bg-gray-50 p-1.5 rounded-xl border border-gray-100">
                        {['All', 'Ordered', 'Delivered', 'Cancelled'].map(status => (
                            <button
                                key={status}
                                onClick={() => setFilterStatus(status)}
                                className={`btn btn-sm ${filterStatus === status ? 'btn-white text-indigo-600 shadow-sm' : 'btn-ghost text-gray-500 hover:bg-white/50'}`}
                            >
                                {status === 'All' ? 'Semua' : status}
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center gap-2 w-full md:w-auto">
                        <div className="relative w-full">
                            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <input type="text" placeholder="Cari ID, Pelanggan..." className="pl-10 pr-4 py-2.5 w-full md:w-64" />
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto min-h-[400px]">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr>
                                <th className="p-4 pl-6">ID Pesanan</th>
                                <th className="p-4">Pelanggan</th>
                                <th className="p-4">Detail Item</th>
                                <th className="p-4">Total</th>
                                <th className="p-4">Tanggal</th>
                                <th className="p-4">Status</th>
                                <th className="p-4 pr-6 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredOrders.length > 0 ? filteredOrders.map((order) => (
                                <tr key={order.id} className="hover:bg-gray-50/80 transition group">
                                    <td className="p-4 pl-6 font-mono font-medium text-indigo-600">{order.id}</td>
                                    <td className="p-4 font-medium text-gray-900">
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">
                                                {order.customer.charAt(0)}
                                            </div>
                                            {order.customer}
                                        </div>
                                    </td>
                                    <td className="p-4 text-gray-600">
                                        <div className="font-medium text-gray-800">{order.items}</div>
                                        {order.qty > 1 && <div className="text-xs text-secondary mt-0.5 bg-gray-100 px-1.5 py-0.5 rounded w-fit">Qty: {order.qty}</div>}
                                    </td>
                                    <td className="p-4 font-bold text-gray-900">{formatCurrency(order.total)}</td>
                                    <td className="p-4 text-gray-500 text-xs">{order.dateString || order.date.split('T')[0]}</td>
                                    <td className="p-4">
                                        <select
                                            value={order.status}
                                            onChange={(e) => updateOrder(order.id, e.target.value)}
                                            className={`text-xs font-bold rounded-full px-3 py-1.5 border-none focus:ring-2 cursor-pointer transition ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                                                order.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                                                    'bg-blue-100 text-blue-700'
                                                }`}
                                        >
                                            <option value="Ordered">Ordered</option>
                                            <option value="Delivered">Delivered</option>
                                            <option value="Cancelled">Cancelled</option>
                                        </select>
                                    </td>
                                    <td className="p-4 pr-6 text-right">
                                        <div className="flex justify-end gap-2 opacity-60 group-hover:opacity-100 transition">
                                            <button onClick={() => setShowDetailModal(order)} className="btn-icon" title="Lihat">
                                                <Eye size={16} />
                                            </button>
                                            <button onClick={() => deleteOrder(order.id)} className="btn-icon hover:border-red-300 hover:text-red-600" title="Hapus">
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : <tr><td colSpan="7" className="p-12 text-center text-gray-400">Belum ada pesanan aktif.</td></tr>}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal Create Order */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content w-full max-w-lg animate-fade-in-up" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3 className="modal-title">Buat Pesanan Baru</h3>
                            <button onClick={() => setShowModal(false)} className="modal-close">
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleCreateOrder}>
                            <div className="modal-body flex flex-col gap-5">
                                <div>
                                    <label>Nama Pelanggan</label>
                                    <div className="relative">
                                        <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                        <input
                                            type="text"
                                            required
                                            placeholder="Nama lengkap..."
                                            style={{ paddingLeft: '3rem' }}
                                            value={customerName}
                                            onChange={e => setCustomerName(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 flex flex-col gap-4">
                                    <div>
                                        <label className="mb-2">Tipe Barang</label>
                                        <div className="flex gap-4">
                                            <label className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-lg border cursor-pointer transition ${selectedItemType === 'accessory' ? 'bg-white border-indigo-500 text-indigo-700 shadow-sm' : 'bg-gray-100 border-transparent text-gray-500 hover:bg-gray-200'}`}>
                                                <input type="radio" name="type" className="hidden" value="accessory" checked={selectedItemType === 'accessory'} onChange={() => setSelectedItemType('accessory')} />
                                                <Box size={18} /> Aksesoris
                                            </label>
                                            <label className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-lg border cursor-pointer transition ${selectedItemType === 'laptop' ? 'bg-white border-indigo-500 text-indigo-700 shadow-sm' : 'bg-gray-100 border-transparent text-gray-500 hover:bg-gray-200'}`}>
                                                <input type="radio" name="type" className="hidden" value="laptop" checked={selectedItemType === 'laptop'} onChange={() => setSelectedItemType('laptop')} />
                                                <Package size={18} /> Laptop
                                            </label>
                                        </div>
                                    </div>

                                    <div>
                                        <label>Pilih Item</label>
                                        <select required value={selectedItemId} onChange={e => setSelectedItemId(e.target.value)}>
                                            <option value="">-- Pilih dari Inventaris --</option>
                                            {selectedItemType === 'laptop'
                                                ? laptops.filter(l => l.status === 'Ready').map(l => <option key={l.id} value={l.id}>{l.brand} {l.model} - {formatCurrency(l.price)}</option>)
                                                : accessories.map(a => <option key={a.id} value={a.id}>{a.name} - {formatCurrency(a.price)}</option>)
                                            }
                                        </select>
                                        {selectedItemType === 'laptop' && <p className="text-xs text-orange-500 mt-1">*Hanya laptop status 'Ready' yang muncul.</p>}
                                    </div>

                                    <div>
                                        <label>Jumlah (Qty)</label>
                                        <input
                                            type="number"
                                            min="1"
                                            max={selectedItemType === 'laptop' ? 1 : 999}
                                            required
                                            value={quantity}
                                            onChange={e => setQuantity(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label>Catatan Tambahan (Opsional)</label>
                                    <textarea
                                        rows="2"
                                        placeholder="Contoh: Packing kayu, kirim besok pagi..."
                                        value={notes}
                                        onChange={e => setNotes(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="modal-footer">
                                <button type="button" onClick={() => setShowModal(false)} className="btn btn-secondary">Batal</button>
                                <button type="submit" className="btn btn-primary">Buat Pesanan</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal Detail */}
            {showDetailModal && (
                <div className="modal-overlay" onClick={() => setShowDetailModal(null)}>
                    <div className="modal-content w-full max-w-lg animate-fade-in-up" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <div>
                                <h3 className="modal-title">Invoice #{showDetailModal.id}</h3>
                                <div className="flex items-center gap-2 mt-1 text-gray-500 text-sm">
                                    <Calendar size={14} />
                                    <span>{showDetailModal.dateString || showDetailModal.date.split('T')[0]}</span>
                                </div>
                            </div>
                            <button onClick={() => setShowDetailModal(null)} className="modal-close">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="modal-body flex flex-col gap-6">
                            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                                <div className="text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">Informasi Pelanggan</div>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-indigo-600 font-bold">
                                        {showDetailModal.customer.charAt(0)}
                                    </div>
                                    <div>
                                        <div className="font-semibold text-gray-900">{showDetailModal.customer}</div>
                                        <div className="text-xs text-gray-500">Regular Customer</div>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <div className="text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">Detail Item</div>
                                <div className="border border-gray-200 rounded-lg overflow-hidden">
                                    <div className="flex justify-between items-center p-3 bg-white hover:bg-gray-50 transition">
                                        <div>
                                            <div className="font-medium text-gray-900">{showDetailModal.items}</div>
                                            <div className="text-xs text-indigo-500 font-mono mt-0.5">{showDetailModal.qty} Unit x {formatCurrency(showDetailModal.total / showDetailModal.qty)}</div>
                                        </div>
                                        <div className="font-bold text-gray-900">{formatCurrency(showDetailModal.total)}</div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <div className="text-xs font-bold text-gray-400 mb-1 uppercase tracking-wide">Status Pesanan</div>
                                    <span className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-block mt-1 ${showDetailModal.status === 'Cancelled' ? 'bg-red-50 text-red-600 border border-red-100' :
                                        showDetailModal.status === 'Delivered' ? 'bg-green-50 text-green-600 border border-green-100' :
                                            'bg-blue-50 text-blue-600 border border-blue-100'
                                        }`}>
                                        {showDetailModal.status}
                                    </span>
                                </div>
                                {showDetailModal.notes && (
                                    <div>
                                        <div className="text-xs font-bold text-gray-400 mb-1 uppercase tracking-wide">Catatan</div>
                                        <p className="text-sm text-gray-600 bg-gray-50 p-2 rounded-lg border border-gray-100 italic">"{showDetailModal.notes}"</p>
                                    </div>
                                )}
                            </div>

                            <div className="border-t border-gray-100 pt-6 mt-2 flex justify-between items-end">
                                <span className="text-sm font-medium text-gray-500">Total Pembayaran</span>
                                <span className="text-2xl font-bold" style={{ color: 'var(--primary-600)' }}>{formatCurrency(showDetailModal.total)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Orders;

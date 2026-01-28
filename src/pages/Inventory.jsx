import React, { useState } from 'react';
import { Search, Filter, Plus, Edit2, Trash2, Check, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useData } from '../context/DataContext';

const Inventory = () => {
    const {
        laptops, accessories,
        addLaptop, updateLaptop, deleteLaptop,
        addAccessory, updateAccessory, deleteAccessory
    } = useData();

    const [activeTab, setActiveTab] = useState('laptops');
    const [searchTerm, setSearchTerm] = useState('');
    const [itemsPerPage] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);

    // Modal State
    const [showModal, setShowModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

    // Form State
    const [itemForm, setItemForm] = useState({
        brand: '', model: '', specs: '', serial: '', condition: 'Baru', status: 'Ready', price: '', // Laptop
        name: '', category: '', stock: '' // Accessory
    });

    // --- HANDLERS ---
    const openAddModal = () => {
        setIsEditing(false);
        setEditId(null);
        setItemForm({ brand: '', model: '', specs: '', serial: '', condition: 'Baru', status: 'Ready', price: '', name: '', category: '', stock: '' });
        setShowModal(true);
    };

    const openEditModal = (item, type) => {
        setIsEditing(true);
        setEditId(item.id);
        if (type === 'laptop') {
            setItemForm({
                brand: item.brand, model: item.model, specs: item.specs,
                serial: item.serial, condition: item.condition, status: item.status,
                price: item.price,
                name: '', category: '', stock: ''
            });
        } else {
            setItemForm({
                name: item.name, category: item.category, stock: item.stock, price: item.price,
                brand: '', model: '', specs: '', serial: '', condition: 'Baru', status: 'Ready'
            });
        }
        setShowModal(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const priceNum = Number(itemForm.price);

        if (activeTab === 'laptops') {
            const data = {
                brand: itemForm.brand, model: itemForm.model, specs: itemForm.specs,
                serial: itemForm.serial, condition: itemForm.condition, status: itemForm.status,
                price: priceNum
            };

            if (isEditing) updateLaptop(editId, data);
            else addLaptop(data);

        } else {
            const stockNum = Number(itemForm.stock);
            const data = {
                name: itemForm.name, category: itemForm.category,
                stock: stockNum, price: priceNum
            };

            if (isEditing) updateAccessory(editId, data);
            else addAccessory(data);
        }
        setShowModal(false);
    };

    const handleUpdateStatus = (id, newStatus) => {
        updateLaptop(id, { status: newStatus });
    };

    const formatCurrency = (val) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumSignificantDigits: 3 }).format(val);

    // Filter Logic
    const filteredData = activeTab === 'laptops'
        ? laptops.filter(item => item.model.toLowerCase().includes(searchTerm.toLowerCase()) || item.brand.toLowerCase().includes(searchTerm.toLowerCase()) || item.serial.toLowerCase().includes(searchTerm.toLowerCase()))
        : accessories.filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));

    // Pagination Logic
    const totalItems = filteredData.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    return (
        <div className="flex flex-col gap-6 fade-in relative pb-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="heading-lg">Manajemen Inventaris</h2>
                    <p className="text-secondary text-sm">Kelola stok laptop dan aksesoris Anda.</p>
                </div>
                <button
                    onClick={openAddModal}
                    className="btn btn-primary"
                >
                    <Plus size={20} />
                    <span>Tambah {activeTab === 'laptops' ? 'Unit' : 'Barang'}</span>
                </button>
            </div>

            <div className="card p-0 overflow-hidden shadow-sm">
                {/* Tabs & Toolbar */}
                <div className="flex flex-col md:flex-row justify-between items-center p-4 border-b border-gray-100 gap-4 bg-white">
                    <div className="flex gap-1 bg-gray-50 p-1.5 rounded-xl border border-gray-100">
                        <button
                            className={`btn btn-sm ${activeTab === 'laptops' ? 'btn-white text-indigo-600 shadow-sm' : 'btn-ghost text-gray-500 hover:bg-white/50'}`}
                            onClick={() => { setActiveTab('laptops'); setCurrentPage(1); }}
                        >
                            Laptop & PC
                        </button>
                        <button
                            className={`btn btn-sm ${activeTab === 'accessories' ? 'btn-white text-indigo-600 shadow-sm' : 'btn-ghost text-gray-500 hover:bg-white/50'}`}
                            onClick={() => { setActiveTab('accessories'); setCurrentPage(1); }}
                        >
                            Aksesoris & Lainnya
                        </button>
                    </div>

                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Cari nama, brand, serial..."
                                className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 w-full md:w-64 transition"
                                value={searchTerm}
                                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                            />
                        </div>
                        <button className="btn-icon">
                            <Filter size={18} />
                        </button>
                    </div>
                </div>

                {/* Table Content */}
                <div className="overflow-x-auto min-h-[400px]">
                    {/* ... (Table content is handled by previous steps mostly, but verifying styles) ... */}
                    {activeTab === 'laptops' ? (
                        <table className="w-full text-left border-collapse">
                            {/* ... */}
                            <thead className="bg-gray-50/50 text-gray-600 font-semibold text-xs uppercase border-b border-gray-100">
                                <tr>
                                    <th className="p-4 pl-6">Produk</th>
                                    <th className="p-4">Spesifikasi</th>
                                    <th className="p-4">Serial No.</th>
                                    <th className="p-4">Kondisi</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4">Harga</th>
                                    <th className="p-4 pr-6 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 text-sm">
                                {currentItems.length > 0 ? currentItems.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50/80 transition group">
                                        <td className="p-4 pl-6">
                                            <div className="font-semibold text-gray-900">{item.brand}</div>
                                            <div className="text-gray-500 font-medium">{item.model}</div>
                                        </td>
                                        <td className="p-4 text-gray-600 max-w-xs truncate" title={item.specs}>{item.specs}</td>
                                        <td className="p-4 font-mono text-xs text-gray-500 bg-gray-50 w-fit rounded px-2 py-1">{item.serial}</td>
                                        <td className="p-4">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${item.condition === 'Baru' ? 'bg-indigo-50 text-indigo-700' : 'bg-orange-50 text-orange-700'}`}>
                                                {item.condition}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <select
                                                value={item.status}
                                                onChange={(e) => handleUpdateStatus(item.id, e.target.value)}
                                                className={`text-xs font-bold rounded-full px-3 py-1.5 border-none focus:ring-2 cursor-pointer transition ${item.status === 'Ready' ? 'bg-green-100 text-green-700 hover:bg-green-200' :
                                                    item.status === 'Sold' ? 'bg-blue-100 text-blue-700 hover:bg-blue-200' :
                                                        'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                                                    }`}
                                            >
                                                <option value="Ready">Ready</option>
                                                <option value="Sold">Sold</option>
                                                <option value="Service">Service</option>
                                            </select>
                                        </td>
                                        <td className="p-4 font-bold text-gray-900">{formatCurrency(item.price)}</td>
                                        <td className="p-4 pr-6 text-right">
                                            <div className="flex justify-end gap-2 opacity-50 group-hover:opacity-100 transition">
                                                <button onClick={() => openEditModal(item, 'laptop')} className="btn-icon w-8 h-8 text-indigo-600 border-transparent hover:bg-indigo-50" title="Edit">
                                                    <Edit2 size={16} />
                                                </button>
                                                <button onClick={() => deleteLaptop(item.id)} className="btn-icon w-8 h-8 text-red-500 border-transparent hover:bg-red-50" title="Hapus">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )) : <tr><td colSpan="7" className="p-12 text-center text-gray-400">Tidak ada data laptop yang cocok.</td></tr>}
                            </tbody>
                        </table>
                    ) : (
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-gray-50/50 text-gray-600 font-semibold text-xs uppercase border-b border-gray-100">
                                <tr>
                                    <th className="p-4 pl-6">Nama Produk</th>
                                    <th className="p-4">Kategori</th>
                                    <th className="p-4">Stok</th>
                                    <th className="p-4">Harga Satuan</th>
                                    <th className="p-4 pr-6 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 text-sm">
                                {currentItems.length > 0 ? currentItems.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50/80 transition group">
                                        <td className="p-4 pl-6">
                                            <div className="font-semibold text-gray-900">{item.name}</div>
                                        </td>
                                        <td className="p-4 text-gray-600">
                                            <span className="px-2 py-1 bg-gray-100 rounded text-xs font-medium text-gray-600">{item.category}</span>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-2">
                                                <div className={`w-2 h-2 rounded-full ${item.stock > 5 ? 'bg-green-500' : item.stock > 0 ? 'bg-yellow-500' : 'bg-red-500'}`}></div>
                                                <span className={`font-medium ${item.stock === 0 ? 'text-gray-400' : 'text-gray-900'}`}>{item.stock} unit</span>
                                            </div>
                                        </td>
                                        <td className="p-4 font-bold text-gray-900">{formatCurrency(item.price)}</td>
                                        <td className="p-4 pr-6 text-right">
                                            <div className="flex justify-end gap-2 opacity-50 group-hover:opacity-100 transition">
                                                <button onClick={() => openEditModal(item, 'accessory')} className="btn-icon w-8 h-8 text-indigo-600 border-transparent hover:bg-indigo-50" title="Edit">
                                                    <Edit2 size={16} />
                                                </button>
                                                <button onClick={() => deleteAccessory(item.id)} className="btn-icon w-8 h-8 text-red-500 border-transparent hover:bg-red-50" title="Hapus">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )) : <tr><td colSpan="5" className="p-12 text-center text-gray-400">Tidak ada data aksesoris yang cocok.</td></tr>}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* Pagination Controls */}
                <div className="flex justify-between items-center p-4 border-t border-gray-100 bg-gray-50/30">
                    <span className="text-sm text-gray-500">
                        Menampilkan {indexOfFirstItem + 1} - {Math.min(indexOfLastItem, totalItems)} dari {totalItems} data
                    </span>
                    <div className="flex gap-2">
                        <button
                            onClick={() => paginate(currentPage - 1)}
                            disabled={currentPage === 1}
                            className="btn-icon w-9 h-9 disabled:opacity-50"
                        >
                            <ChevronLeft size={16} />
                        </button>
                        {Array.from({ length: totalPages }, (_, i) => (
                            <button
                                key={i + 1}
                                onClick={() => paginate(i + 1)}
                                className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-bold transition ${currentPage === i + 1 ? 'bg-indigo-600 text-white shadow-md' : 'btn-icon border-gray-200'}`}
                            >
                                {i + 1}
                            </button>
                        ))}
                        <button
                            onClick={() => paginate(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className="btn-icon w-9 h-9 disabled:opacity-50"
                        >
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Modal Form */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content w-full max-w-md animate-fade-in-up" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3 className="modal-title">{isEditing ? 'Edit' : 'Tambah'} {activeTab === 'laptops' ? 'Laptop' : 'Aksesoris'}</h3>
                            <button type="button" onClick={() => setShowModal(false)} className="modal-close">
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="modal-body flex flex-col gap-4">
                                {activeTab === 'laptops' ? (
                                    <>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label>Brand</label>
                                                <input type="text" placeholder="e.g. Asus" required value={itemForm.brand} onChange={e => setItemForm({ ...itemForm, brand: e.target.value })} />
                                            </div>
                                            <div>
                                                <label>Model</label>
                                                <input type="text" placeholder="e.g. ROG Strix" required value={itemForm.model} onChange={e => setItemForm({ ...itemForm, model: e.target.value })} />
                                            </div>
                                        </div>
                                        <div>
                                            <label>Spesifikasi</label>
                                            <input type="text" placeholder="e.g. i7-12700H / RTX 3060 / 16GB" required value={itemForm.specs} onChange={e => setItemForm({ ...itemForm, specs: e.target.value })} />
                                        </div>
                                        <div>
                                            <label>Serial Number (Unik)</label>
                                            <input type="text" placeholder="e.g. SN-12345678" required className="font-mono" value={itemForm.serial} onChange={e => setItemForm({ ...itemForm, serial: e.target.value })} />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label>Kondisi</label>
                                                <select value={itemForm.condition} onChange={e => setItemForm({ ...itemForm, condition: e.target.value })}>
                                                    <option value="Baru">Baru</option>
                                                    <option value="Bekas">Bekas</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label>Status</label>
                                                <select value={itemForm.status} onChange={e => setItemForm({ ...itemForm, status: e.target.value })}>
                                                    <option value="Ready">Ready</option>
                                                    <option value="Sold">Sold</option>
                                                    <option value="Service">Service</option>
                                                </select>
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <>
                                        <div>
                                            <label>Nama Produk</label>
                                            <input type="text" placeholder="e.g. Logitech Mouse" required value={itemForm.name} onChange={e => setItemForm({ ...itemForm, name: e.target.value })} />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label>Kategori</label>
                                                <input type="text" placeholder="e.g. Aksesoris" required value={itemForm.category} onChange={e => setItemForm({ ...itemForm, category: e.target.value })} />
                                            </div>
                                            <div>
                                                <label>Stok Awal</label>
                                                <input type="number" placeholder="0" required value={itemForm.stock} onChange={e => setItemForm({ ...itemForm, stock: e.target.value })} />
                                            </div>
                                        </div>
                                    </>
                                )}
                                <div>
                                    <label>Harga Jual (Rp)</label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">Rp</span>
                                        <input type="number" placeholder="0" required style={{ paddingLeft: '3rem' }} value={itemForm.price} onChange={e => setItemForm({ ...itemForm, price: e.target.value })} />
                                    </div>
                                </div>
                            </div>

                            <div className="modal-footer">
                                <button type="button" onClick={() => setShowModal(false)} className="btn btn-secondary">Batal</button>
                                <button type="submit" className="btn btn-primary">Simpan Data</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Inventory;

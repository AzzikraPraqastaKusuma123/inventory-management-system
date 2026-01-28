import React, { useState } from 'react';
import { Phone, MapPin, Box, Mail, Plus, Trash2, Building2, ExternalLink, X } from 'lucide-react';
import { useData } from '../context/DataContext';

const Suppliers = () => {
    const { suppliers, addSupplier, deleteSupplier } = useData();
    const [showModal, setShowModal] = useState(false);

    const [newSupplier, setNewSupplier] = useState({
        name: '', contact: '', email: '', address: '', products: ''
    });

    const handleAdd = (e) => {
        e.preventDefault();
        addSupplier(newSupplier);
        setShowModal(false);
        setNewSupplier({ name: '', contact: '', email: '', address: '', products: '' });
    };

    return (
        <div className="flex flex-col gap-6 fade-in relative pb-10">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="heading-lg">Daftar Supplier</h2>
                    <p className="text-secondary text-sm">Mitra bisnis dan penyedia stok barang.</p>
                </div>
                <button onClick={() => setShowModal(true)} className="btn btn-primary">
                    <Plus size={20} />
                    <span>Tambah Supplier</span>
                </button>
            </div>

            <div className="grid gap-6" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))' }}>
                {suppliers.map((supplier) => (
                    <div key={supplier.id} className="card p-0 flex flex-col hover:shadow-lg transition-all border border-gray-100 group overflow-hidden bg-white">
                        <div className="p-6 pb-4">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-xl shadow-sm border border-indigo-100">
                                        {supplier.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 className="heading-md text-gray-900 group-hover:text-indigo-600 transition">{supplier.name}</h3>
                                        <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded mt-1 inline-block border border-green-100">
                                            Partner Aktif
                                        </span>
                                    </div>
                                </div>
                                <button onClick={() => deleteSupplier(supplier.id)} className="btn-icon w-8 h-8 text-gray-300 border-transparent hover:text-red-500 hover:bg-red-50" title="Hapus Supplier">
                                    <Trash2 size={18} />
                                </button>
                            </div>

                            <div className="flex flex-col gap-3 mt-4">
                                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition border border-transparent hover:border-gray-100">
                                    <div className="p-1.5 bg-white rounded-md shadow-sm text-gray-500 border border-gray-100"><Phone size={14} /></div>
                                    <span className="text-sm font-medium text-gray-700">{supplier.contact}</span>
                                </div>
                                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition border border-transparent hover:border-gray-100">
                                    <div className="p-1.5 bg-white rounded-md shadow-sm text-gray-500 border border-gray-100"><Mail size={14} /></div>
                                    <a href={`mailto:${supplier.email}`} className="text-sm font-medium text-indigo-600 hover:underline">{supplier.email}</a>
                                </div>
                                <div className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 transition border border-transparent hover:border-gray-100">
                                    <div className="p-1.5 bg-white rounded-md shadow-sm text-gray-500 border border-gray-100 mt-0.5"><MapPin size={14} /></div>
                                    <span className="text-sm text-gray-600 leading-snug">{supplier.address}</span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-auto border-t border-gray-100 bg-gray-50/50 p-4">
                            <div className="flex items-start gap-3 mb-4">
                                <Box size={16} className="text-gray-400 mt-0.5" />
                                <div>
                                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">Produk Suplai</div>
                                    <span className="text-sm font-medium text-gray-800">{supplier.products}</span>
                                </div>
                            </div>
                            <button className="btn btn-secondary w-full justify-center text-sm">
                                <ExternalLink size={16} /> Lihat Katalog
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal Add Supplier */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content w-full max-w-md animate-fade-in-up" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3 className="modal-title">Tambah Supplier Baru</h3>
                            <button onClick={() => setShowModal(false)} className="modal-close">
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleAdd}>
                            <div className="modal-body flex flex-col gap-4">
                                <div>
                                    <label>Nama Perusahaan</label>
                                    <div className="relative">
                                        <Building2 size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                        <input
                                            type="text"
                                            placeholder="PT. ..."
                                            required
                                            style={{ paddingLeft: '3rem' }}
                                            value={newSupplier.name}
                                            onChange={e => setNewSupplier({ ...newSupplier, name: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label>Email</label>
                                        <input
                                            type="email"
                                            placeholder="Email resmi"
                                            required
                                            value={newSupplier.email}
                                            onChange={e => setNewSupplier({ ...newSupplier, email: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label>Kontak (HP/Telp)</label>
                                        <input
                                            type="text"
                                            placeholder="+62..."
                                            required
                                            value={newSupplier.contact}
                                            onChange={e => setNewSupplier({ ...newSupplier, contact: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label>Alamat Lengkap</label>
                                    <textarea
                                        rows="2"
                                        placeholder="Jalan..."
                                        required
                                        value={newSupplier.address}
                                        onChange={e => setNewSupplier({ ...newSupplier, address: e.target.value })}
                                    />
                                </div>

                                <div>
                                    <label>Kategori Produk</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Laptop, Sparepart..."
                                        required
                                        value={newSupplier.products}
                                        onChange={e => setNewSupplier({ ...newSupplier, products: e.target.value })}
                                    />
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

export default Suppliers;

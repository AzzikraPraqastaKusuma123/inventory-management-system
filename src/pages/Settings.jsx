import React, { useState } from 'react';
import { User, Bell, Lock, Shield, Save, Mail, Camera } from 'lucide-react';
import { useData } from '../context/DataContext';

const Settings = () => {
    const { user } = useData();
    const [activeTab, setActiveTab] = useState('profile');

    // Form States
    const [profile, setProfile] = useState({
        name: user?.name || 'Admin',
        email: user?.email || 'admin@techstock.com',
        role: user?.role || 'Warehouse Manager',
        bio: 'Managing inventory and logistics for the central warehouse.'
    });

    const [notifications, setNotifications] = useState({
        emailAlerts: true,
        stockLow: true,
        newOrders: false,
        monthlyReports: true
    });

    const handleSave = (e) => {
        e.preventDefault();
        // Simulation of saving
        alert('Pengaturan berhasil disimpan!');
    };

    return (
        <div className="flex flex-col gap-6 fade-in pb-12">
            <div>
                <h2 className="heading-lg">Pengaturan Akun</h2>
                <p className="text-secondary text-sm">Kelola profil, keamanan, dan preferensi aplikasi Anda.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Settings Sidebar */}
                <div className="lg:col-span-1">
                    <div className="card p-4 flex flex-col gap-2">
                        <button
                            onClick={() => setActiveTab('profile')}
                            className={`btn w-full justify-start ${activeTab === 'profile' ? 'btn-primary' : 'btn-ghost text-gray-600 hover:bg-gray-50'}`}
                        >
                            <User size={20} /> Profil Saya
                        </button>
                        <button
                            onClick={() => setActiveTab('notifications')}
                            className={`btn w-full justify-start ${activeTab === 'notifications' ? 'btn-primary' : 'btn-ghost text-gray-600 hover:bg-gray-50'}`}
                        >
                            <Bell size={20} /> Notifikasi
                        </button>
                        <button
                            onClick={() => setActiveTab('security')}
                            className={`btn w-full justify-start ${activeTab === 'security' ? 'btn-primary' : 'btn-ghost text-gray-600 hover:bg-gray-50'}`}
                        >
                            <Lock size={20} /> Keamanan
                        </button>
                    </div>
                </div>

                {/* Settings Content */}
                <div className="lg:col-span-3">

                    {/* PROFILE TAB */}
                    {activeTab === 'profile' && (
                        <div className="card animate-fade-in-up">
                            <div className="card-header flex justify-between items-center">
                                <h3 className="heading-md">Informasi Pribadi</h3>
                                <span className="badge badge-success">Akun Aktif</span>
                            </div>

                            <form onSubmit={handleSave} className="flex flex-col gap-6">
                                {/* Auto Layout for Avatar */}
                                <div className="flex items-center gap-6">
                                    <div className="relative">
                                        <div className="w-24 h-24 rounded-full bg-indigo-100 flex items-center justify-center text-3xl font-bold text-indigo-600 border-4 border-white shadow-lg">
                                            {profile.name.charAt(0)}
                                        </div>
                                        <button type="button" className="absolute bottom-0 right-0 btn-icon w-8 h-8 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 border-2 border-white shadow-md p-0 flex items-center justify-center">
                                            <Camera size={14} />
                                        </button>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg text-gray-900">{profile.name}</h4>
                                        <p className="text-sm text-gray-500">{profile.role}</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label>Nama Lengkap</label>
                                        <div className="input-with-icon">
                                            <User size={18} className="input-icon" />
                                            <input type="text" value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} />
                                        </div>
                                    </div>
                                    <div>
                                        <label>Email Address</label>
                                        <div className="input-with-icon">
                                            <Mail size={18} className="input-icon" />
                                            <input type="email" value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })} />
                                        </div>
                                    </div>
                                    <div className="md:col-span-2">
                                        <label>Bio Singkat</label>
                                        <textarea rows="3" value={profile.bio} onChange={e => setProfile({ ...profile, bio: e.target.value })} />
                                    </div>
                                </div>

                                <div className="flex justify-end pt-4 border-t border-gray-100">
                                    <button type="submit" className="btn btn-primary">
                                        <Save size={18} /> Simpan Perubahan
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {/* NOTIFICATIONS TAB */}
                    {activeTab === 'notifications' && (
                        <div className="card animate-fade-in-up">
                            <div className="card-header">
                                <h3 className="heading-md">Preferensi Notifikasi</h3>
                                <p className="text-sm text-secondary mt-1">Atur bagaimana Anda ingin menerima update.</p>
                            </div>

                            <div className="flex flex-col gap-0 divide-y divide-gray-100">
                                {[
                                    { id: 'emailAlerts', title: 'Alert Email', desc: 'Terima email untuk setiap aktivitas penting.' },
                                    { id: 'stockLow', title: 'Notifikasi Stok Menipis', desc: 'Dapatkan peringatan saat stok di bawah 5 unit.' },
                                    { id: 'newOrders', title: 'Pesanan Baru Masuk', desc: 'Notifikasi popup saat ada order baru dibuat.' },
                                    { id: 'monthlyReports', title: 'Laporan Bulanan', desc: 'Kirim ringkasan laporan otomatis per bulan.' }
                                ].map((item) => (
                                    <div key={item.id} className="flex items-center justify-between py-5">
                                        <div>
                                            <h4 className="font-semibold text-gray-900">{item.title}</h4>
                                            <p className="text-sm text-gray-500">{item.desc}</p>
                                        </div>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input
                                                type="checkbox"
                                                className="sr-only peer"
                                                checked={notifications[item.id]}
                                                onChange={() => setNotifications({ ...notifications, [item.id]: !notifications[item.id] })}
                                            />
                                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                                        </label>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* SECURITY TAB */}
                    {activeTab === 'security' && (
                        <div className="card animate-fade-in-up">
                            <div className="card-header">
                                <h3 className="heading-md">Keamanan & Password</h3>
                                <p className="text-sm text-secondary mt-1">Pastikan akun Anda tetap aman.</p>
                            </div>

                            <form onSubmit={handleSave} className="flex flex-col gap-6">
                                <div>
                                    <label>Password Saat Ini</label>
                                    <div className="input-with-icon">
                                        <Lock size={18} className="input-icon" />
                                        <input type="password" placeholder="••••••••" />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label>Password Baru</label>
                                        <div className="input-with-icon">
                                            <Shield size={18} className="input-icon" />
                                            <input type="password" placeholder="••••••••" />
                                        </div>
                                    </div>
                                    <div>
                                        <label>Konfirmasi Password</label>
                                        <div className="input-with-icon">
                                            <Shield size={18} className="input-icon" />
                                            <input type="password" placeholder="••••••••" />
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-blue-50 p-4 rounded-xl flex gap-3 text-blue-700 text-sm">
                                    <Shield size={20} className="shrink-0 mt-0.5" />
                                    <p>Password yang kuat harus mengandung minimal 8 karakter, termasuk huruf besar, angka, dan simbol.</p>
                                </div>

                                <div className="flex justify-end pt-4 border-t border-gray-100">
                                    <button type="submit" className="btn btn-primary">
                                        Update Password
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
};

export default Settings;

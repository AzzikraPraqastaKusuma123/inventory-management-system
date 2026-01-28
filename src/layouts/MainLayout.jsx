import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Bell, Search, HelpCircle } from 'lucide-react';
import { useData } from '../context/DataContext';
import './MainLayout.css';

const MainLayout = () => {
    const location = useLocation();
    const { user } = useData();

    // Helper to get title
    const getPageTitle = (pathname) => {
        const path = pathname.split('/')[1];
        const titles = {
            '': 'Dashboard Overview',
            'inventory': 'Stok & Inventaris',
            'orders': 'Pesanan Masuk',
            'suppliers': 'Data Supplier',
            'reports': 'Laporan Keuangan',
            'settings': 'Pengaturan Sistem'
        };
        return titles[path] || 'Dashboard';
    };

    return (
        <div className="layout-container">
            <Sidebar />
            <div className="main-content">
                <header className="top-header">
                    <h2 className="page-title">{getPageTitle(location.pathname)}</h2>

                    <div className="header-actions">
                        <div className="header-search">
                            <Search size={18} className="search-icon" />
                            <input type="text" placeholder="Cari fitur, data, atau bantuan..." />
                        </div>

                        <button className="icon-btn" title="Pusat Bantuan">
                            <HelpCircle size={20} />
                        </button>
                        <button className="icon-btn" title="Notifikasi">
                            <Bell size={20} />
                            <span className="badge-dot animate-pulse"></span>
                        </button>
                    </div>
                </header>

                <main className="page-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default MainLayout;

import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Users,
    BarChart3,
    Settings,
    LogOut,
    Hexagon
} from 'lucide-react';
import { useData } from '../context/DataContext';
import './Sidebar.css';

const Sidebar = () => {
    const navigate = useNavigate();
    const { user, logout } = useData();

    const navItems = [
        { path: '/', label: 'Dashboard', icon: <LayoutDashboard size={20} className="nav-icon" />, section: 'main' },
        { path: '/inventory', label: 'Inventaris', icon: <Package size={20} className="nav-icon" />, section: 'main' },
        { path: '/orders', label: 'Pesanan', icon: <ShoppingCart size={20} className="nav-icon" />, section: 'main' },
        { path: '/suppliers', label: 'Supplier', icon: <Users size={20} className="nav-icon" />, section: 'data' },
        { path: '/reports', label: 'Laporan', icon: <BarChart3 size={20} className="nav-icon" />, section: 'data' },
        { path: '/settings', label: 'Pengaturan', icon: <Settings size={20} className="nav-icon" />, section: 'system' },
    ];

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const mainItems = navItems.filter(item => item.section === 'main');
    const dataItems = navItems.filter(item => item.section === 'data');
    const systemItems = navItems.filter(item => item.section === 'system');

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="brand-logo-container">
                    <Hexagon size={24} fill="currentColor" />
                </div>
                <h1 className="brand-name">TechStock</h1>
            </div>

            <nav className="sidebar-nav">
                <div className="nav-section-title">Menu Utama</div>
                {mainItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                        end={item.path === '/'}
                    >
                        {item.icon}
                        <span>{item.label}</span>
                    </NavLink>
                ))}

                <div className="nav-section-title">Data & Analitik</div>
                {dataItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        {item.icon}
                        <span>{item.label}</span>
                    </NavLink>
                ))}

                <div className="nav-section-title">Sistem</div>
                {systemItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        {item.icon}
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div className="user-card">
                    <div className="user-avatar">
                        {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
                    </div>
                    <div className="user-info">
                        <span className="user-name">{user?.name || 'Administrator'}</span>
                        <span className="user-role">{user?.role || 'System Manager'}</span>
                    </div>
                    <button onClick={handleLogout} className="logout-btn" title="Keluar dari Sistem">
                        <LogOut size={18} />
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;

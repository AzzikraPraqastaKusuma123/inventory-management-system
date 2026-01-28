import React, { createContext, useState, useEffect, useContext } from 'react';

const DataContext = createContext();

// --- ROBUST INITIAL DATA FOR DEMO ---
const INITIAL_LAPTOPS = [
    { id: 101, brand: 'Apple', model: 'MacBook Pro 14 M3', specs: 'M3 Pro / 18GB / 512GB', serial: 'C02-M3PRO-01', condition: 'Baru', status: 'Ready', price: 32000000 },
    { id: 102, brand: 'Apple', model: 'MacBook Air M2', specs: 'M2 / 8GB / 256GB', serial: 'C02-AIRM2-99', condition: 'Baru', status: 'Ready', price: 18500000 },
    { id: 103, brand: 'Asus', model: 'ROG Zephyrus G14', specs: 'Ryzen 9 / RTX 4060', serial: 'ROG-G14-2024', condition: 'Baru', status: 'Ready', price: 28000000 },
    { id: 104, brand: 'Lenovo', model: 'ThinkPad X1 Carbon', specs: 'i7-1355U / 16GB', serial: 'TP-X1-GEN11', condition: 'Bekas', status: 'Ready', price: 14500000 },
    { id: 105, brand: 'Dell', model: 'XPS 15 9530', specs: 'i9-13900H / RTX 4070', serial: 'DL-XPS-999', condition: 'Baru', status: 'Sold', price: 42000000 },
    { id: 106, brand: 'HP', model: 'Spectre x360', specs: 'i7-1255U / OLED', serial: 'HP-SPEC-001', condition: 'Bekas', status: 'Service', price: 12000000 },
    { id: 107, brand: 'Acer', model: 'Nitro 5', specs: 'i5-12500H / RTX 3050', serial: 'AC-NIT-555', condition: 'Baru', status: 'Ready', price: 11000000 },
    { id: 108, brand: 'Apple', model: 'MacBook Pro 16 M1', specs: 'M1 Max / 32GB', serial: 'C02-MAX-00', condition: 'Bekas', status: 'Ready', price: 25000000 },
];

const INITIAL_ACCESSORIES = [
    { id: 201, name: 'Logitech MX Master 3S', category: 'Mouse', stock: 15, price: 1650000 },
    { id: 202, name: 'Keychron K2 Pro Mechanical', category: 'Keyboard', stock: 8, price: 1800000 },
    { id: 203, name: 'Samsung T7 Shield 1TB', category: 'Storage', stock: 20, price: 1950000 },
    { id: 204, name: 'Dell UltraSharp 27"', category: 'Monitor', stock: 3, price: 6500000 },
    { id: 205, name: 'Baseus 65W GaN Charger', category: 'Power', stock: 0, price: 350000 },
    { id: 206, name: 'Sony WH-1000XM5', category: 'Audio', stock: 5, price: 4500000 },
    { id: 207, name: 'Laptop Stand Aluminium', category: 'Aksesoris', stock: 25, price: 400000 },
];

const INITIAL_ORDERS = [
    { id: 'ORD-5521', customer: 'PT. Digital Kreatif', items: '2x MacBook Pro 14 M3', qty: 2, total: 64000000, date: '2023-11-01T10:00:00', status: 'Delivered', dateString: '01 Nov 2023' },
    { id: 'ORD-5522', customer: 'Budi Santoso', items: '1x Logitech MX Master 3S', qty: 1, total: 1650000, date: '2023-11-02T14:30:00', status: 'Ordered', dateString: '02 Nov 2023' },
    { id: 'ORD-5523', customer: 'Siti Aminah', items: '1x Acer Nitro 5', qty: 1, total: 11000000, date: '2023-11-03T09:15:00', status: 'Delivered', dateString: '03 Nov 2023' },
    { id: 'ORD-5524', customer: 'Universitas Indonesia', items: '5x Dell UltraSharp 27"', qty: 5, total: 32500000, date: '2023-11-05T11:00:00', status: 'Ordered', dateString: '05 Nov 2023' },
    { id: 'ORD-5525', customer: 'Rian Gaming', items: '1x Asus ROG Zephyrus', qty: 1, total: 28000000, date: '2023-11-06T16:45:00', status: 'Cancelled', dateString: '06 Nov 2023' },
];

const INITIAL_SUPPLIERS = [
    { id: 301, name: 'iBox Distribution', contact: '021-555-0101', email: 'b2b@ibox.co.id', address: 'Senayan City, Jakarta', products: 'Apple Products' },
    { id: 302, name: 'GamerID Hardware', contact: '0812-999-888', email: 'sales@gamerid.com', address: 'Mangga Dua, Jakarta', products: 'Asus, Acer, MSI' },
    { id: 303, name: 'Aksesoris Global', contact: '0819-123-456', email: 'hello@aglobal.com', address: 'Glodok Plaza, Jakarta', products: 'Logitech, Samsung, Cable' },
];

export const DataProvider = ({ children }) => {
    // Load State with fallback to robust initial data
    const [laptops, setLaptops] = useState(INITIAL_LAPTOPS);
    const [accessories, setAccessories] = useState(INITIAL_ACCESSORIES);
    const [orders, setOrders] = useState(INITIAL_ORDERS);
    const [suppliers, setSuppliers] = useState(INITIAL_SUPPLIERS);
    const [user, setUser] = useState({ name: 'Admin Staff', role: 'Head of Warehouse' });
    const [toasts, setToasts] = useState([]);

    // Toast System
    const addToast = (message, type = 'success') => {
        const id = Date.now();
        setToasts((prev) => [...prev, { id, message, type }]);
        setTimeout(() => removeToast(id), 3000);
    };
    const removeToast = (id) => setToasts((prev) => prev.filter(t => t.id !== id));

    // --- ACTIONS ---

    // Inventory
    const addLaptop = (item) => {
        setLaptops(prev => [{ ...item, id: Date.now() }, ...prev]);
        addToast(`Berhasil menambahkan ${item.brand} ${item.model}`);
    };
    const updateLaptop = (id, data) => {
        setLaptops(prev => prev.map(l => l.id === id ? { ...l, ...data } : l));
        addToast('Data laptop diperbarui');
    };
    const deleteLaptop = (id) => {
        setLaptops(prev => prev.filter(l => l.id !== id));
        addToast('Laptop dihapus', 'error');
    };

    const addAccessory = (item) => {
        setAccessories(prev => [{ ...item, id: Date.now() }, ...prev]);
        addToast(`Berhasil menambahkan ${item.name}`);
    };
    const updateAccessory = (id, data) => {
        setAccessories(prev => prev.map(a => a.id === id ? { ...a, ...data } : a));
        addToast('Data aksesoris diperbarui');
    };
    const deleteAccessory = (id) => {
        setAccessories(prev => prev.filter(a => a.id !== id));
        addToast('Aksesoris dihapus', 'error');
    };

    // Orders
    const addOrder = (order) => {
        const newOrder = {
            ...order,
            id: `ORD-${Date.now().toString().slice(-4)}`,
            date: new Date().toISOString(),
            dateString: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
        };
        setOrders(prev => [newOrder, ...prev]);

        // Inventory Effects
        if (order.itemType === 'laptop' && order.itemId) {
            updateLaptop(order.itemId, { status: 'Sold' });
        } else if (order.itemType === 'accessory' && order.itemId) {
            const acc = accessories.find(a => a.id === order.itemId);
            if (acc) updateAccessory(order.itemId, { stock: Math.max(0, acc.stock - order.qty) });
        }

        addToast('Pesanan baru berhasil dibuat!');
    };

    const updateOrder = (id, status) => {
        setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
        addToast(`Status pesanan diubah ke ${status}`);
    };

    const deleteOrder = (id) => {
        setOrders(prev => prev.filter(o => o.id !== id));
        addToast('Pesanan dihapus', 'error');
    };

    // Suppliers
    const addSupplier = (s) => { setSuppliers(prev => [{ ...s, id: Date.now() }, ...prev]); addToast('Supplier ditambahkan'); };
    const deleteSupplier = (id) => { setSuppliers(prev => prev.filter(s => s.id !== id)); addToast('Supplier dihapus', 'error'); };

    // Auth
    const login = (u) => { setUser(u); addToast(`Selamat datang, ${u.name}`); };
    const logout = () => { setUser(null); addToast('Anda telah keluar'); };

    // Analytics
    const getMonthlyRevenue = () => {
        const data = [
            { name: 'Jul', revenue: 45000000 },
            { name: 'Agu', revenue: 52000000 },
            { name: 'Sep', revenue: 48000000 },
            { name: 'Okt', revenue: 61000000 },
            { name: 'Nov', revenue: 0 }, // Current month placeholder
        ];
        // Add current month real calculation
        const currentMonthRevenue = orders.reduce((sum, o) => (o.status !== 'Cancelled' ? sum + o.total : sum), 0);
        // In a real app we'd distribute this properly, here we just slap it on the last entry for visual effect if the array is short
        data[4].revenue = currentMonthRevenue > 0 ? currentMonthRevenue : 35000000;
        return data;
    };

    const stats = {
        totalLaptopReady: laptops.filter(l => l.status === 'Ready').length,
        totalLaptopSold: laptops.filter(l => l.status === 'Sold').length,
        itemsLowStock: accessories.filter(a => a.stock < 5).length,
        totalRevenue: orders.filter(o => o.status !== 'Cancelled').reduce((acc, curr) => acc + curr.total, 0)
    };

    return (
        <DataContext.Provider value={{
            laptops, addLaptop, updateLaptop, deleteLaptop,
            accessories, addAccessory, updateAccessory, deleteAccessory,
            orders, addOrder, updateOrder, deleteOrder,
            suppliers, addSupplier, deleteSupplier,
            user, login, logout,
            getMonthlyRevenue, stats,
            toasts, addToast, removeToast
        }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => useContext(DataContext);

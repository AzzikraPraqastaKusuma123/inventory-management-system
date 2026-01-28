import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, Mail, Lock, Eye, EyeOff, Hexagon, ArrowRight } from 'lucide-react';
import { useData } from '../context/DataContext';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useData();
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simple demo login
        login({
            name: formData.email.split('@')[0] || 'Admin',
            email: formData.email,
            role: 'Warehouse Manager'
        });
        navigate('/');
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-6"
            style={{
                background: 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)',
                position: 'relative',
                overflow: 'hidden'
            }}>

            {/* Animated Background Elements */}
            <div style={{
                position: 'absolute',
                top: '-10%',
                right: '-5%',
                width: '500px',
                height: '500px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '50%',
                filter: 'blur(60px)'
            }}></div>
            <div style={{
                position: 'absolute',
                bottom: '-10%',
                left: '-5%',
                width: '400px',
                height: '400px',
                background: 'rgba(255, 255, 255, 0.08)',
                borderRadius: '50%',
                filter: 'blur(60px)'
            }}></div>

            {/* Login Card */}
            <div className="w-full max-w-md relative z-10">
                <div className="card shadow-2xl border-0" style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(20px)',
                    padding: '48px'
                }}>

                    {/* Logo & Title */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4"
                            style={{
                                background: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)',
                                boxShadow: '0 8px 24px rgba(99, 102, 241, 0.4)'
                            }}>
                            <Hexagon size={32} fill="white" color="white" />
                        </div>
                        <h1 className="heading-lg mb-2">Selamat Datang</h1>
                        <p className="text-secondary text-sm">Masuk ke TechStock Inventory System</p>
                    </div>

                    {/* Login Form */}
                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                        {/* Email Field */}
                        <div>
                            <label htmlFor="email">Email Address</label>
                            <div className="relative">
                                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="admin@techstock.com"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    style={{ paddingLeft: '44px' }}
                                />
                            </div>
                        </div>

                        {/* Password Field */}
                        <div>
                            <label htmlFor="password">Password</label>
                            <div className="relative">
                                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="••••••••"
                                    required
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    style={{ paddingLeft: '44px', paddingRight: '44px' }}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {/* Remember Me & Forgot Password */}
                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="w-4 h-4 rounded border-gray-300" style={{ accentColor: 'var(--primary-600)' }} />
                                <span className="text-gray-600">Ingat saya</span>
                            </label>
                            <a href="#" className="text-primary-600 hover:text-primary-700 font-medium">
                                Lupa password?
                            </a>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="btn btn-primary w-full py-3 text-lg shadow-lg hover:shadow-xl mt-2"
                        >
                            <LogIn size={20} />
                            Masuk ke Dashboard
                            <ArrowRight size={18} />
                        </button>
                    </form>

                    {/* Demo Hint */}
                    <div className="mt-6 p-4 rounded-lg text-center" style={{ background: 'var(--primary-50)', border: '1px solid var(--primary-100)' }}>
                        <p className="text-xs text-gray-600">
                            <strong>Demo Mode:</strong> Gunakan email apapun untuk masuk
                        </p>
                    </div>

                    {/* Footer */}
                    <div className="mt-8 text-center">
                        <p className="text-xs text-gray-500">
                            © 2024 TechStock. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;

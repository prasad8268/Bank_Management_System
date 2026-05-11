import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { motion } from 'framer-motion';
import { User, Shield, Bell, HelpCircle, Key, Settings, CreditCard, ChevronRight } from 'lucide-react';

const Profile = () => {
    const { user } = useContext(AuthContext);
    const [activeTab, setActiveTab] = useState('profile');
    const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
    const [passwordStatus, setPasswordStatus] = useState({ success: '', error: '' });
    const [logs, setLogs] = useState([
        { action: 'LOGIN', details: 'Successful login from IP 192.168.1.45', timestamp: new Date(Date.now() - 3600000).toLocaleString() },
        { action: 'PROFILE_VIEW', details: 'Viewed profile settings page', timestamp: new Date(Date.now() - 7200000).toLocaleString() },
        { action: 'TRANSACTION_AUTH', details: 'Authorized money transfer of $250.00', timestamp: new Date(Date.now() - 86400000).toLocaleString() }
    ]);

    const handlePasswordChange = (e) => {
        e.preventDefault();
        setPasswordStatus({ success: '', error: '' });
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setPasswordStatus({ success: '', error: 'New passwords do not match' });
            return;
        }
        setPasswordStatus({ success: 'Password updated successfully!', error: '' });
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto space-y-6 pb-20 sm:pb-6"
        >
            <div className="flex justify-between items-end mb-2">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Account Settings</h1>
                    <p className="text-slate-500 text-sm">Manage your profile, security, and preferences</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Sidebar Navigation inside Profile */}
                <div className="md:col-span-1 space-y-2">
                    <button 
                        onClick={() => setActiveTab('profile')}
                        className={`flex items-center space-x-3 w-full px-4 py-3 rounded-2xl font-semibold transition-all ${
                            activeTab === 'profile' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 bg-white'
                        }`}
                    >
                        <User size={18} />
                        <span>Profile Info</span>
                    </button>
                    <button 
                        onClick={() => setActiveTab('security')}
                        className={`flex items-center space-x-3 w-full px-4 py-3 rounded-2xl font-semibold transition-all ${
                            activeTab === 'security' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 bg-white'
                        }`}
                    >
                        <Key size={18} />
                        <span>Security</span>
                    </button>
                    <button 
                        onClick={() => setActiveTab('history')}
                        className={`flex items-center space-x-3 w-full px-4 py-3 rounded-2xl font-semibold transition-all ${
                            activeTab === 'history' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-indigo-50 hover:text-indigo-600 bg-white'
                        }`}
                    >
                        <Shield size={18} />
                        <span>Login Logs</span>
                    </button>
                </div>

                {/* Tab content */}
                <div className="md:col-span-3">
                    {activeTab === 'profile' && (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6"
                        >
                            <div className="flex flex-col sm:flex-row items-center sm:space-x-6 pb-6 border-b border-gray-100">
                                <div className="w-20 h-20 bg-gradient-to-tr from-indigo-500 to-purple-600 text-white font-extrabold text-3xl rounded-full flex items-center justify-center shadow-lg shadow-indigo-500/20 mb-4 sm:mb-0">
                                    {user?.firstName ? user.firstName[0].toUpperCase() : user?.username?.[0]?.toUpperCase()}
                                </div>
                                <div className="text-center sm:text-left">
                                    <h3 className="text-xl font-bold text-slate-800">{user?.firstName} {user?.lastName}</h3>
                                    <p className="text-sm text-indigo-600 font-semibold uppercase tracking-wider">{user?.role?.replace('ROLE_', '')}</p>
                                    <p className="text-xs text-slate-400 mt-1">Member since May 2026</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Username</label>
                                    <div className="px-4 py-3 bg-slate-50 border border-slate-100 text-slate-700 rounded-2xl font-semibold text-sm">
                                        {user?.username}
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Email Address</label>
                                    <div className="px-4 py-3 bg-slate-50 border border-slate-100 text-slate-700 rounded-2xl font-semibold text-sm">
                                        {user?.email || 'john.doe@example.com'}
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Phone Number</label>
                                    <div className="px-4 py-3 bg-slate-50 border border-slate-100 text-slate-700 rounded-2xl font-semibold text-sm">
                                        {user?.phone || '555-0100'}
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Address</label>
                                    <div className="px-4 py-3 bg-slate-50 border border-slate-100 text-slate-700 rounded-2xl font-semibold text-sm">
                                        {user?.address || '123 Main St, Springfield'}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'security' && (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6"
                        >
                            <div>
                                <h3 className="text-lg font-bold text-slate-800">Change Password</h3>
                                <p className="text-sm text-slate-500">Update your security passphrase periodically</p>
                            </div>

                            {passwordStatus.success && (
                                <div className="bg-emerald-50 border-l-4 border-emerald-500 text-emerald-800 p-4 rounded-xl text-sm font-semibold">
                                    {passwordStatus.success}
                                </div>
                            )}
                            {passwordStatus.error && (
                                <div className="bg-rose-50 border-l-4 border-rose-500 text-rose-800 p-4 rounded-xl text-sm font-semibold">
                                    {passwordStatus.error}
                                </div>
                            )}

                            <form onSubmit={handlePasswordChange} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-600 mb-1">Current Password</label>
                                    <input 
                                        type="password" 
                                        required
                                        className="w-full px-4 py-3 rounded-2xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm bg-slate-50/50"
                                        placeholder="••••••••"
                                        value={passwordData.currentPassword}
                                        onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-600 mb-1">New Password</label>
                                    <input 
                                        type="password" 
                                        required
                                        className="w-full px-4 py-3 rounded-2xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm bg-slate-50/50"
                                        placeholder="••••••••"
                                        value={passwordData.newPassword}
                                        onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-600 mb-1">Confirm New Password</label>
                                    <input 
                                        type="password" 
                                        required
                                        className="w-full px-4 py-3 rounded-2xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm bg-slate-50/50"
                                        placeholder="••••••••"
                                        value={passwordData.confirmPassword}
                                        onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                                    />
                                </div>
                                <button 
                                    type="submit"
                                    className="px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200 text-sm"
                                >
                                    Update Password
                                </button>
                            </form>
                        </motion.div>
                    )}

                    {activeTab === 'history' && (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6"
                        >
                            <div>
                                <h3 className="text-lg font-bold text-slate-800">Security Audit Logs</h3>
                                <p className="text-sm text-slate-500">Monitor all recent actions and authentication attempts</p>
                            </div>

                            <div className="space-y-4">
                                {logs.map((log, index) => (
                                    <div key={index} className="flex justify-between items-center p-4 bg-slate-50/70 border border-slate-100 rounded-2xl hover:bg-slate-50 transition-colors">
                                        <div>
                                            <span className="text-xs font-bold px-2 py-0.5 rounded-full uppercase bg-indigo-50 text-indigo-600 tracking-wider">
                                                {log.action}
                                            </span>
                                            <p className="text-sm font-semibold text-slate-700 mt-1.5">{log.details}</p>
                                        </div>
                                        <span className="text-xs text-slate-400 font-medium">{log.timestamp}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default Profile;

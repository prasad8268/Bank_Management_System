import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Navigate, Outlet, Link } from 'react-router-dom';
import Sidebar from './Sidebar';
import api from '../services/api';
import { Bell, Search, X, CheckCheck, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = () => {
    const { user } = useContext(AuthContext);
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [showNotifDropdown, setShowNotifDropdown] = useState(false);

    useEffect(() => {
        if (user && user.role === 'ROLE_CUSTOMER') {
            fetchNotifications();
            // Polling notifications every 10 seconds for real-time feel
            const interval = setInterval(fetchNotifications, 10000);
            return () => clearInterval(interval);
        }
    }, [user]);

    const fetchNotifications = async () => {
        try {
            const res = await api.get('/notifications/my-notifications');
            setNotifications(res.data);
            const countRes = await api.get('/notifications/unread-count');
            setUnreadCount(countRes.data);
        } catch (error) {
            console.error('Failed to fetch notifications', error);
        }
    };

    const handleMarkAsRead = async (id) => {
        try {
            await api.post(`/notifications/${id}/read`);
            fetchNotifications();
        } catch (error) {
            console.error('Failed to mark notification as read', error);
        }
    };

    const handleMarkAllAsRead = async () => {
        try {
            await api.post('/notifications/read-all');
            fetchNotifications();
        } catch (error) {
            console.error('Failed to mark all as read', error);
        }
    };

    const handleDeleteNotif = async (id) => {
        try {
            await api.delete(`/notifications/${id}`);
            fetchNotifications();
        } catch (error) {
            console.error('Failed to delete notification', error);
        }
    };

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="flex h-screen bg-[#F4F7FE] overflow-hidden">
            {/* Desktop Sidebar */}
            <div className="hidden sm:block">
                <Sidebar />
            </div>

            <div className="flex-1 flex flex-col h-full w-full relative">
                {/* Top Navbar */}
                <header className="bg-white/60 backdrop-blur-md sticky top-0 z-30 border-b border-white/40 shadow-sm">
                    <div className="px-4 sm:px-8 py-4 flex justify-between items-center relative">
                        {/* Search Bar - hidden on very small screens */}
                        <div className="hidden md:flex items-center bg-white rounded-full px-4 py-2 border border-gray-200 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-transparent transition-all shadow-sm">
                            <Search size={18} className="text-gray-400" />
                            <input 
                                type="text" 
                                placeholder="Search..." 
                                className="ml-2 outline-none bg-transparent text-sm w-64 placeholder-gray-400"
                            />
                        </div>
                        
                        <div className="md:hidden">
                            <span className="text-xl font-bold text-indigo-900 tracking-wider">KOD BANK</span>
                        </div>

                        <div className="flex items-center space-x-4 relative">
                            {/* Notification Bell Button */}
                            <div className="relative">
                                <button 
                                    onClick={() => setShowNotifDropdown(!showNotifDropdown)}
                                    className="relative p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors focus:outline-none"
                                >
                                    <Bell size={20} />
                                    {unreadCount > 0 && (
                                        <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-extrabold rounded-full flex items-center justify-center border-2 border-white animate-pulse">
                                            {unreadCount}
                                        </span>
                                    )}
                                </button>

                                {/* Notification Dropdown Menu */}
                                <AnimatePresence>
                                    {showNotifDropdown && (
                                        <motion.div 
                                            initial={{ opacity: 0, y: 15, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 15, scale: 0.95 }}
                                            transition={{ duration: 0.15 }}
                                            className="absolute right-0 mt-3 w-80 sm:w-96 bg-white rounded-3xl shadow-xl border border-gray-100 z-50 overflow-hidden"
                                        >
                                            <div className="p-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex justify-between items-center">
                                                <h3 className="font-bold">Notifications</h3>
                                                {unreadCount > 0 && (
                                                    <button 
                                                        onClick={handleMarkAllAsRead}
                                                        className="flex items-center space-x-1 text-xs bg-white/10 hover:bg-white/20 px-2 py-1 rounded-lg transition-colors font-semibold"
                                                    >
                                                        <CheckCheck size={14} />
                                                        <span>Read All</span>
                                                    </button>
                                                )}
                                            </div>

                                            <div className="max-h-80 overflow-y-auto divide-y divide-gray-50">
                                                {notifications.length === 0 ? (
                                                    <div className="p-8 text-center text-sm text-slate-400">
                                                        No notifications yet.
                                                    </div>
                                                ) : (
                                                    notifications.map((notif) => (
                                                        <div 
                                                            key={notif.id} 
                                                            className={`p-4 transition-colors relative group flex justify-between items-start ${
                                                                !notif.read ? 'bg-indigo-50/40' : 'bg-white hover:bg-slate-50'
                                                            }`}
                                                        >
                                                            <div className="pr-4 flex-1">
                                                                <h4 className={`text-sm font-bold ${!notif.read ? 'text-slate-900' : 'text-slate-700'}`}>
                                                                    {notif.title}
                                                                </h4>
                                                                <p className="text-xs text-slate-500 mt-1">{notif.message}</p>
                                                                <span className="text-[10px] text-slate-400 font-medium block mt-2">
                                                                    {new Date(notif.timestamp).toLocaleDateString()} • {new Date(notif.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                                                </span>
                                                            </div>
                                                            <div className="flex items-center space-x-2">
                                                                {!notif.read && (
                                                                    <button 
                                                                        onClick={() => handleMarkAsRead(notif.id)}
                                                                        className="p-1 hover:bg-indigo-100 text-indigo-600 rounded-lg transition-colors"
                                                                        title="Mark as read"
                                                                    >
                                                                        <CheckCheck size={14} />
                                                                    </button>
                                                                )}
                                                                <button 
                                                                    onClick={() => handleDeleteNotif(notif.id)}
                                                                    className="p-1 hover:bg-rose-100 text-rose-500 rounded-lg transition-colors"
                                                                    title="Delete"
                                                                >
                                                                    <Trash2 size={14} />
                                                                </button>
                                                            </div>
                                                        </div>
                                                    ))
                                                )}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Clickable Profile Card */}
                            <Link to="/profile" className="flex items-center space-x-3 bg-white pl-2 pr-4 py-1.5 rounded-full shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow">
                                <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold">
                                    {user.firstName ? user.firstName[0].toUpperCase() : user.username[0].toUpperCase()}
                                </div>
                                <span className="text-sm font-semibold text-slate-700 hidden sm:block">
                                    {user.firstName ? `${user.firstName} ${user.lastName || ''}` : user.username}
                                </span>
                            </Link>
                        </div>
                    </div>
                </header>
                
                {/* Main Content Area */}
                <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 sm:p-8 scroll-smooth hide-scrollbar relative">
                    <Outlet />
                </main>
            </div>

            {/* Mobile Bottom Navigation */}
            <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 pb-safe">
                <Sidebar mobile />
            </div>
        </div>
    );
};

export default Layout;

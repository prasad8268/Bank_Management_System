import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { 
    LayoutDashboard, 
    Send, 
    History, 
    LogOut,
    Users
} from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = ({ mobile = false }) => {
    const { user, logout } = useContext(AuthContext);
    const location = useLocation();

    const customerLinks = [
        { name: 'Home', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Transfer', path: '/transfer', icon: Send },
        { name: 'History', path: '/transactions', icon: History },
    ];

    const adminLinks = [
        { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
        { name: 'Users', path: '/admin/users', icon: Users },
    ];

    const links = user?.role === 'ROLE_ADMIN' ? adminLinks : customerLinks;

    if (mobile) {
        return (
            <nav className="flex justify-around items-center px-2 py-3 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
                {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = location.pathname === link.path;
                    return (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`flex flex-col items-center justify-center space-y-1 w-16 ${
                                isActive ? 'text-indigo-600' : 'text-slate-400'
                            }`}
                        >
                            <motion.div
                                whileTap={{ scale: 0.9 }}
                                className={`p-1.5 rounded-xl ${isActive ? 'bg-indigo-50' : ''}`}
                            >
                                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                            </motion.div>
                            <span className="text-[10px] font-medium">{link.name}</span>
                        </Link>
                    );
                })}
                <button
                    onClick={logout}
                    className="flex flex-col items-center justify-center space-y-1 w-16 text-slate-400"
                >
                    <div className="p-1.5 rounded-xl">
                        <LogOut size={24} strokeWidth={2} />
                    </div>
                    <span className="text-[10px] font-medium">Logout</span>
                </button>
            </nav>
        );
    }

    return (
        <div className="w-64 h-full bg-white border-r border-gray-100 flex flex-col shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-20">
            <div className="p-8 flex items-center justify-start border-b border-gray-50/50">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center mr-3 shadow-lg shadow-indigo-500/30">
                    <span className="text-xl font-black text-white">K</span>
                </div>
                <span className="text-2xl font-black tracking-tight text-indigo-900">KOD BANK</span>
            </div>
            <nav className="flex-1 mt-8 px-4 space-y-2">
                {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = location.pathname === link.path;
                    return (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`flex items-center space-x-3 px-4 py-3.5 rounded-2xl transition-all duration-200 group relative ${
                                isActive 
                                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' 
                                    : 'text-slate-500 hover:bg-indigo-50 hover:text-indigo-600'
                            }`}
                        >
                            {isActive && (
                                <motion.div layoutId="activeNav" className="absolute inset-0 bg-indigo-600 rounded-2xl z-0" />
                            )}
                            <Icon size={20} strokeWidth={isActive ? 2.5 : 2} className="relative z-10" />
                            <span className="font-semibold relative z-10">{link.name}</span>
                        </Link>
                    );
                })}
            </nav>
            <div className="p-4 border-t border-gray-50/50">
                <button
                    onClick={logout}
                    className="flex items-center space-x-3 px-4 py-3.5 w-full text-left text-slate-500 hover:bg-rose-50 hover:text-rose-600 rounded-2xl transition-all duration-200 group"
                >
                    <LogOut size={20} strokeWidth={2} className="group-hover:translate-x-1 transition-transform" />
                    <span className="font-semibold">Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;

import React from 'react';
import { motion } from 'framer-motion';
import { Send, Plus, ArrowDownToLine, Receipt, ScanLine, History } from 'lucide-react';
import { Link } from 'react-router-dom';

const actions = [
    { name: 'Send', icon: Send, color: 'bg-blue-500', path: '/transfer' },
    { name: 'Add', icon: Plus, color: 'bg-emerald-500', path: '/deposit' },
    { name: 'Withdraw', icon: ArrowDownToLine, color: 'bg-rose-500', path: '/withdraw' },
    { name: 'Pay Bills', icon: Receipt, color: 'bg-purple-500', path: '#' },
    { name: 'Scan', icon: ScanLine, color: 'bg-amber-500', path: '#' },
    { name: 'History', icon: History, color: 'bg-indigo-500', path: '/transactions' },
];

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

const QuickActions = () => {
    return (
        <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-3 sm:grid-cols-6 gap-4 py-4"
        >
            {actions.map((action, index) => (
                <Link to={action.path} key={index}>
                    <motion.div 
                        variants={itemVariants}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex flex-col items-center group cursor-pointer"
                    >
                        <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl ${action.color} text-white flex items-center justify-center shadow-lg shadow-${action.color.split('-')[1]}-500/30 group-hover:shadow-xl transition-all relative overflow-hidden`}>
                            {/* Inner ripple effect */}
                            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
                            <action.icon size={24} strokeWidth={2.5} className="relative z-10" />
                        </div>
                        <span className="mt-3 text-xs sm:text-sm font-medium text-slate-700 group-hover:text-indigo-600 transition-colors">
                            {action.name}
                        </span>
                    </motion.div>
                </Link>
            ))}
        </motion.div>
    );
};

export default QuickActions;

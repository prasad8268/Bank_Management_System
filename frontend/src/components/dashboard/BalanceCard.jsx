import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, RefreshCw, CreditCard } from 'lucide-react';
import { cn } from '../../utils/cn';

const BalanceCard = ({ account }) => {
    const [showBalance, setShowBalance] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);

    const handleRefresh = () => {
        setIsRefreshing(true);
        setTimeout(() => setIsRefreshing(false), 1000); // Simulate refresh
    };

    const maskAccountNumber = (accNum) => {
        if (!accNum) return '****';
        return `•••• ${accNum.slice(-4)}`;
    };

    return (
        <motion.div 
            whileHover={{ y: -5, boxShadow: "0 25px 50px -12px rgba(99, 102, 241, 0.25)" }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={cn(
                "relative overflow-hidden rounded-3xl p-6 sm:p-8 text-white shadow-xl",
                "bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800"
            )}
        >
            {/* Glowing background effects */}
            <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-[-20%] left-[-10%] w-64 h-64 bg-purple-400 opacity-20 rounded-full blur-3xl"></div>

            <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                    <div>
                        <p className="text-indigo-100 text-sm font-medium tracking-wide uppercase mb-1">Total Balance</p>
                        <div className="flex items-center space-x-3">
                            <AnimatePresence mode="wait">
                                <motion.h2 
                                    key={showBalance ? 'visible' : 'hidden'}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="text-4xl sm:text-5xl font-extrabold tracking-tight"
                                >
                                    {showBalance ? `$${(account?.balance || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '••••••••'}
                                </motion.h2>
                            </AnimatePresence>
                            <button 
                                onClick={() => setShowBalance(!showBalance)}
                                className="p-2 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-sm transition-colors"
                            >
                                {showBalance ? <EyeOff size={20} className="text-indigo-100" /> : <Eye size={20} className="text-indigo-100" />}
                            </button>
                        </div>
                    </div>
                    <CreditCard size={32} className="text-indigo-200/80" />
                </div>

                <div className="flex justify-between items-end mt-10">
                    <div>
                        <p className="text-indigo-200 text-xs uppercase tracking-wider mb-1">Account Number</p>
                        <p className="font-mono text-lg tracking-widest">{maskAccountNumber(account?.accountNumber)}</p>
                    </div>
                    <div className="flex flex-col items-end">
                        <div className="flex items-center space-x-2 text-indigo-200 text-xs mb-2">
                            <span>Updated just now</span>
                            <motion.button 
                                onClick={handleRefresh}
                                animate={{ rotate: isRefreshing ? 360 : 0 }}
                                transition={{ duration: 1, ease: "linear", repeat: isRefreshing ? Infinity : 0 }}
                                className="p-1 hover:bg-white/10 rounded-full"
                            >
                                <RefreshCw size={14} />
                            </motion.button>
                        </div>
                        <span className="font-semibold text-lg italic tracking-wider">VISA</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default BalanceCard;

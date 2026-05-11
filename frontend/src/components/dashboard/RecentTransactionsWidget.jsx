import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownLeft, ArrowUpRight, ArrowRightLeft, Coffee, ShoppingBag, Zap, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';

const getIconForDescription = (desc, type) => {
    const d = (desc || '').toLowerCase();
    if (d.includes('coffee') || d.includes('starbucks')) return <Coffee size={20} />;
    if (d.includes('amazon') || d.includes('shopping')) return <ShoppingBag size={20} />;
    if (d.includes('bill') || d.includes('electric') || d.includes('netflix')) return <Zap size={20} />;
    
    // Fallbacks
    if (type === 'DEPOSIT') return <ArrowDownLeft size={20} />;
    if (type === 'WITHDRAWAL') return <ArrowUpRight size={20} />;
    return <ArrowRightLeft size={20} />;
};

const getIconColor = (type) => {
    if (type === 'DEPOSIT') return 'bg-emerald-100 text-emerald-600';
    if (type === 'WITHDRAWAL') return 'bg-rose-100 text-rose-600';
    return 'bg-blue-100 text-blue-600';
};

const defaultDummyTransactions = [
    { id: 'd1', description: 'Starbucks Coffee', timestamp: new Date(Date.now() - 3600000 * 2).toISOString(), amount: 12.50, type: 'WITHDRAWAL' },
    { id: 'd2', description: 'Monthly Salary', timestamp: new Date(Date.now() - 3600000 * 24).toISOString(), amount: 1500.00, type: 'DEPOSIT' },
    { id: 'd3', description: 'Amazon Shopping', timestamp: new Date(Date.now() - 3600000 * 48).toISOString(), amount: 45.00, type: 'WITHDRAWAL' },
    { id: 'd4', description: 'Electricity Bill', timestamp: new Date(Date.now() - 3600000 * 72).toISOString(), amount: 120.00, type: 'WITHDRAWAL' }
];

const RecentTransactionsWidget = ({ transactions = [] }) => {
    const activeTransactions = transactions && transactions.length > 0 ? transactions : defaultDummyTransactions;

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-panel rounded-3xl p-6 h-[340px] overflow-hidden"
        >
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-slate-800">Recent Transactions</h3>
                <Link to="/transactions" className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors">
                    View All
                </Link>
            </div>

            <div className="space-y-4 overflow-y-auto max-h-[220px] pr-1">
                {activeTransactions.slice(0, 4).map((tx) => (
                    <div key={tx.id} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-2xl transition-colors cursor-pointer group">
                        <div className="flex items-center space-x-4">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${getIconColor(tx.type)} group-hover:scale-110 transition-transform`}>
                                {getIconForDescription(tx.description, tx.type)}
                            </div>
                            <div>
                                <p className="font-semibold text-slate-800 text-sm">{tx.description}</p>
                                <p className="text-xs text-slate-500">{new Date(tx.timestamp).toLocaleDateString()} • {new Date(tx.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className={`font-bold text-sm ${tx.type === 'DEPOSIT' ? 'text-emerald-600' : 'text-slate-800'}`}>
                                {tx.type === 'WITHDRAWAL' ? '-' : '+'}${tx.amount.toFixed(2)}
                            </p>
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${tx.type === 'DEPOSIT' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-600'}`}>
                                {tx.type === 'TRANSFER' ? 'Transfer' : 'Success'}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>
    );
};

export default RecentTransactionsWidget;

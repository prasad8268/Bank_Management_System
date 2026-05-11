import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownLeft, ArrowUpRight, ArrowRightLeft, Search, Filter, DownloadCloud, AlertCircle } from 'lucide-react';

const Transactions = () => {
    const [accounts, setAccounts] = useState([]);
    const [selectedAccount, setSelectedAccount] = useState('');
    const [transactions, setTransactions] = useState([]);
    const [filteredTransactions, setFilteredTransactions] = useState([]);
    const [loading, setLoading] = useState(false);
    
    // Filters State
    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState('ALL');

    useEffect(() => {
        const fetchAccounts = async () => {
            try {
                const response = await api.get('/accounts/my-accounts');
                setAccounts(response.data);
                if (response.data.length > 0) {
                    setSelectedAccount(response.data[0].accountNumber);
                }
            } catch (error) {
                console.error('Failed to fetch accounts', error);
            }
        };
        fetchAccounts();
    }, []);

    useEffect(() => {
        const fetchTransactions = async () => {
            if (!selectedAccount) return;
            setLoading(true);
            try {
                const response = await api.get(`/transactions/account/${selectedAccount}`);
                setTransactions(response.data);
                setFilteredTransactions(response.data);
            } catch (error) {
                console.error('Failed to fetch transactions', error);
            } finally {
                setLoading(false);
            }
        };
        fetchTransactions();
    }, [selectedAccount]);

    // Apply Search and Filtering
    useEffect(() => {
        let result = transactions;

        if (searchTerm) {
            result = result.filter(tx => 
                (tx.description || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                (tx.relatedAccountNumber || '').includes(searchTerm)
            );
        }

        if (typeFilter !== 'ALL') {
            result = result.filter(tx => tx.type === typeFilter);
        }

        setFilteredTransactions(result);
    }, [searchTerm, typeFilter, transactions]);

    const getTransactionIcon = (type) => {
        switch (type) {
            case 'DEPOSIT': return <ArrowDownLeft size={20} className="text-emerald-600" />;
            case 'WITHDRAWAL': return <ArrowUpRight size={20} className="text-rose-600" />;
            case 'TRANSFER': return <ArrowRightLeft size={20} className="text-blue-600" />;
            default: return null;
        }
    };

    const getTransactionBg = (type) => {
        switch (type) {
            case 'DEPOSIT': return 'bg-emerald-100/70';
            case 'WITHDRAWAL': return 'bg-rose-100/70';
            case 'TRANSFER': return 'bg-blue-100/70';
            default: return 'bg-slate-100';
        }
    };

    const getTransactionAmountClass = (type) => {
        switch (type) {
            case 'DEPOSIT': return 'text-emerald-600 font-extrabold';
            case 'WITHDRAWAL': return 'text-slate-800 font-bold';
            case 'TRANSFER': return 'text-blue-600 font-bold';
            default: return 'text-slate-800 font-bold';
        }
    };

    const handleExport = () => {
        // Simulate beautiful PDF download
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(filteredTransactions, null, 2));
        const downloadAnchor = document.createElement('a');
        downloadAnchor.setAttribute("href", dataStr);
        downloadAnchor.setAttribute("download", `Statement_Account_${selectedAccount}.json`);
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-6xl mx-auto space-y-6 pb-20 sm:pb-6"
        >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-2">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Statement</h1>
                    <p className="text-slate-500 text-sm">Review your full activity and download transaction histories</p>
                </div>
                <button 
                    onClick={handleExport}
                    className="flex items-center space-x-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-2xl transition-all shadow-md shadow-indigo-200 text-sm"
                >
                    <DownloadCloud size={16} />
                    <span>Download Statement</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Account Selection and Filters Side Panel */}
                <div className="md:col-span-1 space-y-4">
                    <div className="glass-panel rounded-3xl p-6 space-y-4">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Select Account</label>
                            <select
                                className="w-full px-4 py-3 rounded-2xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white text-sm font-semibold text-slate-700"
                                value={selectedAccount}
                                onChange={(e) => setSelectedAccount(e.target.value)}
                            >
                                {accounts.map(account => (
                                    <option key={account.id} value={account.accountNumber}>
                                        •••• {account.accountNumber.slice(-4)}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Filter by Type</label>
                            <div className="flex flex-col space-y-1.5">
                                {['ALL', 'DEPOSIT', 'WITHDRAWAL', 'TRANSFER'].map((type) => (
                                    <button
                                        key={type}
                                        onClick={() => setTypeFilter(type)}
                                        className={`px-4 py-2.5 rounded-xl text-left text-sm font-semibold transition-all ${
                                            typeFilter === type 
                                                ? 'bg-indigo-50 text-indigo-600' 
                                                : 'text-slate-500 hover:bg-slate-50'
                                        }`}
                                    >
                                        {type === 'ALL' ? 'All Transactions' : type.toLowerCase()}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Search and History List Table */}
                <div className="md:col-span-3 space-y-4">
                    {/* Search Field */}
                    <div className="glass-panel rounded-3xl p-4 flex items-center bg-white">
                        <Search size={20} className="text-slate-400 ml-2 mr-3" />
                        <input 
                            type="text" 
                            placeholder="Search by description or reference account..." 
                            className="flex-1 outline-none text-sm bg-transparent placeholder-slate-400 text-slate-700"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    {/* Table List Container */}
                    <div className="glass-panel rounded-3xl overflow-hidden bg-white">
                        {loading ? (
                            <div className="p-12 text-center text-slate-500 animate-pulse">Loading statements...</div>
                        ) : filteredTransactions.length === 0 ? (
                            <div className="p-16 text-center text-slate-400 flex flex-col items-center">
                                <div className="bg-slate-50 p-4 rounded-full mb-4 border border-slate-100">
                                    <AlertCircle className="text-slate-400" size={32} />
                                </div>
                                <h3 className="text-lg font-bold text-slate-800">No activity matching filters</h3>
                                <p className="text-sm text-slate-400 mt-1">Try updating your filters or search keywords.</p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-100">
                                    <thead className="bg-slate-50/50">
                                        <tr>
                                            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-400">Type</th>
                                            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-400">Date & Time</th>
                                            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-400">Description</th>
                                            <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-slate-400">Amount</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        <AnimatePresence>
                                            {filteredTransactions.map((tx) => (
                                                <motion.tr 
                                                    layout
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    exit={{ opacity: 0 }}
                                                    key={tx.id} 
                                                    className="hover:bg-slate-50/50 transition-colors cursor-pointer group"
                                                >
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <div className="flex items-center space-x-3">
                                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${getTransactionBg(tx.type)} group-hover:scale-105 transition-transform`}>
                                                                {getTransactionIcon(tx.type)}
                                                            </div>
                                                            <span className="text-sm font-semibold text-slate-800 capitalize">{tx.type.toLowerCase()}</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-xs font-semibold text-slate-400">
                                                        {new Date(tx.timestamp).toLocaleDateString()} • {new Date(tx.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-600">
                                                        {tx.description} {tx.relatedAccountNumber && <span className="text-xs text-indigo-500 font-bold bg-indigo-50 px-2 py-0.5 rounded-lg ml-2">Acc: {tx.relatedAccountNumber}</span>}
                                                    </td>
                                                    <td className={`px-6 py-4 whitespace-nowrap text-sm text-right ${getTransactionAmountClass(tx.type)}`}>
                                                        {tx.type === 'WITHDRAWAL' ? '-' : '+'}${tx.amount.toFixed(2)}
                                                    </td>
                                                </motion.tr>
                                            ))}
                                        </AnimatePresence>
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Transactions;

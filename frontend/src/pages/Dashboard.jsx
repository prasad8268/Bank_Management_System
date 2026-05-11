import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import BalanceCard from '../components/dashboard/BalanceCard';
import QuickActions from '../components/dashboard/QuickActions';
import FinancialAnalytics from '../components/dashboard/FinancialAnalytics';
import RecentTransactionsWidget from '../components/dashboard/RecentTransactionsWidget';
import SmartWidgets from '../components/dashboard/SmartWidgets';
import { motion } from 'framer-motion';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [accounts, setAccounts] = useState([]);
    const [activeAccount, setActiveAccount] = useState(null);
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const accRes = await api.get('/accounts/my-accounts');
            setAccounts(accRes.data);
            
            if (accRes.data.length > 0) {
                const active = accRes.data[0];
                setActiveAccount(active);
                
                // Fetch transactions for this account
                const txRes = await api.get(`/transactions/account/${active.accountNumber}`);
                setTransactions(txRes.data);
            }
            setLoading(false);
        } catch (error) {
            console.error('Failed to fetch dashboard data', error);
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="p-8 space-y-6 animate-pulse">
                <div className="h-48 bg-slate-200 rounded-3xl w-full"></div>
                <div className="h-24 bg-slate-200 rounded-2xl w-full"></div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 h-64 bg-slate-200 rounded-3xl"></div>
                    <div className="h-64 bg-slate-200 rounded-3xl"></div>
                </div>
            </div>
        );
    }

    if (accounts.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-[70vh]">
                <img src="https://illustrations.popsy.co/amber/finance-app.svg" alt="No accounts" className="w-64 h-64 opacity-80" />
                <h2 className="text-2xl font-bold text-slate-800 mt-6">Welcome to Kod Bank</h2>
                <p className="text-slate-500 mt-2">You don't have an active account yet.</p>
                <button 
                    onClick={async () => {
                        await api.post('/accounts/create');
                        fetchData();
                    }}
                    className="mt-6 px-6 py-3 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
                >
                    Create Account Instantly
                </button>
            </div>
        );
    }

    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-7xl mx-auto space-y-6 pb-20 sm:pb-6" // pb-20 for mobile nav
        >
            <div className="flex justify-between items-end mb-2">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Overview</h1>
                    <p className="text-slate-500 text-sm">Your financial summary</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column (Balance & Actions) */}
                <div className="lg:col-span-1 space-y-6">
                    <BalanceCard account={activeAccount} />
                    <QuickActions />
                </div>

                {/* Right Column (Analytics & Transactions) */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FinancialAnalytics />
                        <RecentTransactionsWidget transactions={transactions} />
                    </div>
                    <SmartWidgets />
                </div>
            </div>
        </motion.div>
    );
};

export default Dashboard;

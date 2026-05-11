import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Transfer = () => {
    const [accounts, setAccounts] = useState([]);
    const [formData, setFormData] = useState({
        fromAccountNumber: '',
        toAccountNumber: '',
        amount: '',
        description: ''
    });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchAccounts = async () => {
            try {
                const response = await api.get('/accounts/my-accounts');
                setAccounts(response.data.filter(a => a.status === 'ACTIVE'));
                if (response.data.length > 0) {
                    setFormData(prev => ({ ...prev, fromAccountNumber: response.data[0].accountNumber }));
                }
            } catch (error) {
                console.error('Failed to fetch accounts', error);
            }
        };
        fetchAccounts();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: '', message: '' });

        try {
            await api.post('/accounts/transfer', {
                ...formData,
                amount: parseFloat(formData.amount)
            });
            setStatus({ type: 'success', message: 'Transfer successful!' });
            setFormData(prev => ({ ...prev, toAccountNumber: '', amount: '', description: '' }));
        } catch (error) {
            setStatus({ type: 'error', message: error.response?.data || 'Transfer failed' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-4">Transfer Funds</h2>
                
                {status.message && (
                    <div className={`p-4 rounded-lg mb-6 ${status.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
                        {status.message}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">From Account</label>
                        <select
                            className="block w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-gray-50"
                            value={formData.fromAccountNumber}
                            onChange={(e) => setFormData({ ...formData, fromAccountNumber: e.target.value })}
                            required
                        >
                            <option value="">Select Account</option>
                            {accounts.map(account => (
                                <option key={account.id} value={account.accountNumber}>
                                    {account.accountNumber} - Balance: ${account.balance.toFixed(2)}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">To Account Number</label>
                        <input
                            type="text"
                            required
                            className="block w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                            placeholder="Enter recipient's account number"
                            value={formData.toAccountNumber}
                            onChange={(e) => setFormData({ ...formData, toAccountNumber: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Amount ($)</label>
                        <input
                            type="number"
                            step="0.01"
                            min="0.01"
                            required
                            className="block w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-2xl font-semibold"
                            placeholder="0.00"
                            value={formData.amount}
                            onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Description (Optional)</label>
                        <input
                            type="text"
                            className="block w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                            placeholder="What's this transfer for?"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>

                    <div className="pt-4 border-t">
                        <button
                            type="submit"
                            disabled={loading || accounts.length === 0}
                            className="w-full flex justify-center py-4 px-4 border border-transparent rounded-lg shadow-lg text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-colors"
                        >
                            {loading ? 'Processing...' : 'Complete Transfer'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Transfer;

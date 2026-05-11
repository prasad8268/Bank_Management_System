import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Lock, Unlock, Search } from 'lucide-react';

const AdminDashboard = () => {
    const [customers, setCustomers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCustomers();
    }, []);

    const fetchCustomers = async () => {
        try {
            const response = await api.get('/admin/customers');
            setCustomers(response.data);
            setLoading(false);
        } catch (error) {
            console.error('Failed to fetch customers', error);
            setLoading(false);
        }
    };

    const handleFreezeToggle = async (accountId, currentStatus) => {
        try {
            const endpoint = currentStatus === 'ACTIVE' ? 'freeze' : 'unfreeze';
            await api.post(`/admin/accounts/${accountId}/${endpoint}`);
            fetchCustomers(); // Refresh
        } catch (error) {
            alert('Operation failed');
        }
    };

    const filteredCustomers = customers.filter(c => 
        c.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return <div className="p-8 text-center text-gray-500">Loading admin data...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900">User Management</h2>
                <div className="relative w-72">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-gray-50 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        placeholder="Search customers..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {filteredCustomers.map(customer => (
                    <div key={customer.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-6 bg-gray-50/50 border-b border-gray-100 flex justify-between items-center">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900">{customer.firstName} {customer.lastName}</h3>
                                <p className="text-sm text-gray-500">{customer.email} • {customer.phone}</p>
                            </div>
                            <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-3 py-1 rounded-full">
                                {customer.accounts ? customer.accounts.length : 0} Account(s)
                            </span>
                        </div>
                        <div className="p-6">
                            {!customer.accounts || customer.accounts.length === 0 ? (
                                <p className="text-gray-500 text-sm">No accounts created yet.</p>
                            ) : (
                                <div className="space-y-4">
                                    {customer.accounts.map(account => (
                                        <div key={account.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-indigo-300 transition-colors">
                                            <div>
                                                <p className="font-semibold text-gray-900 tracking-wider">#{account.accountNumber}</p>
                                                <p className="text-2xl font-bold text-indigo-600 mt-1">${account.balance.toFixed(2)}</p>
                                            </div>
                                            <div className="flex items-center space-x-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                    account.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                                }`}>
                                                    {account.status}
                                                </span>
                                                <button
                                                    onClick={() => handleFreezeToggle(account.id, account.status)}
                                                    className={`p-2 rounded-lg transition-colors flex items-center space-x-2 ${
                                                        account.status === 'ACTIVE' 
                                                            ? 'bg-red-50 text-red-600 hover:bg-red-100' 
                                                            : 'bg-green-50 text-green-600 hover:bg-green-100'
                                                    }`}
                                                >
                                                    {account.status === 'ACTIVE' ? (
                                                        <><Lock size={18} /> <span className="text-sm font-medium">Freeze</span></>
                                                    ) : (
                                                        <><Unlock size={18} /> <span className="text-sm font-medium">Unfreeze</span></>
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
                {filteredCustomers.length === 0 && (
                    <div className="bg-white p-8 rounded-2xl text-center shadow-sm border border-gray-100 text-gray-500">
                        No customers found.
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;

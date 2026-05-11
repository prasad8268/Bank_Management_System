import React from 'react';
import { motion } from 'framer-motion';
import { Award, Target, ShieldCheck } from 'lucide-react';

const SmartWidgets = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl p-6 text-white relative overflow-hidden shadow-lg shadow-orange-500/30"
            >
                <div className="absolute right-[-10%] top-[-10%] opacity-20"><Award size={100} /></div>
                <h4 className="font-medium text-orange-100 mb-1">Cashback Earned</h4>
                <p className="text-3xl font-extrabold">$124.50</p>
                <p className="text-sm mt-4 text-orange-100">+ $12.00 this week</p>
            </motion.div>

            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="bg-gradient-to-br from-teal-400 to-emerald-600 rounded-3xl p-6 text-white relative overflow-hidden shadow-lg shadow-emerald-500/30"
            >
                <div className="absolute right-[-10%] top-[-10%] opacity-20"><ShieldCheck size={100} /></div>
                <h4 className="font-medium text-emerald-100 mb-1">Credit Score</h4>
                <p className="text-3xl font-extrabold">785 <span className="text-sm font-medium text-emerald-100">/ 850</span></p>
                <p className="text-sm mt-4 text-emerald-100">Excellent status</p>
            </motion.div>

            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl p-6 text-white relative overflow-hidden shadow-lg shadow-blue-500/30"
            >
                <div className="absolute right-[-10%] top-[-10%] opacity-20"><Target size={100} /></div>
                <h4 className="font-medium text-blue-100 mb-1">Savings Goal</h4>
                <p className="text-3xl font-extrabold">65%</p>
                <div className="w-full bg-blue-900/30 rounded-full h-2 mt-4">
                    <div className="bg-white h-2 rounded-full" style={{ width: '65%' }}></div>
                </div>
            </motion.div>
        </div>
    );
};

export default SmartWidgets;

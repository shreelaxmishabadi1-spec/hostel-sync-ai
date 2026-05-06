"use client";

import { motion } from 'framer-motion';
import { FileText, AlertTriangle, Coffee } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function StudentDashboard() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    setUser(JSON.parse(localStorage.getItem('user') || '{}'));
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Welcome, {user?.name}</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div whileHover={{ y: -5 }} className="glass-card flex items-center gap-4">
          <div className="p-4 rounded-xl bg-indigo-500/10 text-indigo-500">
            <FileText size={32} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Active Leaves</p>
            <p className="text-2xl font-bold">0</p>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="glass-card flex items-center gap-4">
          <div className="p-4 rounded-xl bg-orange-500/10 text-orange-500">
            <AlertTriangle size={32} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Pending Complaints</p>
            <p className="text-2xl font-bold">1</p>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="glass-card flex items-center gap-4">
          <div className="p-4 rounded-xl bg-green-500/10 text-green-500">
            <Coffee size={32} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Mess Rating</p>
            <p className="text-2xl font-bold">4.5</p>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card">
          <h2 className="text-xl font-bold mb-4">Recent Notices</h2>
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-white/50 dark:bg-black/50 border border-gray-200 dark:border-gray-800">
              <h3 className="font-semibold">Hostel Fee Deadline</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Please pay the hostel fee for the upcoming semester by 15th Nov.</p>
            </div>
            <div className="p-4 rounded-xl bg-white/50 dark:bg-black/50 border border-gray-200 dark:border-gray-800">
              <h3 className="font-semibold">Wifi Maintenance</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Wifi will be down for maintenance from 2 AM to 4 AM tonight.</p>
            </div>
          </div>
        </div>

        <div className="glass-card">
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <button className="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 font-medium hover:bg-indigo-100 dark:hover:bg-indigo-900/40 transition-colors">
              Apply Leave
            </button>
            <button className="p-4 rounded-xl bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 font-medium hover:bg-orange-100 dark:hover:bg-orange-900/40 transition-colors">
              Report Issue
            </button>
            <button className="p-4 rounded-xl bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 font-medium hover:bg-green-100 dark:hover:bg-green-900/40 transition-colors col-span-2">
              Submit Mess Feedback
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

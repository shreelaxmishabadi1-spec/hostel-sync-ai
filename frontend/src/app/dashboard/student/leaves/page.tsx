"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import api from '@/lib/axios';

export default function LeavesPage() {
  const [leaves, setLeaves] = useState<any[]>([]);
  const [formData, setFormData] = useState({ fromDate: '', toDate: '', reason: '' });

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      const res = await api.get('/leaves');
      setLeaves(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/leaves', formData);
      setFormData({ fromDate: '', toDate: '', reason: '' });
      fetchLeaves();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Leave Management</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card">
          <h2 className="text-xl font-bold mb-4">Apply for Leave</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="From Date" type="date" value={formData.fromDate} onChange={e => setFormData({...formData, fromDate: e.target.value})} required />
            <Input label="To Date" type="date" value={formData.toDate} onChange={e => setFormData({...formData, toDate: e.target.value})} required />
            <div className="flex flex-col gap-1 w-full">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Reason</label>
              <textarea 
                className="px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-black/50 focus:outline-none focus:ring-2 focus:ring-primary backdrop-blur-sm"
                rows={3}
                value={formData.reason}
                onChange={e => setFormData({...formData, reason: e.target.value})}
                required
              />
            </div>
            <Button type="submit">Submit Request</Button>
          </form>
        </div>

        <div className="glass-card overflow-y-auto max-h-[500px]">
          <h2 className="text-xl font-bold mb-4">Your Leave History</h2>
          <div className="space-y-4">
            {leaves.map((leave: any) => (
              <motion.div key={leave._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 rounded-xl bg-white/50 dark:bg-black/50 border border-gray-200 dark:border-gray-800">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-semibold">{new Date(leave.fromDate).toLocaleDateString()} - {new Date(leave.toDate).toLocaleDateString()}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{leave.reason}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    leave.status === 'approved' ? 'bg-green-100 text-green-700' :
                    leave.status === 'rejected' ? 'bg-red-100 text-red-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {leave.status.toUpperCase()}
                  </span>
                </div>
                {leave.wardenComment && (
                  <p className="text-xs text-indigo-600 dark:text-indigo-400 mt-2">Warden Note: {leave.wardenComment}</p>
                )}
              </motion.div>
            ))}
            {leaves.length === 0 && <p className="text-gray-500">No leave requests found.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

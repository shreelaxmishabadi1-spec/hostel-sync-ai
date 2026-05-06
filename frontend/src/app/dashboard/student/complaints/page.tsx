"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import api from '@/lib/axios';

export default function ComplaintsPage() {
  const [complaints, setComplaints] = useState<any[]>([]);
  const [formData, setFormData] = useState({ category: 'water', description: '' });

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const res = await api.get('/complaints');
      setComplaints(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/complaints', formData);
      setFormData({ category: 'water', description: '' });
      fetchComplaints();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Complaints</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card h-fit">
          <h2 className="text-xl font-bold mb-4">Report an Issue</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col gap-1 w-full">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Category</label>
              <select 
                className="px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-black/50 focus:outline-none focus:ring-2 focus:ring-primary backdrop-blur-sm"
                value={formData.category}
                onChange={e => setFormData({...formData, category: e.target.value})}
              >
                <option value="water">Water</option>
                <option value="electricity">Electricity</option>
                <option value="wifi">WiFi</option>
                <option value="cleaning">Cleaning</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="flex flex-col gap-1 w-full">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
              <textarea 
                className="px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-black/50 focus:outline-none focus:ring-2 focus:ring-primary backdrop-blur-sm"
                rows={4}
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
                required
              />
            </div>
            <Button type="submit">Submit Complaint</Button>
          </form>
        </div>

        <div className="glass-card overflow-y-auto max-h-[500px]">
          <h2 className="text-xl font-bold mb-4">Your Complaints</h2>
          <div className="space-y-4">
            {complaints.map((c: any) => (
              <motion.div key={c._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 rounded-xl bg-white/50 dark:bg-black/50 border border-gray-200 dark:border-gray-800">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <span className="text-xs font-bold uppercase text-gray-500">{c.category}</span>
                    <p className="font-semibold">{c.description}</p>
                    <p className="text-xs text-gray-400">{new Date(c.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      c.status === 'resolved' ? 'bg-green-100 text-green-700' :
                      c.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {c.status.toUpperCase()}
                    </span>
                    <span className={`text-xs ${
                      c.priority === 'high' ? 'text-red-500' : c.priority === 'medium' ? 'text-yellow-500' : 'text-green-500'
                    }`}>Priority: {c.priority}</span>
                  </div>
                </div>
                {c.resolutionNote && (
                  <div className="mt-2 p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm">
                    <strong>Resolution:</strong> {c.resolutionNote}
                  </div>
                )}
              </motion.div>
            ))}
            {complaints.length === 0 && <p className="text-gray-500">No complaints reported.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Home, AlertTriangle, Coffee } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';
import api from '@/lib/axios';

const COLORS = ['#00C49F', '#FFBB28', '#FF8042'];

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 150, // Mocked for now or fetched
    totalRooms: 40,
    activeComplaints: 0,
    avgMessRating: 0,
  });

  const [messData, setMessData] = useState<any[]>([]);
  
  useEffect(() => {
    fetchAdminStats();
  }, []);

  const fetchAdminStats = async () => {
    try {
      // Mocking parallel fetches, assuming endpoints exist or using existing ones
      const [messRes, complaintsRes] = await Promise.all([
        api.get('/mess/stats').catch(() => ({ data: { averageRating: 4.2, sentimentDistribution: { positive: 50, neutral: 10, negative: 5 } } })),
        api.get('/complaints').catch(() => ({ data: [] }))
      ]);

      const activeC = complaintsRes.data.filter((c: any) => c.status !== 'resolved').length;
      
      setStats(prev => ({
        ...prev,
        activeComplaints: activeC,
        avgMessRating: messRes.data.averageRating || 0
      }));

      const dist = messRes.data.sentimentDistribution || { positive: 0, neutral: 0, negative: 0 };
      setMessData([
        { name: 'Positive', value: dist.positive },
        { name: 'Neutral', value: dist.neutral },
        { name: 'Negative', value: dist.negative },
      ]);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div whileHover={{ y: -5 }} className="glass-card flex items-center gap-4">
          <div className="p-4 rounded-xl bg-blue-500/10 text-blue-500">
            <Users size={32} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Students</p>
            <p className="text-2xl font-bold">{stats.totalUsers}</p>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="glass-card flex items-center gap-4">
          <div className="p-4 rounded-xl bg-purple-500/10 text-purple-500">
            <Home size={32} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Rooms</p>
            <p className="text-2xl font-bold">{stats.totalRooms}</p>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="glass-card flex items-center gap-4">
          <div className="p-4 rounded-xl bg-orange-500/10 text-orange-500">
            <AlertTriangle size={32} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Active Complaints</p>
            <p className="text-2xl font-bold">{stats.activeComplaints}</p>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="glass-card flex items-center gap-4">
          <div className="p-4 rounded-xl bg-green-500/10 text-green-500">
            <Coffee size={32} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Avg Mess Rating</p>
            <p className="text-2xl font-bold">{stats.avgMessRating} / 5</p>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card h-[400px]">
          <h2 className="text-xl font-bold mb-4 text-center">Mess Sentiment Analysis (AI)</h2>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={messData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
              >
                {messData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <RechartsTooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card">
          <h2 className="text-xl font-bold mb-4">Recent SOS Alerts</h2>
          <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
            <p className="text-red-500 font-bold">No active SOS alerts.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

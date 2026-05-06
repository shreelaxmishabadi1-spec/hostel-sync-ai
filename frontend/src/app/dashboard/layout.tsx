"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { LogOut, Home, FileText, AlertTriangle, Coffee, Bell, ShieldAlert, Bot, Scan } from 'lucide-react';
import Link from 'next/link';
import api from '@/lib/axios';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (!token || !userData) {
      router.push('/login');
    } else {
      setUser(JSON.parse(userData));
    }
  }, [router]);

  if (!user) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100 dark:bg-slate-900">
      {/* Sidebar */}
      <motion.aside 
        initial={{ x: -250 }}
        animate={{ x: 0 }}
        className="w-64 glass border-r border-white/20 dark:border-white/10 flex flex-col relative z-20"
      >
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gradient">HostelSync AI</h1>
          <p className="text-sm text-gray-500 mt-1 capitalize">{user.role} Dashboard</p>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <Link href={`/dashboard/${user.role}`} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/50 dark:hover:bg-black/50 transition-colors">
            <Home size={20} /> Dashboard
          </Link>
          <Link href={`/dashboard/${user.role}/leaves`} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/50 dark:hover:bg-black/50 transition-colors">
            <FileText size={20} /> Leaves
          </Link>
          <Link href={`/dashboard/${user.role}/complaints`} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/50 dark:hover:bg-black/50 transition-colors">
            <AlertTriangle size={20} /> Complaints
          </Link>
          <Link href={`/dashboard/${user.role}/attendance`} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/50 dark:hover:bg-black/50 transition-colors">
            <Scan size={20} /> Attendance
          </Link>
          <Link href={`/dashboard/${user.role}/mess`} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/50 dark:hover:bg-black/50 transition-colors">
            <Coffee size={20} /> Mess
          </Link>
          <Link href={`/dashboard/${user.role}/chatbot`} className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/50 dark:hover:bg-black/50 transition-colors">
            <Bot size={20} /> AI Chatbot
          </Link>
        </nav>

        <div className="p-4">
          <button onClick={async () => {
            if(confirm('TRIGGER EMERGENCY SOS? This will alert wardens immediately.')) {
              navigator.geolocation.getCurrentPosition(async (pos) => {
                try {
                  await api.post('/sos', { lat: pos.coords.latitude, lng: pos.coords.longitude });
                  alert('SOS Alert Sent Successfully!');
                } catch(e) {
                  alert('Error sending SOS');
                }
              }, () => alert('Location access required for SOS!'));
            }
          }} className="w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl shadow-lg shadow-red-500/30 transition-all font-bold">
            <ShieldAlert size={20} /> SOS
          </button>
        </div>

        <div className="p-4 border-t border-gray-200 dark:border-gray-800">
          <button 
            onClick={() => {
              localStorage.removeItem('token');
              localStorage.removeItem('user');
              router.push('/login');
            }}
            className="flex items-center gap-3 px-4 py-2 w-full text-left text-gray-600 dark:text-gray-400 hover:text-red-500 transition-colors"
          >
            <LogOut size={20} /> Logout
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative z-10">
        <header className="h-16 glass border-b border-white/20 dark:border-white/10 flex items-center justify-end px-6">
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full hover:bg-white/50 dark:hover:bg-black/50 transition-colors">
              <Bell size={20} />
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">
              {user.name.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-6">
          {children}
        </div>
      </main>
    </div>
  );
}

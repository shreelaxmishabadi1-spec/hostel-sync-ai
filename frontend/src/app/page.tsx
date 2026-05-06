import Link from 'next/link';
import { ArrowRight, ShieldCheck, Zap, Bot } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-500/20 blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/20 blur-[120px]" />

      <header className="relative z-10 max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gradient">HostelSync AI</h1>
        <div className="flex gap-4">
          <Link href="/login" className="px-6 py-2 rounded-full font-medium hover:bg-white/50 dark:hover:bg-white/10 transition-colors backdrop-blur-md border border-gray-200 dark:border-gray-800">
            Login
          </Link>
          <Link href="/register" className="px-6 py-2 rounded-full font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/30">
            Get Started
          </Link>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32 text-center">
        <h2 className="text-6xl md:text-8xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-8">
          Smart Hostel <br />
          <span className="text-gradient">Management</span>
        </h2>
        <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
          The next-generation platform for colleges. Manage leaves, complaints, attendance, and mess feedback with the power of Artificial Intelligence.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-24">
          <Link href="/register" className="px-8 py-4 rounded-full font-bold text-lg bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:scale-105 transition-transform shadow-xl flex items-center justify-center gap-2">
            Start Free Trial <ArrowRight size={20} />
          </Link>
          <Link href="/login" className="px-8 py-4 rounded-full font-bold text-lg bg-white/50 dark:bg-black/50 backdrop-blur-md border border-gray-200 dark:border-gray-800 hover:bg-white/80 dark:hover:bg-black/80 transition-colors">
            View Demo
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-5xl mx-auto">
          <div className="glass-card">
            <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-6">
              <Bot size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">AI-Powered System</h3>
            <p className="text-gray-600 dark:text-gray-400">Automated complaint prioritization and sentiment analysis for mess food using Gemini AI.</p>
          </div>
          <div className="glass-card">
            <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center mb-6">
              <Zap size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Real-time Operations</h3>
            <p className="text-gray-600 dark:text-gray-400">QR-code attendance, instant leave approvals, and live emergency SOS tracking.</p>
          </div>
          <div className="glass-card">
            <div className="w-12 h-12 rounded-2xl bg-green-100 text-green-600 flex items-center justify-center mb-6">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Secure & Reliable</h3>
            <p className="text-gray-600 dark:text-gray-400">Role-based access control, JWT authentication, and encrypted data storage.</p>
          </div>
        </div>
      </main>
    </div>
  );
}

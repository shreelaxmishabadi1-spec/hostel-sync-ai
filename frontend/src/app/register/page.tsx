"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import api from '@/lib/axios';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', role: 'student', phone: '', roomNumber: ''
  });
  const [error, setError] = useState('');
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/register', formData);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      
      const role = res.data.user.role;
      if (role === 'admin') router.push('/dashboard/admin');
      else if (role === 'warden') router.push('/dashboard/warden');
      else if (role === 'mess_manager') router.push('/dashboard/mess');
      else router.push('/dashboard/student');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card w-full max-w-md"
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-gradient">Create Account</h2>
        
        {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}

        <form onSubmit={handleRegister} className="space-y-4">
          <Input label="Full Name" name="name" value={formData.name} onChange={handleChange} required />
          <Input label="Email" type="email" name="email" value={formData.email} onChange={handleChange} required />
          <Input label="Password" type="password" name="password" value={formData.password} onChange={handleChange} required />
          
          <div className="flex flex-col gap-1 w-full">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</label>
            <select 
              name="role" 
              value={formData.role} 
              onChange={handleChange}
              className="px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-black/50 focus:outline-none focus:ring-2 focus:ring-primary backdrop-blur-sm"
            >
              <option value="student">Student</option>
              <option value="warden">Warden</option>
              <option value="admin">Admin</option>
              <option value="mess_manager">Mess Manager</option>
            </select>
          </div>

          <Input label="Phone" name="phone" value={formData.phone} onChange={handleChange} />
          {formData.role === 'student' && (
            <Input label="Room Number" name="roomNumber" value={formData.roomNumber} onChange={handleChange} />
          )}

          <Button type="submit" className="w-full">Sign Up</Button>
        </form>

        <p className="text-center mt-6 text-sm">
          Already have an account?{' '}
          <Link href="/login" className="text-indigo-500 font-semibold hover:underline">
            Login here
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

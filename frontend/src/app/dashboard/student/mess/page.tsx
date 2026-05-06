"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import api from '@/lib/axios';

export default function MessPage() {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/mess', { rating, comment });
      setSubmitted(true);
      setComment('');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 mt-10">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white text-center">Mess Feedback</h1>
      
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="glass-card">
        {submitted ? (
          <div className="text-center py-10">
            <h2 className="text-2xl font-bold text-green-500 mb-2">Thank You!</h2>
            <p className="text-gray-600 dark:text-gray-400">Your feedback helps us improve the mess food quality.</p>
            <Button className="mt-6" onClick={() => setSubmitted(false)}>Submit Another</Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex flex-col items-center">
              <label className="font-semibold mb-4">Rate today's meal (1-5)</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className={`text-4xl transition-transform ${star <= rating ? 'text-yellow-400 scale-110' : 'text-gray-300 dark:text-gray-600 hover:scale-105'}`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-semibold">Any suggestions or complaints?</label>
              <textarea 
                className="px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-black/50 focus:outline-none focus:ring-2 focus:ring-primary backdrop-blur-sm w-full"
                rows={4}
                placeholder="The paneer was too spicy, etc..."
                value={comment}
                onChange={e => setComment(e.target.value)}
              />
            </div>

            <Button type="submit" className="w-full">Submit Feedback</Button>
          </form>
        )}
      </motion.div>
    </div>
  );
}

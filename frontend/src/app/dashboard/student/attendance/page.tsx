"use client";

import { useEffect, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { motion } from 'framer-motion';
import api from '@/lib/axios';

export default function AttendancePage() {
  const [history, setHistory] = useState<any[]>([]);
  const [scanResult, setScanResult] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchHistory();
  }, []);

  useEffect(() => {
    let scanner: Html5QrcodeScanner | null = null;
    try {
      scanner = new Html5QrcodeScanner(
        "reader",
        { fps: 10, qrbox: {width: 250, height: 250} },
        false
      );

      scanner.render(async (decodedText) => {
        if (decodedText === 'HOSTEL_ENTRY' || decodedText === 'HOSTEL_EXIT') {
          scanner?.clear();
          const type = decodedText === 'HOSTEL_ENTRY' ? 'entry' : 'exit';
          try {
            const res = await api.post('/attendance', { type });
            setScanResult(`Successfully marked ${type}!`);
            fetchHistory();
          } catch (err: any) {
            setError(err.response?.data?.error || 'Failed to mark attendance');
          }
        } else {
          setError('Invalid QR Code');
        }
      }, (err) => {
        // Ignore frame errors
      });
    } catch(e) {
      console.log('Scanner initialization error');
    }

    return () => {
      try {
        scanner?.clear();
      } catch(e) {}
    };
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await api.get('/attendance');
      setHistory(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white">QR Attendance</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card">
          <h2 className="text-xl font-bold mb-4">Scan QR Code</h2>
          <p className="text-sm text-gray-500 mb-4">Scan the QR code at the hostel gate to mark your entry or exit. (Dummy QRs: "HOSTEL_ENTRY", "HOSTEL_EXIT")</p>
          
          <div id="reader" className="w-full max-w-sm mx-auto overflow-hidden rounded-xl border-2 border-indigo-500"></div>
          
          {scanResult && <p className="mt-4 text-green-500 font-bold text-center">{scanResult}</p>}
          {error && <p className="mt-4 text-red-500 font-bold text-center">{error}</p>}
        </div>

        <div className="glass-card overflow-y-auto max-h-[600px]">
          <h2 className="text-xl font-bold mb-4">Attendance History</h2>
          <div className="space-y-3">
            {history.map((record: any) => (
              <motion.div key={record._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 rounded-xl bg-white/50 dark:bg-black/50 border border-gray-200 dark:border-gray-800 flex justify-between items-center">
                <div>
                  <p className="font-semibold text-lg">{new Date(record.date).toLocaleDateString()}</p>
                  <p className="text-gray-600 dark:text-gray-400 font-mono">{record.time}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${record.type === 'entry' ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-200 text-gray-700'}`}>
                    {record.type}
                  </span>
                  {record.isLate && <span className="text-xs text-red-500 font-bold">LATE</span>}
                </div>
              </motion.div>
            ))}
            {history.length === 0 && <p className="text-gray-500">No attendance records found.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

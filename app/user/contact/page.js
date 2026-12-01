'use client';
import { useState } from 'react';

export default function ContactPage() {
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    
    // Simulate API call for now (You will need to build /api/messages later)
    setTimeout(() => {
      setStatus('success');
      setMessage('');
    }, 1000);
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Hubungi Admin</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow">
        {status === 'success' && (
          <p className="bg-green-100 text-green-700 p-3 rounded mb-4">Pesan berhasil dikirim ke Admin!</p>
        )}
        
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Pesan Anda</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows="5"
            className="w-full border p-2 rounded focus:outline-blue-500"
            placeholder="Tulis keluhan atau pertanyaan Anda di sini..."
          />
        </div>
        
        <button 
          type="submit" 
          disabled={status === 'sending'}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        >
          {status === 'sending' ? 'Mengirim...' : 'Kirim Pesan'}
        </button>
      </form>
    </div>
  );
}
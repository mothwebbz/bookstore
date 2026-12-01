'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Login gagal');
        setLoading(false);
        return;
      }

      // Middleware will now allow access; go to the right dashboard
      router.push(data.role === 'admin' ? '/admin/dashboard' : '/user/dashboard');
      router.refresh();
    } catch (err) {
      setError('Terjadi kesalahan pada server');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundColor: '#E8DCC4' }}>
      <form onSubmit={handleSubmit} className="w-full max-w-md p-8 rounded-xl shadow-xl border-t-8" style={{ backgroundColor: '#ffffff', borderColor: '#123F36' }}>
        <h1 className="text-2xl font-bold mb-6 text-center" style={{ color: '#123F36' }}>Login BookStore</h1>
        
        {error && <p className="text-sm mb-4 text-center p-2 rounded" style={{ backgroundColor: '#ffe5e5', color: '#cc0000' }}>{error}</p>}
        
        <div className="mb-4">
          <label className="block text-sm font-bold mb-2" style={{ color: '#123F36' }}>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border p-3 rounded-lg outline-none transition-all focus:ring-2"
            style={{ borderColor: '#C49A45', '--tw-ring-color': '#2A6B5C' }}
            placeholder="admin@example.com"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-bold mb-2" style={{ color: '#123F36' }}>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full border p-3 rounded-lg outline-none transition-all focus:ring-2"
            style={{ borderColor: '#C49A45', '--tw-ring-color': '#2A6B5C' }}
            placeholder="••••••••"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full p-3 rounded-lg font-bold transition-opacity hover:opacity-90 disabled:opacity-50 shadow-md"
          style={{ backgroundColor: '#2A6B5C', color: '#E8DCC4' }}
        >
          {loading ? 'Memproses...' : 'Masuk'}
        </button>

        <p className="text-sm text-center mt-6 font-medium" style={{ color: '#2A6B5C' }}>
          Belum punya akun? <Link href="/register" className="font-bold hover:underline" style={{ color: '#123F36' }}>Daftar di sini</Link>
        </p>
      </form>
    </div>
  );
}
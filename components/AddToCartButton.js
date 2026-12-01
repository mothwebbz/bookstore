'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AddToCartButton({ bookId }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleAddToCart = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookId }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || 'Gagal menambah ke keranjang');
      } else {
        alert('✅ Buku berhasil ditambahkan ke keranjang!');
        router.refresh(); 
      }
    } catch (err) {
      alert('Terjadi kesalahan sistem');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleAddToCart}
      disabled={loading}
      className="w-full px-4 py-3 rounded-lg font-bold transition-all shadow-sm hover:shadow-md disabled:opacity-50"
      style={{ backgroundColor: '#2A6B5C', color: '#E8DCC4' }}
    >
      {loading ? 'Menambahkan...' : 'Add to Cart'}
    </button>
  );
}
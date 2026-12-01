'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function StockInput({ bookId, initialStock }) {
  const [stock, setStock] = useState(initialStock);
  const [isSaving, setIsSaving] = useState(false);
  const router = useRouter();

  const handleUpdate = async (newStock) => {
    if (newStock < 0) return;
    setStock(newStock);
    setIsSaving(true);

    try {
      await fetch('/api/books/update-stock', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: bookId, stock: newStock }),
      });
      router.refresh(); // Refresh server data silently
    } catch (error) {
      alert('Gagal menyimpan stok');
      setStock(initialStock); // Revert if error
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button 
        onClick={() => handleUpdate(stock - 1)}
        disabled={stock <= 0 || isSaving}
        className="px-3 py-1 bg-gray-200 border rounded hover:bg-gray-300 disabled:opacity-50"
      >−</button>
      
      <input
        type="number"
        value={stock}
        disabled={isSaving}
        onChange={(e) => {
          const val = parseInt(e.target.value);
          handleUpdate(isNaN(val) ? 0 : val);
        }}
        className="w-16 text-center border p-1 rounded"
      />
      
      <button 
        onClick={() => handleUpdate(stock + 1)}
        disabled={isSaving}
        className="px-3 py-1 bg-gray-200 border rounded hover:bg-gray-300"
      >+</button>
    </div>
  );
}
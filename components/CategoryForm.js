'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CategoryForm() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    // Frontend validation
    if (description.length > 50) {
      setError('Deskripsi maksimal 50 karakter');
      return;
    }

    const res = await fetch('/api/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, description }),
    });

    const data = await res.json();
    
    if (!res.ok) {
      setError(data.error);
    } else {
      setName('');
      setDescription('');
      router.refresh(); // Refresh the list on the page
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border p-4 rounded bg-gray-50 mb-6">
      <h2 className="font-bold mb-4">Tambah Kategori Baru</h2>
      {error && <p className="text-red-500 mb-2 text-sm">{error}</p>}
      
      <div className="mb-4">
        <label className="block text-sm mb-1">Nama Kategori</label>
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          required 
          className="w-full border p-2 rounded" 
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm mb-1">Deskripsi (Maks 50 Karakter)</label>
        <textarea
          value={description}
          maxLength={50}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border p-2 rounded"
          placeholder="Deskripsi singkat..."
        />
        <p className={`text-xs mt-1 ${description.length === 50 ? 'text-red-500' : 'text-gray-500'}`}>
          {description.length}/50 karakter
        </p>
      </div>

      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
        Simpan Kategori
      </button>
    </form>
  );
}
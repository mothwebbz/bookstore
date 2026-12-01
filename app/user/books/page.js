import { getPool } from '@/lib/db';
import Link from 'next/link';
import AddToCartButton from '@/components/AddToCartButton';

export default async function BooksPage({ searchParams }) {
  const params = await searchParams;
  const q = params?.q || '';
  
  const db = getPool();
  const [books] = await db.execute(
    `SELECT b.*, c.name AS category_name 
     FROM books b JOIN categories c ON b.category_id = c.id
     WHERE b.title LIKE ? ORDER BY b.id DESC`,
    [`%${q}%`]
  );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6" style={{ color: '#123F36' }}>Katalog Buku</h1>
      
      {/* Search Form */}
      <form method="GET" className="mb-8 flex shadow-sm rounded-lg overflow-hidden border" style={{ borderColor: '#C49A45' }}>
        <input 
          name="q" 
          defaultValue={q} 
          placeholder="Cari judul buku..." 
          className="p-3 w-full outline-none" 
          style={{ backgroundColor: '#E8DCC4', color: '#123F36' }}
        />
        <button type="submit" className="px-6 py-3 font-semibold transition-opacity hover:opacity-90" style={{ backgroundColor: '#2A6B5C', color: '#E8DCC4' }}>
          Cari
        </button>
      </form>

      {/* Render Book List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.length === 0 ? (
          <p className="col-span-full text-center text-lg" style={{ color: '#2A6B5C' }}>Buku tidak ditemukan.</p>
        ) : (
          books.map((book) => (
            <div key={book.id} className="rounded-xl shadow-md flex flex-col justify-between border-t-4" style={{ backgroundColor: '#E8DCC4', borderColor: '#C49A45' }}>
              <div className="p-5">
                <h2 className="font-bold text-xl mb-1" style={{ color: '#123F36' }}>{book.title}</h2>
                <p className="text-sm mb-1 opacity-80" style={{ color: '#2A6B5C' }}>Kategori: {book.category_name}</p>
                <p className="text-sm mb-3 opacity-80" style={{ color: '#2A6B5C' }}>Penulis: {book.author}</p>
                <p className="font-bold text-xl" style={{ color: '#C49A45' }}>Rp {Number(book.price).toLocaleString('id-ID')}</p>
                <p className="text-sm mt-2 font-medium" style={{ color: '#123F36' }}>Stok: {book.stock}</p>
              </div>
              
              <div className="p-5 pt-0">
                <AddToCartButton bookId={book.id} />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
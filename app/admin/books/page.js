import { getPool } from '@/lib/db';
import Link from 'next/link';
import StockInput from '@/components/StockInput';

export default async function AdminBooksPage({ searchParams }) {
  const params = await searchParams;
  const page = Number(params?.page) || 1;
  const perPage = 5; // Number of items per page
  const offset = (page - 1) * perPage;
  
  const db = getPool();
  
  // Fetch paginated data
  const [books] = await db.execute(
    `SELECT b.*, c.name AS category_name 
     FROM books b JOIN categories c ON b.category_id = c.id 
     ORDER BY b.id DESC LIMIT ? OFFSET ?`,
    [perPage.toString(), offset.toString()]
  );

  // Fetch total count for pagination math
  const [[{ total }]] = await db.execute('SELECT COUNT(*) AS total FROM books');
  const totalPages = Math.ceil(total / perPage);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Manajemen Buku</h1>
        <Link href="/admin/books/add" className="bg-green-600 text-white px-4 py-2 rounded">
          + Tambah Buku
        </Link>
      </div>

      <table className="w-full border-collapse border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Judul</th>
            <th className="border p-2">Kategori</th>
            <th className="border p-2">Harga</th>
            <th className="border p-2">Stok (Ketik / +/-)</th>
            <th className="border p-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td className="border p-2 text-center">{book.id}</td>
              <td className="border p-2">{book.title}</td>
              <td className="border p-2">{book.category_name}</td>
              <td className="border p-2">Rp {book.price}</td>
              <td className="border p-2">
                <StockInput bookId={book.id} initialStock={book.stock} />
              </td>
              <td className="border p-2 text-center">
                <button className="text-blue-600 mr-2">Edit</button>
                <button className="text-red-600">Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination Controls */}
      <div className="flex gap-2 mt-4">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <Link 
            key={p} 
            href={`/admin/books?page=${p}`}
            className={`px-3 py-1 border rounded ${p === page ? 'bg-blue-600 text-white' : 'bg-white text-black'}`}
          >
            {p}
          </Link>
        ))}
      </div>
    </div>
  );
}
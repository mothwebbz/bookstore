import { getPool } from '@/lib/db';
import CategoryForm from '@/components/CategoryForm';

export default async function AdminCategoriesPage() {
  const db = getPool();
  const [categories] = await db.execute('SELECT * FROM categories ORDER BY id DESC');

  return (
    <div className="p-6 max-w-3xl">
      <h1 className="text-2xl font-bold mb-6">Manajemen Kategori</h1>
      
      <CategoryForm />

      <div className="border rounded">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2 text-left">ID</th>
              <th className="border p-2 text-left">Nama</th>
              <th className="border p-2 text-left">Deskripsi</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id}>
                <td className="border p-2">{cat.id}</td>
                <td className="border p-2">{cat.name}</td>
                <td className="border p-2">{cat.description || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
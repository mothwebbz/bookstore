import { getPool } from '@/lib/db';

export default async function AdminDashboard() {
  const db = getPool();
  
  // Fetch some quick stats
  const [[{ totalBooks }]] = await db.execute('SELECT COUNT(*) AS totalBooks FROM books');
  const [[{ totalUsers }]] = await db.execute('SELECT COUNT(*) AS totalUsers FROM users');
  const [[{ totalOrders }]] = await db.execute('SELECT COUNT(*) AS totalOrders FROM orders');

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded shadow border-l-4 border-blue-500">
          <p className="text-gray-500 text-sm">Total Buku</p>
          <p className="text-3xl font-bold">{totalBooks}</p>
        </div>
        <div className="bg-white p-6 rounded shadow border-l-4 border-green-500">
          <p className="text-gray-500 text-sm">Total Users</p>
          <p className="text-3xl font-bold">{totalUsers}</p>
        </div>
        <div className="bg-white p-6 rounded shadow border-l-4 border-purple-500">
          <p className="text-gray-500 text-sm">Total Pesanan</p>
          <p className="text-3xl font-bold">{totalOrders}</p>
        </div>
      </div>
    </div>
  );
}
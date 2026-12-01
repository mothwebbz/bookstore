import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import Link from 'next/link';
import { getPool } from '@/lib/db';

export default async function UserDashboard() {
  // 1. Get the logged-in user's info from the JWT token
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  const payload = await verifyToken(token);
  const userName = payload?.name || 'User';

  // 2. Fetch some quick stats to make the dashboard look good
  const db = getPool();
  
  // Get total books available
  const [[{ totalBooks }]] = await db.execute('SELECT COUNT(*) AS totalBooks FROM books');
  
  // Get user's pending orders (if you have an orders table linked to users)
  const [orders] = await db.execute(
    'SELECT COUNT(*) AS totalOrders FROM orders WHERE user_id = ?', 
    [payload?.id]
  );
  const totalOrders = orders[0]?.totalOrders || 0;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-8 rounded-lg shadow-md mb-8">
        <h1 className="text-3xl font-bold mb-2">Halo, {userName}! 👋</h1>
        <p className="text-blue-100">Selamat datang di BookStore. Mau baca apa hari ini?</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500">
          <p className="text-gray-500 text-sm font-medium">Buku Tersedia</p>
          <p className="text-3xl font-bold text-gray-800">{totalBooks}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-green-500">
          <p className="text-gray-500 text-sm font-medium">Pesanan Anda</p>
          <p className="text-3xl font-bold text-gray-800">{totalOrders}</p>
        </div>
      </div>

      {/* Quick Actions */}
      <h2 className="text-xl font-bold mb-4">Aksi Cepat</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link href="/user/books" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition border flex flex-col items-center justify-center">
          <span className="text-2xl mb-2">📚</span>
          <span className="font-semibold text-blue-600">Cari Buku</span>
        </Link>
        
        <Link href="/user/about" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition border flex flex-col items-center justify-center">
          <span className="text-2xl mb-2">ℹ️</span>
          <span className="font-semibold text-blue-600">Tentang Kami</span>
        </Link>

        <Link href="/user/contact" className="bg-white p-6 rounded-lg shadow hover:shadow-md transition border flex flex-col items-center justify-center">
          <span className="text-2xl mb-2">✉️</span>
          <span className="font-semibold text-blue-600">Hubungi Admin</span>
        </Link>
      </div>
    </div>
  );
}
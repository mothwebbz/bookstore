import { getPool } from '@/lib/db';

export default async function AdminOrdersPage() {
  const db = getPool();
  
  // Fetch orders and join with the users table to get the customer's name
  const [orders] = await db.execute(
    `SELECT o.id, o.total, o.status, o.created_at, u.name AS customer_name, u.email 
     FROM orders o 
     JOIN users u ON o.user_id = u.id 
     ORDER BY o.created_at DESC`
  );

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Pesanan Masuk</h1>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden border">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="p-4 font-semibold text-gray-600">ID Pesanan</th>
              <th className="p-4 font-semibold text-gray-600">Pelanggan</th>
              <th className="p-4 font-semibold text-gray-600">Total Harga</th>
              <th className="p-4 font-semibold text-gray-600">Status</th>
              <th className="p-4 font-semibold text-gray-600">Tanggal</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan="5" className="p-6 text-center text-gray-500">
                  Belum ada pesanan masuk.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id} className="border-b hover:bg-gray-50 transition-colors">
                  <td className="p-4 text-gray-700 font-mono">#{order.id}</td>
                  <td className="p-4">
                    <p className="font-medium text-gray-800">{order.customer_name}</p>
                    <p className="text-sm text-gray-500">{order.email}</p>
                  </td>
                  <td className="p-4 font-semibold text-blue-600">
                    Rp {Number(order.total).toLocaleString('id-ID')}
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      order.status === 'completed' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {order.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-4 text-gray-500 text-sm">
                    {new Date(order.created_at).toLocaleDateString('id-ID', {
                      day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
                    })}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
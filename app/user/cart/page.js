import { getPool } from '@/lib/db';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import Link from 'next/link';
import { redirect } from 'next/navigation';

export default async function CartPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  const payload = await verifyToken(token);

  if (!payload) redirect('/login');

  const db = getPool();
  
  // Fetch cart items for this user
  const [cartItems] = await db.execute(
    `SELECT c.id as cart_id, c.quantity, b.id as book_id, b.title, b.price, b.image 
     FROM carts c 
     JOIN books b ON c.book_id = b.id 
     WHERE c.user_id = ?`,
    [payload.id]
  );

  // Calculate total price
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Keranjang Belanja</h1>

      {cartItems.length === 0 ? (
        <div className="bg-white p-8 rounded shadow text-center">
          <p className="text-gray-500 mb-4">Keranjang Anda masih kosong.</p>
          <Link href="/user/books" className="bg-blue-600 text-white px-4 py-2 rounded">
            Cari Buku
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded shadow overflow-hidden border">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="p-4 font-semibold text-gray-600">Buku</th>
                <th className="p-4 font-semibold text-gray-600">Harga</th>
                <th className="p-4 font-semibold text-gray-600">Qty</th>
                <th className="p-4 font-semibold text-gray-600">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.cart_id} className="border-b">
                  <td className="p-4">
                    <p className="font-medium text-gray-800">{item.title}</p>
                  </td>
                  <td className="p-4 text-gray-600">
                    Rp {Number(item.price).toLocaleString('id-ID')}
                  </td>
                  <td className="p-4 text-gray-800 font-medium">
                    {item.quantity}
                  </td>
                  <td className="p-4 font-semibold text-blue-600">
                    Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="p-4 bg-gray-50 border-t flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-800">
              Total: Rp {totalPrice.toLocaleString('id-ID')}
            </h2>
            {/* This button will be wired up in the next step for Checkout */}
            <button className="bg-green-600 text-white px-6 py-2 rounded font-bold hover:bg-green-700">
              Payment at Delivery
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
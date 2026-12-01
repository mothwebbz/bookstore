import { getPool } from '@/lib/db';
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';

export async function POST(req) {
  try {
    // 1. Get the logged-in user's ID from the cookie
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    const payload = await verifyToken(token);

    if (!payload) {
      return NextResponse.json({ error: 'Silakan login terlebih dahulu' }, { status: 401 });
    }

    const { bookId } = await req.json();
    const userId = payload.id;
    const db = getPool();

    // 2. Check if the book is already in the user's cart
    const [existing] = await db.execute(
      'SELECT * FROM carts WHERE user_id = ? AND book_id = ?',
      [userId, bookId]
    );

    if (existing.length > 0) {
      // If yes, increase quantity
      await db.execute(
        'UPDATE carts SET quantity = quantity + 1 WHERE user_id = ? AND book_id = ?',
        [userId, bookId]
      );
    } else {
      // If no, insert new row
      await db.execute(
        'INSERT INTO carts (user_id, book_id, quantity) VALUES (?, ?, 1)',
        [userId, bookId]
      );
    }

    return NextResponse.json({ message: 'Buku berhasil ditambahkan ke keranjang' });
  } catch (error) {
    console.error("Cart Error:", error);
    return NextResponse.json({ error: 'Gagal menambah ke keranjang' }, { status: 500 });
  }
}
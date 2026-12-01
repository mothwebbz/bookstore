import { getPool } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { title, author, price, stock, category_id, description, image } = await req.json();

    if (!title || !category_id || !price) {
      return NextResponse.json({ error: 'Judul, kategori, dan harga wajib diisi' }, { status: 400 });
    }

    const db = getPool();
    await db.execute(
      `INSERT INTO books (title, author, price, stock, category_id, description, image) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [title, author, price, stock || 0, category_id, description || '', image || null]
    );

    return NextResponse.json({ message: 'Buku berhasil ditambahkan' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Gagal menambah buku' }, { status: 500 });
  }
}
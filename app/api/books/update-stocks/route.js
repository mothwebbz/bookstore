import { getPool } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function PUT(req) {
  try {
    const { id, stock } = await req.json();
    if (stock < 0) return NextResponse.json({ error: 'Stok tidak boleh minus' }, { status: 400 });

    const db = getPool();
    await db.execute('UPDATE books SET stock = ? WHERE id = ?', [stock, id]);
    
    return NextResponse.json({ message: 'Stok berhasil diupdate' });
  } catch (error) {
    return NextResponse.json({ error: 'Gagal update stok' }, { status: 500 });
  }
}
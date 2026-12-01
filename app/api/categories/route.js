import { getPool } from '@/lib/db';
import { NextResponse } from 'next/server';

// GET: Fetch all categories
export async function GET() {
  try {
    const db = getPool();
    const [categories] = await db.execute('SELECT id, name, description FROM categories ORDER BY name ASC');
    return NextResponse.json(categories);
  } catch (error) {
    console.error("🚨 GET Categories Error:", error.message);
    return NextResponse.json({ error: 'Database error', details: error.message }, { status: 500 });
  }
}

// POST: Add a new category
export async function POST(req) {
  try {
    // 1. Safely parse the body
    let body;
    try {
      body = await req.json();
    } catch (parseError) {
      return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
    }

    const { name, description } = body;

    if (!name) {
      return NextResponse.json({ error: 'Nama kategori wajib diisi' }, { status: 400 });
    }

    // 2. Validate the 50 character limit
    if (description && description.length > 50) {
      return NextResponse.json({ error: 'Deskripsi maksimal 50 karakter' }, { status: 400 });
    }

    const db = getPool();
    
    // 3. Insert into database
    await db.execute(
      'INSERT INTO categories (name, description) VALUES (?, ?)',
      [name, description || null]
    );

    return NextResponse.json({ message: 'Kategori berhasil ditambahkan' }, { status: 201 });
    
  } catch (error) {
    console.error("🚨 POST Category Error:", error.message);
    
    // Handle duplicate category name
    if (error.code === 'ER_DUP_ENTRY') {
      return NextResponse.json({ error: 'Nama kategori sudah ada' }, { status: 400 });
    }
    
    // Handle missing column (if you didn't run the SQL fix earlier)
    if (error.code === 'ER_BAD_FIELD_ERROR') {
      return NextResponse.json({ error: 'Database Error: Kolom description belum ada. Jalankan ALTER TABLE.' }, { status: 500 });
    }

    return NextResponse.json({ error: 'Gagal menambah kategori', details: error.message }, { status: 500 });
  }
}
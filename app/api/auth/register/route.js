import { getPool } from '@/lib/db';
import { hashPassword } from '@/lib/auth';

export async function POST(req) {
  const { name, email, password } = await req.json();
  const db = getPool();

  const [existing] = await db.execute('SELECT id FROM users WHERE email = ?', [email]);
  if (existing.length) {
    return Response.json({ error: 'Email sudah terdaftar' }, { status: 400 });
  }

  const hashed = await hashPassword(password);
  await db.execute('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)', [
    name, email, hashed, 'user',
  ]);

  return Response.json({ message: 'Registrasi berhasil' });
}
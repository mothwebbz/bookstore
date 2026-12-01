import { getPool } from '@/lib/db';
import { verifyPassword, signToken } from '@/lib/auth';

export async function POST(req) {
  const { email, password } = await req.json();
  const db = getPool();
  const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
  const user = rows[0];

  if (!user || !(await verifyPassword(password, user.password))) {
    return Response.json({ error: 'Email atau password salah' }, { status: 401 });
  }

  const token = await signToken({ id: user.id, name: user.name, role: user.role });
  const res = Response.json({ role: user.role });
  res.headers.set('Set-Cookie', `token=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`);
  return res;
}
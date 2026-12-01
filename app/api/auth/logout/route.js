export async function POST() {
  const res = Response.json({ message: 'Logged out' });
  res.headers.set('Set-Cookie', 'token=; Path=/; Max-Age=0');
  return res;
}
'use client';
import { useRouter } from 'next/navigation';

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    const confirmed = window.confirm('Apakah Anda yakin ingin logout?');
    if (!confirmed) return;

    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/login');
      router.refresh();
    } catch (err) {
      alert('Gagal logout, silakan coba lagi.');
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="px-4 py-2 rounded font-bold transition-opacity hover:opacity-90 shadow-sm"
      style={{ backgroundColor: '#C49A45', color: '#123F36' }}
    >
      Logout
    </button>
  );
}
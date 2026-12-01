import Link from 'next/link';
import LogoutButton from '@/components/LogoutButton';

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#E8DCC4' }}>
      {/* Sidebar */}
      <aside className="w-64 flex flex-col shadow-lg" style={{ backgroundColor: '#123F36' }}>
        <div className="p-6 border-b" style={{ borderColor: '#2A6B5C' }}>
          <h1 className="text-xl font-bold tracking-wider" style={{ color: '#E8DCC4' }}>BookStore Admin</h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/admin/dashboard" className="block p-3 rounded-lg transition-colors hover:bg-[#2A6B5C]" style={{ color: '#E8DCC4' }}>Dashboard</Link>
          <Link href="/admin/categories" className="block p-3 rounded-lg transition-colors hover:bg-[#2A6B5C]" style={{ color: '#E8DCC4' }}>Kategori Buku</Link>
          <Link href="/admin/books" className="block p-3 rounded-lg transition-colors hover:bg-[#2A6B5C]" style={{ color: '#E8DCC4' }}>Data Buku</Link>
          <Link href="/admin/users" className="block p-3 rounded-lg transition-colors hover:bg-[#2A6B5C]" style={{ color: '#E8DCC4' }}>List User</Link>
          <Link href="/admin/orders" className="block p-3 rounded-lg transition-colors hover:bg-[#2A6B5C]" style={{ color: '#E8DCC4' }}>Pesanan Masuk</Link>
        </nav>
        
        <div className="p-4 border-t" style={{ borderColor: '#2A6B5C' }}>
          <LogoutButton />
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-6">
        {children}
      </main>
    </div>
  );
}
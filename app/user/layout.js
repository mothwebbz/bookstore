import Link from 'next/link';
import LogoutButton from '@/components/LogoutButton';

export default function UserLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#E8DCC4' }}>
      {/* Top Navbar */}
      <header className="shadow-md border-b" style={{ backgroundColor: '#123F36', borderColor: '#C49A45' }}>
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/user/dashboard" className="text-xl font-bold tracking-wide" style={{ color: '#E8DCC4' }}>
            📚 BookStore
          </Link>
          
          <nav className="flex items-center gap-6">
            <Link href="/user/dashboard" className="font-medium transition-colors hover:text-[#C49A45]" style={{ color: '#E8DCC4' }}>Dashboard</Link>
            <Link href="/user/books" className="font-medium transition-colors hover:text-[#C49A45]" style={{ color: '#E8DCC4' }}>Buku</Link>
            <Link href="/user/cart" className="font-bold transition-colors hover:text-[#C49A45]" style={{ color: '#C49A45' }}>🛒 Keranjang</Link>
            <Link href="/user/about" className="font-medium transition-colors hover:text-[#C49A45]" style={{ color: '#E8DCC4' }}>About</Link>
            <Link href="/user/contact" className="font-medium transition-colors hover:text-[#C49A45]" style={{ color: '#E8DCC4' }}>Contact</Link>
            
            <div className="ml-4 pl-4 border-l" style={{ borderColor: '#2A6B5C' }}>
              <LogoutButton />
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}
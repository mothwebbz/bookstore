'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const schema = z.object({
  name: z.string().min(3, 'Nama minimal 3 karakter'),
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
});

export default function RegisterPage() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });
  const router = useRouter();

  const onSubmit = async (data) => {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (res.ok) router.push('/login');
    else alert(json.error);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundColor: '#E8DCC4' }}>
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md p-8 rounded-xl shadow-xl border-t-8 space-y-4" style={{ backgroundColor: '#ffffff', borderColor: '#123F36' }}>
        <h1 className="text-2xl font-bold mb-2 text-center" style={{ color: '#123F36' }}>Daftar Akun Baru</h1>
        
        <div>
          <input 
            {...register('name')} 
            placeholder="Nama Lengkap" 
            className="w-full border p-3 rounded-lg outline-none transition-all focus:ring-2" 
            style={{ borderColor: '#C49A45', '--tw-ring-color': '#2A6B5C' }}
          />
          {errors.name && <p className="text-sm mt-1 font-medium" style={{ color: '#cc0000' }}>{errors.name.message}</p>}
        </div>

        <div>
          <input 
            {...register('email')} 
            placeholder="Email" 
            className="w-full border p-3 rounded-lg outline-none transition-all focus:ring-2" 
            style={{ borderColor: '#C49A45', '--tw-ring-color': '#2A6B5C' }}
          />
          {errors.email && <p className="text-sm mt-1 font-medium" style={{ color: '#cc0000' }}>{errors.email.message}</p>}
        </div>

        <div>
          <input 
            type="password" 
            {...register('password')} 
            placeholder="Password" 
            className="w-full border p-3 rounded-lg outline-none transition-all focus:ring-2" 
            style={{ borderColor: '#C49A45', '--tw-ring-color': '#2A6B5C' }}
          />
          {errors.password && <p className="text-sm mt-1 font-medium" style={{ color: '#cc0000' }}>{errors.password.message}</p>}
        </div>

        <button 
          type="submit" 
          className="w-full p-3 rounded-lg font-bold transition-opacity hover:opacity-90 shadow-md mt-2"
          style={{ backgroundColor: '#2A6B5C', color: '#E8DCC4' }}
        >
          Daftar
        </button>

        <p className="text-sm text-center mt-4 font-medium" style={{ color: '#2A6B5C' }}>
          Sudah punya akun? <Link href="/login" className="font-bold hover:underline" style={{ color: '#123F36' }}>Login di sini</Link>
        </p>
      </form>
    </div>
  );
}
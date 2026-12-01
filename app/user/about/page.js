export default function AboutPage() {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Tentang Kami</h1>
      <div className="bg-white p-6 rounded shadow">
        <p className="mb-4 text-gray-700">
          BookStore adalah toko buku online terpercaya yang menyediakan berbagai macam buku 
          dari berbagai genre, mulai dari fiksi, non-fiksi, edukasi, hingga komik.
        </p>
        <p className="mb-4 text-gray-700">
          Kami berkomitmen untuk memberikan pengalaman berbelanja buku yang mudah, cepat, dan aman. 
          Dengan sistem <i>Payment at Delivery</i>, Anda dapat membayar pesanan Anda langsung 
          saat buku diantarkan ke tangan Anda.
        </p>
        <h2 className="text-xl font-bold mt-6 mb-2">Hubungi Kami</h2>
        <p className="text-gray-700">Email: support@bookstore.com</p>
        <p className="text-gray-700">Telepon: 0812-3456-7890</p>
      </div>
    </div>
  );
}
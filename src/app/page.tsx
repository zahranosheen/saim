export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      {/* ✅ Hero Section */}
      <section className="text-center max-w-3xl">
        <h1 className="text-5xl font-bold text-blue-700 mb-4">
          🖨️ Smart Printers for Your Office & Home
        </h1>
        <p className="text-lg text-gray-700 mb-6">
          High-quality printers with advanced features – designed for fast, 
          reliable, and professional printing.
        </p>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
          Shop Now
        </button>
      </section>

      {/* ✅ Features Section */}
      <section className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full">
        <div className="bg-white shadow-md p-6 rounded-lg text-center">
          <h2 className="text-2xl font-bold text-blue-600 mb-2">Fast Printing</h2>
          <p className="text-gray-600">Print documents quickly with high-speed performance.</p>
        </div>
        <div className="bg-white shadow-md p-6 rounded-lg text-center">
          <h2 className="text-2xl font-bold text-blue-600 mb-2">High Quality</h2>
          <p className="text-gray-600">Get crisp, clear, and professional print quality every time.</p>
        </div>
        <div className="bg-white shadow-md p-6 rounded-lg text-center">
          <h2 className="text-2xl font-bold text-blue-600 mb-2">Wireless Printing</h2>
          <p className="text-gray-600">Easily print from your phone, laptop, or tablet wirelessly.</p>
        </div>
      </section>

      {/* ✅ Image Section */}
      <section className="mt-16">
        <img
          src="printer.jpg"
          alt="Printer"
          className="rounded-lg shadow-lg max-w-lg"
        />
      </section>
    </div>
  );
}

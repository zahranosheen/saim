export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      {/* ✅ Title */}
      <h1 className="text-4xl font-bold text-blue-700 mb-4">About Us</h1>

      {/* ✅ Description */}
      <p className="text-lg text-gray-700 max-w-2xl text-center mb-8">
        Welcome to <span className="font-semibold text-blue-600">SmartPrint</span>, 
        your trusted partner in high-quality printing solutions.  
        We provide advanced printers for home, school, and office use, 
        ensuring speed, durability, and crystal-clear print quality.
      </p>

      {/* ✅ Mission Section */}
      <div className="bg-white shadow-md rounded-lg p-6 max-w-2xl text-center">
        <h2 className="text-2xl font-semibold text-blue-600 mb-3">Our Mission</h2>
        <p className="text-gray-600">
          Our mission is to make printing easier, faster, and more affordable 
          for everyone. With cutting-edge technology, we bring you printers 
          that support wireless connectivity, eco-friendly ink usage, and 
          professional-grade performance.
        </p>
      </div>

      {/* ✅ Image Section */}
      <div className="mt-10">
        
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      {/* ✅ Title */}
      <h1 className="text-4xl font-bold text-blue-700 mb-4">Contact Us</h1>
      <p className="text-lg text-gray-700 mb-8 text-center max-w-2xl">
        Have questions about our printers, need support, or want to place an order?  
        We’re here to help. Get in touch with us today! 🖨️
      </p>

      {/* ✅ Contact Info */}
      <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-md text-gray-700 mb-10">
        <h2 className="text-2xl font-semibold text-blue-600 mb-4">Get in Touch</h2>
        <p><span className="font-semibold">📍 Address:</span> 45 Tech Street, Print City</p>
        <p><span className="font-semibold">📞 Phone:</span> +92 311 9876543</p>
        <p><span className="font-semibold">📧 Email:</span> support@smartprint.com</p>
      </div>

      {/* ✅ Contact Form */}
      <form className="bg-white shadow-md rounded-lg p-6 w-full max-w-md">
        <div className="mb-4">
          <label className="block text-left font-semibold text-blue-600 mb-2">Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>
        <div className="mb-4">
          <label className="block text-left font-semibold text-blue-600 mb-2">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>
        <div className="mb-4">
          <label className="block text-left font-semibold text-blue-600 mb-2">Message</label>
          <textarea
            placeholder="Write your message..."
            className="w-full p-2 border rounded-md h-24 focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}

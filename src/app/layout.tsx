import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "SmartPrint - Printer Website",
  description: "High-quality printers for home and office use 🖨️",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800 flex flex-col min-h-screen">
        {/* ✅ Header / Navbar */}
        <header className="bg-blue-700 text-white shadow-md">
          <nav className="max-w-6xl mx-auto flex justify-between items-center p-4">
            <h1 className="text-2xl font-bold">🖨️ SmartPrint</h1>
            <div className="space-x-6">
              <Link href="/" className="hover:text-yellow-300">
                Home
              </Link>
              <Link href="/about" className="hover:text-yellow-300">
                About
              </Link>
              <Link href="/contact" className="hover:text-yellow-300">
                Contact
              </Link>
            </div>
          </nav>
        </header>

        {/* ✅ Main Content */}
        <main className="flex-grow">{children}</main>

        {/* ✅ Footer */}
        <footer className="bg-blue-800 text-white text-center p-4">
          <p>© {new Date().getFullYear()} SmartPrint. All rights reserved.</p>
          <p className="text-sm">Built with ❤️ for your printing needs.</p>
        </footer>
      </body>
    </html>
  );
}

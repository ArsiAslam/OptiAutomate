import "./globals.css";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <Navbar />

        {/* Page Content */}
        <main className="pt-20 min-h-screen">{children}</main>

        {/* Footer */}
        <footer className="border-t border-white/10 bg-black/60 backdrop-blur">
          <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8 text-gray-400 text-sm">
            <div>
              <h3 className="text-white font-semibold mb-3">
                Opti<span className="text-cyan-400">Automate</span>
              </h3>
              <p>
                Building intelligent automation systems for the future of
                business.
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-3">Pages</h4>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/"
                    className="hover:text-cyan-400 transition"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services"
                    className="hover:text-cyan-400 transition"
                  >
                    Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-cyan-400 transition"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-3">Contact</h4>
              <p>Email: contact@optiautomate.com</p>
              <p>Automation • AI • Workflows</p>
            </div>
          </div>

          <div className="text-center py-4 text-gray-500 border-t border-white/10">
            © {new Date().getFullYear()} OptiAutomate. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}

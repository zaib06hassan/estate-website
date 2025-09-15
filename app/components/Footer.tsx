// app/components/Footer.tsx
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo & Description */}
          <div>
            <div
              className="flex-shrink-0"
              style={{ width: "210px", height: "50px", display: "flex", alignItems: "center" }}
            >
              <Link href="/">
                <span className="text-2xl font-bold tracking-wide text-blue-600 hover:text-orange-600 transition-colors">
                  Real Estate
                </span>
              </Link>
            </div>

            <p className="text-gray-400 mb-4 mt-4">
              Your trusted partner in buying, selling, and renting properties. 
              We make real estate simple, transparent, and reliable.
            </p>

            {/* Social Icons */}
            <div className="flex space-x-4">
              <div className="w-10 h-10 flex items-center justify-center bg-primary rounded-full cursor-pointer hover:bg-blue-600 transition">
                <i className="ri-facebook-fill"></i>
              </div>
              <div className="w-10 h-10 flex items-center justify-center bg-primary rounded-full cursor-pointer hover:bg-blue-600 transition">
                <i className="ri-twitter-fill"></i>
              </div>
              <div className="w-10 h-10 flex items-center justify-center bg-primary rounded-full cursor-pointer hover:bg-blue-600 transition">
                <i className="ri-instagram-fill"></i>
              </div>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/properties/buy" className="hover:text-white">Buy a Home</Link>
              </li>
              <li>
                <Link href="/properties/rent" className="hover:text-white">Rent a Property</Link>
              </li>
              <li>
                <Link href="/agents" className="hover:text-white">Find an Agent</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Popular Areas</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Lahore, Pakistan</li>
              <li>Karachi, Pakistan</li>
              <li>Islamabad, Pakistan</li>
              <li>Multan, Pakistan</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center">
                <div className="w-5 h-5 flex items-center justify-center mr-2">
                  <i className="ri-phone-line"></i>
                </div>
                +92 300 1234567
              </li>
              <li className="flex items-center">
                <div className="w-5 h-5 flex items-center justify-center mr-2">
                  <i className="ri-mail-line"></i>
                </div>
                info@realestate.com
              </li>
              <li className="flex items-center">
                <div className="w-5 h-5 flex items-center justify-center mr-2">
                  <i className="ri-map-pin-line"></i>
                </div>
                DHA Phase 6, Lahore, Pakistan
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>© 2025 Real Estate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

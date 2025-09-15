import Link from 'next/link';
import Image from 'next/image';
import { useState, useRef } from 'react';
import { useRouter } from 'next/router';

export default function Header() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [areaOpen, setAreaOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileAreaOpen, setMobileAreaOpen] = useState(false);

  const servicesTimeout = useRef<NodeJS.Timeout | null>(null);
  const areaTimeout = useRef<NodeJS.Timeout | null>(null);
  const router = useRouter();

  const handleServicesEnter = () => {
    if (servicesTimeout.current) clearTimeout(servicesTimeout.current);
    setServicesOpen(true);
  };

  const handleServicesLeave = () => {
    servicesTimeout.current = setTimeout(() => {
      setServicesOpen(false);
    }, 200);
  };

  const handleAreaEnter = () => {
    if (areaTimeout.current) clearTimeout(areaTimeout.current);
    setAreaOpen(true);
  };

  const handleAreaLeave = () => {
    areaTimeout.current = setTimeout(() => {
      setAreaOpen(false);
    }, 200);
  };

  const isAboutActive = router.pathname === '/about';
  const isContactActive = router.pathname === '/contact';

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-[999] overflow-visible">
      <div className="container mx-auto px-4 flex items-center justify-between h-20">
        {/* Logo */}
        <div
          className="flex-shrink-0"
          style={{ width: '150px', height: '30px', display: 'flex', alignItems: 'center' }}
        >
          <Link href="/">
            <Image
              src="/asset/img/logoes.png"
              alt="Esthetics Solutions"
              width={210}
              height={50}
              style={{ display: 'block' }}
            />
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8 relative">
          {/* Services Dropdown */}
          <div className="relative" onMouseEnter={handleServicesEnter} onMouseLeave={handleServicesLeave}>
            <Link
              href="/"
              className={`flex items-center space-x-1 transition-colors ${
                servicesOpen ? 'text-orange-500' : 'text-gray-700 hover:text-primary'
              }`}
            >
              <span>Home</span>
            </Link>
        
          </div>

          {/* Service Area Dropdown */}
          <div className="relative" onMouseEnter={handleAreaEnter} onMouseLeave={handleAreaLeave}>
            <Link
              href="/services"
              className={`flex items-center space-x-1 transition-colors ${
                areaOpen ? 'text-orange-500' : 'text-gray-700 hover:text-primary'
              }`}
            >
              <span>Services</span>
            </Link>
         
          </div>

         <Link
          href="/about"
          className={`transition-colors ${isAboutActive ? 'text-orange-500' : 'text-gray-700 hover:text-orange-500'}`}
        >
          About Us
        </Link>

          <Link
            href="/contact"
            className={`transition-colors ${isContactActive ? 'text-orange-500' : 'text-gray-700 hover:text-orange-500'}`}
          >
            Contact
          </Link>

        </nav>

        {/* CTA Button (Desktop Only) */}
        <div className="ml-4 hidden md:block">
          <Link href="/contact" className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors">
            Get in Touch
          </Link>
        </div>

        {/* Hamburger Icon (Mobile Only) */}
        <div className="md:hidden">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-700 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d={isMobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-md px-4 py-4 space-y-3">
          {/* Services Toggle */}
          <button onClick={() => setMobileServicesOpen(!mobileServicesOpen)} className="w-full text-left text-gray-700 font-medium">
            Services {mobileServicesOpen ? '▴' : '▾'}
          </button>
      

        

          <Link href="/about" className="block text-gray-700">About Us</Link>
          <Link href="/contact" className="block text-gray-700">Contact</Link>
          <Link href="/contact" className="inline-block bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-600 mt-2">
            Get in Touch
          </Link>
        </div>
      )}
    </header>
  );
}

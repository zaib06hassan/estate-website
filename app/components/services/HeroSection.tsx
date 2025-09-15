import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 pb-15">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/asset/img/service3.jpg')" }}
      ></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-blue-900/50"></div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <p className="text-lg mb-4">
              Premier Real Estate Solutions
            </p>
            <h1 className="text-5xl font-bold mb-6 leading-tight">
              Discover Your Perfect Home
            </h1>
            <p className="text-lg mb-6 leading-relaxed">
              Unlock unparalleled real estate opportunities with our expert guidance and personalized services tailored to your needs.
            </p>
            <p className="text-lg mb-8">
              From <span className="text-secondary font-semibold">luxury estates to cozy homes</span>, we streamline your property journey with unmatched expertise and dedication.
            </p>
            <Link
              href="/services"
              className="bg-orange-600 text-white px-8 py-4 rounded-lg hover:bg-orange-600 transition-colors text-lg font-semibold whitespace-nowrap">
              EXPLORE OUR SERVICES
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
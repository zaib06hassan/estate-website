import Link from 'next/link';
export default function HeroSection() {
  return (

    <section className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/asset/img/3.jpg')" }}
      ></div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black opacity-50"></div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <p className="text-lg mb-4">Hi Real Estate Services</p>
            <h1 className="text-5xl font-bold mb-6 leading-tight">
            
Find Your Dream Property
            </h1>
            <p className="text-lg mb-6 leading-relaxed">
             Discover exceptional real estate opportunities with our comprehensive property services.
            </p>
            <p className="text-lg mb-8">
              We service the
              <span className="text-secondary font-semibold">
              From lead generation to closing deals, we make your property journey seamless and successful.
              </span>
              , and More Other Services of it...
            </p>
            <Link href= "/services" className="bg-orange-600 text-white px-8 py-4 rounded-lg hover:bg-orange-600 transition-colors text-lg font-semibold whitespace-nowrap">
              SCHEDULE SERVICE
            </Link>
          </div>
        </div>
      </div>
    </section>

  );
}

import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-40 pb-20">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/asset/img/abouthero.jpg')" }}
      ></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-blue-900/50"></div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="text-white max-w-xl">
            <p className="text-xl mb-4 tracking-wide uppercase font-medium">
              About Our Journey
            </p>
            <h1 className="text-5xl font-bold mb-6 leading-tight">
              Building Your Future, One Home at a Time
            </h1>
            <p className="text-lg mb-6 leading-relaxed">
              At Hi Real Estate Services, we’re passionate about connecting people with their dream properties through integrity, expertise, and personalized care.
            </p>
            <p className="text-lg mb-8">
              With years of experience and a commitment to excellence, our team delivers <span className="text-orange-500 font-semibold">unmatched real estate solutions</span> to make your property dreams a reality.
            </p>
            <Link
              href="/contact"
              className="bg-orange-600 text-white px-8 py-4 rounded-lg hover:bg-orange-600 transition-colors text-lg font-semibold whitespace-nowrap"
            >
              GET IN TOUCH
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
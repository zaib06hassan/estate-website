import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-40 pb-20">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/asset/img/contact1.jpg')" }}
      ></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-blue-900/50"></div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <p className="text-xl mb-3 tracking-wide uppercase font-small">
              Connect With Us
            </p>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
              Let’s Find Your Dream Property Together
            </h1>
            <p className="text-lg mb-6 leading-relaxed">
              Have questions or ready to start your real estate journey? Our expert team is here to provide personalized guidance and support every step of the way.
            </p>
            <p className="text-lg mb-8">
              Reach out for <span className="text-orange-500 font-semibold">expert advice, property inquiries, or to schedule a consultation</span> with our dedicated professionals.
            </p>
            <Link
              href="/contact#form"
              className="bg-orange-600 text-white px-8 py-4 rounded-lg hover:bg-orange-700 transition-colors text-lg font-semibold whitespace-nowrap shadow-lg"
            >
              CONTACT US NOW
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
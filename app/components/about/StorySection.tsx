import Link from 'next/link';
import Image from 'next/image';

export default function StorySection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Section */}
          <div className="order-2 lg:order-1">
            <Image
              src="/asset/img/abouts.jpg"
              alt="Our dedicated real estate team"
              width={600} // adjust based on actual image
              height={400} // adjust based on actual image
              className="w-full h-auto rounded-lg shadow-xl object-cover"
              priority
            />
          </div>

          {/* Text Section */}
          <div className="order-1 lg:order-2 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Story
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Founded with a vision to revolutionize the real estate experience,
              Hi Real Estate Services has grown from a small team of passionate
              professionals into a trusted name in the industry. Our journey began
              with a simple belief: every client deserves exceptional service,
              transparency, and results that exceed expectations.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Over the years, we&apos;ve helped thousands of families find their
              perfect homes, investors secure profitable properties, and sellers
              achieve top-dollar returns. What sets us apart is our unwavering
              commitment to building lasting relationships and delivering
              personalized solutions that align with your unique goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Link
                href="/services"
                className="bg-orange-600 text-white px-8 py-3 rounded-lg hover:bg-orange-700 transition-colors text-lg font-semibold text-center"
              >
                OUR SERVICES
              </Link>
              <Link
                href="/contact"
                className="border-2 border-orange-600 text-orange-600 px-8 py-3 rounded-lg hover:bg-orange-600 hover:text-white transition-colors text-lg font-semibold text-center"
              >
                CONTACT US
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

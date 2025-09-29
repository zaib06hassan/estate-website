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
    At <strong>Aurilify</strong>, we believe that real estate success starts with the right strategy, tools, 
    and connections. Our journey began with a simple mission — to empower real estate professionals, 
    investors, and agencies with innovative solutions that drive growth and efficiency.
  </p>
  <p className="text-lg text-gray-600 leading-relaxed">
    From <strong>skip tracing</strong> and <strong>circle prospecting</strong> to <strong>lead generation</strong> 
    and <strong>CRM management</strong>, we provide end-to-end services designed to help you find, connect, 
    and close with the right prospects. Our team is dedicated to streamlining your process through advanced 
    <strong> lead management systems</strong> and result-driven <strong>cold calling campaigns</strong> that 
    turn conversations into opportunities.
  </p>
  <p className="text-lg text-gray-600 leading-relaxed">
    Over the years, we’ve grown into a trusted partner for real estate businesses who want to scale smarter, 
    not harder. At <strong>Aurilify</strong>, we don’t just provide services—we build long-term relationships 
    that fuel your success in today’s competitive real estate market.
  </p>
<div className="flex flex-col sm:flex-row gap-4 mt-8">
  <Link
    href="/services"
    className="bg-orange-600 text-white px-8 py-3 rounded-lg hover:bg-orange-700 transition-colors text-lg font-semibold text-center"
  >
    OUR SERVICES
  </Link>
  <a
    href="mailto:contact@aurilify.com"
    className="border-2 border-orange-600 text-orange-600 px-8 py-3 rounded-lg hover:bg-orange-600 hover:text-white transition-colors text-lg font-semibold text-center"
  >
    CONTACT US
  </a>
</div>

</div>

        </div>
      </div>
    </section>
  );
}

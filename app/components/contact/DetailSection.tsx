import Link from 'next/link';

export default function DetailSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-gray-900">Visit Us</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              123 Real Estate Avenue, Suite 100<br />
              Cityville, ST 12345
            </p>
            <Link
              href="https://maps.google.com"
              target="_blank"
              className="text-blue-600 hover:text-blue-700 font-semibold transition-colors"
            >
              View on Map
            </Link>
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-gray-900">Call Us</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              Phone: (123) 456-7890<br />
              Available Monday - Friday, 9 AM - 5 PM
            </p>
            <Link
              href="tel:+1234567890"
              className="text-blue-600 hover:text-blue-700 font-semibold transition-colors"
            >
              Call Now
            </Link>
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-gray-900">Email Us</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              Have a question or need assistance?<br />
              Send us a message anytime.
            </p>
            <Link
              href="mailto:info@hirealestate.com"
              className="text-blue-600 hover:text-blue-700 font-semibold transition-colors"
            >
              Send Email
            </Link>
          </div>
        </div>
        <div className="mt-12 text-center">
          <Link
            href="/contact#form"
            className="bg-orange-600 text-white px-8 py-3 rounded-lg hover:bg-orange-700 transition-colors text-lg font-semibold inline-block"
          >
            SUBMIT A REQUEST
          </Link>
        </div>
      </div>
    </section>
  );
}
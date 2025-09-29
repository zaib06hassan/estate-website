import Link from 'next/link';

export default function DetailSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 text-center">
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-gray-900">Email Us</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              Have a question or need assistance?<br />
              Send us a message anytime.
            </p>
            <a
              href="mailto:contact@aurilify.com"
              className="text-blue-600 hover:text-blue-700 font-semibold transition-colors"
            >
              contact@aurilify.com
            </a>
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

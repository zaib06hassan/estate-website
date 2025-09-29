import Link from 'next/link';
import Image from 'next/image';

export default function ChooseSection() {
  return (
 <section className="py-16 bg-gray-50">
  <div className="max-w-6xl mx-auto px-4">
    <div className="space-y-6 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        Why Choose Us
      </h2>
      <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
        At <strong>Aurilify</strong>, we’re more than just a real estate service provider — 
        we’re your growth partner. Here’s why businesses trust us to deliver results:
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
      <div className="p-6 bg-white shadow rounded-xl">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">Expertise</h3>
        <p className="text-gray-600">
          Skilled in skip tracing, lead generation, and CRM management tailored for real estate.
        </p>
      </div>
      <div className="p-6 bg-white shadow rounded-xl">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">Personalized Solutions</h3>
        <p className="text-gray-600">
          Strategies designed around your unique real estate goals and business model.
        </p>
      </div>
      <div className="p-6 bg-white shadow rounded-xl">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">Proven Strategies</h3>
        <p className="text-gray-600">
          Reliable cold calling and circle prospecting methods that bring real results.
        </p>
      </div>
      <div className="p-6 bg-white shadow rounded-xl">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">Transparency</h3>
        <p className="text-gray-600">
          Clear communication and efficient processes at every step of the journey.
        </p>
      </div>
      <div className="p-6 bg-white shadow rounded-xl">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">Growth Partner</h3>
        <p className="text-gray-600">
          Helping you scale smarter, not harder, with long-term success in mind.
        </p>
      </div>
      <div className="p-6 bg-white shadow rounded-xl">
  <h3 className="text-xl font-semibold text-gray-800 mb-2">Dedicated Support</h3>
  <p className="text-gray-600">
    Our team is always here to assist you with responsive communication and reliable service whenever you need it.
  </p>
</div>

    </div>
  </div>
</section>

  );
}

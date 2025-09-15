// app/components/WhyChooseSection.tsx
export default function ChooseSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
          Why Choose Our Real Estate Services?
        </h2>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Trusted Expertise */}
          <div className="text-center">
            <div className="w-20 h-20 flex items-center justify-center bg-primary text-white rounded-full mx-auto mb-4">
              <i className="ri-award-line ri-2x" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Trusted Expertise</h3>
            <p className="text-gray-600">
              Years of experience helping clients buy, sell, and invest in prime properties.
            </p>
          </div>

          {/* Wide Property Selection */}
          <div className="text-center">
            <div className="w-20 h-20 flex items-center justify-center bg-primary text-white rounded-full mx-auto mb-4">
              <i className="ri-community-line ri-2x" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Wide Property Selection</h3>
            <p className="text-gray-600">
              From luxury homes to commercial spaces, we offer properties that fit every need.
            </p>
          </div>

          {/* Secure Transactions */}
          <div className="text-center">
            <div className="w-20 h-20 flex items-center justify-center bg-primary text-white rounded-full mx-auto mb-4">
              <i className="ri-shield-check-line ri-2x" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Secure Transactions</h3>
            <p className="text-gray-600">
              We ensure transparency and legal security in every real estate deal.
            </p>
          </div>

          {/* Personalized Support */}
          <div className="text-center">
            <div className="w-20 h-20 flex items-center justify-center bg-primary text-white rounded-full mx-auto mb-4">
              <i className="ri-customer-service-2-line ri-2x" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Personalized Support</h3>
            <p className="text-gray-600">
              Dedicated agents to guide you through the buying, selling, or renting process.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

import Link from "next/link";

export default function ServiceSection() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our Comprehensive Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We provide end-to-end real estate solutions to help you succeed in
            today&apos;s competitive market
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Skip Tracing */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 flex items-center justify-center bg-primary/10 rounded-xl mb-6">
              <i className="ri-search-eye-line text-5xl text-primary"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Skip Tracing
            </h3>
            <p className="text-gray-600 mb-6">
              Advanced skip tracing services to locate property owners and
              decision makers with accurate contact information and comprehensive
              background data.
            </p>
            <button className="text-primary font-semibold hover:text-blue-700 transition-colors">
              Learn More →
            </button>
          </div>

          {/* Lead Management */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 flex items-center justify-center bg-primary/10 rounded-xl mb-6">
              <i className="ri-user-settings-line text-5xl text-primary"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Lead Management
            </h3>
            <p className="text-gray-600 mb-6">
              Streamlined lead management system to organize, track, and nurture
              your prospects from initial contact to successful closing.
            </p>
            <Link href= "" className="text-primary font-semibold hover:text-blue-700 transition-colors">
              Learn More →
            </Link>
          </div>

          {/* Lead Generation */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 flex items-center justify-center bg-primary/10 rounded-xl mb-6">
              <i className="ri-user-add-line text-5xl text-primary"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Lead Generation
            </h3>
            <p className="text-gray-600 mb-6">
              Targeted lead generation strategies using digital marketing, social
              media, and data analytics to attract qualified prospects.
            </p>
            <Link href= "" className="text-primary font-semibold hover:text-blue-700 transition-colors">
              Learn More →
            </Link>
          </div>

          {/* CRM Management */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 flex items-center justify-center bg-primary/10 rounded-xl mb-6">
              <i className="ri-database-2-line text-5xl text-primary"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              CRM Management
            </h3>
            <p className="text-gray-600 mb-6">
              Comprehensive CRM solutions to manage client relationships,
              automate workflows, and maximize your conversion rates.
            </p>
            <Link href= "" className="text-primary font-semibold hover:text-blue-700 transition-colors">
              Learn More →
            </Link>
          </div>

          {/* Cold Calling */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 flex items-center justify-center bg-primary/10 rounded-xl mb-6">
              <i className="ri-phone-line text-5xl text-primary"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Cold Calling
            </h3>
            <p className="text-gray-600 mb-6">
              Professional cold calling services with trained agents who
              understand real estate market dynamics and conversion techniques.
            </p>
            <Link href= "" className="text-primary font-semibold hover:text-blue-700 transition-colors">
              Learn More →
            </Link>
          </div>

          {/* Property Analysis */}
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 flex items-center justify-center bg-primary/10 rounded-xl mb-6">
              <i className="ri-line-chart-line text-5xl text-primary"></i>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Property Analysis
            </h3>
            <p className="text-gray-600 mb-6">
              In-depth property analysis including market valuation, investment
              potential assessment, and comprehensive market research reports.
            </p>
            <Link href= "" className="text-primary font-semibold hover:text-blue-700 transition-colors">
              Learn More →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ScheduleSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
          Schedule a Property Tour or Consultation
        </h2>
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-lg text-gray-700 mb-8">
            Looking to buy, sell, or rent a property? Book a consultation or
            schedule a property tour with our experienced real estate agents.
            We’ll guide you every step of the way and provide real-time
            assistance tailored to your needs.
          </p>
          <div className="bg-gray-50 p-8 rounded-lg">
            <p className="text-lg mb-4">
              Have questions or want to schedule a tour?
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:+92-300-1234567"
                className="flex items-center text-primary hover:text-blue-600"
              >
                <div className="w-10 h-10 flex items-center justify-center bg-primary/10 rounded-full mr-2">
                  <i className="ri-phone-line"></i>
                </div>
                <span className="font-semibold">+92-300-1234567</span>
              </a>
              <span className="hidden sm:inline text-gray-400">or</span>
              <a
                href="mailto:info@realestate.com"
                className="flex items-center text-primary hover:text-blue-600"
              >
                <div className="w-10 h-10 flex items-center justify-center bg-primary/10 rounded-full mr-2">
                  <i className="ri-mail-line"></i>
                </div>
                <span className="font-semibold">info@realestate.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

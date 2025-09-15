import Image from "next/image";

export default function MessageSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Grid layout for text and image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <h2 className="text-4xl font-bold mb-8 text-gray-900">
              Your Trusted Partner in Real Estate
            </h2>
            <ul className="space-y-4">
              {/* List Item 1 */}
              <li className="flex items-start">
                <div className="w-6 h-6 flex items-center justify-center text-primary mt-1">
                  <i className="ri-checkbox-circle-line" />
                </div>
                <span className="ml-4 text-lg text-gray-700">
                  Wide range of residential and commercial properties
                </span>
              </li>
              {/* List Item 2 */}
              <li className="flex items-start">
                <div className="w-6 h-6 flex items-center justify-center text-primary mt-1">
                  <i className="ri-checkbox-circle-line" />
                </div>
                <span className="ml-4 text-lg text-gray-700">
                  Expert agents with deep market knowledge
                </span>
              </li>
              {/* List Item 3 */}
              <li className="flex items-start">
                <div className="w-6 h-6 flex items-center justify-center text-primary mt-1">
                  <i className="ri-checkbox-circle-line" />
                </div>
                <span className="ml-4 text-lg text-gray-700">
                  Transparent process with no hidden costs
                </span>
              </li>
              {/* List Item 4 */}
              <li className="flex items-start">
                <div className="w-6 h-6 flex items-center justify-center text-primary mt-1">
                  <i className="ri-checkbox-circle-line" />
                </div>
                <span className="ml-4 text-lg text-gray-700">
                  Personalized guidance from search to closing
                </span>
              </li>
            </ul>
          </div>

          {/* Image Content */}
          <div className="flex justify-center">
            <div className="relative w-80 h-80">
              <Image
                src="/asset/img/4.jpg"
                alt="Trusted Real Estate Service"
                width={500}
                height={300}
                className="w-full h-full object-cover object-top rounded-full shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

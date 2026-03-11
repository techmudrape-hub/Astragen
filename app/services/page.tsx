import HeroSection from '@/components/ui/HeroSection';
import ServiceCard from '@/components/ui/ServiceCard';
import { servicesData } from '@/data/servicesData';

export default function ServicesPage() {
  return (
    <>
      <HeroSection
        title="Our Services"
        subtitle="Comprehensive IT and business solutions tailored to your needs"
      />

      <section className="section-padding bg-gray-50 dark:bg-slate-800">
        <div className="container-custom">
          {/* Services Introduction */}
          <div className="text-center mb-16">
            <p className="text-lg text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
              We offer a complete range of professional services designed to help your business 
              thrive in today&apos;s competitive landscape. From technology consulting to business 
              facilitation, our expert team is here to support your success.
            </p>
          </div>

          {/* Service Categories */}
          <div className="space-y-16">
            {servicesData.categories.map((category) => (
              <div key={category.id} id={category.id}>
                {/* Category Header */}
                <div className="mb-10">
                  <h2 className="text-3xl font-bold heading-gradient mb-4">
                    {category.title}
                  </h2>
                  <p className="text-lg text-gray-700 dark:text-gray-300 max-w-4xl">
                    {category.description}
                  </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                  {category.services.map((service) => (
                    <ServiceCard key={service.id} service={service} />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl shadow-xl p-8 md:p-12">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Need a Custom Solution?
              </h3>
              <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                We understand that every business has unique requirements. Let&apos;s discuss how we can tailor our services to meet your specific needs.
              </p>
              <a
                href="/contact"
                className="inline-block bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                Contact Us Today
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

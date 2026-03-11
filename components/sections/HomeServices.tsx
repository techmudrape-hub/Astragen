import Link from 'next/link';
import Image from 'next/image';
import { homeServiceHighlights } from '@/data/servicesData';

const serviceImages = [
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=1200&q=80',
];

export default function HomeServices() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        {/* Section Header */}
        <div className="mb-16 text-center animate-reveal">
          <h2 className="text-3xl md:text-4xl font-bold heading-gradient mb-4">
            Our Service Offerings
          </h2>
          <p className="mx-auto max-w-3xl text-lg text-slate-600">
            Comprehensive IT and business solutions tailored to your needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {homeServiceHighlights.map((service, index) => (
            <div
              key={service.id}
              className="glass-panel animate-reveal group overflow-hidden rounded-2xl border border-white/70 shadow-lg shadow-slate-200/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={serviceImages[index % serviceImages.length]}
                  alt={`${service.title} illustration`}
                  width={640}
                  height={420}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
              </div>
              <div className="p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="mb-3 text-xl font-semibold text-slate-900">
                  {service.title}
                </h3>
                <p className="mb-4 text-slate-600 line-clamp-3">
                  {service.description}
                </p>
                <span className="mb-4 inline-block text-sm text-slate-500">
                  {service.serviceCount} services available
                </span>
                <Link
                  href="/services"
                  className="inline-flex items-center font-medium text-blue-700 hover:underline"
                >
                  Learn More
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Link
            href="/services"
            className="inline-block rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-3 font-semibold text-white shadow-xl shadow-blue-500/30 transition-transform duration-200 hover:-translate-y-0.5"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}

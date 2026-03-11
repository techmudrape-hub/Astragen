import Link from 'next/link';
import Image from 'next/image';
import HeroSection from '@/components/ui/HeroSection';
import HomeServices from '@/components/sections/HomeServices';
import WhyChooseUs from '@/components/sections/WhyChooseUs';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <HeroSection
        title="Empowering Your Business Through Technology"
        subtitle="Comprehensive IT and business solutions tailored to drive your success. Partner with experts who understand your challenges."
        backgroundImage="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=80"
      />

      {/* Service Highlights */}
      <HomeServices />

      <section className="section-padding">
        <div className="container-custom grid items-center gap-10 lg:grid-cols-2">
          <div className="animate-reveal">
            <span className="mb-3 inline-block rounded-full bg-blue-100 px-4 py-1 text-sm font-semibold text-blue-700">
              Strategic Consulting
            </span>
            <h2 className="mb-5 text-3xl font-bold text-slate-900 md:text-4xl">
              End-to-End IT Roadmap for Reliable Business Growth
            </h2>
            <p className="mb-6 text-lg leading-relaxed text-slate-600">
              Hum planning se implementation tak full support dete hain. Aapko clear milestones,
              measurable outcomes aur proactive guidance milta hai, taki aapki team fast execute kar sake.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-panel rounded-xl p-4">
                <p className="text-2xl font-bold text-slate-900">15+</p>
                <p className="text-sm text-slate-600">Years Combined Experience</p>
              </div>
              <div className="glass-panel rounded-xl p-4">
                <p className="text-2xl font-bold text-slate-900">24x7</p>
                <p className="text-sm text-slate-600">Monitoring and Support</p>
              </div>
            </div>
          </div>
          <div className="animate-reveal glass-panel overflow-hidden rounded-3xl border border-white/70 p-3 shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80"
              alt="IT consultant with business team"
              width={1200}
              height={900}
              className="h-auto w-full rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Call to Action */}
      <section className="section-padding">
        <div className="container-custom text-center">
          <div className="animated-gradient rounded-3xl bg-gradient-to-r from-blue-700 via-blue-500 to-teal-500 p-8 shadow-2xl md:p-12">
            <h2 className="mb-6 text-3xl font-bold text-white md:text-4xl">
              Ready to Transform Your Business?
            </h2>
            <p className="mx-auto mb-8 max-w-3xl text-xl text-blue-50">
              Let&apos;s discuss how our expertise can help you achieve your goals.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-block rounded-full bg-white px-8 py-3 font-semibold text-blue-700 transition-transform duration-200 hover:-translate-y-0.5"
              >
                Get in Touch
              </Link>
              <Link
                href="/services"
                className="inline-block rounded-full border-2 border-white px-8 py-3 font-semibold text-white transition-colors duration-200 hover:bg-white/10"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

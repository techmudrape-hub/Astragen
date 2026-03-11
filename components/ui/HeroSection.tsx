import Image from 'next/image';
import { HeroSectionProps } from '@/types';

export default function HeroSection({
  title,
  subtitle,
  backgroundImage,
  overlay = true
}: HeroSectionProps) {
  const heroImage =
    backgroundImage ||
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1600&q=80';

  return (
    <section className="relative overflow-hidden px-4 py-20 md:px-8 md:py-24 lg:px-16">
      {/* Background */}
      <div className="animated-gradient absolute inset-0 bg-gradient-to-br from-[#0d1f35] via-[#0b78f2] to-[#0f766e]" />
      {overlay && <div className="absolute inset-0 bg-slate-950/20" />}

      <div className="container-custom relative z-10 grid items-center gap-12 lg:grid-cols-2">
        {/* Content */}
        <div className="animate-reveal text-white">
          <span className="mb-4 inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-1 text-sm font-medium">
            IT Service Consultant
          </span>
          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mb-8 max-w-2xl text-lg text-blue-100 md:text-xl">
              {subtitle}
            </p>
          )}
          <div className="flex flex-wrap gap-4">
            <a
              href="/contact"
              className="rounded-full bg-white px-7 py-3 font-semibold text-blue-700 transition-transform duration-200 hover:-translate-y-0.5"
            >
              Book a Call
            </a>
            <a
              href="/services"
              className="rounded-full border border-white/60 px-7 py-3 font-semibold text-white transition-colors duration-200 hover:bg-white/10"
            >
              See Services
            </a>
          </div>
        </div>

        {/* Visual */}
        <div className="animate-reveal relative">
          <div className="glass-panel relative overflow-hidden rounded-3xl p-3 shadow-2xl shadow-slate-900/35">
            <Image
              src={heroImage}
              alt="IT consulting and business growth visualization"
              width={1200}
              height={900}
              className="h-auto w-full rounded-2xl"
              priority
            />
          </div>
          <div className="animate-float absolute -left-3 top-6 rounded-xl border border-white/30 bg-white/90 p-3 shadow-lg md:-left-9">
            <p className="text-sm font-semibold text-slate-800">99.9% Uptime Support</p>
          </div>
          <div className="animate-float absolute -bottom-2 right-2 rounded-xl border border-white/20 bg-slate-900/85 p-3 text-white shadow-lg md:right-10">
            <p className="text-xs text-slate-300">Trusted by SMBs</p>
            <p className="text-lg font-semibold">200+ Projects</p>
          </div>
        </div>
      </div>
    </section>
  );
}

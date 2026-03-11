import HeroSection from '@/components/ui/HeroSection';
import AboutContent from '@/components/sections/AboutContent';

export default function AboutPage() {
  return (
    <>
      <HeroSection
        title="About IT Services Pro"
        subtitle="Your trusted partner for comprehensive IT and business solutions"
      />
      
      <section className="section-padding bg-gray-50 dark:bg-slate-800">
        <div className="container-custom">
          <AboutContent />
        </div>
      </section>
    </>
  );
}

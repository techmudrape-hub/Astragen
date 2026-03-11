import HeroSection from '@/components/ui/HeroSection';
import { RevenueModel } from '@/types';

export default function BusinessModelPage() {
  const revenueModels: RevenueModel[] = [
    {
      title: 'Service-Based Revenue Model',
      description:
        'Our primary revenue comes from providing professional services to clients. This model ensures alignment with client success, as our growth depends on delivering measurable value and results.',
      features: [
        'Project-based engagements',
        'Retainer agreements for ongoing support',
        'Performance-based compensation structures',
        'Transparent pricing models',
      ],
    },
    {
      title: 'Consulting & Contract Services',
      description:
        'We provide expert consulting services on a contractual basis, helping businesses navigate complex technology decisions and optimize their operations for maximum efficiency.',
      features: [
        'Strategic technology consulting',
        'IT infrastructure assessment and planning',
        'Digital transformation advisory',
        'Process optimization consulting',
      ],
    },
    {
      title: 'Commission-Based Agreements',
      description:
        'Through our commission-based business services, we facilitate transactions and partnerships, earning commissions upon successful completion of agreed-upon objectives.',
      features: [
        'Business matchmaking services',
        'Trade facilitation and coordination',
        'Partnership negotiation support',
        'Success-based fee structures',
      ],
    },
    {
      title: 'Collaboration-Based Engagement',
      description:
        'We believe in building long-term partnerships with our clients. Our collaborative engagement model focuses on mutual growth and shared success through ongoing relationships.',
      features: [
        'Long-term partnership agreements',
        'Joint venture opportunities',
        'Revenue sharing arrangements',
        'Strategic alliance programs',
      ],
    },
  ];

  return (
    <>
      <HeroSection
        title="Our Business Model"
        subtitle="Transparent, flexible, and aligned with your success"
      />

      <section className="section-padding bg-gray-50 dark:bg-slate-800">
        <div className="container-custom">
          {/* Introduction */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold heading-gradient mb-6">
              How We Create Value
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Our business model is built on the principle of mutual success. We thrive when our 
              clients succeed, which drives us to deliver exceptional value through every engagement.
            </p>
          </div>

          {/* Revenue Models */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {revenueModels.map((model, index) => (
              <div
                key={index}
                className="bg-white dark:bg-slate-900 rounded-xl shadow-md p-8 hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-slate-700"
              >
                <div className="flex items-start mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0 mr-4">
                    <span className="text-white font-bold text-lg">{index + 1}</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                    {model.title}
                  </h3>
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  {model.description}
                </p>
                <ul className="space-y-3">
                  {model.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <svg
                        className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-gray-600 dark:text-gray-400">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Key Principles */}
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl shadow-xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center">
              Our Core Business Principles
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold mb-2">Transparency</h4>
                <p className="text-blue-100">
                  Clear communication and honest pricing in all our engagements
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8"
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
                <h4 className="text-xl font-semibold mb-2">Excellence</h4>
                <p className="text-blue-100">
                  Commitment to delivering the highest quality services and solutions
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold mb-2">Partnership</h4>
                <p className="text-blue-100">
                  Building long-term relationships based on trust and mutual benefit
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

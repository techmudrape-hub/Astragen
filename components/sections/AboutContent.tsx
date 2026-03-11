export default function AboutContent() {
  const businessAreas = [
    {
      title: 'Information Technology Services',
      description:
        'Comprehensive IT solutions including infrastructure management, software development, system integration, and technical support. We help businesses leverage technology for competitive advantage.',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      title: 'Consulting Services',
      description:
        'Strategic technology consulting to align your IT investments with business objectives. Our experts provide actionable insights for digital transformation and operational excellence.',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
    {
      title: 'Commission-Based Business Services',
      description:
        'Facilitating business transactions and partnerships on a commission basis. We connect buyers and sellers, manufacturers and distributors, creating mutually beneficial relationships.',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      title: 'Brand Promotion Support',
      description:
        'Strategic brand promotion and marketing coordination services. We help increase your market visibility through targeted campaigns, sponsorship management, and comprehensive marketing support.',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="space-y-16">
      {/* Company Overview */}
      <section className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-8 md:p-12">
        <h2 className="text-3xl font-bold heading-gradient mb-6">Company Overview</h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
          We are a premier IT & Business Service Provider dedicated to delivering comprehensive
          solutions that drive growth and efficiency for our clients. With a team of experienced
          professionals and a commitment to excellence, we bridge the gap between technology and
          business success.
        </p>
        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
          Our mission is to empower businesses through innovative technology solutions, strategic
          consulting, and reliable support services. We believe in building long-term partnerships
          based on trust, transparency, and tangible results.
        </p>
      </section>

      {/* Nature of Business */}
      <section>
        <h2 className="text-3xl font-bold heading-gradient mb-8">Nature of Business</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {businessAreas.map((area, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-8 hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-slate-700"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white mb-6">
                {area.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                {area.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Compliance Statement */}
      <section className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-slate-800 dark:to-slate-700 rounded-2xl shadow-lg p-8 md:p-12 border-l-4 border-blue-600">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            <svg
              className="w-12 h-12 text-blue-600"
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
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Compliance Statement
            </h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              This company operates strictly as a service-based organization. We do not engage in
              manufacturing, direct product sales, or any activities outside our defined scope of
              professional services. All our offerings are focused on providing expert consultation,
              technical support, and business facilitation services to our valued clients.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

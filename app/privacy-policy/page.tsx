import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container-custom section-padding">
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-12">
          <h1 className="text-4xl font-bold mb-4 heading-gradient">
            Privacy Policy
          </h1>
          <p className="text-gray-600 text-lg">
            Last Updated: January 2026
          </p>
          <p className="text-gray-600 mt-4">
            At Astrazen, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
          </p>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8 space-y-8">
          
          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-slate-800">
              1. Information We Collect
            </h2>
            <div className="space-y-4 text-gray-700">
              <p>
                We may collect personal information that you voluntarily provide to us when you:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Visit our website</li>
                <li>Contact us via email, phone, or contact forms</li>
                <li>Request information about our services</li>
                <li>Engage with us for IT consulting or other services</li>
                <li>Subscribe to our newsletter or marketing communications</li>
              </ul>
              
              <h3 className="text-xl font-semibold mt-6 mb-3 text-slate-700">
                Personal Information May Include:
              </h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Name and contact information (email address, phone number, mailing address)</li>
                <li>Company name and business information</li>
                <li>Job title and professional details</li>
                <li>Project requirements and specifications</li>
                <li>Payment and billing information</li>
                <li>Any other information you choose to provide</li>
              </ul>

              <h3 className="text-xl font-semibold mt-6 mb-3 text-slate-700">
                Automatically Collected Information:
              </h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>IP address and browser type</li>
                <li>Device information and operating system</li>
                <li>Pages visited and time spent on our website</li>
                <li>Referring website addresses</li>
                <li>Cookies and similar tracking technologies</li>
              </ul>
            </div>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-slate-800">
              2. How We Use Your Information
            </h2>
            <p className="text-gray-700 mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700">
              <li>Provide, maintain, and improve our IT services</li>
              <li>Process your requests and respond to inquiries</li>
              <li>Manage projects and deliver services effectively</li>
              <li>Send administrative information and updates</li>
              <li>Communicate with you about services, offers, and promotions</li>
              <li>Provide customer support and technical assistance</li>
              <li>Monitor and analyze usage patterns and trends</li>
              <li>Detect, prevent, and address technical issues or fraud</li>
              <li>Comply with legal obligations and enforce our rights</li>
              <li>Improve our website functionality and user experience</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-slate-800">
              3. Sharing Your Information
            </h2>
            <p className="text-gray-700 mb-4">
              We do not sell, trade, or rent your personal information to third parties. We may share your information in the following circumstances:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700">
              <li><strong>Service Providers:</strong> With trusted third-party vendors who assist us in operating our business, delivering services, processing payments, or communicating with you</li>
              <li><strong>Business Partners:</strong> With partners when necessary to fulfill your project requirements (with your consent)</li>
              <li><strong>Legal Requirements:</strong> When required by law, regulation, legal process, or governmental request</li>
              <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
              <li><strong>Protection of Rights:</strong> To protect our rights, property, or safety, or that of others</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-slate-800">
              4. Data Security
            </h2>
            <p className="text-gray-700">
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, disclosure, alteration, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.
            </p>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-slate-800">
              5. Cookies and Tracking Technologies
            </h2>
            <p className="text-gray-700 mb-4">
              We use cookies and similar tracking technologies to enhance your browsing experience, analyze website traffic, and personalize content. Please refer to our Cookie Policy for detailed information.
            </p>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-slate-800">
              6. Your Rights and Choices
            </h2>
            <p className="text-gray-700 mb-4">
              Depending on your location, you may have the following rights regarding your personal information:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700">
              <li>Access and receive a copy of your personal data</li>
              <li>Rectify inaccurate or incomplete information</li>
              <li>Request deletion of your personal data</li>
              <li>Restrict or object to processing of your data</li>
              <li>Data portability</li>
              <li>Withdraw consent at any time</li>
              <li>Opt-out of marketing communications</li>
            </ul>
            <p className="text-gray-700 mt-4">
              To exercise these rights, please contact us at supportastrazen@gmail.com
            </p>
          </section>

          {/* Section 7 */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-slate-800">
              7. Data Retention
            </h2>
            <p className="text-gray-700">
              We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required by law. When determining retention periods, we consider the nature of the information, purposes for which it was collected, and applicable legal requirements.
            </p>
          </section>

          {/* Section 8 */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-slate-800">
              8. International Data Transfers
            </h2>
            <p className="text-gray-700">
              Your information may be transferred to and processed in countries other than your country of residence. We ensure appropriate safeguards are in place to protect your information in accordance with applicable data protection laws.
            </p>
          </section>

          {/* Section 9 */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-slate-800">
              9. Children's Privacy
            </h2>
            <p className="text-gray-700">
              Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that we have collected data from a child, we will take steps to delete it promptly.
            </p>
          </section>

          {/* Section 10 */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-slate-800">
              10. Changes to This Policy
            </h2>
            <p className="text-gray-700">
              We may update this Privacy Policy periodically to reflect changes in our practices, technology, legal requirements, or other factors. We will notify you of any material changes by posting the updated policy on our website and updating the "Last Updated" date.
            </p>
          </section>

          {/* Section 11 */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-slate-800">
              11. Contact Us
            </h2>
            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
              <p className="text-gray-700 mb-4">
                If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="space-y-2 text-gray-700">
                <p><strong>Astrazen</strong></p>
                <p>Prop. No-55 Third Floor, Saidulajaib, Gadaipur</p>
                <p>South West Delhi, NewDelhi, Delhi, India, 110030</p>
                <p>Email: supportastrazen@gmail.com</p>
                <p>Phone: +91 7303084910</p>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}

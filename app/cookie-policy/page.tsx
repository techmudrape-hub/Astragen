import React from 'react';

export default function CookiePolicy() {
  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container-custom section-padding">
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-12">
          <h1 className="text-4xl font-bold mb-4 heading-gradient">
            Cookie Policy
          </h1>
          <p className="text-gray-600 text-lg">
            Last Updated: January 2026
          </p>
          <p className="text-gray-600 mt-4">
            This Cookie Policy explains how Astrazen uses cookies and similar tracking technologies on our website. It provides information about what cookies are, the types of cookies we use, and how you can control your cookie preferences.
          </p>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8 space-y-8">
          
          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-slate-800">
              1. What Are Cookies?
            </h2>
            <p className="text-gray-700">
              Cookies are small text files that are placed on your device (computer, smartphone, or tablet) when you visit a website. They help websites remember information about your visit, which can make it easier to use the site on subsequent visits and improve your overall browsing experience. Cookies are widely used to make websites work more efficiently and provide valuable information to website owners.
            </p>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-slate-800">
              2. Types of Cookies We Use
            </h2>
            <div className="space-y-6 text-gray-700">
              
              <div>
                <h3 className="text-xl font-semibold mb-3 text-slate-700">
                  Essential Cookies
                </h3>
                <p className="mb-2">
                  These cookies are necessary for the website to function properly. They enable basic functions like page navigation, secure access to protected areas, and form submission. Without these cookies, our website cannot operate correctly.
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Purpose: Enable core website functionality</li>
                  <li>Duration: Session-based or persistent</li>
                  <li>Can they be disabled: No, as the website will not function properly</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3 text-slate-700">
                  Performance and Analytics Cookies
                </h3>
                <p className="mb-2">
                  These cookies collect information about how visitors use our website, such as which pages are visited most often, how long users spend on each page, and whether they receive error messages. This helps us improve how our website works and understand user behavior.
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Purpose: Analyze website usage and performance</li>
                  <li>Examples: Google Analytics, page load tracking</li>
                  <li>Duration: Typically 1-2 years</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3 text-slate-700">
                  Functionality Cookies
                </h3>
                <p className="mb-2">
                  These cookies allow our website to remember choices you make (such as your language preference or region) to provide enhanced, more personalized features. They may also be used to provide services you have requested.
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Purpose: Remember your preferences and settings</li>
                  <li>Examples: Language selection, text size preferences</li>
                  <li>Duration: Varies by cookie</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3 text-slate-700">
                  Marketing and Advertising Cookies
                </h3>
                <p className="mb-2">
                  These cookies track your browsing activity across different websites to build a profile of your interests and show you relevant advertisements. They are usually placed by advertising networks with our permission.
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Purpose: Deliver targeted advertising</li>
                  <li>Examples: Social media pixels, ad network cookies</li>
                  <li>Duration: Up to 2 years typically</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3 text-slate-700">
                  Third-Party Cookies
                </h3>
                <p className="mb-2">
                  In addition to our own cookies, we may also use various third-party cookies to report usage statistics, deliver advertisements, and interact with social media platforms. These cookies are placed by external service providers.
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Sources: Third-party service providers, partners</li>
                  <li>Purpose: Analytics, advertising, social media integration</li>
                  <li>Control: Governed by third parties' privacy policies</li>
                </ul>
              </div>

            </div>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-slate-800">
              3. Specific Cookies We Use
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-gray-700">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-300 px-4 py-3 text-left">Cookie Name</th>
                    <th className="border border-slate-300 px-4 py-3 text-left">Type</th>
                    <th className="border border-slate-300 px-4 py-3 text-left">Purpose</th>
                    <th className="border border-slate-300 px-4 py-3 text-left">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-300 px-4 py-3">session_id</td>
                    <td className="border border-slate-300 px-4 py-3">Essential</td>
                    <td className="border border-slate-300 px-4 py-3">Maintain user session</td>
                    <td className="border border-slate-300 px-4 py-3">Session</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-4 py-3">_ga</td>
                    <td className="border border-slate-300 px-4 py-3">Analytics</td>
                    <td className="border border-slate-300 px-4 py-3">Distinguish users (Google Analytics)</td>
                    <td className="border border-slate-300 px-4 py-3">2 years</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-4 py-3">_gid</td>
                    <td className="border border-slate-300 px-4 py-3">Analytics</td>
                    <td className="border border-slate-300 px-4 py-3">Track user behavior</td>
                    <td className="border border-slate-300 px-4 py-3">24 hours</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-4 py-3">cookie_consent</td>
                    <td className="border border-slate-300 px-4 py-3">Functionality</td>
                    <td className="border border-slate-300 px-4 py-3">Remember cookie preferences</td>
                    <td className="border border-slate-300 px-4 py-3">1 year</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 px-4 py-3">language_preference</td>
                    <td className="border border-slate-300 px-4 py-3">Functionality</td>
                    <td className="border border-slate-300 px-4 py-3">Store language selection</td>
                    <td className="border border-slate-300 px-4 py-3">1 year</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-slate-800">
              4. How to Control Cookie Preferences
            </h2>
            <div className="space-y-4 text-gray-700">
              <p>
                You have several options to manage or delete cookies:
              </p>
              
              <div>
                <h4 className="font-semibold mb-2">Browser Settings:</h4>
                <p className="mb-2">
                  Most web browsers allow you to control cookies through their settings. You can:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>View all cookies stored on your device and delete them individually</li>
                  <li>Block third-party cookies</li>
                  <li>Block cookies from specific websites</li>
                  <li>Block all cookies from being set</li>
                  <li>Delete all existing cookies</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Browser-Specific Instructions:</h4>
                <ul className="list-none space-y-2 ml-4">
                  <li><strong>Chrome:</strong> Settings → Privacy and Security → Cookies and other site data</li>
                  <li><strong>Firefox:</strong> Options → Privacy & Security → Cookies and Site Data</li>
                  <li><strong>Safari:</strong> Preferences → Privacy → Cookies and website data</li>
                  <li><strong>Edge:</strong> Settings → Cookies and site permissions → Manage and delete cookies</li>
                  <li><strong>Mobile Browsers:</strong> Check your device's settings for cookie management options</li>
                </ul>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-4">
                <p className="text-yellow-800">
                  <strong>Note:</strong> Blocking or deleting cookies may affect the functionality of our website and many other websites you visit. Some features may not work properly if cookies are disabled.
                </p>
              </div>
            </div>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-slate-800">
              5. Cookie Consent
            </h2>
            <p className="text-gray-700">
              When you first visit our website, you will be presented with a cookie consent banner. By clicking "Accept" or continuing to browse the site, you consent to our use of cookies as described in this policy. You can withdraw your consent at any time by adjusting your browser settings or using our cookie management tool.
            </p>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-slate-800">
              6. Updates to This Cookie Policy
            </h2>
            <p className="text-gray-700">
              We may update this Cookie Policy periodically to reflect changes in technology, legislation, or our business operations. When we update this policy, we will revise the "Last Updated" date. We encourage you to review this policy regularly to stay informed about our use of cookies.
            </p>
          </section>

          {/* Section 7 */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-slate-800">
              7. More Information
            </h2>
            <p className="text-gray-700 mb-4">
              For more information about cookies and how to manage them, visit:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 text-blue-600">
              <li><a href="https://www.allaboutcookies.org" target="_blank" rel="noopener noreferrer" className="hover:underline">www.allaboutcookies.org</a></li>
              <li><a href="https://www.youronlinechoices.com" target="_blank" rel="noopener noreferrer" className="hover:underline">www.youronlinechoices.com</a></li>
            </ul>
          </section>

          {/* Section 8 */}
          <section>
            <h2 className="text-2xl font-semibold mb-4 text-slate-800">
              8. Contact Us
            </h2>
            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
              <p className="text-gray-700 mb-4">
                If you have questions about our use of cookies or this Cookie Policy, please contact us:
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

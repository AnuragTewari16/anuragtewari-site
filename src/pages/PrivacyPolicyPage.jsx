import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';

export const PrivacyPolicyPage = () => {
  return (
    <main className="pt-24 pb-16 md:pt-32 md:pb-24 bg-surface-default min-h-screen" data-testid="privacy-policy-page">
      <div className="max-w-[800px] mx-auto px-6 lg:px-8">
        {/* Back Link */}
        <Link 
          to="/"
          className="inline-flex items-center text-gray-600 hover:text-brand-primary transition-colors mb-8"
          data-testid="privacy-back-link"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
              <Shield className="w-5 h-5 text-gray-600" />
            </div>
          </div>
          
          <h1 className="font-manrope text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Privacy Policy
          </h1>
          <p className="text-lg text-gray-500 italic">Datenschutzerklärung</p>
          
          <p className="text-lg text-gray-600 mt-4">
            Information about data collection and processing on this website
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl border border-gray-200 p-8 md:p-12 space-y-8">
          
          {/* Section: Overview */}
          <section>
            <h2 className="font-manrope text-xl font-semibold text-gray-900 mb-4">
              1. Overview of Data Protection
            </h2>
            <div className="text-gray-600 space-y-2">
              <p>This site has no advertising, no visitor statistics and no user accounts. When you open it, technical data such as your IP address goes to the companies that deliver the page, the fonts and one picture. They are listed below.</p>
            </div>
          </section>

          {/* Section: Data Controller */}
          <section>
            <h2 className="font-manrope text-xl font-semibold text-gray-900 mb-4">
              2. Data Controller
            </h2>
            <div className="text-gray-600 space-y-2">
              <p>Anurag Tewari is responsible for this site. My address is in the <Link to="/impressum" className="text-brand-primary hover:text-brand-primary-hover transition-colors">Impressum</Link>, and you can reach me at <a href="mailto:tewariventures@outlook.com" className="text-brand-primary hover:text-brand-primary-hover transition-colors">tewariventures@outlook.com</a>.</p>
            </div>
          </section>

          {/* Section: Data Collection */}
          <section>
            <h2 className="font-manrope text-xl font-semibold text-gray-900 mb-4">
              3. Data Collection on This Website
            </h2>
            <div className="text-gray-600 space-y-2">
              <h3 className="font-semibold text-gray-900 pt-2">Newsletter and contact forms</h3>
              <p>The two forms on the homepage are not connected to any service yet. What you type into them stays in your browser. It is not sent to me and not saved, so please write me an email instead.</p>
              <h3 className="font-semibold text-gray-900 pt-2">When you email me</h3>
              <p>I use your email address and message to answer you. The legal basis is my legitimate interest in replying to you (Art. 6(1)(f) GDPR). My mailbox is run by Microsoft (Outlook), which may also process this data in the USA.</p>
            </div>
          </section>

          {/* Section: Cookies */}
          <section>
            <h2 className="font-manrope text-xl font-semibold text-gray-900 mb-4">
              4. Cookies
            </h2>
            <div className="text-gray-600 space-y-2">
              <p>This site itself sets no cookies and stores nothing else on your device for tracking.</p>
            </div>
          </section>

          {/* Section: Third-Party Services */}
          <section>
            <h2 className="font-manrope text-xl font-semibold text-gray-900 mb-4">
              5. Third-Party Services
            </h2>
            <div className="text-gray-600 space-y-2">
              <h3 className="font-semibold text-gray-900 pt-2">Hosting: Vercel</h3>
              <p>This site is hosted by Vercel Inc. in the USA. Vercel receives your IP address, the time, the page you asked for and basic details about your browser and device. This is needed to send you the page and keep the site secure (Art. 6(1)(f) GDPR). Vercel is certified under the EU-U.S. Data Privacy Framework. You can find general information in its <a href="https://vercel.com/legal/privacy-notice" target="_blank" rel="noopener noreferrer" className="text-brand-primary hover:text-brand-primary-hover transition-colors">privacy notice</a>.</p>
              <h3 className="font-semibold text-gray-900 pt-2">Fonts: Google Fonts</h3>
              <p>The fonts are loaded from Google servers. Your browser sends Google your IP address and basic details about your browser when you open a page. The purpose is to show the text in the same way everywhere (Art. 6(1)(f) GDPR). Data can be processed in the USA. Google describes how it handles data in its <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-brand-primary hover:text-brand-primary-hover transition-colors">privacy policy</a>.</p>
              <h3 className="font-semibold text-gray-900 pt-2">Homepage picture: Emergent</h3>
              <p>The picture of me on the homepage is loaded from a server of Emergent (emergentagent.com), the tool this site was built with. That server receives your IP address and basic details about your browser, so that it can send the picture (Art. 6(1)(f) GDPR). Data can be processed outside the EU.</p>
              <h3 className="font-semibold text-gray-900 pt-2">Links to YouTube, LinkedIn and Instagram</h3>
              <p>These are plain links. Those companies only receive data from you when you click.</p>
            </div>
          </section>

          {/* Section: Your Rights */}
          <section>
            <h2 className="font-manrope text-xl font-semibold text-gray-900 mb-4">
              6. Your Rights (GDPR)
            </h2>
            <div className="text-gray-600 space-y-2">
              <p>You can ask me what data I hold about you, and have it corrected, deleted, restricted or handed over to you. You can object at any time to processing that is based on legitimate interest.</p>
              <p>You can also complain to a data protection authority, for example the <a href="https://www.datenschutz-berlin.de" target="_blank" rel="noopener noreferrer" className="text-brand-primary hover:text-brand-primary-hover transition-colors">Berlin Commissioner for Data Protection</a>.</p>
            </div>
          </section>

          {/* Section: Data Retention */}
          <section>
            <h2 className="font-manrope text-xl font-semibold text-gray-900 mb-4">
              7. Data Retention
            </h2>
            <div className="text-gray-600 space-y-2">
              <p>I delete emails once they are no longer needed, unless the law requires me to keep them. The companies in section 5 decide how long they keep the technical data they receive.</p>
            </div>
          </section>

          {/* Section: Changes */}
          <section>
            <h2 className="font-manrope text-xl font-semibold text-gray-900 mb-4">
              8. Changes to This Policy
            </h2>
            <div className="text-gray-600 space-y-2">
              <p>I update this page when the site changes. The date below shows the latest version.</p>
            </div>
          </section>

        </div>

        {/* Last Updated */}
        <p className="text-sm text-gray-400 mt-8 text-center">
          Last updated: 27 December 2026
        </p>
      </div>
    </main>
  );
};

export default PrivacyPolicyPage;

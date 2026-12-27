import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';

// Set IMPRESSUM_ADDRESS in Vercel, with | between the lines. It must not be in this public repository.
const addressLines = (process.env.REACT_APP_IMPRESSUM_ADDRESS || 'Preview: the address is added before this goes live.')
  .split('|')
  .map((line) => line.trim())
  .filter(Boolean);

export const ImpressumPage = () => {
  return (
    <main className="pt-24 pb-16 md:pt-32 md:pb-24 bg-surface-default min-h-screen" data-testid="impressum-page">
      <div className="max-w-[800px] mx-auto px-6 lg:px-8">
        {/* Back Link */}
        <Link 
          to="/"
          className="inline-flex items-center text-gray-600 hover:text-brand-primary transition-colors mb-8"
          data-testid="impressum-back-link"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Link>

        {/* Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
              <FileText className="w-5 h-5 text-gray-600" />
            </div>
          </div>
          
          <h1 className="font-manrope text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Impressum
          </h1>
          
          <p className="text-lg text-gray-600">
            Legal disclosure according to German law (§ 5 DDG)
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl border border-gray-200 p-8 md:p-12 space-y-8">
          
          {/* Section: Contact Information */}
          <section>
            <h2 className="font-manrope text-xl font-semibold text-gray-900 mb-4">
              Contact Information
            </h2>
            <div className="text-gray-600 space-y-2">
              <p><strong>Name:</strong> Anurag Tewari</p>
              <p>
                <strong>Address:</strong>
                {addressLines.map((line) => (
                  <React.Fragment key={line}><br />{line}</React.Fragment>
                ))}
              </p>
              <p><strong>Email:</strong> <a href="mailto:tewariventures@outlook.com" className="text-brand-primary hover:text-brand-primary-hover transition-colors">tewariventures@outlook.com</a></p>
            </div>
          </section>

          {/* Section: Responsible for Content */}
          <section>
            <h2 className="font-manrope text-xl font-semibold text-gray-900 mb-4">
              Responsible for Content (§ 18 Abs. 2 MStV)
            </h2>
            <div className="text-gray-600 space-y-2">
              <p>Anurag Tewari, address as above</p>
            </div>
          </section>

          {/* Section: YouTube */}
          <section>
            <h2 className="font-manrope text-xl font-semibold text-gray-900 mb-4">
              YouTube
            </h2>
            <div className="text-gray-600 space-y-2">
              <p>This Impressum also applies to my YouTube channel, <a href="https://www.youtube.com/@Anurag_Tewari" target="_blank" rel="noopener noreferrer" className="text-brand-primary hover:text-brand-primary-hover transition-colors">@Anurag_Tewari</a>.</p>
            </div>
          </section>

          {/* Section: Disclaimer */}
          <section>
            <h2 className="font-manrope text-xl font-semibold text-gray-900 mb-4">
              Disclaimer
            </h2>
            <div className="text-gray-600 space-y-2">
              <p>Everything here is for education and shows my personal opinion. I don't know your situation, so nothing on this site is personal investment advice or a request to buy or sell anything. Investing and trading can lose you money.</p>
              <p>I may own investments I write or talk about.</p>
              <p>This site links to other websites. I don't control their content, and their operators are responsible for it. If you see a link to something unlawful, please tell me and I will remove it.</p>
            </div>
          </section>

          {/* Section: Copyright */}
          <section>
            <h2 className="font-manrope text-xl font-semibold text-gray-900 mb-4">
              Copyright
            </h2>
            <div className="text-gray-600 space-y-2">
              <p>The texts and pictures I made for this site are protected by copyright. Please ask me before you reuse them, unless the law allows it.</p>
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

export default ImpressumPage;

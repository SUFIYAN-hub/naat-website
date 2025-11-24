import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Card } from '@/components/ui/card';

export const metadata = {
  title: 'Terms of Service',
  description: 'Terms and conditions for using Naat Sharif platform',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <Card className="p-8 md:p-12">
            <h1 className="text-4xl font-bold text-islamic-green mb-8">
              Terms of Service
            </h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-6">
                Last Updated: {new Date().toLocaleDateString()}
              </p>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  1. Acceptance of Terms
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  By accessing and using Naat Sharif, you accept and agree to be bound by these Terms of Service. 
                  If you do not agree to these terms, please do not use our platform.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  2. Copyright and Intellectual Property
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  All content on Naat Sharif, including naats, audio recordings, images, and text, is protected by 
                  copyright laws. All rights belong to their respective owners.
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2">
                  <li>You may not download, copy, or distribute content without explicit permission</li>
                  <li>Streaming for personal listening is permitted</li>
                  <li>Commercial use is strictly prohibited without licensing</li>
                  <li>We respect all copyright holders and respond to valid DMCA notices</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  3. User Conduct
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Users agree to:
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2">
                  <li>Use the platform for lawful purposes only</li>
                  <li>Respect Islamic values and etiquette</li>
                  <li>Not attempt to circumvent security measures</li>
                  <li>Not upload or share copyrighted content without permission</li>
                  <li>Not engage in any activity that harms the platform or other users</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  4. Content Licensing
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  All naats on our platform are either:
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2">
                  <li>Licensed directly from the artists or copyright holders</li>
                  <li>In the public domain</li>
                  <li>Used with explicit written permission</li>
                  <li>Licensed under Creative Commons or similar open licenses</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  5. DMCA Compliance
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We respect copyright law and respond to valid DMCA takedown notices. If you believe your 
                  copyrighted work has been used without permission, please contact us at:
                </p>
                <div className="bg-gray-100 p-4 rounded-lg">
                  <p className="text-gray-800 font-mono">dmca@naatsharif.com</p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  6. Disclaimer
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  The platform is provided "as is" without warranties of any kind. We strive for accuracy but 
                  do not guarantee uninterrupted service or error-free content.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  7. Revenue and Monetization
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  Any revenue generated from this platform will be shared with content creators as per 
                  individual licensing agreements. We are committed to fair compensation for artists.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  8. Changes to Terms
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  We reserve the right to modify these terms at any time. Continued use of the platform 
                  constitutes acceptance of updated terms.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  9. Contact Information
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  For questions about these terms, contact us at:
                </p>
                <div className="bg-gray-100 p-4 rounded-lg mt-4">
                  <p className="text-gray-800">Email: contact@naatsharif.com</p>
                  <p className="text-gray-800">Legal: legal@naatsharif.com</p>
                </div>
              </section>

              <div className="bg-islamic-green/10 border-l-4 border-islamic-green p-6 rounded mt-8">
                <p className="text-gray-800 font-semibold mb-2">
                  ☪️ Islamic Commitment
                </p>
                <p className="text-gray-700">
                  We are committed to following Islamic principles in all our operations. All content 
                  follows Ahle Sunnat Wal Jamaat beliefs and traditions.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
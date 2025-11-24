import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Card } from '@/components/ui/card';

export const metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for Naat Sharif platform',
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <Card className="p-8 md:p-12">
            <h1 className="text-4xl font-bold text-islamic-green mb-8">
              Privacy Policy
            </h1>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-6">
                Last Updated: {new Date().toLocaleDateString()}
              </p>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  1. Information We Collect
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We collect minimal information to provide our services:
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2">
                  <li>Usage data (naats played, search queries)</li>
                  <li>Device information (browser type, IP address)</li>
                  <li>Cookies for functionality and analytics</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  2. How We Use Information
                </h2>
                <ul className="list-disc pl-6 text-gray-700 space-y-2">
                  <li>To improve user experience</li>
                  <li>To provide personalized recommendations</li>
                  <li>To analyze platform usage</li>
                  <li>To prevent abuse and ensure security</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  3. Data Security
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  We implement industry-standard security measures to protect your data. 
                  However, no method of transmission over the internet is 100% secure.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  4. Third-Party Services
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We use third-party services:
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2">
                  <li>Google Analytics for usage statistics</li>
                  <li>Supabase for data storage</li>
                  <li>Vercel for hosting</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  5. Your Rights
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  You have the right to access, correct, or delete your personal data. 
                  Contact us at privacy@naatsharif.com for requests.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  6. Children's Privacy
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  Our platform is family-friendly. We do not knowingly collect personal information 
                  from children under 13.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  7. Contact Us
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  Questions about privacy? Contact us at:
                </p>
                <div className="bg-gray-100 p-4 rounded-lg mt-4">
                  <p className="text-gray-800">Email: privacy@naatsharif.com</p>
                </div>
              </section>
            </div>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
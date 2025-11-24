import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Card } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';

export const metadata = {
  title: 'DMCA Copyright Notice',
  description: 'DMCA takedown notice procedure for Naat Sharif',
};

export default function DMCAPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <Card className="p-8 md:p-12">
            <div className="flex items-center space-x-3 mb-8">
              <AlertCircle className="w-10 h-10 text-red-600" />
              <h1 className="text-4xl font-bold text-gray-900">
                DMCA Copyright Notice
              </h1>
            </div>
            
            <div className="prose prose-lg max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Copyright Infringement Notice
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  Naat Sharif respects the intellectual property rights of others. If you believe that 
                  content on our platform infringes your copyright, please send a DMCA takedown notice.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Required Information for DMCA Notice
                </h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Your notice must include:
                </p>
                <ul className="list-decimal pl-6 text-gray-700 space-y-3">
                  <li>Your physical or electronic signature</li>
                  <li>Identification of the copyrighted work claimed to be infringed</li>
                  <li>Identification of the material claimed to be infringing (URL)</li>
                  <li>Your contact information (address, phone, email)</li>
                  <li>A statement of good faith belief</li>
                  <li>A statement of accuracy under penalty of perjury</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Send Your Notice To:
                </h2>
                <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded">
                  <p className="text-gray-800 font-semibold mb-2">DMCA Agent:</p>
                  <p className="text-gray-700">Email: dmca@naatsharif.com</p>
                  <p className="text-gray-700">Subject: DMCA Takedown Notice</p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Our Response Process
                </h2>
                <ol className="list-decimal pl-6 text-gray-700 space-y-2">
                  <li>We review all valid DMCA notices within 24-48 hours</li>
                  <li>Content will be removed if notice is valid</li>
                  <li>We will notify the uploader</li>
                  <li>Counter-notices are accepted per DMCA guidelines</li>
                </ol>
              </section>

              <div className="bg-islamic-green/10 border-l-4 border-islamic-green p-6 rounded mt-8">
                <p className="text-gray-800 font-semibold mb-2">
                  ✅ Our Commitment
                </p>
                <p className="text-gray-700">
                  We are committed to operating a fully legal platform. All content is either licensed, 
                  in public domain, or used with permission. We respond promptly to valid copyright claims.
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
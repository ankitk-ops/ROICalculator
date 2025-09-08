'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/header';
import Footer from '@/components/footer';

export default function TermsOfServicePage() {
  const [lastUpdated, setLastUpdated] = useState('');

  useEffect(() => {
    // This code runs only on the client, so it won't cause a hydration mismatch.
    setLastUpdated(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }));
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-16">
        <div className="max-w-4xl mx-auto prose prose-lg dark:prose-invert space-y-6">
            <h1>Terms of Service</h1>
            {lastUpdated && <p className="text-muted-foreground !-mt-4">Last updated: {lastUpdated}</p>}
            
            <p>
              Please read these Terms of Service ("Terms", "Terms of Service") carefully before using the Abstrabit ROI Vision calculator (the "Service") operated by Abstrabit ("us", "we", or "our").
            </p>
            
            <p>
              Your access to and use of the Service is conditioned on your acceptance of and compliance with these Terms. These Terms apply to all visitors, users, and others who access or use the Service.
            </p>

            <h2>1. Use of the Service</h2>
            <p>
              The Service is provided to you for informational and planning purposes. It is intended to offer an estimate of the potential return on investment for implementing AI solutions. You agree not to use the Service for any unlawful purpose or in any way that might harm, damage, or disparage any other party.
            </p>

            <h2>2. Intellectual Property</h2>
            <p>
              The Service and its original content (excluding data provided by you), features, and functionality are and will remain the exclusive property of Abstrabit and its licensors. The Service is protected by copyright, trademark, and other laws of both the United States and foreign countries.
            </p>
            
            <h2>3. User-Provided Information</h2>
            <p>
              You are responsible for the accuracy and completeness of the data you provide to the Service. The quality of the output and the estimates provided are directly dependent on the quality of your input.
            </p>
            
            <h2>4. Disclaimer of Warranties</h2>
            <p>
              The Service is provided on an "AS IS" and "AS AVAILABLE" basis. Your use of the Service is at your sole risk. The Service is provided without warranties of any kind, whether express or implied, including, but not limited to, implied warranties of merchantability, fitness for a particular purpose, non-infringement, or course of performance.
            </p>
            <p>
              For a full breakdown of the limitations, please see our full <a href="/disclaimer">Disclaimer</a>.
            </p>
            
            <h2>5. Limitation of Liability</h2>
            <p>
              In no event shall Abstrabit, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from (i) your access to or use of or inability to access or use the Service; (ii) any conduct or content of any third party on the Service; (iii) any content obtained from the Service; and (iv) unauthorized access, use or alteration of your transmissions or content, whether based on warranty, contract, tort (including negligence) or any other legal theory, whether or not we have been informed of the possibility of such damage.
            </p>

            <h2>6. Governing Law</h2>
            <p>
              These Terms shall be governed and construed in accordance with the laws of the jurisdiction in which Abstrabit is located, without regard to its conflict of law provisions.
            </p>

            <h2>7. Changes</h2>
            <p>
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will try to provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
            </p>

            <h2>8. Contact Us</h2>
            <p>
              If you have any questions about these Terms, please contact us at: info@abstrabit.com.
            </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}

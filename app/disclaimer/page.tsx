import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer | BIGRIYO",
  description: "Read the Disclaimer notice of BIGRIYO."
};

const Disclaimer = () => {
  return (
    <>
      <Ribbon name="Disclaimer" showFontSize={true} />
      <div className="max-w-7xl mx-auto px-4 lg:px-0 my-4 lg:my-12">
        <Heading
          heading="Our Disclaimer"
          subHeading="Please read this Disclaimer carefully before using BIGRIYO or any of our services operated by SRIYOG."
        />
        <section className="rounded-xl p-6 shadow-md border border-border space-y-6">
          <p className="leading-relaxed">
            <span className="font-medium">Effective Date:</span> 1st June, 2025
          </p>

          <p className="leading-relaxed">
            The information and services provided by SRIYOG (“us”, “we”, or “our”) on the bigriyo.app website and mobile
            application (the “Service”) are for general informational and service-connection purposes only. All
            information on the Service is provided in good faith; however, we make no representation or warranty of any
            kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or
            completeness of any information or service listing on the platform.
          </p>

          <p className="leading-relaxed">
            Under no circumstance shall SRIYOG or BIGRIYO have any liability to you for any loss or damage of any kind
            incurred as a result of the use of the Service or reliance on any information provided on the platform. Your
            use of the Service and your reliance on any information or service provider is solely at your own risk.
          </p>

          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Platform Role & Third-Party Professionals</h2>
            <p className="leading-relaxed">
              BIGRIYO acts strictly as a digital marketplace and connector between users seeking repair, maintenance, or
              skilled services and independent service providers (“Professionals”). We do not directly employ these
              individuals, nor do we supervise, direct, or control their day-to-day work.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">No Warranty on Services Rendered</h2>

            <h3 className="text-lg font-medium text-secondary/80 mt-3">Quality and Conduct</h3>
            <p className="leading-relaxed">
              While we strive to onboard reliable professionals, BIGRIYO does not guarantee or warrant the quality,
              safety, legality, or timeliness of the services provided by third-party professionals. Any disputes,
              damages, or claims arising out of services performed are strictly between you and the service provider,
              including matters related to:
            </p>
            <ul className="list-disc list-inside space-y-1">
              <li>Workmanship, repair outcomes, and technical accuracy</li>
              <li>Pricing negotiations, estimates, and final billing</li>
              <li>Property damage or personal injury during service execution</li>
              <li>Availability, punctuality, and cancellations</li>
              <li>Licensing, certifications, and local regulatory compliance</li>
              <li>Warranties or guarantees on spare parts and materials</li>
            </ul>

            <h3 className="text-lg font-medium text-secondary/80 mt-4">User Verification</h3>
            <p className="leading-relaxed">
              Users are encouraged to exercise due diligence, verify credentials, and agree upon terms and pricing
              directly with the service provider before allowing work to commence.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">External Links Disclaimer</h2>
            <p className="leading-relaxed">
              The Service may contain links to external websites or third-party content that are not provided,
              maintained, or in any way affiliated with BIGRIYO or SRIYOG. We do not guarantee the accuracy, relevance,
              timeliness, or completeness of any information on these external websites.
            </p>

            <h3 className="text-lg font-medium text-secondary/80 mt-4">Third-Party Integrations</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Payment Gateways – processed independently by third-party financial providers</li>
              <li>Map & Location Services – subject to third-party mapping data accuracy</li>
              <li>External Advertisements – we do not endorse advertised third-party products or services</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Limitation of Liability</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Direct, indirect, incidental, or consequential damages resulting from platform use</li>
              <li>Service interruptions, technical glitches, or temporary platform unavailability</li>
              <li>Errors, omissions, or inaccuracies in user-generated profiles or listings</li>
              <li>Unauthorized access to or alteration of user transmissions or content</li>
              <li>Delays or failures in performance resulting from causes beyond our reasonable control</li>
              <li>Financial loss arising from off-platform agreements between users and professionals</li>
              <li>Reliance on ratings, reviews, or user-submitted feedback</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Professional Advice Disclaimer</h2>
            <p className="leading-relaxed">
              The Service cannot and does not contain certified engineering, legal, or safety advice. Any technical or
              maintenance information provided on bigriyo.app is for general informational purposes only and is not a
              substitute for professional on-site inspection.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">User-Generated Content & Reviews</h2>
            <p className="leading-relaxed">
              BIGRIYO is not responsible for content posted by users or service providers, including:
            </p>
            <ul className="list-disc list-inside space-y-1">
              <li>Reviews, ratings, and testimonials submitted by customers</li>
              <li>Claims of expertise, experience, or skills listed by professionals</li>
              <li>Photos, descriptions, or pricing estimates uploaded to profiles</li>
              <li>Comments or communications exchanged between platform users</li>
              <li>Accuracy of user-submitted contact and location details</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Service Availability</h2>
            <p className="leading-relaxed">
              We do not warrant that the Service will be uninterrupted, timely, secure, or error-free, or that any
              defects in the platform will be corrected immediately.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Fair Use & Intellectual Property</h2>
            <p className="leading-relaxed">
              All trademarks, logos, and brand assets displayed on BIGRIYO belong to SRIYOG or their respective owners.
              Unauthorized use, reproduction, or distribution of platform content is strictly prohibited.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Governing Law</h2>
            <p className="leading-relaxed">
              This Disclaimer shall be governed and construed in accordance with the laws of Nepal, without regard to
              its conflict of law provisions.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Consent</h2>
            <p className="leading-relaxed">
              By using our website or mobile application, you hereby consent to our Disclaimer and agree to its terms.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Changes to This Disclaimer</h2>
            <p className="leading-relaxed">
              We reserve the right to amend or update this Disclaimer at any time without prior notice. Any changes will
              be posted on this page with an updated effective date.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Contact Us</h2>
            <p className="leading-relaxed mb-1">Email: privacy@sriyog.com</p>
            <p className="leading-relaxed mb-1">Phone: +977 9852024365</p>
            <p className="leading-relaxed">Address: Kamalpokhari, Kathmandu, Nepal</p>
          </div>
        </section>
      </div>
    </>
  );
};

export default Disclaimer;

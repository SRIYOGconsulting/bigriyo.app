import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | BIGRIYO",
  description: "Read the privacy policy of BIGRIYO."
};

const PrivacyPolicy = () => {
  return (
    <>
      <Ribbon name="Privacy Policy" showFontSize={true} />
      <div className="max-w-7xl mx-auto px-4 lg:px-0 my-4 lg:my-12">
        <Heading
          heading="Our Privacy Policy"
          subHeading="Please read our Privacy Policy carefully before using BIGRIYO or any of our services or anything operated by us."
        />
        <section className="rounded-xl p-6 shadow-md border border-border space-y-6">
          <p className="leading-relaxed">
            <span className="font-medium">Effective Date:</span> 1st June, 2025
          </p>

          <p className="leading-relaxed">
            BIGRIYO (also referred to as "us", "we" or "our") operates the{" "}
            <Link href="https://www.sriyog.com" className="text-primary underline">
              www.sriyog.com
            </Link>{" "}
            website and mobile application (the “Service”). This Privacy Policy explains how we collect, use, and
            disclose personal data when you use our Service.
          </p>

          <p className="leading-relaxed">
            By using bigriyo.app, you agree to the collection and use of information in accordance with this Privacy
            Policy. Any terms used here have the same meaning as in our Terms & Conditions unless specified otherwise.
          </p>

          {/* SECTION 1 */}
          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Use and Collection of Information</h2>
            <p className="leading-relaxed">
              We collect various types of information to provide and improve our Service for you.
            </p>
          </div>

          {/* SECTION 2 */}
          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Types of Data Collected</h2>

            <h3 className="text-lg font-medium text-secondary mt-3">Personal Data</h3>
            <p className="leading-relaxed">
              When creating an account, you may provide personally identifiable information used to identify you and
              connect you with service providers:
            </p>
            <ul className="list-disc list-inside space-y-1">
              <li>Mobile Number</li>
              <li>Email Address</li>
              <li>First Name and Last Name</li>
              <li>Address, Province, City</li>
              <li>Cookies and Usage Data</li>
              <li>Skills and Expertise</li>
            </ul>

            <h3 className="text-lg font-medium text-secondary mt-4">Usage Data</h3>
            <p className="leading-relaxed">
              We may collect information such as your IP address, browser type, pages visited, time spent, unique device
              identifiers, and other diagnostic data.
            </p>
          </div>

          {/* SECTION 3 */}
          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Tracking & Cookies Data</h2>
            <p className="leading-relaxed">
              We use cookies and similar tracking technologies to track activity and store certain information.
            </p>

            <h3 className="text-lg font-medium text-secondary/80 mt-4">Examples of cookies:</h3>
            <ul className="list-disc list-inside space-y-1">
              <li>Session Cookies</li>
              <li>Preference Cookies</li>
              <li>Security Cookies</li>
            </ul>
          </div>

          {/* SECTION 4 */}
          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Use of Data</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>To provide and maintain our Service</li>
              <li>To notify you about changes</li>
              <li>To allow participation in interactive features</li>
              <li>To provide customer care and support</li>
              <li>To monitor and analyze usage</li>
              <li>To detect, prevent, and address technical issues</li>
            </ul>
          </div>

          {/* SECTION 5 */}
          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Transfer of Data</h2>
            <p className="leading-relaxed">
              Your personal data may be transferred to servers located in Nepal, USA, or India. By using our Service,
              you consent to this transfer. We take reasonable steps to ensure your data is secure.
            </p>
          </div>

          {/* SECTION 6 */}
          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Disclosure of Data</h2>
            <p className="leading-relaxed">We may disclose your data in good faith to:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Comply with legal obligations</li>
              <li>Protect BIGRIYO’s rights or property</li>
              <li>Investigate wrongdoing</li>
              <li>Protect user safety</li>
              <li>Prevent legal liability</li>
            </ul>
          </div>

          {/* SECTION 7 */}
          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Security of Data</h2>
            <p className="leading-relaxed">
              No method of online transmission is 100% secure. We strive to protect your data but cannot guarantee
              absolute security.
            </p>
          </div>

          {/* SECTION 8 */}
          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Service Providers</h2>
            <p className="leading-relaxed">
              Third-party companies may access public data only to perform tasks on our behalf and are obligated not to
              misuse it.
            </p>
          </div>

          {/* SECTION 9 */}
          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Links to Other Sites</h2>
            <p className="leading-relaxed">
              We may contain links to third-party sites. We are not responsible for their content or privacy practices.
            </p>
          </div>

          {/* SECTION 10 */}
          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Children’s Privacy</h2>
            <p className="leading-relaxed">
              We do not knowingly collect personal data from anyone under 18. If discovered, we will remove such data.
            </p>
          </div>

          {/* SECTION 11 */}
          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Changes to This Privacy Policy</h2>
            <p className="leading-relaxed">
              We may update this policy. Changes will be posted with an updated “Effective Date.”
            </p>
          </div>

          {/* SECTION 12 */}
          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Contact Us</h2>
            <p className="leading-relaxed mb-1">Email: privacy@sriyog.com</p>
            <p className="leading-relaxed">Address: Kamalpokhari, Kathmandu, Nepal</p>
          </div>
        </section>
      </div>
    </>
  );
};

export default PrivacyPolicy;

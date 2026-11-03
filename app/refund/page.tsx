import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy | BIGRIYO",
  description: "Read the refund policy of BIGRIYO."
};

const RefundPolicy = () => {
  return (
    <>
      <Ribbon name="Refund Policy" showFontSize={true} />
      <div className="max-w-7xl mx-auto px-4 lg:px-0 my-4 lg:my-12">
        <Heading
          heading="Our Refund Policy"
          subHeading="Please read our Refund Policy carefully before using BIGRIYO or any of our services or anything operated by us."
        />
        <section className="rounded-xl p-6 shadow-md border border-border space-y-6">
          <p className="leading-relaxed">
            <span className="font-medium">Effective Date:</span> 1st June, 2025
          </p>
          <p className="leading-relaxed">
            At <span className="font-medium">BIGRIYO</span>, we are committed to delivering high-quality products and
            services. This Refund Policy describes the situations in which refunds may be granted and the process to
            request them.
          </p>

          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Eligibility for Refunds</h2>
            <p className="leading-relaxed mb-2">Refunds may be provided under the following conditions:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Products or services received are defective or not as described.</li>
              <li>Orders are not delivered within the expected timeframe.</li>
              <li>Duplicate charges or payment errors occur.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Non-Refundable Cases</h2>
            <p className="leading-relaxed mb-2">Refunds will not be issued in the following cases:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Change of mind after purchase.</li>
              <li>Services or digital products that have already been fully delivered.</li>
              <li>Unauthorized use or distribution of digital content.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Refund Process</h2>
            <p className="leading-relaxed mb-2">
              To request a refund, please contact our support team at{" "}
              <span className="font-medium">support@sriyog.com</span> within 7 days of purchase. Include your order
              details, reason for the refund, and any supporting documentation.
            </p>
            <p className="leading-relaxed">
              Once your request is reviewed, we will respond within 5 business days. Approved refunds will be processed
              back to the original payment method within 7–10 business days.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-secondary mb-2">Contact Us</h2>
            <p className="leading-relaxed mb-1">Email: support@sriyog.com</p>
            <p className="leading-relaxed mb-1">Phone: +977 9852024365</p>
            <p className="leading-relaxed">Address: Kamalpokhari, Kathmandu, Nepal</p>
          </div>
        </section>
      </div>
    </>
  );
};

export default RefundPolicy;

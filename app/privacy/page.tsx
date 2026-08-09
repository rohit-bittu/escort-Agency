import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy | Tryst Agency",
};

export default function PrivacyPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy."
        crumb="Privacy Policy"
      />
      <section className="container-px pb-28 md:pb-36 max-w-4xl text-cream/70 space-y-8 leading-relaxed">
        <div>
          <h2 className="font-display text-2xl text-cream mb-3">1. Information Collection</h2>
          <p>
            Tryst Agency respects your privacy. We collect minimal personal data strictly necessary to fulfill inquiry and booking requests. All client interactions remain confidential.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl text-cream mb-3">2. Data Security &amp; Protection</h2>
          <p>
            We implement industry-standard encryption and security procedures to prevent unauthorized access, disclosure, or misuse of personal information.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl text-cream mb-3">3. Third-Party Sharing</h2>
          <p>
            Your information is never sold, leased, or shared with third-party advertisers or external data brokers under any circumstances.
          </p>
        </div>
      </section>
    </main>
  );
}

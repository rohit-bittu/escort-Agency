import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Terms & Conditions | Tryst Agency",
};

export default function TermsPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Legal"
        title="Terms & Conditions."
        crumb="Terms & Conditions"
      />
      <section className="container-px pb-28 md:pb-36 max-w-4xl text-cream/70 space-y-8 leading-relaxed">
        <div>
          <h2 className="font-display text-2xl text-cream mb-3">1. Agreement to Terms</h2>
          <p>
            By accessing or using the services provided by Tryst Agency, you agree to be bound by these Terms and Conditions. Please read them carefully before making reservations or bookings.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl text-cream mb-3">2. Booking &amp; Confidentiality</h2>
          <p>
            All bookings arranged through Tryst Agency are conducted with strict discretion and professional standards. Both clients and talent are expected to maintain complete mutual respect and privacy.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl text-cream mb-3">3. Cancellations &amp; Policies</h2>
          <p>
            Cancellations must be communicated to our concierge team at least 24 hours prior to scheduled arrangements. Detailed cancellation windows and refund guidelines apply according to service agreements.
          </p>
        </div>
      </section>
    </main>
  );
}

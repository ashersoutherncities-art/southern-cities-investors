import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Terms and Conditions | Southern Cities Investors" };

export default function Page() {
  return (
    <article className="site-shell max-w-3xl py-16 text-navy">
      <h1 className="mb-8 text-4xl font-bold">Terms and Conditions</h1>
      <div className="space-y-6 leading-relaxed">
        <p>Southern Cities Investors LLC operates this website for property inquiries, deal submissions, and investor support. Please provide accurate information and submit only material you are authorized to share.</p>
        <section><h2 className="text-xl font-semibold">Website inquiries</h2><p>Submitting an inquiry or a deal does not create a commitment to purchase, finance, or enter into a transaction. Any transaction or paid service is subject to its applicable written agreement. Website information is for general information and is not a securities offering or individualized investment advice.</p></section>
        <section><h2 className="text-xl font-semibold">SMS program</h2><p>If you opt into texts from Southern Cities Investors LLC, we may send messages about your inquiry, property or deal submission, appointment scheduling, or related follow-up. Message frequency varies. Message and data rates may apply. Consent to receive texts is optional and is not a condition of purchase.</p></section>
        <section><h2 className="text-xl font-semibold">Opt out and support</h2><p>Reply STOP to unsubscribe, or HELP for assistance. You can also reach us through our <Link href="/contact" className="underline">contact form</Link>. Carriers are not liable for delayed or undelivered messages. See our <Link href="/privacy-policy" className="underline">Privacy Policy</Link> for how we handle mobile information and consent.</p></section>
      </div>
    </article>
  );
}

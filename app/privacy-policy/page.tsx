import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacy Policy | Southern Cities Investors" };

export default function Page() {
  return (
    <article className="site-shell max-w-3xl py-16 text-navy">
      <h1 className="mb-8 text-4xl font-bold">Privacy Policy</h1>
      <div className="space-y-6 leading-relaxed">
        <p>This policy describes how Southern Cities Investors LLC handles information when you use this site, submit a property or deal, request assistance, or communicate with us.</p>
        <section><h2 className="text-xl font-semibold">Information we collect</h2><p>We collect information you provide, including your name, email, phone number, property and deal details, and messages. Website and service providers may collect usage data, device information, and cookie data for site functionality, analytics, and advertising measurement.</p></section>
        <section><h2 className="text-xl font-semibold">How we use and share information</h2><p>We use information to respond to inquiries, evaluate opportunities, provide requested services, and operate and protect the site. We may share information with service providers who help us perform those functions or where disclosure is required by law.</p></section>
        <section><h2 className="text-xl font-semibold">Text messaging privacy</h2><p>We use your mobile number and SMS consent to administer messaging you opt into, including responding to inquiries and providing related updates. We do not sell or share mobile information with third parties or affiliates for marketing or promotional purposes. SMS opt-in data and consent are shared only with service providers that help deliver or administer the messaging program.</p></section>
        <section><h2 className="text-xl font-semibold">Your choices</h2><p>Reply STOP to opt out of text messages. Reply HELP for assistance. To make a privacy request or ask a question, use our <Link href="/contact" className="underline">contact form</Link>. For messaging details, see our <Link href="/terms-and-conditions" className="underline">Terms and Conditions</Link>.</p></section>
      </div>
    </article>
  );
}

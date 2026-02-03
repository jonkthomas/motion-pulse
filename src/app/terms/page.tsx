import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Zap } from "lucide-react";
import { siteConfig } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${siteConfig.name} - Read our terms and conditions for using our digital media and advertising services.`,
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0a0505] via-[#0d0606] to-[#0a0505]">
      {/* Header */}
      <header className="py-6 border-b border-white/5">
        <div className="container mx-auto px-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </header>

      {/* Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#DC2626] to-[#F97316] flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">
              {siteConfig.name}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">
            Terms of Service
          </h1>

          <p className="text-white/60 mb-8">
            Last updated:{" "}
            {new Date().toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>

          <div className="prose prose-invert prose-lg max-w-none">
            <div className="space-y-8 text-white/70">
              <section>
                <h2 className="text-2xl font-bold text-white mb-4">
                  1. Agreement to Terms
                </h2>
                <p>
                  By accessing or using the {siteConfig.name} website (
                  {siteConfig.domain}) or engaging our digital media,
                  advertising, and e-commerce services, you agree to be bound by
                  these Terms of Service. If you do not agree to these terms,
                  please do not use our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">
                  2. Description of Services
                </h2>
                <p>
                  {siteConfig.name} provides digital media services including
                  but not limited to:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-2">
                  <li>
                    Performance advertising and media buying across Meta,
                    Google, TikTok, and programmatic networks
                  </li>
                  <li>E-commerce marketing and conversion optimization</li>
                  <li>Brand safety monitoring and verification</li>
                  <li>Creative strategy and content production</li>
                  <li>Marketing analytics and reporting</li>
                  <li>Strategic consulting and growth advisory</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">
                  3. Client Responsibilities
                </h2>
                <p>When engaging our services, you agree to:</p>
                <ul className="list-disc list-inside mt-2 space-y-2">
                  <li>
                    Provide accurate business, brand, and product information
                  </li>
                  <li>
                    Grant necessary access to advertising accounts and analytics
                    platforms
                  </li>
                  <li>
                    Respond to requests for approvals and feedback in a timely
                    manner
                  </li>
                  <li>
                    Ensure all provided materials comply with applicable
                    advertising regulations
                  </li>
                  <li>
                    Maintain valid payment methods and fulfill payment
                    obligations
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">
                  4. Advertising Compliance
                </h2>
                <p>You acknowledge and agree that:</p>
                <ul className="list-disc list-inside mt-2 space-y-2">
                  <li>
                    All advertising campaigns must comply with platform policies
                    (Meta, Google, TikTok, etc.)
                  </li>
                  <li>
                    Content must comply with applicable laws and advertising
                    standards
                  </li>
                  <li>
                    We reserve the right to refuse campaigns that violate
                    ethical standards or platform guidelines
                  </li>
                  <li>
                    You are responsible for the accuracy of claims made in
                    advertising materials
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">
                  5. Performance Guarantee
                </h2>
                <p>
                  Our 90-day performance guarantee is subject to the following
                  conditions:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-2">
                  <li>
                    KPIs must be agreed upon in writing before campaign launch
                  </li>
                  <li>
                    Client must provide required access, assets, and approvals
                    within specified timeframes
                  </li>
                  <li>
                    Minimum campaign duration of 90 days must be completed
                  </li>
                  <li>
                    Guarantee applies to management fees only, not media spend
                  </li>
                  <li>
                    External factors outside our control may affect guarantee
                    eligibility
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">
                  6. Intellectual Property
                </h2>
                <p>Unless otherwise agreed in writing:</p>
                <ul className="list-disc list-inside mt-2 space-y-2">
                  <li>
                    Client retains ownership of their brand assets, trademarks,
                    and provided materials
                  </li>
                  <li>
                    Creative work produced specifically for client campaigns
                    transfers to client upon full payment
                  </li>
                  <li>
                    {siteConfig.name} retains ownership of proprietary tools,
                    methodologies, and strategies
                  </li>
                  <li>
                    We may use anonymized performance data for case studies with
                    client consent
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">
                  7. Confidentiality
                </h2>
                <p>
                  Both parties agree to maintain confidentiality of proprietary
                  information, including:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-2">
                  <li>Campaign performance data and strategies</li>
                  <li>Business financial information</li>
                  <li>Customer data and analytics</li>
                  <li>Pricing and contract terms</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">
                  8. Payment Terms
                </h2>
                <p>
                  Payment terms will be outlined in your service agreement and
                  may include:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-2">
                  <li>Monthly management fees due in advance</li>
                  <li>Media spend charged separately from management fees</li>
                  <li>Performance bonuses based on agreed KPIs</li>
                  <li>Late payments may result in service suspension</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">
                  9. Limitation of Liability
                </h2>
                <p>
                  To the maximum extent permitted by law, {siteConfig.name}{" "}
                  shall not be liable for:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-2">
                  <li>Indirect, incidental, or consequential damages</li>
                  <li>Loss of profits or business opportunities</li>
                  <li>
                    Platform policy changes or account suspensions by third
                    parties
                  </li>
                  <li>Results below projections due to market conditions</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">
                  10. Termination
                </h2>
                <p>
                  Either party may terminate services with 30 days written
                  notice. Upon termination:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-2">
                  <li>Outstanding invoices become immediately due</li>
                  <li>
                    Client will receive access credentials and campaign assets
                  </li>
                  <li>Confidentiality obligations survive termination</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">
                  11. Modifications
                </h2>
                <p>
                  We reserve the right to modify these Terms of Service at any
                  time. Changes will be effective upon posting to our website.
                  Continued use of our services constitutes acceptance of
                  modified terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">
                  12. Contact Information
                </h2>
                <p>
                  For questions about these Terms of Service, please contact us
                  at:
                </p>
                <p className="mt-4">
                  <strong className="text-white">{siteConfig.name}</strong>
                  <br />
                  Email:{" "}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-[#F97316] hover:underline"
                  >
                    {siteConfig.email}
                  </a>
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 border-t border-white/5">
        <div className="container mx-auto px-4 text-center">
          <p className="text-white/40 text-sm">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
            reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}

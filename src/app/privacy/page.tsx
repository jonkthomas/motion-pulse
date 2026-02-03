import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Zap } from "lucide-react";
import { siteConfig } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name} - Learn how we collect, use, and protect your personal information.`,
};

export default function PrivacyPage() {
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
            Privacy Policy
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
                  1. Introduction
                </h2>
                <p>
                  Welcome to {siteConfig.name} (&quot;we,&quot; &quot;our,&quot;
                  or &quot;us&quot;). We are a digital media agency specializing
                  in advertising, e-commerce solutions, and brand safety
                  services. We are committed to protecting your personal
                  information and your right to privacy.
                </p>
                <p className="mt-4">
                  This Privacy Policy explains how we collect, use, disclose,
                  and safeguard your information when you visit our website{" "}
                  {siteConfig.domain} or engage with our digital marketing and
                  advertising services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">
                  2. Information We Collect
                </h2>
                <h3 className="text-xl font-semibold text-white/90 mb-3">
                  Personal Information
                </h3>
                <p>
                  We may collect personal information that you voluntarily
                  provide to us when you:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-2">
                  <li>
                    Express interest in our digital marketing and advertising
                    services
                  </li>
                  <li>Sign up for our waitlist or newsletter</li>
                  <li>Request a strategy consultation</li>
                  <li>Contact us for support or inquiries</li>
                </ul>
                <p className="mt-4">This information may include:</p>
                <ul className="list-disc list-inside mt-2 space-y-2">
                  <li>
                    Name and contact information (email address, phone number)
                  </li>
                  <li>Company name and business details</li>
                  <li>
                    Marketing and advertising performance data you share with us
                  </li>
                  <li>Communication preferences</li>
                </ul>

                <h3 className="text-xl font-semibold text-white/90 mb-3 mt-6">
                  Automatically Collected Information
                </h3>
                <p>
                  When you visit our website, we automatically collect certain
                  information, including:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-2">
                  <li>Device and browser information</li>
                  <li>IP address and location data</li>
                  <li>Pages visited and time spent on site</li>
                  <li>Referring website or campaign source</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">
                  3. How We Use Your Information
                </h2>
                <p>We use the information we collect to:</p>
                <ul className="list-disc list-inside mt-2 space-y-2">
                  <li>
                    Provide and manage our digital advertising and e-commerce
                    services
                  </li>
                  <li>
                    Communicate with you about our services, including strategy
                    consultations
                  </li>
                  <li>
                    Send marketing and promotional communications (with your
                    consent)
                  </li>
                  <li>Analyze and improve our website and service offerings</li>
                  <li>Protect against fraud and ensure brand safety</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">
                  4. Information Sharing
                </h2>
                <p>We may share your information with:</p>
                <ul className="list-disc list-inside mt-2 space-y-2">
                  <li>
                    Advertising platform partners (Meta, Google, TikTok) for
                    campaign management
                  </li>
                  <li>Analytics and marketing service providers</li>
                  <li>Professional advisors (lawyers, accountants)</li>
                  <li>Business partners with your consent</li>
                </ul>
                <p className="mt-4">
                  We do not sell your personal information to third parties.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">
                  5. Data Security
                </h2>
                <p>
                  We implement appropriate technical and organizational security
                  measures to protect your personal information. However, no
                  method of transmission over the Internet is 100% secure, and
                  we cannot guarantee absolute security.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">
                  6. Your Privacy Rights
                </h2>
                <p>Depending on your location, you may have the right to:</p>
                <ul className="list-disc list-inside mt-2 space-y-2">
                  <li>Access your personal information</li>
                  <li>Correct inaccurate information</li>
                  <li>Request deletion of your information</li>
                  <li>Opt-out of marketing communications</li>
                  <li>Data portability</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">
                  7. Cookies and Tracking
                </h2>
                <p>
                  We use cookies and similar tracking technologies to collect
                  and track information and to improve our website and
                  advertising services. You can instruct your browser to refuse
                  all cookies or to indicate when a cookie is being sent.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">
                  8. Changes to This Policy
                </h2>
                <p>
                  We may update this Privacy Policy from time to time. We will
                  notify you of any changes by posting the new Privacy Policy on
                  this page and updating the &quot;Last updated&quot; date.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-white mb-4">
                  9. Contact Us
                </h2>
                <p>
                  If you have questions about this Privacy Policy or our data
                  practices, please contact us at:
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

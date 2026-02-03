import Link from "next/link";
import { ArrowLeft, Zap, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/content";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0a0505] via-[#0d0606] to-[#0a0505] flex items-center justify-center relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-[#DC2626]/10 to-transparent rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gradient-to-tl from-[#F97316]/10 to-transparent rounded-full blur-[100px]" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-10" />

      <div className="relative text-center px-4">
        {/* Logo */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 mb-12 hover:opacity-80 transition-opacity"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#DC2626] to-[#F97316] flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-white">
            {siteConfig.name}
          </span>
        </Link>

        {/* 404 */}
        <h1 className="text-8xl md:text-9xl font-black gradient-text-animated mb-6">
          404
        </h1>

        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
          Page Not Found
        </h2>

        <p className="text-white/60 max-w-md mx-auto mb-10 text-lg">
          Oops! The page you&apos;re looking for doesn&apos;t exist or has been
          moved. Let&apos;s get you back on track.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            className="h-12 px-8 bg-gradient-to-r from-[#DC2626] to-[#F97316] hover:from-[#F97316] hover:to-[#FBBF24] text-white border-0 shadow-lg shadow-[#DC2626]/25"
            asChild
          >
            <Link href="/">
              <Home className="mr-2 w-4 h-4" />
              Back to Home
            </Link>
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="h-12 px-8 bg-white/5 border-white/20 text-white hover:bg-white/10"
            asChild
          >
            <Link href="/#contact">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Contact Us
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}

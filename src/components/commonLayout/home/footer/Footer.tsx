// components/Footer.tsx
import type { FC } from "react";
import Link from "next/link";
import logo from "../../../../../public/newasset/auth/logo.png";
import Image from "next/image";

const Footer: FC = () => {
  return (
    <footer className="bg-[#E9EFFD] text-secondary-foreground">
      {/* Main content area */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-10 md:gap-8">
          {/* Logo + tagline column (wider visual weight) */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              {/* Replace with your real logo when available */}
              <div className="w-11 h-11 flex items-center justify-center flex-shrink-0">
                <Image
                  src={logo}
                  alt="Ecom_Wizzed Logo"
                  width={180}
                  height={48}
                  priority
                  className="h-auto w-auto max-h-[48px]"
                />
              </div>
              <span className="text-2xl md:text-3xl font-bold text-secondary-foreground tracking-tight">
                Hockey Recruiting
              </span>
            </div>

            <p className="text-sub-text1/60 leading-relaxed text-base max-w-md">
              Helping families navigate youth hockey with clarity, credibility,
              and confidence.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h3 className="text-secondary-foreground font-semibold text-base uppercase tracking-wide mb-5">
              Platform
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/for-coaches"
                  className="hover:text-blue-400 transition-colors"
                >
                  For Coaches
                </Link>
              </li>
              <li>
                <Link
                  href="/for-parents"
                  className="hover:text-blue-400 transition-colors"
                >
                  For Parents
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="hover:text-blue-400 transition-colors"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/features"
                  className="hover:text-blue-400 transition-colors"
                >
                  Features
                </Link>
              </li>
              <li></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-secondary-foreground font-semibold text-base uppercase tracking-wide mb-5">
              Resources
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/help-center"
                  className="hover:text-blue-400 transition-colors"
                >
                  Help Center
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-blue-400 transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/events"
                  className="hover:text-blue-400 transition-colors"
                >
                  Events
                </Link>
              </li>
              <li>
                <Link
                  href="/community"
                  className="hover:text-blue-400 transition-colors"
                >
                  Community
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-secondary-foreground font-semibold text-base uppercase tracking-wide mb-5">
              Company
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/about-us"
                  className="hover:text-blue-400 transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="hover:text-blue-400 transition-colors"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  href="/press"
                  className="hover:text-blue-400 transition-colors"
                >
                  Press
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-blue-400 transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-secondary-foreground font-semibold text-base uppercase tracking-wide mb-5">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:info@cybermark.com"
                  className="hover:text-blue-400 transition-colors"
                >
                  info@cybermark.com
                </a>
              </li>
              <li>
                <a
                  href="mailto:sales@cybermark.com"
                  className="hover:text-blue-400 transition-colors"
                >
                  sales@cybermark.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom blue bar */}
      <div className="bg-button-clr1 text-white py-5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <div>Copyright © 2026 Hockey Recruiting. All rights reserved.</div>
          <div className="mt-3 md:mt-0 flex gap-6">
            <Link href="/privacy-policy" className="hover:underline">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:underline">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

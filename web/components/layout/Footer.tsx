"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { useCategories } from "@/hooks/useCategories";
import { KERALA_DISTRICTS } from "@/lib/landing-data";

export function Footer() {
  const { data: apiCategories = [] } = useCategories();
  const categories = apiCategories.slice(0, 6);

  return (
    <footer className="w-full bg-[#1c1917] text-stone-100 border-t border-white/10 mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-11 sm:py-12">
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="font-serif text-[26px] font-bold tracking-tight text-white inline-flex items-baseline select-none hover:opacity-90 transition-opacity"
              aria-label="Venuo Home"
            >
              Venuo
              <span className="ml-0.5 w-1.5 h-1.5 rounded-full bg-coral-500 inline-block" />
            </Link>

            <p className="text-sm leading-relaxed text-[#d4c8be] max-w-xs">
              An event venue marketplace connecting guests with reviewed halls, banquet spaces, convention centers, and lawns across Kerala.
            </p>

            <div className="space-y-1.5 pt-1 text-xs text-[#c7bbb0]">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#fca8a4] shrink-0" aria-hidden="true" />
                <span>Serving venues across Kerala</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#fca8a4] shrink-0" aria-hidden="true" />
                <a
                  href="mailto:support@venuo.in"
                  className="hover:text-white transition-colors"
                >
                  support@venuo.in
                </a>
              </div>
            </div>
          </div>

          {/* Explore / Categories */}
          <div className="col-span-1 lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-[#d4c8be]">
              <li>
                <Link href="/venues" className="hover:text-white transition-colors">
                  All venues
                </Link>
              </li>
              <li>
                <Link href="/#categories" className="hover:text-white transition-colors">
                  Categories
                </Link>
              </li>
              {categories.map((cat) => (
                <li key={cat._id}>
                  <Link
                    href={`/venues?category=${encodeURIComponent(cat.name)}`}
                    className="hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Districts */}
          <div className="col-span-1 lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">
              Districts
            </h3>
            <ul className="space-y-2 text-sm text-[#d4c8be]">
              {KERALA_DISTRICTS.map((city) => (
                <li key={city}>
                  <Link
                    href={`/venues?city=${encodeURIComponent(city)}`}
                    className="hover:text-white transition-colors"
                  >
                    {city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hosting & Account */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">
              Hosting &amp; Account
            </h3>
            <ul className="space-y-2 text-sm text-[#d4c8be]">
              <li>
                <Link
                  href="/onboarding/application"
                  className="hover:text-white transition-colors inline-flex items-center gap-1"
                >
                  <span>List your venue</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-white transition-colors">
                  How booking works
                </Link>
              </li>
              <li>
                <Link href="/owner" className="hover:text-white transition-colors">
                  Host console
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-white transition-colors">
                  Saved venues
                </Link>
              </li>
              <li>
                <Link href="/notifications" className="hover:text-white transition-colors">
                  Notifications
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#c7bbb0]">
          <p>© {new Date().getFullYear()} Venuo. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/login" className="hover:text-white transition-colors">
              Log in
            </Link>
            <Link href="/register" className="hover:text-white transition-colors">
              Sign up
            </Link>
            <Link href="/#owners" className="hover:text-white transition-colors">
              For venue owners
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

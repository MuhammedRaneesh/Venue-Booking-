import type { Metadata } from "next";
import React from "react";
import { HeroSection } from "@/components/landing/HeroSection";
import { TrustIntroSection } from "@/components/landing/TrustIntroSection";
import { FeaturedVenuesSection } from "@/components/landing/FeaturedVenuesSection";
import { CategoryShowcase } from "@/components/landing/CategoryShowcase";
import { OccasionsSection } from "@/components/landing/OccasionsSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { ForOwnersSection } from "@/components/landing/ForOwnersSection";
import { FaqSection } from "@/components/landing/FaqSection";
import { ClosingCtaSection } from "@/components/landing/ClosingCtaSection";

export const metadata: Metadata = {
  title: "Venuo — Find a space worth celebrating",
  description:
    "Discover and request reviewed wedding halls, banquet rooms, convention centers, and open-air venues across Kerala directly from venue owners.",
  openGraph: {
    title: "Venuo — Find a space worth celebrating",
    description:
      "Browse event venues by city, category, date, and guest count across Kerala. Built for both guests and venue owners.",
    type: "website",
  },
};

export default function LandingPage() {
  return (
    <div className="w-full bg-background">
      <HeroSection />
      <TrustIntroSection />
      <FeaturedVenuesSection />
      <CategoryShowcase />
      <OccasionsSection />
      <HowItWorksSection />
      <ForOwnersSection />
      <FaqSection />
      <ClosingCtaSection />
    </div>
  );
}

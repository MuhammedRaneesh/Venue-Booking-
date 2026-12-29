import "../config/env.js";
import mongoose from "mongoose";
import { Category } from "../modules/categories/categories.schema.js";

/**
 * Idempotent seed script for Venuo's standard venue categories.
 * Run with: npx tsx src/scripts/seedCategories.ts
 *
 * Names match the enum in `src/modules/venue/venue.schema.ts`.
 * Replace any image URL via Admin Console -> Categories (uploads to Cloudinary).
 */
const DEFAULT_CATEGORIES = [
  {
    name: "Wedding Hall",
    slug: "wedding-hall",
    description:
      "Traditional and modern ceremony halls built for grand Kerala weddings and receptions.",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80",
    status: "active" as const,
  },
  {
    name: "Banquet Hall",
    slug: "banquet-hall",
    description:
      "Spacious dining halls ideal for seated dinners, engagements, and milestone feasts.",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=80",
    status: "active" as const,
  },
  {
    name: "Convention Center",
    slug: "convention-center",
    description:
      "High-capacity halls suited for multi-day gatherings, exhibitions, and large celebrations.",
    image:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=80",
    status: "active" as const,
  },
  {
    name: "Conference Hall",
    slug: "conference-hall",
    description:
      "Quiet, well-equipped rooms designed for offsites, workshops, and corporate events.",
    image:
      "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&w=1200&q=80",
    status: "active" as const,
  },
  {
    name: "Party Hall",
    slug: "party-hall",
    description:
      "Warm, intimate spaces for birthdays, anniversaries, and private family dinners.",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80",
    status: "active" as const,
  },
  {
    name: "Outdoor Venue",
    slug: "outdoor-venue",
    description:
      "Open-air lawns and sunset terraces overlooking gardens, hills, and backwaters.",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
    status: "active" as const,
  },
  {
    name: "Resort",
    slug: "resort",
    description:
      "Destination resorts offering stay, dining, and celebration lawns in one property.",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
    status: "active" as const,
  },
  {
    name: "Auditorium",
    slug: "auditorium",
    description:
      "Tiered seating halls equipped with stage lighting and acoustics for performances and talks.",
    image:
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80",
    status: "active" as const,
  },
];

async function seedCategories() {
  const mongoUrl = process.env.MONGO_URL;
  if (!mongoUrl) {
    throw new Error("MONGO_URL is not set in environment.");
  }

  await mongoose.connect(mongoUrl);
  console.log("Connected to MongoDB");

  let created = 0;
  let skipped = 0;

  for (const cat of DEFAULT_CATEGORIES) {
    const existing = await Category.findOne({ slug: cat.slug });
    if (existing) {
      skipped += 1;
      continue;
    }
    await Category.create(cat);
    created += 1;
  }

  console.log(`Category seed complete: ${created} created, ${skipped} already existed.`);
  await mongoose.disconnect();
}

seedCategories().catch((err) => {
  console.error("Failed to seed categories:", err);
  process.exit(1);
});

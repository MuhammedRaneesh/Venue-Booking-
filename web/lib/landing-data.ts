/**
 * Static editorial assets & copy for the Venuo landing page.
 * Note: Categories and Featured Venues are loaded exclusively from the backend database
 * (`GET /api/categories` and `GET /api/venues`) — no dummy category or venue records live here.
 *
 * Replace any image path below with your own file in /public/images/ or a Cloudinary URL.
 */
export const LANDING_IMAGES = {
  hero: "/images/kerala-grand-venue.jpg",
  owners: "/images/venues/venue-2.jpg",
  whyVenuo: "/images/Sunset Candlelit Courtyard Terrace.png",
  occasions: {
    weddings: "/images/kerala-grand-venue.jpg",
    birthdays: "/images/venues/venue-3.jpg",
    engagements: "/images/venues/venue-2.jpg",
    corporate: "/images/filip-rankovic-grobgaard-dB-ZSHalLPo-unsplash.jpg",
    parties: "/images/Sunset Dining Terrace Overlooking the Bay.png",
    conferences: "/images/venues/venue-1.jpg",
  },
} as const;

export const OCCASION_ITEMS = [
  {
    id: "weddings",
    title: "Weddings",
    description: "Ceremony halls and reception spaces built for full-day celebrations.",
    category: "Wedding Hall",
    image: LANDING_IMAGES.occasions.weddings,
  },
  {
    id: "engagements",
    title: "Engagements",
    description: "Elegant banquet settings for family announcements and dinners.",
    category: "Banquet Hall",
    image: LANDING_IMAGES.occasions.engagements,
  },
  {
    id: "birthdays",
    title: "Birthdays",
    description: "Warm party halls suited for intimate dinners and milestone gatherings.",
    category: "Party Hall",
    image: LANDING_IMAGES.occasions.birthdays,
  },
  {
    id: "corporate",
    title: "Corporate events",
    description: "Focused spaces for workshops, team offsites, and annual meets.",
    category: "Conference Hall",
    image: LANDING_IMAGES.occasions.corporate,
  },
  {
    id: "parties",
    title: "Private parties",
    description: "Open-air lawns and sunset terraces for relaxed evening hosting.",
    category: "Outdoor Venue",
    image: LANDING_IMAGES.occasions.parties,
  },
  {
    id: "conferences",
    title: "Conferences",
    description: "High-capacity convention halls ready for large audiences and talks.",
    category: "Convention Center",
    image: LANDING_IMAGES.occasions.conferences,
  },
] as const;

export const BOOKING_STEPS = [
  {
    step: 1,
    title: "Discover venues",
    description:
      "Browse spaces across Kerala by city, category, guest count, and event date.",
  },
  {
    step: 2,
    title: "Compare suitable spaces",
    description:
      "Review photos, seating capacity, amenities, and hourly or full-day pricing.",
  },
  {
    step: 3,
    title: "Choose a date and share details",
    description:
      "Add your event type, expected guest count, and any special setup requests.",
  },
  {
    step: 4,
    title: "Send your booking request",
    description:
      "Submit directly to the venue owner and complete payment once approved.",
  },
] as const;

export const WHY_VENUO_POINTS = [
  {
    title: "Clear comparison before you enquire",
    description:
      "Capacity, location, amenities, and both hourly and full-day pricing sit in one consistent layout.",
  },
  {
    title: "Admin-reviewed venue listings",
    description:
      "Owner applications and submitted venues go through review before appearing publicly on the marketplace.",
  },
  {
    title: "Built for both guests and hosts",
    description:
      "Guests track booking status and notifications in one place while owners manage approvals and earnings from their console.",
  },
  {
    title: "Flexible booking formats",
    description:
      "Book venues for full-day celebrations or shorter hourly sessions depending on what the event requires.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    id: "find-venue",
    question: "How do I find a suitable venue?",
    answer:
      "Use the search bar to filter venues by city, date, guest count, and category. You can also browse directly by space type or occasion to compare matching listings.",
  },
  {
    id: "booking-flow",
    question: "What happens after I submit a booking request?",
    answer:
      "Your request is sent to the venue owner as pending. Once the owner reviews the event details and approves the date, you can proceed with payment to confirm your booking.",
  },
  {
    id: "payment",
    question: "How does payment work after my request is approved?",
    answer:
      "Only approved bookings can be paid. Full payment is completed securely online in INR via Razorpay and includes an 8% platform fee on top of the venue rate. Once payment is verified, your booking is confirmed and both you and the owner receive a confirmation notification.",
  },
  {
    id: "cancellation",
    question: "Can I cancel a booking after submitting or confirming it?",
    answer:
      "Guests can cancel a booking up to 5 days before the event date by providing a cancellation reason. Cancellations within 5 days of the event date are not permitted online, and the venue owner is notified when a booking is cancelled.",
  },
  // TODO: Refund eligibility, fee deductions, and processing timelines are not yet implemented in backend/src/modules/booking/booking.service.ts.
  {
    id: "refunds",
    question: "How do refunds work for cancelled bookings?",
    answer:
      "TODO: Refund policy not yet defined in the codebase. Confirm refund eligibility, whether the 8% platform fee is refundable, and Razorpay refund processing timelines before launch.",
  },
  {
    id: "hourly-fullday",
    question: "Can I book a venue for a few hours instead of a full day?",
    answer:
      "Yes. Depending on the venue's pricing and operating hours, bookings support both hourly and full-day options.",
  },
  {
    id: "list-venue",
    question: "How can I list my venue on Venuo?",
    answer:
      "Create an account and submit your host onboarding application. After admin approval, you gain access to the Host Console to add venues, upload photos, and set pricing.",
  },
  {
    id: "manage-enquiries",
    question: "How do venue owners manage booking requests?",
    answer:
      "Owners receive notifications for new requests and can review guest count, event type, and requested dates inside the Host Console before approving or rejecting each enquiry.",
  },
] as const;

export const KERALA_DISTRICTS = [
  "Kochi",
  "Kozhikode",
  "Thiruvananthapuram",
  "Thrissur",
  "Alappuzha",
] as const;

export interface KeralaLocationOption {
  value: string;
  label: string;
  district: string;
  popular?: boolean;
  aliases?: readonly string[];
}

export const KERALA_LOCATIONS: readonly KeralaLocationOption[] = [
  {
    value: "Kochi",
    label: "Kochi",
    district: "Ernakulam",
    popular: true,
    aliases: ["cochin", "ekm", "edappally", "kakkanad", "fort kochi"],
  },
  {
    value: "Kozhikode",
    label: "Kozhikode",
    district: "Kozhikode",
    popular: true,
    aliases: ["calicut", "clt", "beypore", "ramanattukara"],
  },
  {
    value: "Thiruvananthapuram",
    label: "Thiruvananthapuram",
    district: "Thiruvananthapuram",
    popular: true,
    aliases: ["trivandrum", "tvm", "kovalam", "kazhakkoottam"],
  },
  {
    value: "Thrissur",
    label: "Thrissur",
    district: "Thrissur",
    popular: true,
    aliases: ["trichur", "guruvayur", "chalakudy"],
  },
  {
    value: "Alappuzha",
    label: "Alappuzha",
    district: "Alappuzha",
    popular: true,
    aliases: ["alleppey", "cherthala", "mavelikkara"],
  },
  {
    value: "Kottayam",
    label: "Kottayam",
    district: "Kottayam",
    popular: true,
    aliases: ["kumarakom", "changanassery", "pala"],
  },
  {
    value: "Kollam",
    label: "Kollam",
    district: "Kollam",
    aliases: ["quilon", "karunagappally", "varkala"],
  },
  {
    value: "Malappuram",
    label: "Malappuram",
    district: "Malappuram",
    aliases: ["manjeri", "perinthalmanna", "tirur", "kottakkal"],
  },
  {
    value: "Palakkad",
    label: "Palakkad",
    district: "Palakkad",
    aliases: ["palghat", "ottapalam", "shoranur"],
  },
  {
    value: "Kannur",
    label: "Kannur",
    district: "Kannur",
    aliases: ["cannanore", "thalassery", "payyanur"],
  },
  {
    value: "Kasaragod",
    label: "Kasaragod",
    district: "Kasaragod",
    aliases: ["kanhangad", "bekal"],
  },
  {
    value: "Wayanad",
    label: "Wayanad",
    district: "Wayanad",
    aliases: ["kalpetta", "sulthan bathery", "mananthavady", "vythiri"],
  },
  {
    value: "Idukki",
    label: "Idukki",
    district: "Idukki",
    aliases: ["munnar", "thodupuzha", "kattappana", "thekkady"],
  },
  {
    value: "Pathanamthitta",
    label: "Pathanamthitta",
    district: "Pathanamthitta",
    aliases: ["thiruvalla", "adoor", "kozhencherry"],
  },
] as const;

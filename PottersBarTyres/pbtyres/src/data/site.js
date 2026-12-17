/**
 * All the editable content for the site lives here.
 * To add a gallery photo: drop the file in /public/gallery (or upload it to
 * Cloudinary) and add an entry to the `gallery` list below.
 */
import { Disc, Activity, Wrench, Target, Cog, Sliders, RefreshCw } from "lucide-react";

export const business = {
  name: "Potters Bar Tyres",
  phone: "07961 564194",
  phoneHref: "tel:07961564194",
  landline: "0203 161 9863",
  landlineHref: "tel:02031619863",
  whatsapp: "https://wa.me/447961564194",
  instagram: "https://www.instagram.com/pb.tyres/",
  instagramHandle: "@pb.tyres",
  addressLine1: "Unit 6 Summit Rd",
  addressLine2: "Potters Bar EN6 3QW",
  directions:
    "https://www.google.com/maps/dir//Potters+Bar+Tyres+Unit+6+Summit+Rd+Potters+Bar+EN6+3QW",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2472.5784141669455!2d-0.19973779999999997!3d51.7041596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48763dda48c202a3%3A0x374e6681c59e3a11!2sPotters%20Bar%20Tyres!5e0!3m2!1sen!2suk!4v1764457434386!5m2!1sen!2suk",
  rating: "4.9",
  reviewCount: "250+",
  logo: "https://res.cloudinary.com/dh4m8u7in/image/upload/v1764446489/Logo_dlvzsv.jpg",
};

// Day number: 0 = Sunday ... 6 = Saturday. null = closed.
export const openingHours = {
  0: null,
  1: ["08:00", "18:00"],
  2: ["08:00", "18:00"],
  3: ["08:00", "18:00"],
  4: ["08:00", "18:00"],
  5: ["08:00", "18:00"],
  6: ["08:00", "16:00"],
};

export const hoursTable = [
  { label: "Mon – Fri", days: [1, 2, 3, 4, 5], time: "08:00 – 18:00" },
  { label: "Saturday", days: [6], time: "08:00 – 16:00" },
  { label: "Sunday", days: [0], time: "Closed" },
];

export const navLinks = [
  { name: "Services", href: "#services" },
  { name: "Gallery", href: "#gallery" },
  { name: "About", href: "#about" },
  { name: "Reviews", href: "#reviews" },
  { name: "Contact", href: "#contact" },
];

export const heroSlides = [
  {
    src: "/gallery/aston-dbs.jpg",
    label: "Aston Martin DBS Superleggera",
  },
  {
    src: "https://res.cloudinary.com/dh4m8u7in/image/upload/v1764441661/Background1_azmj95.png",
    label: "Workshop · Bay 01",
  },
  {
    src: "https://res.cloudinary.com/dh4m8u7in/image/upload/v1765668519/ROLLSSSS_rthxtb.jpg",
    label: "Rolls-Royce Dawn",
  },
  {
    src: "https://res.cloudinary.com/dh4m8u7in/image/upload/v1765667494/HDCAR123jpg_ajaq3y.jpg",
    label: "Classic in the bay",
  },
  {
    src: "https://res.cloudinary.com/dh4m8u7in/image/upload/v1764452107/RAck_ontqm6.jpg",
    label: "Tyres in stock",
  },
];

export const services = [
  {
    title: "New & Part Worn Tyres",
    desc: "Premium brands and high-quality budget options matched to your vehicle.",
    icon: Disc,
  },
  {
    title: "Precision Balancing",
    desc: "Modern balancing equipment for a smooth, vibration-free drive.",
    icon: Activity,
  },
  {
    title: "Puncture Repairs",
    desc: "Fast, safety-compliant repairs to get you back on the road.",
    icon: Wrench,
  },
  {
    title: "HUNTER Tracking",
    desc: "Laser-accurate wheel alignment using HUNTER technology for perfect handling.",
    icon: Target,
  },
  {
    title: "Alloy Wheels",
    desc: "A wide selection of alloys to sharpen your car's style and stance.",
    icon: Cog,
  },
  {
    title: "Spacers",
    desc: "Expert fitting of wheel spacers for the right stance and clearance.",
    icon: Sliders,
  },
  {
    title: "Wheel Refurbishment",
    desc: "Damaged alloys repaired and refinished to like-new condition.",
    icon: RefreshCw,
  },
];

export const reviews = [
  {
    quote:
      "Very professional, highly recommend. Identified faulty valve and replaced it very quickly. Excellent value.",
    name: "Julian C.",
  },
  {
    quote:
      "Went in for a tear in my tyre, he noticed a bulge in another so got both replaced. Good value, much cheaper than others.",
    name: "Lorna H.",
  },
  {
    quote:
      "Legendary service. Very quick, shop was very clean for a tyre garage and the prices were dirt cheap for the quality.",
    name: "Adam K.",
  },
];

/**
 * Gallery photos. `src` is the full-size image, `w`/`h` its shape
 * (only the ratio matters). Newest first.
 */
export const gallery = [
  {
    src: "/gallery/aston-dbs.jpg",
    thumb: "/gallery/aston-dbs-640.jpg",
    w: 1320,
    h: 1723,
    title: "Aston Martin DBS Superleggera",
    tag: "In the bay",
  },
  {
    src: "https://res.cloudinary.com/dh4m8u7in/image/upload/v1765668519/ROLLSSSS_rthxtb.jpg",
    w: 4,
    h: 3,
    title: "Rolls-Royce Dawn",
    tag: "Ready to roll",
  },
  {
    src: "https://res.cloudinary.com/dh4m8u7in/image/upload/v1764452107/RAck_ontqm6.jpg",
    w: 9,
    h: 16,
    title: "Fully stocked tyre wall",
    tag: "Stock",
  },
  {
    src: "https://res.cloudinary.com/dh4m8u7in/image/upload/v1765667494/HDCAR123jpg_ajaq3y.jpg",
    w: 5,
    h: 3,
    title: "Classic in for new rubber",
    tag: "Classics",
  },
  {
    src: "https://res.cloudinary.com/dh4m8u7in/image/upload/v1764441661/Background1_azmj95.png",
    w: 15,
    h: 8,
    title: "The workshop, Summit Rd",
    tag: "Workshop",
  },
  {
    src: "https://res.cloudinary.com/dh4m8u7in/image/upload/v1764452048/bently_h83stt.png",
    w: 3,
    h: 4,
    title: "Rolls-Royce Ghost",
    tag: "In the bay",
  },
];

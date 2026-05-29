// All copy + content lives here so it's easy to swap real details in later.
// Everything below is placeholder content for a fashion stylist portfolio.

export const site = {
  name: "Poorni",
  role: "Fashion Stylist",
  location: "Mumbai · Worldwide",
  available: true,
  tagline:
    "I dress stories. Editorial, campaign and celebrity styling that turns clothing into character.",
  intro:
    "Stylist and creative director building bold, intentional wardrobes for editorial shoots, brand campaigns and the people in front of the camera.",
  email: "hello@poorni.studio",
  socials: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "Behance", href: "https://behance.net/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
  ],
};

export const stats = [
  { value: "8+", label: "Years styling" },
  { value: "120", label: "Shoots delivered" },
  { value: "14", label: "Magazine covers" },
  { value: "40+", label: "Brands dressed" },
];

export const services = [
  {
    title: "Editorial Styling",
    desc: "Concept-led wardrobes for magazines and zines — from mood to final rail.",
  },
  {
    title: "Campaign & Advertising",
    desc: "Cohesive looks for brand campaigns, lookbooks and product launches.",
  },
  {
    title: "Celebrity & Personal",
    desc: "Red-carpet moments, press tours and everyday signature wardrobes.",
  },
  {
    title: "Creative Direction",
    desc: "Casting, set, hair and beauty aligned around one strong visual idea.",
  },
];

export type Project = {
  title: string;
  category: string;
  year: string;
  client: string;
  tags: string[];
  from: string;
  to: string;
};

// `from`/`to` drive the color-block "cover" until real photography is added.
export const projects: Project[] = [
  {
    title: "Neon Bloom",
    category: "Editorial",
    year: "2025",
    client: "VESTOIRE Magazine",
    tags: ["Cover", "Womenswear", "Set styling"],
    from: "#ff2e7e",
    to: "#2b27ff",
  },
  {
    title: "Concrete Romance",
    category: "Campaign",
    year: "2025",
    client: "ATELIER NORD",
    tags: ["SS25", "Lookbook"],
    from: "#14110c",
    to: "#ff2e7e",
  },
  {
    title: "After Hours",
    category: "Celebrity",
    year: "2024",
    client: "Press tour",
    tags: ["Red carpet", "Menswear"],
    from: "#ffce3a",
    to: "#ff2e7e",
  },
  {
    title: "Field Notes",
    category: "Editorial",
    year: "2024",
    client: "GRAIN Journal",
    tags: ["Outdoor", "Tailoring"],
    from: "#b8c6a6",
    to: "#14110c",
  },
  {
    title: "Chrome Dreams",
    category: "Campaign",
    year: "2024",
    client: "LUMA Eyewear",
    tags: ["Product", "E-commerce"],
    from: "#2b27ff",
    to: "#ffce3a",
  },
  {
    title: "Heirloom",
    category: "Editorial",
    year: "2023",
    client: "MAISON LETO",
    tags: ["Couture", "Studio"],
    from: "#ff2e7e",
    to: "#ffce3a",
  },
];

export const clients = [
  "VESTOIRE",
  "ATELIER NORD",
  "LUMA",
  "MAISON LETO",
  "GRAIN",
  "STUDIO RAW",
  "NOIR & CO",
  "HELIO",
];

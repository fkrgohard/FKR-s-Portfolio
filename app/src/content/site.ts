export const profile = {
  handle: "FKRGOHARD",
  name: "Dza al Fikar Abdualazizu",
  role: "Fashion product designer and 3D visualiser",
  city: "Lagos, Nigeria",
  email: "fkrgohard@gmail.com",
  instagram: "https://www.instagram.com/fkrgohard/",
  behance: "https://www.behance.net/fikaraziz2e7d1",
  linkedin: "https://www.linkedin.com/in/dzaalfikarabdualazizu/",
  closet: "https://connect.clo-set.com/portfolio/322305/collection/collections",
};

export const clients = [
  "Syari Apparels",
  "Boys on Vibe",
  "WearKpako",
  "Hundr3d",
  "Moecharlie",
  "Etins Records",
  "Fodwalker",
  "Creex",
];

export type Project = {
  title: string;
  kicker: string;
  year: stsaring;
  image: string;
  alt: string;
  href: string;
  span?: "wide" | "narrow";
};

export const projects: Project[] = [
  {
    title: "Aegis Jacket",
    kicker: "Digital garment, CLO3D",
    year: "2026",
    image: "/work/aegis-scarlet.webp",
    alt: "Aegis bomber jacket rendered in scarlet vinyl, hanging from a chain against a black studio void, with an embossed cross on the chest",
    href: "https://www.instagram.com/p/DTBXdz-AuQI/",
    span: "wide",
  },
  {
    title: "Ophanim",
    kicker: "Footwear concept, 3D",
    year: "2025",
    image: "/work/ophanim-three-quarter.webp",
    alt: "Futuristic laceless slip-on shoe in gunmetal, resting on a reflective pedestal in a grey studio",
    href: "https://www.instagram.com/p/DKAqs1doEM3/",
    span: "narrow",
  },
  {
    title: "XPLORE",
    kicker: "Look development, FKRSTUDIOS",
    year: "2025",
    image: "/work/xplore-look.webp",
    alt: "Full body digital avatar in an oversized graphic tee, denim shorts with a leather chaps harness, earflap cap and sunglasses, on a light backdrop",
    href: "https://www.instagram.com/p/DPemwVygnj0/",
  },
  {
    title: "WANT IT ALL",
    kicker: "Campaign visual",
    year: "2025",
    image: "/work/want-it-all.webp",
    alt: "Dark campaign render of a figure on a lit circular podium wearing a graphic tee over long sleeves",
    href: "https://www.instagram.com/p/DIt5hXcIpQk/",
  },
  {
    title: "SS25 teaser",
    kicker: "CGI film, Moecharlie",
    year: "2025",
    image: "/work/moecharlie-ss25.webp",
    alt: "Lunar landscape render with a figure in a tan hoodie and visor standing beside an angular vehicle",
    href: "https://www.instagram.com/p/DI9LwbJo046/",
  },
  {
    title: "Tracksuit, 24 into 25",
    kicker: "Collection design, Boys on Vibe",
    year: "2025",
    image: "/work/bov-tracksuit-render.webp",
    alt: "Digital render of a black tracksuit with red piping and BOV branding on a black backdrop",
    href: "https://www.instagram.com/p/DQCvNamgoOc/",
    span: "narrow",
  },
  {
    title: "Syari Apparels",
    kicker: "Product visual",
    year: "2024",
    image: "/work/syari-visual.webp",
    alt: "Folded maroon traditional tunic with gold embroidery resting on the bonnet of a Rolls-Royce beside a matte black G-Wagon",
    href: "https://www.instagram.com/p/C9-4MMzC9HQ/",
    span: "wide",
  },
  {
    title: "Yoda Supremos",
    kicker: "Footwear study",
    year: "2025",
    image: "/work/boot-sculpt.webp",
    alt: "Sculptural high-top boot in matte charcoal with a wavy platform sole, lit against a dark glossy floor",
    href: "https://www.instagram.com/p/DWpMcJ4AtkQ/",
  },
  {
    title: "Roots and Butterflies",
    kicker: "Campaign art, WearKpako",
    year: "2025",
    image: "/work/kpako-butterflies.webp",
    alt: "Night scene with three figures floating upward around a tree while glowing butterflies rest on their faces",
    href: "https://www.instagram.com/p/CmHkjNTquv8/",
  },
  {
    title: "TOWD",
    kicker: "Album art and 3D, Yarden",
    year: "2024",
    image: "/work/towd-cover.webp",
    alt: "Album cover for Yarden's TOWD with a portrait of the artist, an ankh symbol and a cutout revealing a falling figure among floating objects",
    href: "https://www.instagram.com/p/C7tl6NOIjd3/",
  },
];

export type Colourway = {
  name: string;
  hex: string;
  note: string;
};

export const colourways: Colourway[] = [
  { name: "Scarlet", hex: "#b8262f", note: "Showpiece" },
  { name: "Obsidian", hex: "#191b20", note: "Core" },
  { name: "Storm", hex: "#6d7b90", note: "Weather" },
  { name: "Umber", hex: "#7c5a35", note: "Earth" },
];

export const capabilities = [
  {
    index: "01",
    title: "Digital garments, cut for production",
    body: "Sketch, pattern and panel logic in CLO3D. Silhoutte, style, colourways, and all technicalities solved before a single sample is made.",
    image: "/work/aegis-scarlet.webp",
    alt: "Scarlet bomber jacket on a chain, rendered in a black studio",
    size: "wide" as const,
  },
  {
    index: "02",
    title: "Visuals that sell, from concept to campaign",
    body: "Blender scenes, lighting and animation for campaign visuals, teasers and product pages. Built to hold a feed post and a full screen.",
    image: "/work/sweatsuit.webp",
    alt: "Dark campaign render of a figure on a lit podium",
    size: "tall" as const,
  },
];

export const deliverables = [
  {
    n: "01",
    title: "Brand systems",
    body: "Mark, type and a collection language that still reads on a care label, a lookbook and a drop page. At Boys on Vibe that meant the logo, the identity and a 13-piece collection taken from concept to final visuals.",
  },
  {
    n: "02",
    title: "Storefronts",
    body: "Product pages, size and colourway selectors, lookbook to cart. Fashion commerce where the visuals do the selling and the page still loads on a phone in traffic.",
  },
  {
    n: "03",
    title: "Assets that sell twice",
    body: "Digital garments that go out as campaign visuals and stay useful as sellable 3D files, so one build covers the shoot and the product listing.",
  },
];

export const roles = [
  {
    company: "Syari Bespoke Apparels",
    place: "Abuja",
    years: "2023-2025",
    detail: "3D fashion and concept visualisation for marketing and production",
  },
  {
    company: "Hundr3d",
    place: "Berlin",
    years: "2024-2025",
    detail: "Designer, sketch to finished product with 2D graphics and 3D prototyping",
  },
  {
    company: "Boys on Vibe",
    place: "Lagos",
    years: "2023-2025",
    detail: "Lead designer, logo, identity and a 13-piece collection",
  },
  {
    company: "WearKpako",
    place: "Lagos",
    years: "2022-2025",
    detail: "Apparel and accessories design with 3D models and product renders",
  },
  {
    company: "Fodwalker",
    place: "Lagos",
    years: "2020-2025",
    detail: "Product design, 3D visualisation and animation from the startup's first year",
  },
  {
    company: "Etins Records",
    place: "Lagos",
    years: "2023",
    detail: "3D model and animation for Yarden's debut EP, TOWD",
  },
];

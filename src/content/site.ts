/**
 * All site copy and data lives here.
 * Artwork titles, captions, sizes and years come from Angela's own Instagram captions (@angelaart61).
 *
 * CONTACT: add an email and/or WhatsApp number below. Until then, enquiries are
 * copied to the clipboard and Instagram DMs open instead.
 */

export const site = {
  name: "Angela Omoalukhe",
  fullName: "Omozuapo Angela Omoalukhe",
  first: "Angela",
  last: "Omoalukhe",
  brand: "Angela’s Art",
  role: "Figurative impressionist painter",
  place: "Nigeria",
  url: "https://angelaarts.vercel.app",
  motto: "Stillness, drawn in moving lines.",
  /** e.g. "hello@example.com" — leave empty to hide */
  email: "",
  /** international format, digits only, e.g. "2348012345678" — leave empty to hide */
  whatsapp: "",
  instagram: { handle: "angelaart61", href: "https://www.instagram.com/angelaart61/", dm: "https://ig.me/m/angelaart61" },
  credit: { name: "oj.dzn", href: "https://ojdzn.vercel.app/?ref=angelaarts" },
};

export type Work = {
  slug: string;
  title: string;
  kicker: string;
  tag: string;
  text: string;
  medium: string;
  size: string;
  year: string;
  image: string;
  w: number;
  h: number;
  film?: string;
  /** the "room" this canvas hangs in: wall, text and accent colours */
  room: { bg: string; fg: string; accent: string; muted: string };
};

export const works: Work[] = [
  {
    slug: "at-ease-with-fire",
    title: "At Ease with Fire",
    kicker: "A spirit no longer afraid of the flames",
    tag: "Large work",
    text: "The quiet strength that comes from embracing life’s trials. The flowing lines carry energy, resilience and transformation, while the figure’s calm presence reflects a spirit that has learned to live and grow through the fire.",
    medium: "Acrylic on canvas",
    size: "48 × 48 in",
    year: "2026",
    image: "/works/at-ease-with-fire.jpg",
    w: 1440,
    h: 1443,
    room: { bg: "#13302B", fg: "#F4EFE7", accent: "#F6B940", muted: "rgba(244,239,231,.68)" },
  },
  {
    slug: "gathered-strands",
    title: "Gathered Strands",
    kicker: "The quiet beauty of connection",
    tag: "Large work",
    text: "Layered lines, texture and movement, each mark built to reflect the ways experiences, memories and emotions intertwine. A visual rhythm that speaks to both individuality and unity, and asks you to pause and look closely.",
    medium: "Acrylic on canvas",
    size: "42 × 30 in",
    year: "2026",
    image: "/works/gathered-strands.jpg",
    w: 1440,
    h: 1920,
    room: { bg: "#232F38", fg: "#EEF2F0", accent: "#8FD9C8", muted: "rgba(238,242,240,.66)" },
  },
  {
    slug: "blue-becoming",
    title: "Blue Becoming",
    kicker: "Identity is never fixed",
    tag: "Portrait",
    text: "The continuous journey of becoming: growing through emotion, uncertainty and change. Identity shaped by experience, memory and self-reflection, and an embrace of vulnerability, resilience and the beauty of evolving into oneself.",
    medium: "Acrylic on canvas",
    size: "24 × 24 in",
    year: "2026",
    image: "/works/blue-becoming.jpg",
    w: 1440,
    h: 1421,
    room: { bg: "#EBBDB6", fg: "#191C4A", accent: "#3F4FE0", muted: "rgba(25,28,74,.72)" },
  },
  {
    slug: "silent-resonance",
    title: "Silent Resonance",
    kicker: "Strength that does not need to be loud",
    tag: "Portrait",
    text: "The quiet strength that can exist within moments of uncertainty: the inner voice that encourages us to remain hopeful when circumstances are difficult. A reminder that hope can persist quietly within us and become a source of courage.",
    medium: "Acrylic on canvas",
    size: "59 × 44 cm",
    year: "2026",
    image: "/works/silent-resonance.jpg",
    w: 1472,
    h: 1968,
    room: { bg: "#E6E0D7", fg: "#2A171C", accent: "#C33A2C", muted: "rgba(42,23,28,.7)" },
  },
  {
    slug: "the-body-remembers",
    title: "The Body Remembers",
    kicker: "Unseen histories beneath the surface",
    tag: "Figure",
    text: "The silent ways memory, experience and emotion continue to live within us. A meditation on becoming, on resilience, and on the histories we carry beneath the skin.",
    medium: "Acrylic on canvas",
    size: "24 × 36 in",
    year: "2026",
    image: "/works/the-body-remembers.jpg",
    w: 1440,
    h: 1920,
    room: { bg: "#1A6690", fg: "#F7F3EA", accent: "#FFD15C", muted: "rgba(247,243,234,.75)" },
  },
  {
    slug: "in-repose",
    title: "In Repose",
    kicker: "Stillness, moving",
    tag: "Swirl lines",
    text: "The relationship between stillness and movement through the expressive possibilities of swirl lines. Flowing lines turn the figure into rhythm and continuity; repose becomes not just physical rest but a study of what line can do in contemporary figurative painting.",
    medium: "Acrylic on canvas",
    size: "24 × 24 in",
    year: "2026",
    image: "/works/in-repose.jpg",
    w: 720,
    h: 684,
    film: "/film/in-repose.mp4",
    room: { bg: "#232329", fg: "#F1EEF6", accent: "#B9A8FF", muted: "rgba(241,238,246,.66)" },
  },
  {
    slug: "the-rise-within",
    title: "The Rise Within",
    kicker: "Inner awakening",
    tag: "Portrait",
    text: "The journey of inner awakening and self-discovery. Expressive colour, layered forms and fragmented lines trace the struggles that come before growth; the figure emerges from a web of thought and experience, carrying the quiet strength that rises from within.",
    medium: "Acrylic on canvas",
    size: "On request",
    year: "—",
    image: "/works/the-rise-within.jpg",
    w: 720,
    h: 946,
    film: "/film/rise-within.mp4",
    room: { bg: "#3D3858", fg: "#F5F1FA", accent: "#FF8F7A", muted: "rgba(245,241,250,.7)" },
  },
  {
    slug: "standing-figure",
    title: "Untitled (Standing Figure)",
    kicker: "Ember under the skin",
    tag: "Figure",
    text: "A young man stands square to the viewer, his body a lattice of plum, crimson and molten gold lines. The heat gathers at the chest, as if the light is coming from inside him rather than falling on him.",
    medium: "Acrylic on canvas",
    size: "On request",
    year: "—",
    image: "/works/standing-figure.jpg",
    w: 720,
    h: 1280,
    film: "/film/standing-figure.mp4",
    room: { bg: "#ECE2CB", fg: "#3A1024", accent: "#B8402A", muted: "rgba(58,16,36,.72)" },
  },
];

export const themes = ["Identity", "Stillness", "Vulnerability", "Becoming", "Resilience", "Memory", "Connection", "Heritage", "Swirl lines", "Healing"];

export const details = [
  { image: "/details/fire.jpg", title: "Fire, held in line", text: "Marigold over vermilion: heat drawn stroke by stroke in At Ease with Fire." },
  { image: "/details/blue.jpg", title: "Blue on blue", text: "Cobalt, ultramarine and sky layered into a face in Blue Becoming." },
  { image: "/details/face.jpg", title: "Lit from within", text: "Raised, ridged acrylic you can almost feel in Silent Resonance." },
  { image: "/details/back.jpg", title: "Muscle as rhythm", text: "Ochre and gold swirls mapping a back in The Body Remembers." },
];

export const steps = [
  { n: "01", title: "The ground", text: "A large canvas is flooded with one deep colour first, a field for the figure to emerge from.", image: "/studio/step-2.jpg" },
  { n: "02", title: "The gesture", text: "The pose is drawn in thin, pale lines: the weight of a hip, the angle of a wrist, the turn of a head.", image: "/studio/step-10.jpg" },
  { n: "03", title: "The swirl", text: "Then the slow part. The body is built from flowing, curving lines, colour over colour, until it holds rhythm.", image: "/studio/step-20.jpg" },
  { n: "04", title: "The glow", text: "Finished, signed by hand, and ready to hold a wall, a room and a conversation.", image: "/studio/step-30.jpg" },
];

export const features = [
  { year: "2026", title: "The Cultured App", note: "Artist Spotlight · Featured artist" },
  { year: "2023", title: "Art Arising ’23", note: "Exhibition" },
];

export const faqs = [
  {
    q: "Are these paintings for sale?",
    a: "Enquire about any work you see here for its price and availability. Some pieces may already be with collectors; Angela will tell you what is available and what is similar.",
  },
  {
    q: "Can I commission a painting?",
    a: "Yes. Tell Angela who or what the painting is about, the feeling you want it to carry and where it will hang. You’ll hear back with ideas, sizes and a quote.",
  },
  {
    q: "What are “swirl lines”?",
    a: "They are Angela’s signature. Instead of blending skin and shadow, she builds the figure from flowing, curvilinear strokes, so the body reads as rhythm, energy and emotion as much as form.",
  },
  {
    q: "What does she paint with?",
    a: "Acrylic on canvas, often in thick, raised strokes that catch the light. Sizes range from intimate 24-inch squares to 48-inch statement works.",
  },
  {
    q: "Do you ship outside Nigeria?",
    a: "Shipping can be arranged. Add your city and country when you enquire and Angela will share options and costs.",
  },
];

export const nav = [
  { href: "#works", label: "Works" },
  { href: "#closer", label: "Up Close" },
  { href: "#studio", label: "Studio" },
  { href: "#artist", label: "The Artist" },
  { href: "#faq", label: "Questions" },
  { href: "#commission", label: "Commission" },
];

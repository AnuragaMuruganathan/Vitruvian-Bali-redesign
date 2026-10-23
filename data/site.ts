// Single source of truth for site content. Edit prices, classes, schedule and
// contact details here; every page reads from this file.

export type StudioId = "sanur" | "gatsu";

export const studios: Record<
  StudioId,
  { name: string; short: string; address: string; phone: string; phoneLabel: string; maps: string; instagram: string; handle: string }
> = {
  sanur: {
    name: "Sanur Studio",
    short: "Sanur",
    address: "Jl. Danau Tamblingan, Sanur, Denpasar Selatan, Bali 80228",
    phone: "62812905755",
    phoneLabel: "+62 812 905 755",
    maps: "https://g.co/kgs/BaUjwhK",
    instagram: "https://instagram.com/vitruvian.sanur",
    handle: "@vitruvian.sanur",
  },
  gatsu: {
    name: "Gatot Subroto Studio",
    short: "Gatot Subroto",
    address: "Jl. Gatot Subroto Tim. No.37, Kesiman Kertalangu, Denpasar Timur, Bali 80237",
    phone: "62811391877",
    phoneLabel: "+62 811 391 877",
    maps: "https://g.co/kgs/bFAkttH",
    instagram: "https://instagram.com/vitruvian.bali",
    handle: "@vitruvian.bali",
  },
};

/** Number used by the original "Enquire now" button on the STOTT training page. */
export const trainingPhone = "62812902922";

export const nav = [
  { label: "Classes", href: "/#classes" },
  { label: "Schedule", href: "/schedule" },
  { label: "Private", href: "/private-class" },
  { label: "Training", href: "/stott-pilates-training" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Events", href: "/event" },
  { label: "Contact", href: "#contact" },
] as const;

/** Group classes on the timetable. The home page grid and the schedule's class guide both read this list. */
export const classes = [
  { name: "Flow", line: "Mobility and flowing stretches to release stiffness and reset body and mind." },
  { name: "Burn", line: "Reformer Pilates with HIIT and cardio. Heart-pumping, sweat-dripping." },
  { name: "Strength", line: "Pilates meets light weights on the reformer for a stronger, leaner body." },
  { name: "Booty & Abs", line: "Legs, glutes and core, built and stabilised. Your new leg day." },
  { name: "All Level", line: "Reformer, long box, short box and props for mobility and strength." },
  { name: "Basic", line: "The classical repertoire. Build a strong foundation and body awareness." },
  { name: "Control & Mobility", line: "Precise, mindful movement for stability, coordination and range." },
  { name: "Upper Body Sculpt", line: "Arms, shoulders, back and core with light resistance." },
  { name: "Lower Body Sculpt", line: "Glutes, thighs and legs for strength, stability and definition." },
  { name: "Stretch Flow", line: "Gentle flowing stretches to release tension and move freely." },
] as const;

export const classPhotos = [
  "/media/studio/session-b.jpg",
  "/media/studio/session-c.jpg",
  "/media/studio/klook-ready.jpg",
  "/media/studio/session-a.jpg",
  "/media/studio/klook-wide.jpg",
  "/media/studio/side-stretch.jpg",
  "/media/studio/reformer-row.jpg",
  "/media/studio/training-1.jpg",
  "/media/studio/session-d.jpg",
  "/media/studio/hands-on.jpg",
];

export const groupClass = { price: "250K", duration: "60 min", size: "3–5 people" };

export const groupPackages = [
  { label: "1 class", price: "250K" },
  { label: "5 classes", price: "1.15M" },
  { label: "10 classes", price: "2.1M" },
  { label: "30 classes", price: "6M" },
];

export type TierId = "junior" | "senior" | "specialist";

export const tiers: {
  id: TierId;
  name: string;
  line: string;
  instructors: string[];
  private: { single: string; packs: [string, string][] };
  duet: { single: string; packs: [string, string][] };
}[] = [
  {
    id: "junior",
    name: "Junior Instructor",
    line: "STOTT PILATES® certified. Engaging, foundational sessions for every level.",
    instructors: ["Raysa Maria", "Ni Made Rizky Dwi", "Temy Tirtahadi Martha", "William Azarya Nababan"],
    private: { single: "600K", packs: [["5×", "2.6M"], ["10×", "4.5M"], ["30×", "12.25M"]] },
    duet: { single: "728K", packs: [["5×", "2.6M"], ["10×", "6M"]] },
  },
  {
    id: "senior",
    name: "Senior Instructor",
    line: "Years of teaching and advanced STOTT training, from fitness to rehabilitation.",
    instructors: ["Kristian Tiwow", "Marcella Tedja"],
    private: { single: "850K", packs: [["5×", "3.6M"], ["10×", "6.25M"], ["30×", "17M"]] },
    duet: { single: "970K", packs: [["5×", "4.6M"], ["10×", "8M"]] },
  },
  {
    id: "specialist",
    name: "Specialist",
    line: "Focused programs for athletes, scoliosis and specific conditions.",
    instructors: ["Nistriyani Triya"],
    private: { single: "950K", packs: [["5×", "4.5M"], ["10×", "8.5M"], ["30×", "23.25M"]] },
    duet: { single: "1.2M", packs: [["5×", "5.9M"], ["10×", "11.2M"]] },
  },
];

export const prenatal = {
  line: "Merrithew Pre & Postnatal trained, supporting you through pregnancy and recovery.",
  options: [
    { tier: "Senior", single: "475K", packs: [["5×", "2.25M"], ["10×", "3.8M"]] as [string, string][] },
    { tier: "Specialist", single: "650K", packs: [["5×", "3M"], ["10×", "5.05M"]] as [string, string][] },
  ],
  duration: "30 min",
};

export const team = [
  { name: "Kristian Tiwow", level: "Senior", photo: "/media/team/kristian.jpg", focus: "Injury & special populations · Scoliosis · Redcord" },
  { name: "Marcella Tedja", level: "Senior", photo: "/media/team/marcella.jpg", focus: "STOTT Level 1 & 2 · Athletic conditioning · Scolio-Pilates" },
  { name: "Nistriyani Triya", level: "Specialist", photo: "/media/team/nistriyani.jpg", focus: "Physiotherapist · Scoliosis (SEAS) · Pre-natal" },
  { name: "Raysa Maria", level: "Junior", photo: "/media/team/raysa.jpg", focus: "Functional anatomy · Scoliosis · Pre & post natal" },
];

export const courses = [
  { code: "IMP", name: "Intensive Mat-Plus", line: "The foundation: the full STOTT PILATES® mat repertoire and teaching method." },
  { code: "IR", name: "Intensive Reformer", line: "Master the reformer, from essential to advanced programming." },
  { code: "ICCB", name: "Cadillac, Chair & Barrels", line: "Complete your full certification on the remaining Merrithew® equipment." },
];

export const trainers = [
  {
    name: "Khingporn Promruang",
    photo: "/media/trainers/khingporn.jpg",
    based: "Jakarta, Indonesia",
    line: "STOTT PILATES® Instructor Trainer since 2008, teaching students from across Asia.",
    quals: ["Cadillac, Chair & Barrels", "Mat & Reformer", "Anatomy", "ZEN•GA®", "GYROTONIC® L2"],
  },
  {
    name: "Laurentia Kartika Kavriani",
    photo: "/media/trainers/laurentia.jpg",
    based: "Jakarta, Indonesia",
    line: "Instructor Trainer since 2014 and STOTT examiner, with a foundation in dance.",
    quals: ["Cadillac, Chair & Barrels", "Mat & Reformer Examiner", "Anatomy", "Total Barre®", "Scolio-Pilates"],
  },
];

export const events = [
  { title: "Beach Side Flow Pilates Vol. 2", venue: "Icon Bali", date: "14 Mar 2026", time: "17:30", price: "100K", poster: "/media/events/icon-bali-2.jpg" },
  { title: "Beach Side Flow Pilates", venue: "Icon Bali", date: "31 Jan 2026", time: "17:30", price: "100K" },
  { title: "Mother’s Day Pilates: Abs-olutely Fun", venue: "Living World", date: "22 Dec 2025", time: "09:00", price: "100K" },
  { title: "Sunrise Garden Pilates", venue: "Shotgun Social Bali", date: "20 Dec 2025", time: "07:00", price: "125K" },
  { title: "Sunrise Power Up Pilates", venue: "Icon Mall Bali", date: "Nov – Dec 2025", time: "06:30", price: "100K" },
];

export type Slot = [time: string, cls: string, instructor: string];
export const weekdays = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
export type Weekday = (typeof weekdays)[number];
export const weekdayLabel: Record<Weekday, string> = {
  mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday",
};

/** Weekly group-class timetable (from the studio's booking system, Oct 2026). */
export const schedule: Record<StudioId, Partial<Record<Weekday, Slot[]>>> = {
  sanur: {
    mon: [["07:00", "Basic", "William"], ["08:00", "Burn", "Dwi"], ["09:00", "Lower Body Sculpt", "William"], ["10:00", "Control & Mobility", "Temy"], ["11:00", "All Level", "Temy"], ["16:00", "Strength", "Dwi"], ["17:00", "Stretch Flow", "William"]],
    tue: [["07:00", "Stretch Flow", "Temy"], ["08:00", "Upper Body Sculpt", "Dwi"], ["09:00", "Burn", "William"], ["10:00", "Basic", "Temy"], ["11:00", "Strength", "Dwi"], ["16:00", "Control & Mobility", "Dwi"], ["17:00", "Lower Body Sculpt", "William"]],
    wed: [["07:00", "Lower Body Sculpt", "William"], ["08:00", "All Level", "William"], ["09:00", "Strength", "Temy"], ["10:00", "Upper Body Sculpt", "Temy"], ["11:00", "Stretch Flow", "Dwi"], ["16:00", "Burn", "Dwi"], ["17:00", "Control & Mobility", "Temy"]],
    thu: [["07:00", "Stretch Flow", "William"], ["08:00", "Basic", "Dwi"], ["09:00", "Control & Mobility", "William"], ["10:00", "All Level", "Dwi"], ["11:00", "Lower Body Sculpt", "Temy"], ["16:00", "Upper Body Sculpt", "Dwi"], ["17:00", "Strength", "Temy"]],
    fri: [["07:00", "All Level", "Temy"], ["08:00", "Control & Mobility", "Dwi"], ["09:00", "Upper Body Sculpt", "William"], ["10:00", "Burn", "Temy"], ["11:00", "Basic", "Dwi"], ["16:00", "All Level", "William"], ["17:00", "Upper Body Sculpt", "Temy"]],
    sat: [["07:00", "Control & Mobility", "William"], ["08:00", "Strength", "William"], ["09:00", "Stretch Flow", "Dwi"], ["10:00", "Lower Body Sculpt", "Temy"], ["11:00", "Upper Body Sculpt", "Temy"]],
  },
  gatsu: {
    mon: [["10:00", "Flow", "Raysa"]],
    tue: [["17:00", "Flow", "Kristian"]],
    wed: [["08:00", "All Level", "Raysa"], ["16:00", "Burn", "Raysa"]],
    thu: [["17:00", "Booty & Abs", "Kristian"]],
    fri: [["07:00", "Booty & Abs", "Raysa"], ["10:00", "Flow", "Raysa"], ["17:00", "Strength", "Raysa"]],
    sat: [["08:00", "All Level", "Marcella"]],
  },
};

export const contactEmail = "admin@vitruvianbali.com";

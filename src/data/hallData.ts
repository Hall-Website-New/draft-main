export const hallConfig = {
  shortName: "JCB Hall",
  fullName: "Acharya Jagadish Chandra Bose Hall of Residence",
  motto: "True knowledge is born of patient observation.",
  tagline: "Where Heritage Meets Curiosity & Brotherhood.",
  campusLocation: "Institute Campus • Main Quadrangle",
  email: "office.jcb@institute.ac.in",
  deskPhone: "+91 3222 281 400",
  magazineName: "The Crescograph",
};

export interface NoticeItem {
  id: string;
  title: string;
  date: string;
  category: "Urgent" | "General" | "Mess" | "Maintenance" | "Events";
  summary: string;
  pinned?: boolean;
}

export interface EventItem {
  id: string;
  title: string;
  category:
    | "Upcoming"
    | "Sports"
    | "Cultural"
    | "Workshops"
    | "Competitions"
    | "Festivals";
  date: string;
  time: string;
  venue: string;
  image: string;
  description: string;
  registrationOpen: boolean;
  result?: string;
}

export interface MagazinePiece {
  id: string;
  title: string;
  author: string;
  batch: string;
  type: "Article" | "Poem" | "Story" | "Artwork" | "Photograph";
  edition: string;
  excerpt: string;
  content: string;
  coverImage: string;
  readTime: string;
}

export interface OfficialMember {
  id: string;
  name: string;
  role: string;
  group: "Hall Official" | "Hall Council";
  email: string;
  phone: string;
  room?: string;
  image: string;
  bio: string;
}

export interface FormerCouncilTerm {
  year: string;
  hallPresident: string;
  generalSecretary: string;
  socialCulturalSec: string;
  sportsSec: string;
  techSec: string;
  maintenanceSec: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  category:
    | "GC Achievements"
    | "Open IIT"
    | "Competition Winners"
    | "Awards"
    | "Notable Alumni"
    | "Hall-Level";
  year: string;
  medal?: "Gold" | "Silver" | "Bronze" | "Special";
  recipients: string;
  description: string;
  image: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category:
    | "Illumination"
    | "GC Events"
    | "Social & Cultural"
    | "Memories"
    | "Randoms";
  year: string;
  photographer: string;
  image: string;
  aspect: "tall" | "wide" | "square";
}

export interface MaintenanceTicket {
  id: string;
  category: "Electrical" | "Plumbing" | "Carpentry" | "Network";
  room: string;
  description: string;
  status: "Pending" | "In Progress" | "Resolved";
  createdAt: string;
}

export const notices: NoticeItem[] = [
  {
    id: "n1",
    title: "Illumination & Rangoli Prep — Volunteer Call & Block Assignments",
    date: "Dec 14, 2026",
    category: "Urgent",
    summary:
      "All wing representatives are requested to assemble at the Main Quadrangle at 5:30 PM for diya grid layout and bamboo structure safety briefing.",
    pinned: true,
  },
  {
    id: "n2",
    title: "Winter Mess Special Dinner & Guest Coupon Window",
    date: "Dec 12, 2026",
    category: "Mess",
    summary:
      "Guest coupons for Saturday's Gala Winter Dinner can be booked via the Resident Services portal until Friday 6:00 PM.",
    pinned: true,
  },
  {
    id: "n3",
    title: "Scheduled Water Tank Cleaning — B & C Wings",
    date: "Dec 11, 2026",
    category: "Maintenance",
    summary:
      "Overhead tank maintenance will take place between 11:00 AM and 2:00 PM on Sunday. Please store water in advance.",
  },
  {
    id: "n4",
    title: "Submissions Open: 'Crescograph' Annual Hall Magazine 2026–27",
    date: "Dec 09, 2026",
    category: "Events",
    summary:
      "Residents and alumni are invited to submit essays, poetry, artwork, and photo-essays before January 10.",
  },
  {
    id: "n5",
    title: "Inter-Hall General Championship Athletics Practice Schedule",
    date: "Dec 07, 2026",
    category: "General",
    summary:
      "Morning conditioning starts at 6:00 AM at Tata Sports Complex. Contact Sports Secretary for jersey sizing.",
  },
];

export const emergencyContacts = [
  { label: "Hall Office (24x7 Desk)", number: "+91 3222 281 400", tag: "Desk" },
  { label: "Warden on Duty", number: "+91 94340 11204", tag: "Warden" },
  { label: "Campus Medical Ambulance", number: "+91 3222 281 008", tag: "Medical" },
  { label: "Campus Security Control", number: "+91 3222 282 751", tag: "Security" },
  { label: "Electrician / Maintenance", number: "+91 98321 44910", tag: "Utility" },
];

export const testimonials = [
  {
    id: "t1",
    quote:
      "JCB Hall taught me that innovation isn't just in labs—it's in building a 40-foot illumination structure at 3 AM with 80 friends who refuse to quit.",
    name: "Anirban Chatterjee",
    batch: "Class of 2016 • Staff Engineer, Bengaluru",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "t2",
    quote:
      "From late-night common room debates to lifting the GC Social & Cultural trophy, every corridor here still echoes with warmth and camaraderie.",
    name: "Siddharth Menon",
    batch: "Class of 2019 • Product Lead, Mumbai",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "t3",
    quote:
      "Having a unified portal for alumni talks, hall magazines, and boarder services bridges generations of Boseans into one living archive.",
    name: "Dr. Ritesh Kulkarni",
    batch: "Class of 2012 • Research Scientist, Zurich",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80",
  },
];

export const eventsData: EventItem[] = [
  {
    id: "e1",
    title: "Illumination & Deepotsav 2026",
    category: "Festivals",
    date: "Dec 22, 2026",
    time: "6:30 PM Onwards",
    venue: "JCB Hall Main Quadrangle",
    image:
      "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1000&q=80",
    description:
      "Our flagship annual festival of lights featuring hand-crafted bamboo chatai structures, 12,000+ earthen diyas, and courtyard rangoli.",
    registrationOpen: true,
  },
  {
    id: "e2",
    title: "Bose Memorial Tech & Robotics Hackathon",
    category: "Workshops",
    date: "Jan 09, 2027",
    time: "10:00 AM — 8:00 PM",
    venue: "Interaction Room & Maker Bay",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80",
    description:
      "24-hour hardware + software sprint inspired by Acharya J.C. Bose's wireless & bio-sensing experiments. Open to all wing teams.",
    registrationOpen: true,
  },
  {
    id: "e3",
    title: "Inter-Wing Midnight Futsal League",
    category: "Sports",
    date: "Jan 15, 2027",
    time: "9:00 PM — 1:00 AM",
    venue: "JCB Floodlit Basketball & Futsal Court",
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1000&q=80",
    description:
      "7-a-side floodlit knockout tournament across A, B, C, and D wings with live commentary and trophy ceremony.",
    registrationOpen: true,
  },
  {
    id: "e4",
    title: "Acoustic Evenings: Unplugged at the Terrace",
    category: "Cultural",
    date: "Jan 24, 2027",
    time: "7:00 PM",
    venue: "Old Block Rooftop Amphitheatre",
    image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=80",
    description:
      "An intimate evening of acoustic guitars, poetry recitals, and classical fusion under the winter sky.",
    registrationOpen: true,
  },
  {
    id: "e5",
    title: "GC Dramatics & Stage Play Prelims",
    category: "Competitions",
    date: "Nov 18, 2026",
    time: "5:00 PM",
    venue: "Kalidas Auditorium",
    image:
      "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1000&q=80",
    description:
      "JCB Dramatics Society presented 'Signals in the Dark', an original play on Bose's 1895 millimeter-wave demonstration.",
    registrationOpen: false,
    result: "1st Place — Gold Medal (Best Script & Direction)",
  },
  {
    id: "e6",
    title: "Freshers' Welcome & Hall Orientation",
    category: "Upcoming",
    date: "Feb 02, 2027",
    time: "6:00 PM",
    venue: "JCB Common Room",
    image:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1000&q=80",
    description:
      "Welcoming the incoming batch with mentor pairings, hall heritage tour, cultural performances, and dinner.",
    registrationOpen: true,
  },
];

export const magazineData: MagazinePiece[] = [
  {
    id: "m1",
    title: "Listening to Leaves: What Bose Taught Us About Patience",
    author: "Arjun Mukherjee",
    batch: "3rd Year, ECE",
    type: "Article",
    edition: "Vol. 14 • Winter 2026",
    readTime: "5 min read",
    coverImage:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80",
    excerpt:
      "Before modern electronics existed, Acharya Jagadish Chandra Bose built instruments sensitive enough to measure a plant's pulse. Inside our hall's namesake legacy.",
    content:
      "Walking past the bronze bust in the JCB Hall foyer every morning, it is easy to forget how radical Bose's 1901 experiments were. Using smoked glass plates and clockwork gears, he proved that plants respond to stimuli with electrical impulses much like animal nerves. In a world obsessed with instant outputs, his crescograph reminds us that the finest discoveries require quiet observation.",
  },
  {
    id: "m2",
    title: "Monsoon Over C-Wing Corridor",
    author: "Pranav Deshmukh",
    batch: "4th Year, Architecture",
    type: "Poem",
    edition: "Vol. 14 • Winter 2026",
    readTime: "3 min read",
    coverImage:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80",
    excerpt:
      "Rain drumming on tin awnings, kettle steam in room 214, and bicycles leaning in silver puddles—verses from a sleepless July night.",
    content:
      "The courtyard turns to hammered brass,\nA thousand footsteps pause and pass.\nSomeone strums a borrowed chord,\nWhile kettle steam drifts down the board.\nBetween two deadlines, wet and late,\nWe find our home inside this gate.",
  },
  {
    id: "m3",
    title: "The Last Diya Before Dawn",
    author: "Ritvik Sen",
    batch: "Alumnus '21",
    type: "Story",
    edition: "Vol. 13 • Spring 2026",
    readTime: "7 min read",
    coverImage:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=80",
    excerpt:
      "A fictionalized memory of Illumination night when a sudden gust threatened the 30-foot central panel—and how the entire hall held the line.",
    content:
      "At 4:15 AM, the wind picked up from the eastern grounds. Nobody had slept since Thursday, yet forty residents sprinted out with bamboo splints, clay oil pots, and unwavering stubbornness. By sunrise, the panel stood taller than ever.",
  },
  {
    id: "m4",
    title: "Terracotta Shadows (Charcoal & Ink)",
    author: "Devansh Verma",
    batch: "2nd Year, Mechanical",
    type: "Artwork",
    edition: "Vol. 14 • Winter 2026",
    readTime: "Visual Feature",
    coverImage:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80",
    excerpt:
      "An architectural study of the JCB Hall arches bathed in late-afternoon November sunlight.",
    content:
      "Created on 300gsm cold-pressed cotton paper using willow charcoal and sepia ink, capturing the geometric rhythm of the East Wing colonnade.",
  },
  {
    id: "m5",
    title: "Golden Hour at the Quad",
    author: "Karanveer Singh",
    batch: "3rd Year, CS",
    type: "Photograph",
    edition: "Vol. 13 • Spring 2026",
    readTime: "Photo Essay",
    coverImage:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=900&q=80",
    excerpt:
      "Shot on 35mm film during the final rehearsal of GC Choreography.",
    content:
      "A five-frame visual diary documenting the quiet focus of dancers and stage crew before the curtains rose.",
  },
];

export const pastMagazineEditions = [
  { volume: "Vol. 14", year: "2026–27", theme: "Resonance & Roots", pages: 68 },
  { volume: "Vol. 13", year: "2025–26", theme: "The Wireless Century", pages: 64 },
  { volume: "Vol. 12", year: "2024–25", theme: "Brick, Rain & Brotherhood", pages: 58 },
  { volume: "Vol. 11", year: "2023–24", theme: "Signals from the Quad", pages: 52 },
];

export const officialsData: OfficialMember[] = [
  {
    id: "o1",
    name: "Prof. Subhashis Roy",
    role: "Warden",
    group: "Hall Official",
    email: "warden.jcb@institute.ac.in",
    phone: "+91 3222 281 401",
    room: "Warden's Office, Ground Floor",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
    bio: "Professor of Electrical Engineering overseeing hall governance, resident welfare, and academic mentorship.",
  },
  {
    id: "o2",
    name: "Dr. Meenakshi Iyer",
    role: "Assistant Warden (Mess & Welfare)",
    group: "Hall Official",
    email: "asst.warden1.jcb@institute.ac.in",
    phone: "+91 3222 281 402",
    room: "Admin Block A-102",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    bio: "Coordinates mess quality audits, hygiene standards, and resident grievance redressal.",
  },
  {
    id: "o3",
    name: "Mr. Debashis Mondal",
    role: "Hall Supervisor",
    group: "Hall Official",
    email: "supervisor.jcb@institute.ac.in",
    phone: "+91 3222 281 400",
    room: "Hall Office",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
    bio: "Manages daily hall operations, room allocations, guest registers, and maintenance staff.",
  },
  {
    id: "c1",
    name: "Rohan Sharma",
    role: "Hall President",
    group: "Hall Council",
    email: "hp.jcb@institute.ac.in",
    phone: "+91 98765 11220",
    room: "C-212",
    image:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80",
    bio: "Final-year Dual Degree student leading the Hall Council and representing JCB Hall at the Senate.",
  },
  {
    id: "c2",
    name: "Aditya Narayan",
    role: "General Secretary (Social & Cultural)",
    group: "Hall Council",
    email: "gsec.socult.jcb@institute.ac.in",
    phone: "+91 98765 22331",
    room: "B-304",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
    bio: "Leads Illumination, cultural clubs, dramatics, music, and annual hall magazine coordination.",
  },
  {
    id: "c3",
    name: "Vikramaditya Rao",
    role: "General Secretary (Sports & Games)",
    group: "Hall Council",
    email: "gsec.sports.jcb@institute.ac.in",
    phone: "+91 98765 33442",
    room: "A-118",
    image:
      "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=400&q=80",
    bio: "Coordinates GC sports contingents, gym equipment upgrades, and inter-wing tournaments.",
  },
  {
    id: "c4",
    name: "Tushar Kanti Das",
    role: "General Secretary (Technology)",
    group: "Hall Council",
    email: "gsec.tech.jcb@institute.ac.in",
    phone: "+91 98765 44553",
    room: "D-209",
    image:
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
    bio: "Heads Open IIT & Tech GC teams, hall maker bay, and the JCB Digital Portal initiative.",
  },
  {
    id: "c5",
    name: "Saurabh Mishra",
    role: "Secretary (Maintenance & Mess)",
    group: "Hall Council",
    email: "sec.maint.jcb@institute.ac.in",
    phone: "+91 98765 55664",
    room: "B-108",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    bio: "Oversees complaint resolution SLA, water/electrical upkeep, and weekly mess menu reviews.",
  },
];

export const formerCouncilArchive: FormerCouncilTerm[] = [
  {
    year: "2025–26",
    hallPresident: "Aarav Sengupta",
    generalSecretary: "Nikhil Bansal",
    socialCulturalSec: "Kabir Malhotra",
    sportsSec: "Harshvardhan Joshi",
    techSec: "Ishaan Verma",
    maintenanceSec: "Piyush Tiwari",
  },
  {
    year: "2024–25",
    hallPresident: "Soumyadeep Paul",
    generalSecretary: "Raghavendra Kulkarni",
    socialCulturalSec: "Aniket Bose",
    sportsSec: "Mayank Yadav",
    techSec: "Shreyas Nair",
    maintenanceSec: "Deepak Chauhan",
  },
  {
    year: "2023–24",
    hallPresident: "Kunal Raj",
    generalSecretary: "Tanmay Gokhale",
    socialCulturalSec: "Vivaan Kapoor",
    sportsSec: "Rishabh Sinha",
    techSec: "Samarth Agrawal",
    maintenanceSec: "Akash Patel",
  },
  {
    year: "2022–23",
    hallPresident: "Satyam Mukherjee",
    generalSecretary: "Pratyush Panda",
    socialCulturalSec: "Omkar Deshpande",
    sportsSec: "Yashwant Reddy",
    techSec: "Abhinav Jha",
    maintenanceSec: "Varun Saxena",
  },
];

export const achievementsData: AchievementItem[] = [
  {
    id: "a1",
    title: "General Championship — Social & Cultural Cup",
    category: "GC Achievements",
    year: "2025–26",
    medal: "Gold",
    recipients: "JCB Cultural Contingent (78 Residents)",
    description:
      "Secured 1st overall position across Dramatics, Eastern Vocals, Choreography, and Rangoli.",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "a2",
    title: "Open IIT Hardware & Embedded Systems Challenge",
    category: "Open IIT",
    year: "2026",
    medal: "Gold",
    recipients: "Tushar Kanti Das, R. Arvind, Sneha Nair",
    description:
      "Built a low-power acoustic plant-stress sensor node inspired by J.C. Bose's crescograph.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "a3",
    title: "Inter-Hall GC Athletics & 4x400m Relay",
    category: "GC Achievements",
    year: "2025–26",
    medal: "Silver",
    recipients: "JCB Track & Field Squad",
    description:
      "Broke a 9-year hall record in the 4x400m relay with a timing of 3:24.8.",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "a4",
    title: "Smart India Hackathon National Winners",
    category: "Competition Winners",
    year: "2025",
    medal: "Gold",
    recipients: "Team BoseWave (4 JCB Boarders)",
    description:
      "Won the Ministry of Agriculture problem statement for edge-AI soil moisture forecasting.",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "a5",
    title: "Best Maintained Green & Solar-Ready Hall Award",
    category: "Hall-Level",
    year: "2026",
    medal: "Special",
    recipients: "JCB Hall Council & Garden Committee",
    description:
      "Recognized by the Institute Estates Committee for rainwater harvesting and courtyard biodiversity.",
    image:
      "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "a6",
    title: "Shanti Swarup Bhatnagar & Young Scientist Fellows",
    category: "Notable Alumni",
    year: "Legacy",
    medal: "Special",
    recipients: "Dr. Ritesh Kulkarni ('12) & Prof. M. Ghosh ('08)",
    description:
      "Former JCB residents recognized internationally for contributions to photonics and bio-electronics.",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "a7",
    title: "Institute Best All-Rounder Boarder Award",
    category: "Awards",
    year: "2025",
    medal: "Gold",
    recipients: "Aarav Sengupta (Former Hall President)",
    description:
      "Awarded for excellence across academics, hall leadership, and inter-IIT representation.",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80",
  },
];

export const galleryData: GalleryPhoto[] = [
  {
    id: "g1",
    title: "12,000 Diyas Lighting the Main Quad",
    category: "Illumination",
    year: "2025",
    photographer: "Karanveer Singh",
    image:
      "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=1000&q=80",
    aspect: "wide",
  },
  {
    id: "g2",
    title: "Midnight Bamboo Scaffolding Crew",
    category: "Illumination",
    year: "2025",
    photographer: "Aryan Bose",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80",
    aspect: "tall",
  },
  {
    id: "g3",
    title: "GC Athletics Finish Line Sprint",
    category: "GC Events",
    year: "2026",
    photographer: "Nikhil R.",
    image:
      "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=900&q=80",
    aspect: "square",
  },
  {
    id: "g4",
    title: "Stage Play: Signals in the Dark",
    category: "Social & Cultural",
    year: "2026",
    photographer: "Devansh Verma",
    image:
      "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1000&q=80",
    aspect: "wide",
  },
  {
    id: "g5",
    title: "Convocation Morning on the Steps",
    category: "Memories",
    year: "2025",
    photographer: "Hall Media Cell",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80",
    aspect: "square",
  },
  {
    id: "g6",
    title: "Tea & Debates at Night Canteen",
    category: "Randoms",
    year: "2026",
    photographer: "Pranav D.",
    image:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=900&q=80",
    aspect: "tall",
  },
  {
    id: "g7",
    title: "Acoustic Jam Under the Banyan",
    category: "Social & Cultural",
    year: "2025",
    photographer: "Karanveer Singh",
    image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=900&q=80",
    aspect: "square",
  },
  {
    id: "g8",
    title: "Rain-Washed East Wing Courtyard",
    category: "Randoms",
    year: "2026",
    photographer: "S. Mukherjee",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1000&q=80",
    aspect: "wide",
  },
  {
    id: "g9",
    title: "Senior Farewell Bonfire",
    category: "Memories",
    year: "2025",
    photographer: "Hall Media Cell",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80",
    aspect: "square",
  },
];

export const initialTickets: MaintenanceTicket[] = [
  {
    id: "JCB-408",
    category: "Electrical",
    room: "C-214",
    description: "Ceiling fan regulator sparking at speed 3.",
    status: "In Progress",
    createdAt: "Dec 12, 2026",
  },
  {
    id: "JCB-405",
    category: "Plumbing",
    room: "B-109",
    description: "Washbasin tap leaking continuously.",
    status: "Pending",
    createdAt: "Dec 11, 2026",
  },
  {
    id: "JCB-399",
    category: "Carpentry",
    room: "A-302",
    description: "Study desk drawer hinge loose.",
    status: "Resolved",
    createdAt: "Dec 08, 2026",
  },
];

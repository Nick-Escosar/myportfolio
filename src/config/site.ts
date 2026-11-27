/**
 * All portfolio content lives here.
 *
 * Anything with `placeholder: true` (or an empty URL / the PLACEHOLDER_EMAIL below) is
 * information that has NOT been supplied yet. The UI marks these visibly so nothing
 * made-up is ever presented as fact. Replace the values and delete the flag.
 */

export const PLACEHOLDER_EMAIL = "your-email@example.com";

export type Text = { text: string; placeholder?: boolean };

export const site = {
  name: "Nicholas Escosar",
  brand: "N. ESCOSAR",
  /** Supplied by you (shown on the laptop in your design). */
  roles: ["Full Stack Developer", "Tech Enthusiast", "Dreamer"],
  intro: "Pull up a chair and take a look around.",

  email: PLACEHOLDER_EMAIL, // ← replace with your real address
  socials: [
    { label: "GitHub", url: "" }, // e.g. https://github.com/your-username
    { label: "LinkedIn", url: "" }, // e.g. https://linkedin.com/in/your-handle
  ],

  /** Shown in the pop-up when you look at the coffee on the table. */
  coffee: {
    name: "Iced Americano",
    note: "No sugar",
    tempC: 4, // example reading
  },

  /** Shown in the pop-up when you look at the laptop. `placeholder: true` values show dimmed. */
  laptop: {
    name: { text: "HP Victus" } as Text,
    ram: { text: "Add your RAM", placeholder: true } as Text, // e.g. "16 GB"
    cpu: { text: "Add your CPU", placeholder: true } as Text, // e.g. "Ryzen 5 5600H"
    gpu: { text: "Add your GPU", placeholder: true } as Text, // e.g. "RTX 3050"
  },

  projects: [
    {
      title: "Vox Pop Project",
      summary: "A snappy 60–90s campus Vox Pop video featuring student interviews, B-roll, lower-thirds, and audio ducking.",
      tech: ["Tech", "Stack", "Here"],
      image: "/images/vox.png",
      repoUrl: "", // repository link (leave empty until available)
      liveUrl: "", // live demo link (leave empty until available)
      placeholder: true,
    },
    {
      title: "Tirahan+",
      summary: "A 2-in-1 local boarding house finder and property management app that helps boarders discover affordable stays while enabling landlords to track rent, electricity, and water bills.",
      tech: ["Tech", "Stack", "Here"],
      image: "/images/img2.png",
      repoUrl: "",
      liveUrl: "",
      placeholder: true,
    },
    {
      title: "Robot Animate",
      summary: "A 2D cyberpunk-themed character animation crafted in Adobe Animate featuring futuristic robots and a playful dog inside a neon penthouse.",
      tech: ["Adobe Animate"],
      image: "/images/img1.png",
      repoUrl: "",
      liveUrl: "",
      placeholder: true,
    },
  ],

  about: {
    /** Your profile photo (About header). Replace the file at public/images/profile.jpg. */
    photo: "/images/me.png",
    tagline: "Full Stack Developer · Tech Enthusiast · Dreamer",
    background: {
      text: "I'm an Information Technology student passionate about technology, problem-solving, and continuous learning. I enjoy exploring new ideas, building skills, and finding practical solutions through technology.",
    } as Text,
    interests: {
      text: "I'm interested in web development, software engineering, cybersecurity, database management, and emerging technologies. I enjoy learning how systems work and creating functional digital solutions.",
    } as Text,
    skills: [
      { group: "Frontend", items: ["HTML, CSS, JavaScript, Responsive Web Design"] },
      { group: "Backend", items: ["PHP, Python, MySQL"] },
      { group: "Data & Cloud", items: ["Database Management, SQL, Basic Cloud Computing"] },
      { group: "Tools", items: ["Git, GitHub, VS Code, Figma"] },
    ],
    /** Timeline rows. `logo` = school badge shown beside the years (drop files into /public/images). */
    journey: [
      { when: "2018 - 2022", what: "JHS - Central Philippine University", logo: "/images/cpu2.jpeg", placeholder: false },
      { when: "2022 - 2024", what: "SHS - Central Philippine University", logo: "/images/cpu2.jpeg", placeholder: false },
      { when: "2024 - Present", what: "BSIT - University of San Agustin", logo: "/images/usa.png", placeholder: false },
    ] as { when: string; what: string; logo?: string; placeholder?: boolean }[],
  },
} as const;

export const isPlaceholderEmail = (e: string) => e === PLACEHOLDER_EMAIL;

export type TabId = "home" | "projects" | "about" | "contact";
export const TABS: { id: TabId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

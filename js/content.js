/* ------------------------------------------------------------------
   Sachit's Portfolio Content
------------------------------------------------------------------- */
window.PORTFOLIO = {
  name: "Sachit",                       // the giant word in the hero
  fullName: "Sachit — Portfolio",       // browser tab title
  role: "Software Developer · AI Engineer · Full-Stack & Android Developer",
  startAltitude: 3800,                // metres shown on the altimeter at the top of the page

  about: {
    label: "About me",
    headline: ["Building software", "that actually works."],
    body:
      "I'm Sachit, a student developer who learns by building and shipping practical software. " +
      "I work across full-stack web development, native Android applications, AI integrations, developer tooling, and automation. " +
      "I enjoy turning ideas into functional products, exploring emerging technologies, and solving real engineering problems.",
    cta: "See what I've built",
  },

  work: {
    title: "Selected work.",
    blurb: "Full-stack apps, native Android tools, and AI integrations with real photo mockups. Each card links to the project repository.",
    projects: [
      {
        title: "Audify",
        kind: "Android App",
        note: "Open-source",
        href: "https://github.com/sachit1751-art",
        text: "Open-source music player for Android, Android TV, Wear OS, and desktop with playback, discovery, and playlists.",
        image: "assets/work/audify_app_mockup_1797169608573.jpg",
        accent: "#ffcf3f"
      },
      {
        title: "SKY",
        kind: "Web & Mobile",
        note: "Community platform",
        href: "https://github.com/sachit1751-art",
        text: "Android custom ROM discovery and community platform built with React, Supabase, PostgreSQL, and Capacitor.",
        image: "assets/work/sky_roms_mockup_1797169622556.jpg",
        accent: "#ffb37a"
      },
      {
        title: "PK Road App",
        kind: "Full-Stack Web",
        note: "Colony management",
        href: "https://github.com/sachit1751-art",
        text: "Community management platform for Panchkuian Road Railway Colony with resident communication and administrative workflows.",
        image: "assets/work/pk_road_app_mockup_1797169636336.jpg",
        accent: "#ffc2d4"
      },
      {
        title: "Termux Ultimate",
        kind: "CLI Setup",
        note: "Android tools",
        href: "https://github.com/sachit1751-art",
        text: "One-command setup for an Android terminal development environment, shell customization, and local AI utilities.",
        image: "assets/work/termux_ultimate_mockup_1797169648855.jpg",
        accent: "#a9c1ff"
      },
      {
        title: "ZNS Nexus",
        kind: "Web Design",
        note: "Creative Agency",
        href: "https://github.com/sachit1751-art",
        text: "Creative digital agency website with immersive layouts, responsive design, and bold modern branding.",
        image: "assets/work/zns_nexus_mockup_1797169663186.jpg",
        accent: "#9be7c4"
      },
      {
        title: "3D Portfolio",
        kind: "Interactive Web",
        note: "Three.js / WebGL",
        href: "https://github.com/sachit1751-art",
        text: "Interactive 3D portfolio featuring WebGL graphics, physics simulations, and immersive spatial interactions.",
        image: "assets/work/portfolio_3d_mockup_1797169673184.jpg",
        accent: "#d9b8ff"
      },
    ],
  },

  experience: {
    label: "Education and journey",
    title: "Experience.",
    items: [
      {
        when: "2028 (Expected)",
        title: "Class 12 Completion",
        org: "CBSE (PCB + Psychology)",
        summary: "Student developer focused on building and shipping real-world software.",
        stack: ["Python", "TypeScript", "Kotlin", "React"],
      },
      {
        when: "2024 – Present",
        title: "Full-Stack & Android Developer",
        org: "Independent Builder",
        summary: "Building native Android apps, full-stack web applications, and practical tools.",
        stack: ["Kotlin", "Jetpack Compose", "React", "Node.js", "PostgreSQL"],
      },
      {
        when: "Present",
        title: "AI Engineering & Automation",
        org: "Self-Taught",
        summary: "Exploring Anthropic Claude API, OpenAI API, Model Context Protocol (MCP), and automation workflows.",
        stack: ["Anthropic Claude", "OpenAI", "MCP", "Prompt Engineering"],
      },
    ],
  },

  contact: {
    label: "Get in touch",
    headline: ["Let's build", "your next idea"],
    email: "sachit1751@gmail.com",
    primary: { label: "Email me", href: "mailto:sachit1751@gmail.com" },
    links: [
      { label: "GitHub", href: "https://github.com/sachit1751-art" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/sachit1751" },
      { label: "Live Portfolio", href: "https://sachin-portfoli.vercel.app" },
    ],
  },

  // Make the character look customized.
  character: {
    skin: "#d39a6c",
    eyes: "#f39a2e",
    hair: "#16181d",
    hoodie: "#ff5a2b",
    hoodieShade: "#d8431b",
    pants: "#2b303b",
    shoes: "#ffffff",
    cream: "#fff6e2",
  },
};

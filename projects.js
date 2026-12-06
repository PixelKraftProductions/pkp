// Edit this array to update the Pixel Kraft Productions journey.
window.pkpProjects = [
  {
    year: "15",
    type: "FILE MANAGER & MEDIA PLAYER",
    title: "mPlayer",
    description:
      "Manage your files, enjoy your favorite media, and organize your digital world with a powerful, all-in-one offline experience.",
    color: "#a3d9b6",
    icon: "./mplayer/assets/icons/mPlayerAndroid.svg",
    href: "./mplayer/",
    tags: ["File Manager", "Media Player", "Offline"],
  },
  {
    year: "14",
    type: "FILE TRANSFER",
    title: "WiFiles",
    description:
      "Move files between devices with a straightforward sharing experience built for real life.",
    color: "#fca5a5",
    icon: "./wifiles/assets/brand.svg",
    href: "./wifiles/",
    tags: ["Transfer", "Nearby", "Simple"],
  },
  {
    year: "02",
    type: "CREATIVE",
    title: "Chitrakari",
    description:
      "Discover beautiful wallpapers, draw on favorites, and start creating on a blank canvas.",
    color: "#ff9578",
    icon: "./PKP_Logo.svg",
    href: "https://play.google.com/store/apps/details?id=com.pkp.chitrakari",
    tags: ["Wallpapers", "Drawing", "Canvas"],
  },
  {
    year: "03",
    type: "EVERYDAY CALCULATORS",
    title: "Calcio",
    description:
      "Thoughtful calculators and handy everyday tools, designed to make small decisions easier.",
    color: "#d2f56b",
    icon: "./calcio/APpIcon.svg",
    href: "./calcio/",
    tags: ["Calculators", "Quick tools", "Everyday"],
  },

  {
    year: "12",
    type: "TYPING PRACTICE",
    title: "TYPiO",
    description:
      "Build confidence and rhythm with typing practice that feels focused, clear, and rewarding.",
    color: "#d9a7ff",
    icon: "./typio/typio-icon-svg-plum-rose-square.svg",
    href: "./typio/",
    tags: ["Typing", "Practice", "Progress"],
  },
  {
    year: "11",
    type: "CASUAL GAMES",
    title: "Snakesss",
    description:
      "A playful take on a classic with quick sessions and a little more personality.",
    color: "#99e27c",
    icon: "./snakesss/assets/Snakesss Android App Icon.svg",
    href: "./snakesss/",
    tags: ["Arcade", "Casual", "Play"],
  },
  {
    year: "08",
    type: "PUZZLES & GAMES",
    title: "PuzHub",
    description:
      "A playful home for small puzzles and satisfying moments of problem solving.",
    color: "#a78bfa",
    icon: "./puzhub/assets/puzhub-logo.svg",
    href: "./puzhub/",
    tags: ["Puzzles", "Play", "Focus"],
  },
  {
    year: "01",
    type: "PHOTO TOOLS",
    title: "PixelShrink",
    description:
      "Compress, resize, convert, and share files with a calm, privacy-first workflow.",
    color: "#8176ff",
    icon: "./PixelShrink/pixelshrink-icon.svg",
    href: "./PixelShrink/",
    tags: ["Compress", "Resize", "Offline"],
  },

  {
    year: "04",
    type: "PHOTO GALLERY",
    title: "Galivra",
    description:
      "A simpler gallery experience for finding, enjoying, and organizing the photos that matter.",
    color: "#b8a8ff",
    icon: "./galivra/assets/gallery.svg",
    href: "./galivra/",
    tags: ["Gallery", "Memories", "Simple"],
  },
  {
    year: "05",
    type: "HOME ORGANIZATION",
    title: "GharLog",
    description:
      "Keep household details, belongings, and everyday home information easy to find.",
    color: "#89d8c9",
    icon: "./gharlog/assets/gharlog-mark.svg",
    href: "./gharlog/",
    tags: ["Home", "Organize", "Useful"],
  },
  {
    year: "06",
    type: "MONEY & BUDGETING",
    title: "MoneyFlow",
    description:
      "See your money clearly with a friendly space for budgets, goals, and daily decisions.",
    color: "#f2c86b",
    icon: "./moneyflow/assets/icon.svg",
    href: "./moneyflow/",
    tags: ["Budgeting", "Goals", "Insights"],
  },
  {
    year: "07",
    type: "DOCUMENT TOOLS",
    title: "PDF Toolbox",
    description:
      "Practical PDF utilities for compressing, merging, splitting, and preparing documents.",
    color: "#fb7185",
    icon: "./pdftoolbox/assets/icons/light/compress-pdf.svg",
    href: "./pdftoolbox/",
    tags: ["PDF", "Export", "Tools"],
  },

  {
    year: "09",
    type: "QR & BARCODE",
    title: "QRScan",
    description:
      "Scan, create, and share codes quickly with a focused tool that stays out of the way.",
    color: "#6ee7d2",
    icon: "./qrscan/QRScanIconLightAppLogo.svg",
    href: "./qrscan/",
    tags: ["Scan", "Create", "Share"],
  },
  {
    year: "10",
    type: "HOME ORGANIZATION",
    title: "Rakhlo",
    description:
      "Remember where your things are with a gentle, visual way to organize everyday items.",
    color: "#e7a7c9",
    icon: "./rakhlo/assets/brand/rakhlo-app-icon.svg",
    href: "./rakhlo/",
    tags: ["Remember", "Find", "Home"],
  },

  {
    year: "13",
    type: "PRIVACY & SECURITY",
    title: "VaultNest",
    description:
      "A private corner for the things you want to keep protected, organized, and close.",
    color: "#7dd3fc",
    icon: "./vaultnest/assets/brand/vaultnest-app-icon.svg",
    href: "./vaultnest/",
    tags: ["Privacy", "Secure", "Organize"],
  },
];

// Replace the fallback with each app's exact Play Store URL when its package listing is live.
window.pkpProjects.forEach((project) => {
  project.playStore =
    project.playStore ||
    "https://play.google.com/store/apps/dev?id=4722058817135086535";
});

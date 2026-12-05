export const SITE_LINKS = {
  nav: {
    home: "#home",
    about: "#about",
  },
  mainSession: "#",
  websiteInfo: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  features: [
    { label: "Illustration", href: "#" },
    { label: "Design Graphic", href: "#" },
    { label: "Computer Graphic", href: "#" },
    { label: "Project", href: "#" },
  ],
  socials: [
    {
      name: "Instagram",
      href: "#",
      icon: "/images/icon-instagram.svg",
    },
    {
      name: "WhatsApp",
      href: "#",
      icon: "/images/icon-whatsapp.svg",
    },
    {
      name: "Google Drive",
      href: "#",
      icon: "/images/icon-gdrive.svg",
    },
  ],
} as const;

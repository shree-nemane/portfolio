export const metadata = {
  title: "About & Engineering Philosophy",
  description:
    "Learn about Shree Nemane — Creative Developer and Software Engineer. Design philosophies, technical perspectives, and intentional digital craft.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About & Engineering Philosophy | Shree Nemane",
    description:
      "Learn about Shree Nemane — Creative Developer and Software Engineer. Design philosophies, technical perspectives, and intentional digital craft.",
    url: "/about",
    images: [
      {
        url: "/shree-standing.webp",
        width: 688,
        height: 688,
        alt: "Shree Nemane — Creative Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About & Engineering Philosophy | Shree Nemane",
    description:
      "Learn about Shree Nemane — Creative Developer and Software Engineer. Design philosophies, technical perspectives, and intentional digital craft.",
    images: ["/shree-standing.webp"],
  },
};

export default function AboutLayout({ children }) {
  return children;
}

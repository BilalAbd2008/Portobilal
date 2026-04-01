import "./globals.css";

export const metadata = {
  title: "Muhammad Bilal Abdurrohman | Portfolio",
  description:
    "Personal portfolio of Muhammad Bilal Abdurrohman — Software Engineer, Data Analyst, System Analyst, Backend Developer, and AI Engineer. IPB University student passionate about building efficient systems.",
  keywords: [
    "Muhammad Bilal Abdurrohman",
    "Software Engineer",
    "Portfolio",
    "Backend Developer",
    "Data Analyst",
    "AI Engineer",
    "IPB University",
  ],
  openGraph: {
    title: "Muhammad Bilal Abdurrohman | Portfolio",
    description:
      "Software Engineer & Data Analyst based in Bogor. Check out my projects and experience.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

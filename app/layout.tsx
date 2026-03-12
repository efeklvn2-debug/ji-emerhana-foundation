import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "J.I. Emerhana Foundation - Leadership Development & Educational Support",
  description: "Rooted in Emevor, Delta State, we empower the next generation of visionaries through principled mentorship and comprehensive academic support from primary to tertiary education.",
  keywords: ["Leadership mentorship Emevor", "Delta State Education Philanthropy", "J.I. Emerhana Foundation", "Educational support Nigeria", "Community development Delta State"],
  authors: [{ name: "J.I. Emerhana Foundation" }],
  openGraph: {
    title: "J.I. Emerhana Foundation",
    description: "Cultivating Ethical Leadership from the Heart of Delta State",
    type: "website",
    locale: "en_NG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
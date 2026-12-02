import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZARQ — The Art of Fragrance",
  description:
    "Explore Hawas Ice and Hawas Diva by Rasasi, Khamrah by Lattafa, and Odyssey Marshmallow by Armaf. Discover your signature scent with ZARQ.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}

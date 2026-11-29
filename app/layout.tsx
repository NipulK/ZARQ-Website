import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZARQ — The Art of Fragrance",
  description:
    "Discover your next signature scent. Explore authentic luxury fragrances in beautifully considered decant sizes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

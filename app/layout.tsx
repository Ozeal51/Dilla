import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, DM_Sans } from "next/font/google";
import "./globals.css";

const headingFont = Barlow_Condensed({ subsets: ["latin"], variable: "--font-heading", weight: ["600", "700", "800"] });
const bodyFont = DM_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Dilla's Wash | Car Wash in Abuja",
  description: "Hand-washed, tidy and ready to go. Book a car wash in Abuja with Dilla's Wash.",
};

export const viewport: Viewport = {
  themeColor: "#222426",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${headingFont.variable} ${bodyFont.variable} font-sans`}>{children}</body>
    </html>
  );
}

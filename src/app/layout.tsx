import type { Metadata } from "next";
import { Nunito, Manrope } from "next/font/google";
import "./globals.css";
const heading = Nunito({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});
const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});
const title =
  "The Wagging Tail – Premium Pet Boarding in CBD Belapur, Navi Mumbai | Dog Boarding & Daycare";
const description =
  "A home away from home for your dog in CBD Belapur, Navi Mumbai. Discover 24-hour boarding, caring supervision and dog daycare at The Wagging Tail by Pepper. WhatsApp to check availability.";
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, locale: "en_IN", type: "website" },
  icons: { icon: "/icon.svg" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={`${heading.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}

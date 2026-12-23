import type { Metadata, Viewport } from "next";
import {
  Plus_Jakarta_Sans,
  Space_Grotesk,
  JetBrains_Mono,
  Noto_Sans_Telugu,
} from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const notoTelugu = Noto_Sans_Telugu({
  variable: "--font-telugu",
  subsets: ["telugu"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Sampurna Septic Tank | సంపూర్ణ సెప్టిక్ ట్యాంక్ — 10-Min Odor-Free Vacuum Cleaning, Hyderabad",
  description:
    "Hi-tech, 100% odor-free septic tank cleaning in Mansoorabad, Press Colony & Hyderabad. Emergency cleaning in just 10 minutes. Call 8185999988, 9603625899 or 9110719565.",
  keywords: [
    "Sampurna Septic Tank",
    "సంపూర్ణ సెప్టిక్ ట్యాంక్",
    "septic tank cleaning Mansoorabad",
    "septic tank cleaning Press Colony",
    "septic tank cleaning Hyderabad",
    "emergency septic tank cleaning LB Nagar",
    "odor free septic tank cleaning",
    "vacuum tanker Hyderabad",
  ],
  openGraph: {
    title: "Sampurna Septic Tank | 10-Min Odor-Free Cleaning in Hyderabad",
    description:
      "Our Service is Proof of Cleanliness! Hi-tech septic tank cleaning in Mansoorabad, Press Colony & Hyderabad. Call 8185999988 | 9603625899 | 9110719565.",
    siteName: "Sampurna Septic Tank",
    type: "website",
    images: ["/images/sampurna/poster.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0F19",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${notoTelugu.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Montserrat, Poppins, Space_Grotesk } from "next/font/google";
import "./globals.css";

// Modern, trendy font configuration for vibrant restaurant website
const montserrat = Montserrat({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const poppins = Poppins({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-crimson",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Oakhurst Grill and Whiskey 41 Lounge | Fine Dining Near Yosemite",
  description: "Experience exceptional dining at Oakhurst Grill and Whiskey 41 Lounge. Premium steaks, fresh seafood, and 90+ whiskeys. Located near Yosemite National Park in Oakhurst, CA.",
  keywords: ["restaurant", "Oakhurst", "Yosemite", "fine dining", "whiskey bar", "steaks", "seafood"],
  openGraph: {
    title: "Oakhurst Grill and Whiskey 41 Lounge",
    description: "Where Great Food Meets Great Times - Fine dining and premium whiskey bar near Yosemite",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${montserrat.variable} ${poppins.variable} ${spaceGrotesk.variable} antialiased font-body overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Manrope, Michroma } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const michroma = Michroma({
  weight: "400",
  variable: "--font-michroma",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  title: "Starpath — Coming Soon",
  description:
    "Something new is on the horizon. Starpath is building the infrastructure to power humanity in space.",
  openGraph: {
    title: "Starpath — Coming Soon",
    description:
      "Something new is on the horizon. Starpath is building the infrastructure to power humanity in space.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Starpath — Coming Soon",
    description:
      "Something new is on the horizon. Starpath is building the infrastructure to power humanity in space.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${manrope.variable} ${michroma.variable} antialiased overflow-x-hidden`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}

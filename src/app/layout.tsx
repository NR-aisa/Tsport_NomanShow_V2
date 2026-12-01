import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ArenaProvider } from "@/lib/arena-context";
import { Navbar } from "@/components/Navbar";
import { ThemeStudioDrawer } from "@/components/ThemeStudioDrawer";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "T Sports — No Man Show V2 | Self-Serve Arena Platform",
  description:
    "Your game. Your table. No staff needed. Malaysia's zero-staff table sports booking, XP challenge arena, TV broadcast display, and multi-tenant command center.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="midnight-arena"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable}`}
    >
      <body className="min-h-screen antialiased">
        <ArenaProvider>
          <Navbar />
          <main>{children}</main>
          <ThemeStudioDrawer />
        </ArenaProvider>
      </body>
    </html>
  );
}

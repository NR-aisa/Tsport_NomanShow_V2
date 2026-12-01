import type { Metadata } from "next";
import { Poppins, Ubuntu } from "next/font/google";
import "./globals.css";
import { ArenaProvider } from "@/lib/arena-context";
import { SiteHeader } from "@/components/SiteHeader";
import { GlobalCTABand } from "@/components/GlobalCTABand";
import { SiteFooter } from "@/components/SiteFooter";
import { ThemeStudioDrawer } from "@/components/ThemeStudioDrawer";
import { NotificationsDrawer } from "@/components/NotificationsDrawer";

const ubuntu = Ubuntu({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-ubuntu",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "T Sports — No Man Show V2 | 24/7 Autonomous Table-Sports Arena",
  description:
    "Your game. Your table. No staff needed. Malaysia's 24/7 unmanned table tennis & table-sports arena at 3 Damansara Mall, Level 2.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="arefin-dark"
      className={`${ubuntu.variable} ${poppins.variable}`}
    >
      <body className="min-h-screen antialiased">
        <ArenaProvider>
          <a href="#main" className="skip-to-content">
            Skip to main content
          </a>
          <SiteHeader />
          <main id="main">{children}</main>
          <GlobalCTABand />
          <SiteFooter />
          <NotificationsDrawer />
          <ThemeStudioDrawer />
        </ArenaProvider>
      </body>
    </html>
  );
}

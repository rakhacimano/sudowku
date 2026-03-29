import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { GameProvider } from "@/lib/gameContext";
import ServiceWorkerRegistration from "@/components/ServiceWorkerRegistration";
import InstallPrompt from "@/components/InstallPrompt";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-google-sans",
  display: "swap",
  weight: ["400", "500", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#27231e",
};

export const metadata: Metadata = {
  title: "Sudoku",
  description: "A modern minimalist Sudoku Progressive Web App",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Sudoku",
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body className="font-sans bg-primary-100 min-h-screen antialiased">
        <GameProvider>
          <ServiceWorkerRegistration />
          <InstallPrompt />
          {children}
        </GameProvider>
      </body>
    </html>
  );
}

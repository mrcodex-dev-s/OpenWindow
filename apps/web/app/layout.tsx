import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "OpenWindow — Connect. Share. Discover. Belong.",
    template: "%s | OpenWindow",
  },
  description:
    "OpenWindow is a modern social platform to connect with people, discover communities, share ideas, and build meaningful relationships.",
  applicationName: "OpenWindow",
  keywords: [
    "OpenWindow",
    "Social Network",
    "Social Platform",
    "Online Community",
    "Discover",
    "Connect",
    "Share",
  ],
  openGraph: {
    title: "OpenWindow",
    description: "Connect. Share. Discover. Belong.",
    siteName: "OpenWindow",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}

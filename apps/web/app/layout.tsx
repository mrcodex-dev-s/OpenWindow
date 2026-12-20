import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "OpenWindow",
    template: "%s | OpenWindow",
  },
  description:
    "Connect. Share. Discover. Belong. OpenWindow is a modern social platform.",
  applicationName: "OpenWindow",
  keywords: [
    "OpenWindow",
    "Social Network",
    "Social Platform",
    "Community",
  ],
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

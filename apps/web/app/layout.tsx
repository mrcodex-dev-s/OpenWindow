import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OpenWindow — See Beyond. Connect Freely.",
  description: "A new space to connect, share ideas, and discover communities."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}

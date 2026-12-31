import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dhamaka99 Shopping",
  description: "Best deals at Dhamaka99 Shopping",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

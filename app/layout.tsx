import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DAVRO: Brand Deal Partnerships for Creators",
  description: "We partner with creators and install a brand deal pipeline that closes 2-3 paid partnerships within 30 days, completely done for you on a 100% revenue share basis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ backgroundColor: "#050a17", color: "#F8FAFC" }}>
        {children}
      </body>
    </html>
  );
}

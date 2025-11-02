import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GigShield - Smart Insurance for Gig Workers",
  description: "Dynamic micro-insurance platform powered by AI for gig economy workers",
  keywords: ["insurance", "gig economy", "fintech", "AI", "blockchain"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body className="antialiased bg-gray-50">
        {children}
      </body>
    </html>
  );
}

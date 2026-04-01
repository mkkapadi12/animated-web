import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bajrang Latkan — Luxury Indian Bridal Jewellery",
  description:
    "Handcrafted 22K gold bridal jewellery. Silk tassels, kundan, meenakari & bespoke jhumka sets crafted by master karigars in Jaipur. The Rajwada Bridal Collection.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full! antialiased!`}>
      <body
        className="min-h-full! flex! flex-col!"
        style={{
          background: "#050505",
          fontFamily: "var(--font-inter), Inter, sans-serif",
        }}
      >
        {children}
      </body>
    </html>
  );
}

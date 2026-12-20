import type { Metadata } from "next";
import { Fraunces, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Navbar } from "@/components/nav/navbar";
import { Footer } from "@/components/footer";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const sourceSerif4 = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { template: "%s | The Global News", default: "The Global News — Business, Technology & Leadership" },
  description: "Global business, leadership and technology journalism with the context to see beyond the headline.",
  keywords: ["business news", "technology", "leadership", "global magazine", "entrepreneurship"],
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_US", siteName: "The Global News" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sourceSerif4.variable} ${fraunces.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}

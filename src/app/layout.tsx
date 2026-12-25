import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, JetBrains_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { FortiqoBar } from "@/components/FortiqoBar";
import { Nav } from "@/components/Nav";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const viewport: Viewport = {
  themeColor: "#faf9f6",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://fortiqo.xyz"),
  title: {
    default: "Fortiqo · Software you can verify",
    template: "%s · Fortiqo",
  },
  description:
    "Fortiqo builds developer tools that replace assertions with evidence: Keystone, FasterRag, Sentinel, Twinrun and Chesterton.",
  openGraph: {
    title: "Fortiqo · Software you can verify",
    description:
      "Developer tools that replace assertions with evidence: Keystone, FasterRag, Sentinel, Twinrun and Chesterton.",
    url: "https://fortiqo.xyz",
    siteName: "Fortiqo",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${geist.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col">
        <FortiqoBar />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

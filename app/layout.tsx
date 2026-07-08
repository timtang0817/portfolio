import type { Metadata } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono, Anton } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-condensed",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tim Tang — UX Designer",
  description:
    "Tim Tang is a UX designer focused on accessible, human-centered products that improve everyday quality of life.",
  openGraph: {
    title: "Tim Tang — UX Designer",
    description:
      "UX designer focused on accessible, human-centered products that improve everyday quality of life.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} ${mono.variable} ${anton.variable}`}
    >
      <head>
        <noscript>
          {/* Safety net: if JS never runs, entrance states must not hide content. */}
          <style>{`[data-animate]{opacity:1!important;transform:none!important;}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}

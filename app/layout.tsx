import type { Metadata } from "next";
import { Inter, Archivo, JetBrains_Mono, Anton, Libre_Baskerville } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Heavy neutral grotesque for display type (name / statement headings)
const grotesque = Archivo({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-grotesque",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

// Editorial serif for case-study headings
const serif = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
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
      className={`${sans.variable} ${grotesque.variable} ${mono.variable} ${anton.variable} ${serif.variable}`}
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

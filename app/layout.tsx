import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nkazimulo Ncube | Developer & Digital Creator",
  description:
    "The portfolio of Nkazimulo Ncube, an aspiring software and web developer in Lupane, Zimbabwe.",
  openGraph: {
    title: "Nkazimulo Ncube | Developer & Digital Creator",
    description:
      "The portfolio of Nkazimulo Ncube, an aspiring software and web developer in Lupane, Zimbabwe.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#080b11",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full bg-[#06101c]">
        <div aria-hidden="true" className="site-atmosphere">
          <span className="site-stars" />
          <span className="site-moon" />
          <span className="site-clouds site-clouds-far" />
          <span className="site-clouds site-clouds-near" />
        </div>
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}

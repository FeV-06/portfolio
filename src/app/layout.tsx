import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { SmoothScroll } from "@/components/SmoothScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gourish Julka — Systems Builder",
  description:
    "Software developer focused on system design, distributed communication, and local-first platforms. Portfolio of Gourish Julka.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased grain`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <SmoothScroll>
          <div className="flex-1 pt-16">{children}</div>
        </SmoothScroll>
      </body>
    </html>
  );
}

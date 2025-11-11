import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-quicksand",
});

export const metadata: Metadata = {
  title: "Keep Notes - Simple Note Taking App",
  description:
    "A beautiful and minimalist note-taking application built with Next.js and FastAPI",
  keywords: ["notes", "note-taking", "productivity", "keep notes"],
  openGraph: {
    title: "Keep Notes - Simple Note Taking App",
    description: "A beautiful and minimalist note-taking application",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${quicksand.variable} font-sans antialiased bg-[#F9F4E6]`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Web3Provider } from "@/providers/Web3Provider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Socratic Shark Tank Launchpad",
  description: "Defend your tokenomics against three AI Sharks to launch on opBNB.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-gray-950 text-gray-50`}>
        <Web3Provider>
          {children}
        </Web3Provider>
      </body>
    </html>
  );
}

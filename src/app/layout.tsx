import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
export const metadata: Metadata = { title: "FRAME — Stories worth watching", description: "A cinematic home for original videos, shorts, and photography." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ko" className={geist.variable}><body>{children}</body></html>; }

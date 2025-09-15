// import type { Metadata } from "next";
import { Geist, Geist_Mono, Pacifico } from "next/font/google";
import "remixicon/fonts/remixicon.css";

import "../globals.css";

import Header from "./Header";
import Footer from "./Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const getPacifico = Pacifico({
  weight: "400",
  variable: "--font-pacifico-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// export const metadata: Metadata = {
//   title: "Esthetic Solutions Pvt Ltd.",
//   description: "Esthetic Solutions Pvt Ltd.",
// };

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${geistSans.variable} ${getPacifico.variable} ${geistMono.variable}`}>
      <Header />
      {children}
      <Footer />
    </div>
  );
}

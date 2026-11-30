import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import GNB from "@/components/GNB";

const nanumSquare = localFont({
  src: [
    {
      path: "../public/fonts/NanumSquareR.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/NanumSquareB.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-nanum-square",
  display: "swap",
});

const hsSantokki = localFont({
  src: "../public/fonts/HSSantokki-Regular.ttf",
  weight: "400",
  style: "normal",
  variable: "--font-hs-santokki",
});

export const metadata: Metadata = {
  title: "Todo List",
  description: "할 일 관리 서비스",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${nanumSquare.variable} h-full antialiased`}>
      <body
        className={`${nanumSquare.className} ${hsSantokki.variable} min-h-full flex flex-col`}
      >
        <GNB />
        {children}
      </body>
    </html>
  );
}

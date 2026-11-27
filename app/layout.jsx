import "./globals.css";
import { Sora, Inter } from "next/font/google";

const display = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: "Bid It Win It – The live auction game",
  description:
    "A free live auction game. Bid with in-game coins and outlast the clock. Download Bid It Win It.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}

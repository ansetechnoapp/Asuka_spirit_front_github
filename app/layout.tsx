import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { CartProvider } from "@/components/CartProvider";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ASUKA SPIRIT — L’innovation pour tous.",
  description:
    "Ordinateurs, lunettes, montres et moniteurs pensés pour durer. Livrés en 48 h à Cotonou, payables en plusieurs fois.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${montserrat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-fond text-encre font-sans">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}

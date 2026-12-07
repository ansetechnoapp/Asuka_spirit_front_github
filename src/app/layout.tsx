import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ASUKA",
  description: "L’innovation pour tous.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}

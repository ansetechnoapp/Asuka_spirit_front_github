import React from "react";
import { Header } from "@/components/Header";
import { ActualitesClient } from "@/components/ActualitesClient";
import { Footer } from "@/components/Footer";

export default function ActualitesPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-fond text-encre">
      <Header />
      <ActualitesClient />
      <Footer />
    </div>
  );
}

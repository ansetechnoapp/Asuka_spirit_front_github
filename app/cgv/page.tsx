import React from "react";
import { Header } from "@/components/Header";
import { LegalCgvClient } from "@/components/LegalCgvClient";
import { Footer } from "@/components/Footer";

export default function CgvPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-fond text-encre">
      <Header />
      <LegalCgvClient />
      <Footer />
    </div>
  );
}

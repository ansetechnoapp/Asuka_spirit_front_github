import React from "react";
import { Header } from "@/components/Header";
import { ServicesClient } from "@/components/ServicesClient";
import { Footer } from "@/components/Footer";

export default function ServicesPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-fond text-encre">
      <Header />
      <ServicesClient />
      <Footer />
    </div>
  );
}

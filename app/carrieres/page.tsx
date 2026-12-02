import React from "react";
import { Header } from "@/components/Header";
import { CarrieresClient } from "@/components/CarrieresClient";
import { Footer } from "@/components/Footer";

export default function CarrieresPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-fond text-encre">
      <Header />
      <CarrieresClient />
      <Footer />
    </div>
  );
}

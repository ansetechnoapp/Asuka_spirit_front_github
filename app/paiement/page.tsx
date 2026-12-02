import React from "react";
import { Header } from "@/components/Header";
import { CheckoutClient } from "@/components/CheckoutClient";
import { Footer } from "@/components/Footer";

export default function PaiementPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-fond text-encre">
      <Header />
      <main className="flex flex-1 flex-col">
        <CheckoutClient />
      </main>
      <div className="hidden md:block">
        <Footer />
      </div>
    </div>
  );
}

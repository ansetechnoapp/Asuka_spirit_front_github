import React from "react";
import { Header } from "@/components/Header";
import { ContactClient } from "@/components/ContactClient";
import { Footer } from "@/components/Footer";

export default function ContactPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-fond text-encre">
      <Header />
      <ContactClient />
      <Footer />
    </div>
  );
}

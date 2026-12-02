import React from "react";
import { Header } from "@/components/Header";
import { ConfirmationClient } from "@/components/ConfirmationClient";
import { Footer } from "@/components/Footer";

export default function ConfirmationPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-fond text-encre">
      <Header />
      <main className="flex flex-1 flex-col">
        <ConfirmationClient />
      </main>
      <Footer />
    </div>
  );
}

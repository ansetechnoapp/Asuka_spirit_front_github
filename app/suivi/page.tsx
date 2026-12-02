import React from "react";
import { Header } from "@/components/Header";
import { OrderTrackingClient } from "@/components/OrderTrackingClient";
import { Footer } from "@/components/Footer";

export default function SuiviPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-fond text-encre">
      <Header />
      <main className="flex flex-1 flex-col">
        <OrderTrackingClient />
      </main>
      <Footer />
    </div>
  );
}

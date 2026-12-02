import React from "react";
import { Header } from "@/components/Header";
import { CartClient } from "@/components/CartClient";

export default function PanierPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-fond text-encre">
      <Header />
      <main className="flex flex-1 flex-col">
        <CartClient />
      </main>
    </div>
  );
}

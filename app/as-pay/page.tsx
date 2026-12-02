import React from "react";
import { Header } from "@/components/Header";
import { AsPaySimulator } from "@/components/AsPaySimulator";
import { Footer } from "@/components/Footer";

export default function AsPayPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-fond text-encre">
      <Header />
      <main className="mx-auto flex w-full max-w-[1512px] flex-1 flex-col px-[20px] pb-[48px] pt-[24px] md:px-[40px] desktop:px-[40px] desktop:pb-[96px] desktop:pt-[40px] xl:px-[98px]">
        <AsPaySimulator />
      </main>
      <Footer />
    </div>
  );
}

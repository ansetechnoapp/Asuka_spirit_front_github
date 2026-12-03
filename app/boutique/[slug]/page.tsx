import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import {
  getAdjacentProducts,
  getProductBySlug,
  PRODUCTS,
} from "@/data/boutique";
import { Header } from "@/components/Header";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { Footer } from "@/components/Footer";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

async function ProductContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const { prev, next } = getAdjacentProducts(product.slug);

  return (
    <ProductDetailClient
      product={product}
      prevProduct={prev}
      nextProduct={next}
    />
  );
}

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-fond text-encre">
      <Header />
      <main className="flex flex-1 flex-col">
        <Suspense fallback={<div className="min-h-[calc(100vh-71px)] bg-fond" />}>
          <ProductContent params={params} />
        </Suspense>
      </main>
      {/* Footer affiche sur Mobile & Tablette (la maquette Desktop 1512x982 est un showcase plein ecran sans footer) */}
      <div className="desktop:hidden">
        <Footer />
      </div>
    </div>
  );
}

import React from "react";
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

export default async function ProductPage({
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
    <div className="flex min-h-full flex-1 flex-col bg-fond text-encre">
      <Header />
      <main className="flex flex-1 flex-col">
        <ProductDetailClient
          product={product}
          prevProduct={prev}
          nextProduct={next}
        />
      </main>
      {/* Footer affiché sur Mobile & Tablette (la maquette Desktop 1512x982 est un showcase plein écran sans footer) */}
      <div className="desktop:hidden">
        <Footer />
      </div>
    </div>
  );
}

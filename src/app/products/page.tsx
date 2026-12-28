import type { Metadata } from "next";
import ProductsContent from "./ProductsContent";

export const metadata: Metadata = {
  title: "Products | Tianqi Packaging Product Catalogue",
  description:
    "Browse Tianqi's custom packaging catalogue by category: custom paper boxes, tarot and playing cards, notebooks, envelopes and instruction manuals.",
};

export default function ProductsPage() {
  return <ProductsContent />;
}

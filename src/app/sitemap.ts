import type { MetadataRoute } from "next";
import { productCategories } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = productCategories.flatMap(category =>
    category.subcategories.map(item => `/products/${category.slug}/${item.slug}`)
  );
  return ["/", "/products", "/about", "/finishes", "/contact", ...paths]
    .map(path => ({ url: "https://tianqipack.com" + path }));
}

"use client";

import { ManualExplorer, PrintNote } from "./PrintDetails";
import { designs } from "./designs";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import {
  getLocalizedProductSubcategoryResult,
  getProductSubcategory,
} from "@/data/products";

type ProductDetailContentProps = {
  product: NonNullable<ReturnType<typeof getProductSubcategory>>;
  galleryImages: Array<{ src: string; alt: string }>;
};

// Illustrative dimensions only. Gallery images are not to scale.
const exampleSizes: Record<string, string[]> = {
  "cosmetics-box": ["45 × 45 × 120", "180 × 120 × 50", "240 × 180 × 80"],
  "watch-box": ["100 × 100 × 75", "160 × 110 × 80", "250 × 70 × 40"],
  "jewelry-box": ["50 × 50 × 40", "90 × 90 × 35", "220 × 55 × 30"],
  "gifts-box": ["100 × 100 × 60", "200 × 150 × 80", "300 × 220 × 100"],
  "electronics-box": ["90 × 90 × 45", "160 × 90 × 45", "220 × 160 × 70"],
  "calendar-box": ["240 × 180 × 50", "300 × 300 × 70", "400 × 300 × 90"],
  "tarot-cards": ["60 × 100", "70 × 120", "80 × 140"],
  "playing-cards": ["57 × 89", "63 × 88", "70 × 100"],
  notebook: ["90 × 140", "148 × 210", "210 × 297"],
  "diy-cards": ["100 × 150", "140 × 140", "148 × 210"],
  envelope: ["110 × 220", "114 × 162", "162 × 229"],
  "instruction-manual": ["74 × 105", "105 × 148", "148 × 210"],
};

const pageCopy = {
  en: {
    back: "Back to Products",
    quote: "Get a Quote",
    galleryTag: "Product Gallery",
    examples: "Examples",
    galleryText:
      "Compare designs and shapes below. These AI concepts are not to scale. Choose a reference and specify your own dimensions when requesting a quote.",
    briefTag: "Product Brief",
    briefTitle: "Custom Scope",
    oem: "OEM / ODM",
    applications: "Applications",
    structures: "Structures",
    finishes: "Finishes",
    flow: "Development Flow",
    workflow: ["Structure", "Material", "Print", "Finish", "Insert"],
    applicationsList: "Applications",
    structuresList: "Structure Options",
    finishesList: "Finishing Options",
    moreIn: "More in",
    related: "Related Product Types",
    catalogue: "Full catalogue",
  },
  cn: {
    back: "返回产品目录",
    quote: "获取报价",
    galleryTag: "产品图库",
    examples: "案例展示",
    galleryText:
      "可对比不同设计和外形。以下 AI 示意图不按实际比例展示，询价时可选定款式并填写所需尺寸。",
    briefTag: "产品概要",
    briefTitle: "定制范围",
    oem: "OEM / ODM",
    applications: "应用场景",
    structures: "结构方案",
    finishes: "表面工艺",
    flow: "开发流程",
    workflow: ["结构", "材料", "印刷", "工艺", "内托"],
    applicationsList: "应用场景",
    structuresList: "结构选项",
    finishesList: "工艺选项",
    moreIn: "更多",
    related: "相关产品小类",
    catalogue: "完整目录",
  },
} as const;

export default function ProductDetailContent({
  product,
  galleryImages,
}: ProductDetailContentProps) {
  const { lang } = useLang();
  const copy = pageCopy[lang];
  const { category, subcategory } = getLocalizedProductSubcategoryResult(product, lang);
  const collection = designs[subcategory.slug];
  const files = new Map(galleryImages.map((image) => [image.src.split("/").pop(), image.src]));
  const cards = collection ? collection.items.map(({ ref, en, cn }) => ({
    ref,
    name: lang === "cn" ? cn : en,
    src: files.get(`ai-example-${String(ref).padStart(2, "0")}.jpg`),
    tile: ref >= 13 ? ref - 13 : null,
  })) : galleryImages.map(({ src, alt }, index) => ({
    ref: index + 1, name: alt, src, tile: null,
  }));
  const sizes = exampleSizes[subcategory.slug];
  const siblingSubcategories = category.subcategories.filter(
    (item) => item.slug !== subcategory.slug,
  );

  return (
    <main className="min-h-screen pt-20">
      <section className="bg-[#eaf4f1] py-7 md:py-10">
        <div className="container mx-auto px-5 md:px-6">
          <Link href="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-teal-800 hover:underline">
            <ArrowLeft size={16} /> {copy.back}
          </Link>
          <div className="mt-5 grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-[#103d42] md:text-5xl">{subcategory.name}</h1>
              <p className="mt-3 text-gray-600">{subcategory.summary}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href={`/contact?product=${subcategory.slug}`} className="inline-flex items-center gap-2 rounded-full bg-[#103d42] px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800">
                  {copy.quote} <ArrowRight size={16} />
                </Link>
                <Link href={`/contact?intent=sample&product=${subcategory.slug}`} className="rounded-full border border-[#103d42] px-5 py-3 text-sm font-semibold text-[#103d42] hover:bg-white">
                  {lang === "cn" ? "申请打样" : "Request a sample"}
                </Link>
              </div>
            </div>
            <div className="rounded-2xl bg-white p-5">
              <BriefColumn title={copy.structuresList} items={subcategory.options} />
              {sizes && (
                <div className="mt-4 border-t border-stone-100 pt-4">
                  <BriefColumn title={lang === "cn" ? "尺寸示例（毫米，可定制）" : "Example sizes (mm) · Custom sizes available"} items={sizes} />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {subcategory.slug === "instruction-manual" && <ManualExplorer cn={lang === "cn"} />}
      <section id="gallery" className="scroll-mt-20 bg-white py-9">
        <div className="container mx-auto px-6">
          <div className="mb-8 max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-widest text-teal-800">
              {copy.galleryTag}
            </p>
            <h2 className="mt-2 text-2xl font-bold text-primary md:text-3xl">
              {subcategory.name} {copy.examples}
            </h2>
            <p className="mt-3 text-gray-500">{copy.galleryText}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 xl:gap-5">
            {cards.map(({ ref, name, src, tile }) => (
              <article key={ref} className="flex flex-col overflow-hidden rounded-2xl border border-stone-200">
                <div className="relative aspect-square overflow-hidden bg-stone-100">
                  {tile !== null ? (
                    <div
                      role="img"
                      aria-label={name}
                      className="absolute -inset-[1%] bg-no-repeat"
                      style={{
                        backgroundImage: `url(${collection.sheet})`,
                        backgroundSize: "200% 200%",
                        backgroundPosition: `${tile % 2 * 100}% ${Math.floor(tile / 2) * 100}%`,
                      }}
                    />
                  ) : src && (
                    <Image src={src} alt={name} fill className="object-contain"
                      quality={88} sizes="(min-width: 768px) 25vw, 50vw" />
                  )}
                  <span className="absolute bottom-2 left-2 rounded bg-black/70 px-2 py-1 text-xs text-white">#{ref}</span>
                </div>
                <h3 className="px-3 pt-3 text-sm font-semibold text-[#103d42] sm:text-base">{name}</h3>
                <PrintNote slug={subcategory.slug} id={ref} cn={lang === "cn"} />
                <Link href={`/contact?product=${subcategory.slug}&ref=${ref}`} className="mt-auto flex items-center justify-between gap-1 p-3 text-xs font-medium text-teal-800 hover:bg-[#eaf4f1] sm:text-sm">
                  {lang === "cn" ? "按此款询价" : "Quote this design"} <ArrowRight size={16}/>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6">
        <p className="mb-6 max-w-3xl leading-relaxed text-gray-600">{subcategory.description}</p>
        <ProductBriefPanel
          applications={subcategory.applications}
          copy={copy}
          finishes={subcategory.finishes}
          options={subcategory.options}
        />
      </section>

      <section className="bg-stone-50 py-20">
        <div className="container mx-auto px-6">
          <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-teal-800">
                {copy.moreIn} {category.menuName}
              </p>
              <h2 className="mt-2 text-3xl font-bold text-primary">
                {copy.related}
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary hover:text-accent"
            >
              {copy.catalogue}
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {siblingSubcategories.map((item) => (
              <Link
                key={item.slug}
                href={`/products/${category.slug}/${item.slug}`}
                className="group overflow-hidden rounded-lg bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-square">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-contain"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-primary">{item.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function ProductBriefPanel({
  applications,
  copy,
  finishes,
  options,
}: {
  applications: string[];
  copy: typeof pageCopy.en | typeof pageCopy.cn;
  finishes: string[];
  options: string[];
}) {
  return (
    <div className="rounded-lg border border-primary/10 bg-white p-6 shadow-xl shadow-black/5">
      <div className="flex items-center justify-between gap-4 border-b border-gray-100 pb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-teal-800">
            {copy.briefTag}
          </p>
          <h2 className="mt-2 text-2xl font-bold text-primary">
            {copy.briefTitle}
          </h2>
        </div>
        <div className="rounded-full bg-primary px-4 py-2 text-xs font-bold uppercase tracking-widest text-white">
          {copy.oem}
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <BriefColumn title={copy.applications} items={applications} />
        <BriefColumn title={copy.structures} items={options} />
        <BriefColumn title={copy.finishes} items={finishes} />
      </div>

      <div className="mt-7 rounded-lg bg-stone-50 p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
          {copy.flow}
        </p>
        <div className="mt-4 grid grid-cols-5 gap-2">
          {copy.workflow.map((step, index) => (
            <div key={step} className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                  {index + 1}
                </span>
                {index < copy.workflow.length - 1 && (
                  <span className="h-px flex-1 bg-primary/20" />
                )}
              </div>
              <p className="mt-2 text-xs font-semibold text-primary">
                {step}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BriefColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-sm font-bold text-primary">{title}</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="rounded-full border border-gray-200 px-3 py-1 text-xs font-medium text-gray-600"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

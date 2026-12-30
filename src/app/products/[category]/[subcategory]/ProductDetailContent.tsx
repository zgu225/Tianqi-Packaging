"use client";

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

const pageCopy = {
  en: {
    back: "Back to Products",
    quote: "Get a Quote",
    galleryTag: "Product Gallery",
    examples: "Examples",
    galleryText:
      "These AI-generated concepts illustrate design options. Include the reference number in your inquiry and confirm materials and colours with a sample.",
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
      "以下 AI 生成的设计示意图供选型参考。询价时可注明图片编号，实际材质与颜色请以确认样为准。",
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
  const siblingSubcategories = category.subcategories.filter(
    (item) => item.slug !== subcategory.slug,
  );

  return (
    <main className="min-h-screen pt-20">
      <section className="bg-[#eaf4f1] py-12">
        <div className="container mx-auto px-6">
          <Link
            href="/products"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent"
          >
            <ArrowLeft size={16} />
            {copy.back}
          </Link>

          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-teal-800">
                {category.name}
              </p>
              <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight leading-tight text-[#103d42]">
                {subcategory.name}
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-gray-600">
                {subcategory.description}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/contact?product=${subcategory.slug}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#103d42] px-7 py-3 text-sm font-semibold text-white transition hover:bg-accent hover:text-accent-foreground"
                >
                  {copy.quote}
                  <ArrowRight size={16} />
                </Link>
                <Link href={`/contact?intent=sample&product=${subcategory.slug}`} className="rounded-full border border-[#103d42] px-6 py-3 text-center text-sm font-semibold text-[#103d42] hover:bg-white">
                  {lang==="cn" ? "申请打样" : "Request a sample"}
                </Link>
              </div>
            </div>

            <a href="#gallery" className="group relative mx-auto block aspect-square w-full max-w-lg overflow-hidden rounded-2xl bg-stone-200">
              <Image src={subcategory.image} alt={subcategory.name} fill priority
                sizes="(min-width: 560px) 512px, 94vw"
                className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
              <span className="absolute bottom-4 left-4 rounded-full bg-primary/90 px-4 py-2 text-sm font-medium text-white">
                {lang === "cn" ? "查看设计参考" : "View design concepts"} · {galleryImages.length} ↓
              </span>
            </a>
          </div>
        </div>
      </section>

      <section id="gallery" className="scroll-mt-20 bg-white py-16">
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

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {galleryImages.map((image, index) => (
              <article key={image.src} className="overflow-hidden rounded-2xl border border-stone-200">
              <a
                href={image.src}
                target="_blank"
                rel="noreferrer"
                className="group relative block overflow-hidden bg-stone-100"
              >
                <div className="relative aspect-square">
                  <Image
                    src={image.src}
                    alt={`${subcategory.name} #${index + 1}`}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    quality={82}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  />
                  <span className="absolute bottom-3 left-3 rounded bg-black/75 px-2 py-1 text-xs text-white">#{index + 1}</span>
                </div>
              </a>
              <Link href={`/contact?product=${subcategory.slug}&ref=${index+1}`} className="flex items-center justify-between gap-1 p-4 text-sm font-semibold text-[#103d42] hover:bg-[#eaf4f1]">
                {lang==="cn" ? "按此款询价" : "Quote this design"} <ArrowRight size={16}/>
              </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6">
            <ProductBriefPanel
              applications={subcategory.applications}
              copy={copy}
              finishes={subcategory.finishes}
              options={subcategory.options}
            />
      </section>

      <section className="bg-white py-20">
        <div className="container mx-auto grid gap-10 px-6 lg:grid-cols-3">
          <DetailList title={copy.applicationsList} items={subcategory.applications} />
          <DetailList title={copy.structuresList} items={subcategory.options} />
          <DetailList title={copy.finishesList} items={subcategory.finishes} />
        </div>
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

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-primary">{item.name}</h3>
                  <p className="mt-2 text-sm text-gray-500">{item.summary}</p>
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

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-lg border border-gray-100 bg-white p-7 shadow-sm">
      <h2 className="text-lg font-bold text-primary">{title}</h2>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm text-gray-600">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

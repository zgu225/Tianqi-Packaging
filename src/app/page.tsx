"use client";

import Image from "next/image";
import Link from "next/link";
import FAQ from "@/components/FAQ";
import ScrollReveal from "@/components/ScrollReveal";
import { useLang } from "@/context/LanguageContext";
import { getLocalizedProductCategories } from "@/data/products";
import { translations } from "@/lib/translations";

import beauty from "./beauty.jpg";
import food from "./food.jpg";
import tech from "./tech.jpg";
import jewelry from "./jewelry.jpg";
import fashion from "./fashion.jpg";
import mailer from "./mailer.jpg";
import kraft from "./kraft.jpg";
import swatch from "./swatch.jpg";

const industryPhotos = [
  { src: beauty, en: "Ivory skincare box with a fitted serum and cream insert", cn: "带精华瓶和面霜内托的米白色护肤礼盒" },
  { src: food, en: "Matching sage green tea tube and folding carton", cn: "鼠尾草绿茶叶纸罐与折叠纸盒" },
  { src: tech, en: "Navy earbud box with a moulded paper tray", cn: "带纸浆模塑内托的深蓝色耳机盒" },
  { src: jewelry, en: "Pendant necklace in a navy presentation box", cn: "配有浅色衬垫的深蓝色项链礼盒" },
  { src: fashion, en: "Ivory garment box with tissue wrap and ribbon", cn: "配有薄纸与缎带的米白色服装盒" },
  { src: mailer, en: "Corrugated mailer with a honeycomb paper wrap", cn: "用蜂窝纸缓冲的瓦楞邮寄盒" },
];

export default function Home() {
  const { lang } = useLang();
  const t = translations[lang].home;
  const productCategories = getLocalizedProductCategories(lang);
  const cn = lang === "cn";
  const checks = cn ? [
    ["核对尺寸与结构", "用实物试装，检查内托是否固定产品、盒盖能否顺畅开合。卡牌套盒还要预留说明书和整副牌的厚度。"],
    ["检查文字与工艺", "逐面核对文案、条码和折线位置。把烫金、压纹或局部 UV 的区域单独标出，确认哪些效果需要实物打样。"],
    ["确认交付计划", "记录样品版本、每款数量和收货地。样品、设计稿及订单细节确认后，常规大货生产约需 20–25 天，运输时间另计。"]
  ] : [
    ["Test the fit", "Pack the actual product. Check that the insert holds it securely and the lid closes easily. For card boxes, include the full deck and booklet."],
    ["Review the artwork", "Check the copy, barcodes and fold lines on each panel. Mark foil, embossing and spot UV areas separately and ask which finishes need a physical proof."],
    ["Plan delivery", "Record the approved sample version, quantity per design and destination. Allow about 20–25 days for standard production after sample, artwork and order approval, plus transit time."]
  ];

  return (
    <main className="min-h-screen">
      {/* ── Hero ── */}
      <section className="bg-primary text-white">
        <div className="container mx-auto grid items-center gap-10 px-6 pb-14 pt-32 lg:grid-cols-2 lg:gap-16 lg:py-24 lg:pt-36">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{t.hero.badge}</p>
            <h1 className="my-6 text-4xl font-bold tracking-tight sm:text-5xl xl:text-6xl !leading-[1.12]">
              {t.hero.h1a}<br /><span className="text-accent">{t.hero.h1b}</span>
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-stone-300">{t.hero.p}</p>
            <div className="mt-8 flex flex-wrap gap-3 text-center font-semibold">
              <Link href="/contact" className="rounded-full bg-accent px-6 py-3 text-primary hover:bg-white">{t.hero.cta1}</Link>
              <Link href="/products" className="rounded-full border border-white/50 px-6 py-3 hover:bg-white hover:text-primary">{t.hero.cta2}</Link>
            </div>
          </div>
          <Link href="/products/paper-box/gifts-box" className="group relative block aspect-square overflow-hidden rounded-2xl">
            <Image src="/products/paper-box/gifts-box/ai-example-01.jpg" alt={cn ? "深蓝色礼盒与笔记本套装示意图" : "Navy gift box concept with a fitted notebook and pen insert"} fill priority sizes="(min-width: 1024px) 46vw, 95vw" className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
            <span className="absolute bottom-5 left-5 rounded-full bg-primary/90 px-5 py-3 text-sm">{cn ? "礼盒设计参考" : "Gift box concepts"} →</span>
          </Link>
        </div>
      </section>

      {/* ── Trust Stats Bar ── */}
      <section className="bg-accent py-8">
        <ScrollReveal className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {t.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
                <p className="text-sm font-medium text-primary/70 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* ── Product Categories ── */}
      <section className="py-24 bg-white">
        <ScrollReveal className="container mx-auto px-6">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="text-amber-800 text-sm font-bold uppercase tracking-widest">{t.products.tagline}</span>
            <h2 className="text-4xl font-bold mt-3 mb-4 text-primary">{t.products.h2}</h2>
            <p className="text-gray-500">{t.products.p}</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {productCategories.map((category) => (
              <Link
                key={category.slug}
                href={`/products#${category.slug}`}
                className="group relative overflow-hidden rounded-2xl bg-stone-100 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="relative aspect-square">
                  <Image src={category.image} alt={category.name} fill sizes="(min-width: 1024px) 33vw, 95vw"
                    className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-800">{category.menuName}</span>
                  <h3 className="mt-1 text-2xl font-bold text-primary">{category.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-500">{category.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.subcategories.map((subcategory) => (
                      <span
                        key={subcategory.slug}
                        className="rounded-full border border-gray-200 bg-white/70 px-3 py-1 text-xs font-medium text-gray-600"
                      >
                        {subcategory.name}
                      </span>
                    ))}
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary transition group-hover:text-amber-800">
                    {t.products.learnMore}
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/products" className="inline-block border-2 border-primary text-primary px-8 py-3 rounded-full font-semibold hover:bg-primary hover:text-white transition">
              {t.products.browseCta}
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* ── Why Tianqi ── */}
      <section className="py-24 bg-stone-50">
        <ScrollReveal className="container mx-auto px-6">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="text-amber-800 text-sm font-bold uppercase tracking-widest">{t.why.tagline}</span>
            <h2 className="text-4xl font-bold mt-3 mb-4 text-primary">{t.why.h2}</h2>
            <p className="text-gray-500">{t.why.p}</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {t.why.pillars.map((p) => (
              <div key={p.title} className="group p-8 bg-white rounded-2xl hover:shadow-xl border border-transparent hover:border-gray-100 transition-all duration-300">
                <div className="text-4xl mb-6 w-16 h-16 bg-stone-50 rounded-2xl flex items-center justify-center group-hover:scale-110 transition">
                  {p.icon}
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{p.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* ── Industries ── */}
      <section className="py-24 bg-white">
        <ScrollReveal className="container mx-auto px-6">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="text-amber-800 text-sm font-bold uppercase tracking-widest">{t.industries.tagline}</span>
            <h2 className="text-4xl font-bold mt-3 mb-4 text-primary">{t.industries.h2}</h2>
            <p className="text-gray-500">{t.industries.p}</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.industries.items.map((ind, index) => {
              const photo = industryPhotos[index];
              return (
                <article key={ind.name} className="overflow-hidden rounded-2xl bg-stone-50">
                  <div className="relative aspect-[3/2] bg-stone-200">
                    <Image src={photo.src} alt={photo[lang]} fill placeholder="blur"
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 95vw" className="object-cover" />
                  </div>
                  <div className="p-6">
                    <h3 className="mb-1 text-lg font-bold text-primary">{ind.name}</h3>
                    <p className="text-sm leading-6 text-stone-600">{ind.examples}</p>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-5 text-center text-xs text-stone-500">
            {cn ? "图为 AI 生成的包装设计示意，材质与工艺以实物样品为准。" : "AI-generated packaging concepts. Confirm materials and finishes with a physical sample."}
          </p>
        </ScrollReveal>
      </section>

      {/* ── Process ── */}
      <section className="py-24 bg-primary text-white overflow-hidden">
        <ScrollReveal className="container mx-auto px-6">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="text-accent text-sm font-bold uppercase tracking-widest">{t.process.tagline}</span>
            <h2 className="text-4xl font-bold mt-3 mb-4">{t.process.h2}</h2>
            <p className="text-gray-400">{t.process.p}</p>
          </div>
          <div className="grid md:grid-cols-5 gap-4 relative">
            <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-px bg-white/10" />
            {t.process.steps.map((step, i) => (
              <div key={i} className="relative flex flex-col items-center text-center p-4">
                <div className="w-16 h-16 rounded-full border-2 border-accent flex items-center justify-center mb-6 bg-primary z-10">
                  <span className="text-accent font-bold text-lg">{step.number}</span>
                </div>
                <h4 className="font-bold text-lg mb-2">{step.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/contact" className="bg-accent text-accent-foreground px-8 py-4 rounded-full font-semibold hover:opacity-90 transition">
              {t.process.cta}
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* ── Sustainability ── */}
      <section id="sustainability" className="py-24 bg-stone-100">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <ScrollReveal className="md:w-1/2">
              <span className="text-amber-800 text-sm font-bold uppercase tracking-widest">{t.sustainability.tagline}</span>
              <h2 className="text-4xl font-bold mt-3 mb-6 text-primary">{t.sustainability.h2}</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">{t.sustainability.p}</p>
              <ul className="space-y-4">
                {t.sustainability.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-700">
                    <span className="w-5 h-5 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
            <ScrollReveal className="md:w-1/2 relative aspect-[3/2] self-center w-full rounded-2xl overflow-hidden" delay={0.15}>
              <Image src={kraft} alt={cn ? "牛皮纸折叠盒与抽屉盒" : "Kraft folding carton and matching drawer box"} fill placeholder="blur"
                sizes="(min-width: 768px) 48vw, 95vw" className="object-cover" />
              <div className="absolute bottom-3 left-3 right-3 grid grid-cols-3 gap-2">
                {t.sustainability.badges.map((badge) => (
                  <div key={badge} className="bg-black/60 backdrop-blur-md border border-white/20 rounded-lg px-1 py-2 text-white text-center text-xs font-semibold">
                    {badge}
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Material Library ── */}
      <section className="py-24 bg-stone-900 text-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <ScrollReveal className="md:w-1/2 relative aspect-[3/2] self-center w-full rounded-2xl overflow-hidden order-2 md:order-1" delay={0.15}>
              <Image src={swatch} alt={cn ? "牛皮纸、布纹纸与不同色彩的纸张样卡" : "Fan of kraft, linen-textured and coloured paper samples"} fill placeholder="blur"
                sizes="(min-width: 768px) 48vw, 95vw" className="object-cover" />
              <div className="absolute bottom-6 left-6 bg-black/70 backdrop-blur-md border border-white/10 rounded-lg px-4 py-2">
                <p className="font-mono text-xs tracking-widest text-white/70">{t.materials.sample}</p>
              </div>
            </ScrollReveal>
            <ScrollReveal className="md:w-1/2 order-1 md:order-2">
              <span className="text-accent text-sm font-bold uppercase tracking-widest">{t.materials.tagline}</span>
              <h2 className="text-4xl font-bold mt-3 mb-6">{t.materials.h2}</h2>
              <p className="text-gray-400 mb-8 leading-relaxed">{t.materials.p}</p>
              <ul className="space-y-4 text-gray-400">
                {t.materials.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="inline-block mt-8 text-accent border-b border-accent pb-1 text-sm font-semibold hover:opacity-70 transition">
                {t.materials.cta}
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-20" id="sample-guide" style={{ scrollMarginTop: 80 }}>
        <div className="container mx-auto px-6">
          <p className="text-sm font-bold uppercase tracking-widest text-amber-800">{cn ? "样品确认清单" : "Sample checklist"}</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">{cn ? "量产前，先确认这三件事" : "What to check before production"}</h2>
          <ol className="my-10 grid gap-8 md:grid-cols-3">
            {checks.map(([title, detail], index) => (
              <li key={title} className="border-t-2 border-accent pt-5">
                <h3 className="mb-3 text-xl font-semibold"><span className="mr-3 text-amber-800">0{index+1}</span>{title}</h3>
                <p className="leading-7 text-stone-600">{detail}</p>
              </li>
            ))}
          </ol>
          <Link href="/finishes" className="font-semibold underline underline-offset-4">{cn ? "比较不同表面工艺" : "Compare print finishes"} →</Link>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24 bg-stone-50">
        <ScrollReveal className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-amber-800 text-sm font-bold uppercase tracking-widest">{t.faq.tagline}</span>
              <h2 className="text-4xl font-bold mt-3 text-primary">{t.faq.h2}</h2>
            </div>
            <FAQ />
          </div>
        </ScrollReveal>
      </section>

      {/* ── Final CTA Banner ── */}
      <section className="py-20 bg-accent">
        <ScrollReveal className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">{t.cta.h2}</h2>
          <p className="text-primary/70 text-lg mb-10 max-w-xl mx-auto">{t.cta.p}</p>
          <div className="flex gap-4 justify-center flex-col sm:flex-row">
            <Link href="/contact" className="bg-primary text-white px-8 py-4 rounded-full font-semibold hover:opacity-90 transition shadow-lg">
              {t.cta.cta1}
            </Link>
            <Link href="/contact?intent=sample" className="border-2 border-primary/30 text-primary px-8 py-4 rounded-full font-semibold hover:border-primary transition">
              {t.cta.cta2}
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}

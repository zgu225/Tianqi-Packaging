"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, Boxes, Ruler, PackageCheck, Truck } from "lucide-react";
import collection from "./collection.jpg";
import { solutions } from "./solutions";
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
  const [family, setFamily] = useState(0);
  const current = productCategories[family];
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
    <main className="min-h-screen pt-20 text-[#102f36]">
      <section className="relative mx-auto max-w-[1800px] overflow-hidden bg-[#fcebd6]">
        <div className="absolute inset-y-0 right-0 hidden w-[86%] lg:block">
          <Image src={collection} alt="" fill priority className="object-cover object-right" sizes="(min-width:1024px) 86vw, 148vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#fcebd6] via-transparent to-transparent" />
        </div>
        <div className="relative mx-auto max-w-[1560px] px-6 pt-10 sm:px-10 lg:flex lg:min-h-[max(468px,43vw)] lg:items-center lg:px-[5%] lg:py-12 2xl:min-h-[min(43vw,774px)]">
          <div className="lg:w-[40%]">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em]"><span className="h-2 w-2 rounded-full bg-[#d75932]"/>{t.hero.badge}</p>
            <h1 className="my-5 text-[clamp(2.4rem,4.4vw,4.9rem)] font-bold leading-[1.04] tracking-[-.055em]">
              {cn ? <>定制纸盒、卡牌<br/>与品牌文具</> : <>Custom boxes,<br/>card decks &amp;<br/>stationery</>}
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-[#395254] lg:max-w-[94%] xl:text-lg">{cn ? "从盒型、纸张到内托，按你的产品定制。先确认样品，再安排量产。" : "Choose the structure, paper and inserts for your product. Review a sample before we start production."}</p>
            <div className="mt-7 flex flex-wrap items-center gap-5 text-sm font-semibold">
              <Link href="/contact" className="inline-flex items-center gap-3 rounded-full bg-[#103d42] px-6 py-4 text-white hover:bg-[#205b60]">{t.hero.cta1}<ArrowRight size={17}/></Link>
              <Link href="/products" className="border-b border-current py-1">{t.hero.cta2}</Link>
            </div>
          </div>
        </div>
        <div className="relative mt-5 aspect-[1.36] lg:hidden">
          <Image src={collection} alt="" fill priority sizes="(min-width:1024px) 86vw, 148vw" className="object-cover object-right" />
          <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-[#fcebd6]" />
        </div>
      </section>
      <div className="border-b bg-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-5 px-6 py-6 text-sm font-medium md:grid-cols-4">
          {[Boxes,Ruler,PackageCheck,Truck].map((Icon,i) => (
            <div key={i} className="flex items-center gap-3 md:justify-center">
              <Icon size={24} strokeWidth={1.6} className="shrink-0 text-[#226364]"/>
              {(cn ? ["100 件起订，视规格而定","按产品尺寸定制","量产前打样","国际物流协调"] : ["Orders from 100 units","Made to measure","Pre-production samples","International shipping"])[i]}
            </div>
          ))}
        </div>
      </div>
      <section className="mx-auto max-w-[1440px] scroll-mt-20 px-6 py-16 sm:px-10" id="products">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{cn ? "按产品选购" : "Explore by product"}</h2>
          <Link href="/products" className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">{cn ? "全部产品" : "View full catalogue"}<ArrowRight size={16}/></Link>
        </div>
        <div className="my-7 flex flex-wrap gap-2">
          {productCategories.map((cat,i) => <button key={cat.slug} aria-pressed={family===i} onClick={()=>setFamily(i)}
            className={`rounded-full border px-4 py-2.5 text-sm font-semibold ${family===i ? "border-[#103d42] bg-[#103d42] text-white" : "border-stone-300 hover:bg-stone-100"}`}>
            {cn ? cat.name : ["Paper boxes","Card decks","Stationery"][i]}
          </button>)}
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 lg:grid-cols-6">
          {current.subcategories.map(item => <Link key={item.slug} href={`/products/${current.slug}/${item.slug}`} className="group">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-stone-100">
              <Image src={item.image} alt="" fill sizes="(min-width: 1024px) 16vw, 46vw" className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"/>
            </div>
            <span className="mt-3 flex items-center justify-between gap-1 text-sm font-semibold">{item.name}<ArrowUpRight className="shrink-0" size={16}/></span>
          </Link>)}
          {family!==0 && <div className="col-span-2 flex flex-col justify-center rounded-2xl bg-[#e9f3ef] p-6">
            <p className="mb-4 leading-relaxed">{current.description}</p>
            <Link className="font-bold underline underline-offset-4" href={`/products#${current.slug}`}>{cn ? "比较规格" : "Compare options"} →</Link>
          </div>}
        </div>
      </section>

      {/* ── Industries ── */}
      <section id="industries" className="scroll-mt-20 bg-[#f5f6f3] py-16">
        <ScrollReveal className="container mx-auto px-6">
          <div className="mb-9 max-w-2xl">
            <span className="text-amber-800 text-sm font-bold uppercase tracking-widest">{t.industries.tagline}</span>
            <h2 className="text-4xl font-bold mt-3 mb-4 text-primary">{cn ? "按行业选择包装方案" : "Explore by industry"}</h2>

          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.industries.items.map((ind, index) => {
              const photo = industryPhotos[index];
              const solution = solutions[index];
              return (
                <article key={ind.name} className="flex flex-col overflow-hidden rounded-2xl bg-white">
                  <div className="relative aspect-[3/2] bg-stone-200">
                    <Image src={photo.src} alt={photo[lang]} fill placeholder="blur"
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 95vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="mb-1 text-lg font-bold text-primary">{ind.name}</h3>
                    <p className="text-sm leading-6 text-stone-600">{solution[lang]}</p>
                    <Link href={`/contact?industry=${solution.key}&product=${solution.product}`} className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[#145657] hover:underline">
                      {cn ? "咨询此方案" : "Request a quote"} <ArrowRight size={16}/>
                    </Link>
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
      <section id="services" className="scroll-mt-20 bg-[#103d42] py-16 text-white">
        <ScrollReveal className="container mx-auto px-6">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="text-accent text-sm font-bold uppercase tracking-widest">{t.process.tagline}</span>
            <h2 className="text-4xl font-bold mt-3 mb-4">{t.process.h2}</h2>
            <p className="text-gray-300">{t.process.p}</p>
          </div>
          <div className="grid md:grid-cols-5 gap-4 relative">
            <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-px bg-white/10" />
            {t.process.steps.map((step, i) => (
              <div key={i} className="relative flex flex-col items-center text-center p-4">
                <div className="w-16 h-16 rounded-full border-2 border-accent flex items-center justify-center mb-6 bg-[#103d42] z-10">
                  <span className="text-accent font-bold text-lg">{step.number}</span>
                </div>
                <h4 className="font-bold text-lg mb-2">{step.title}</h4>
                <p className="text-gray-300 text-sm leading-relaxed">{step.desc}</p>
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
      <section className="py-24 bg-[#163b40] text-white overflow-hidden">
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
              <p className="text-gray-300 mb-8 leading-relaxed">{t.materials.p}</p>
              <ul className="space-y-4 text-gray-300">
                {t.materials.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/contact?intent=sample" className="inline-block mt-8 text-accent border-b border-accent pb-1 text-sm font-semibold hover:opacity-70 transition">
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
      <section className="py-16 bg-[#fcebd6]">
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

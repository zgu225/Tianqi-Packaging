"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Search, ArrowRight, X, Check, Plus } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { getLocalizedAllSubcategories, getLocalizedProductCategories } from "@/data/products";

export default function ProductsContent() {
  const { lang } = useLang();
  const cn = lang === "cn";
  const categories = getLocalizedProductCategories(lang);
  const items = getLocalizedAllSubcategories(lang);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [picks, setPicks] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => {
      const hash = location.hash.slice(1); if (hash === "comparison") return;
      setCategory(getLocalizedProductCategories("en").some(c => c.slug === hash) ? hash : "");
      setQ("");
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const choose = (key: string) => {
    setCategory(key);
    setQ("");
    window.history.replaceState(null, "", location.pathname + (key ? "#" + key : ""));
  };
  const matches = new Set((["en","cn"] as const).flatMap(language =>
    getLocalizedAllSubcategories(language).filter(item => {
      const text = [item.name, item.categoryName, item.summary, item.slug, ...item.applications, ...item.options, ...item.finishes].join(" ").toLowerCase();
      return q.trim().toLowerCase().split(/\s+/).every(word => text.includes(word));
    }).map(item => item.slug)
  ));
  const results = items.filter(item => matches.has(item.slug) && (!category || category === item.categorySlug));
  const toggle = (slug: string) => setPicks(prev => prev.includes(slug) ? prev.filter(p=>p!==slug) : [...prev,slug].slice(0,3));
  const selected = picks.map(slug => items.find(i=>i.slug===slug)!);

  return <main className="min-h-screen pt-20 text-[#103d42]">
    <div className="bg-[#eaf4f1]">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6 px-6 py-12 sm:px-10">
        <div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{cn ? "产品目录" : "Product catalogue"}</h1>
          <p className="mt-3 max-w-xl text-sm leading-6">{cn ? "可选最多三款产品，比较结构、用途与工艺，一次询价。" : "Compare up to three products and request a quote for your selection."}</p>
        </div>
        <label className="flex w-full max-w-md items-center gap-3 rounded-full border border-[#cadad5] bg-white px-5 py-4 focus-within:ring-2 focus-within:ring-teal-700">
          <Search size={19}/>
          <input type="search" aria-label={cn ? "搜索产品" : "Search products"} value={q} onChange={e=>setQ(e.target.value)} placeholder={cn ? "试试「珠宝」「烫金」或「笔记本」" : "Try jewelry, foil or notebook"} className="min-w-0 flex-1 bg-transparent outline-none"/>
        </label>
      </div>
    </div>
    <section className="mx-auto max-w-[1440px] px-6 py-9 sm:px-10">
      <div className="flex flex-wrap items-center gap-2">
        {[{slug:"",name:cn?"全部":"All products"}, ...categories].map(c=><button key={c.slug} onClick={()=>choose(c.slug)} aria-pressed={category===c.slug}
          className={`rounded-full border px-4 py-2.5 text-sm font-semibold ${category===c.slug?"border-[#103d42] bg-[#103d42] text-white":"hover:bg-stone-100"}`}>{c.name}</button>)}
        <span role="status" className="ml-auto text-sm text-stone-600">{results.length} {cn?"款产品":results.length===1?"product":"products"}</span>
      </div>
      {picks.length>0 && <section className="mt-6 scroll-mt-24 rounded-2xl bg-[#f6f6f2] p-5" id="comparison">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-bold">{cn?"已选产品":"Your selection"} · {picks.length}/3</h2>
          <Link className="rounded-full bg-[#103d42] px-5 py-3 text-sm font-semibold text-white" href={`/contact?product=${picks.join(",")}`}>{cn?"为所选产品询价":"Quote selected products"} →</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {selected.map(item=><article key={item.slug} className="rounded-xl bg-white p-4 text-sm">
            <div className="flex items-center justify-between gap-2"><strong>{item.name}</strong><button className="p-2" aria-label={(cn?"移除 ":"Remove ")+item.name} onClick={()=>toggle(item.slug)}><X size={16}/></button></div>
            <dl>{[item.applications,item.options,item.finishes].map((values,index)=><div key={index} className="mt-3"><dt className="font-medium">{(cn?["适用场景","结构","表面工艺"]:["Applications","Structure","Finishes"])[index]}</dt><dd className="text-stone-600">{values.join(" · ")}</dd></div>)}</dl>
          </article>)}
        </div>
      </section>}
      <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {results.map(item=>{
          const checked = picks.includes(item.slug);
          return <article key={item.slug} className="flex flex-col">
            <Link href={`/products/${item.categorySlug}/${item.slug}`} className="group">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-stone-100">
                <Image src={item.image} alt="" fill sizes="(min-width:1280px) 25vw,(min-width:1024px) 33vw,(min-width:640px) 50vw,95vw" className="object-cover transition duration-500 motion-safe:group-hover:scale-105"/>
              </div>
              <h2 className="mt-4 flex items-center justify-between text-xl font-bold">{item.name}<ArrowRight size={18}/></h2>
              <p className="mb-4 mt-2 text-sm leading-6 text-stone-600">{item.summary}</p>
            </Link>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-sm">
              <button disabled={!checked && picks.length===3} aria-pressed={checked} onClick={()=>toggle(item.slug)} className="flex items-center gap-1 py-2 disabled:opacity-40">
                {checked?<Check size={16}/>:<Plus size={16}/>}{checked?(cn?"已选择":"Selected"):(cn?"加入对比":"Compare")}
              </button>
              <Link className="rounded-full bg-[#eaf4f1] px-4 py-2 font-semibold hover:bg-amber-100" href={`/contact?product=${item.slug}`}>{cn?"获取报价":"Get a quote"}</Link>
            </div>
          </article>;
        })}
      </div>
      {!results.length && <div className="py-14 text-center"><p>{cn?"没有找到匹配产品。":"No matching products found."}</p><button onClick={()=>choose("")} className="mt-4 underline">{cn?"清除筛选":"Clear filters"}</button></div>}
      <div className="mt-12 flex flex-wrap justify-between gap-4 rounded-2xl bg-[#fcebd6] p-7 font-semibold">
        <p>{cn?"需要定制其他尺寸或结构？":"Need a different size or structure?"}</p>
        <Link href="/contact?product=other" className="underline">{cn?"描述你的需求":"Tell us about your project"} →</Link>
      </div>
    </section>
    {picks.length>0 && <button onClick={()=>document.getElementById("comparison")?.scrollIntoView({block:"start"})} className="fixed bottom-5 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#103d42] px-6 py-3 text-sm font-semibold text-white shadow-lg">{cn?"查看对比":"View selection"} ({picks.length}) ↑</button>}
  </main>;
}

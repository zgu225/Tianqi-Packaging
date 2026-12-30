"use client";

import { useState, useEffect } from "react";
import { solutions } from "../solutions";
import { Mail, MapPin, Clock } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";
import { useLang } from "@/context/LanguageContext";
import { translations } from "@/lib/translations";

import { getLocalizedAllSubcategories } from "@/data/products";

type FormData = {
  name: string; company: string; email: string;
  country: string; product: string; quantity: string; message: string;
};

const initialForm: FormData = { name: "", company: "", email: "", country: "", product: "", quantity: "", message: "" };

export default function ContactPage() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [extra, setExtra] = useState<string[]>([]);
  const [sector, setSector] = useState("");
  const [reference, setReference] = useState("");
  const [dimensions, setDimensions] = useState("");
  const [deadline, setDeadline] = useState("");
  const [draft, setDraft] = useState(false);
  const [sample, setSample] = useState(false);
  const [copied, setCopied] = useState(false);
  const { lang } = useLang();
  const cn = lang === "cn";
  const t = translations[lang].contactPage;
  const products = getLocalizedAllSubcategories(lang);
  const selected = products.find(item => item.slug === form.product);
  const product = selected?.name || (cn ? "其他 / 需要建议" : "Other / Need advice");
  const industry = solutions.find(item=>item.key===sector);
  const sectorName = industry ? translations[lang].home.industries.items[solutions.indexOf(industry)].name : "";
  const others = products.filter(item=>extra.includes(item.slug) && form.product!==item.slug);
  const quantity = form.quantity ? t.form.quantityOptions[Number(form.quantity)] : "";
  const request = sample ? (cn ? "申请打样" : "Sample request") : (cn ? "包装询价" : "Packaging quote");
  const hints = {
    "paper-box": cn ? "产品长 × 宽 × 高（毫米）、重量、内托与开合方式" : "Product L × W × H (mm), weight, insert and closure",
    "card-decks": cn ? "卡牌尺寸、每副张数、纸张厚度、套盒与说明书" : "Card size, cards per deck, stock, box and booklet",
    stationery: cn ? "成品尺寸、纸张、页数与装订方式（如适用）" : "Finished size, paper, page count and binding if applicable",
  };
  const hint = selected ? hints[selected.categorySlug as keyof typeof hints] : "";
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const valid = getLocalizedAllSubcategories("en").map(item=>item.slug);
    const slugs = Array.from(new Set(params.get("product")?.split(","))).filter(x=>valid.includes(x)||x==="other").slice(0,3);
    setForm(prev => ({...prev, product: slugs[0] || ""}));
    setExtra(slugs.slice(1));
    const ref = params.get("ref");
    if (slugs.length===1 && slugs[0]!=="other" && ref && /^[1-9]\d{0,2}$/.test(ref)) setReference(ref);
    setSector(params.get("industry") || "");
    setSample(params.get("intent") === "sample");
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name==="product") setReference("");
    setForm(prev => ({ ...prev, [name]: value }));
  };
  const subject = [request, product, form.company].join(" — ");
  const body = [
    [cn ? "姓名" : "Name", form.name],
    [cn ? "公司" : "Company", form.company],
    [cn ? "邮箱" : "Email", form.email],
    [cn ? "国家或地区" : "Country or region", form.country],
    [cn ? "行业" : "Industry", sectorName],
    [cn ? "产品" : "Products", [product, ...others.map(item=>item.name)].join(" / ")],
    [cn ? "图库编号" : "Design reference", reference && "#"+reference],
    [cn ? "尺寸" : "Dimensions", dimensions],
    [cn ? "期望到货日" : "Target delivery", deadline],
    [cn ? "数量" : "Quantity", quantity],
    [cn ? "项目详情" : "Project details", form.message],
  ].filter(([, value]) => value).map(([label, value]) => label + ": " + value).join("\n");
  const text = subject + "\n\n" + body;
  const mailto = "mailto:info@tianqipackaging.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCopied(false);
    setDraft(true);
  };

  return (
    <main className="min-h-screen pt-20 bg-stone-50">
      {/* Header */}
      <section className="py-10 bg-[#eaf4f1] text-[#103d42] text-center">
        <ScrollReveal className="container mx-auto px-6">
          <span className="text-teal-800 text-sm font-bold uppercase tracking-widest">{t.hero.tagline}</span>
          <h1 className="text-3xl sm:text-5xl font-bold my-3 tracking-tight">{sample ? request : t.hero.h1}</h1>
          <p className="text-stone-600 text-base max-w-xl mx-auto">{t.hero.p}</p>
        </ScrollReveal>
      </section>

      {/* Main Content */}
      <section className="py-10">
        <ScrollReveal className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
            {/* Form */}
            <div className="min-w-0 lg:col-span-2">
              <div className="bg-white rounded-2xl p-5 sm:p-8 shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold text-primary mb-2">{t.form.h2}</h2>
                <p className="text-gray-500 text-sm mb-8">{t.form.p}</p>

                {draft ? (
                  <div className="space-y-5">
                    <p role="status" className="font-medium">{cn ? "草稿尚未发送。请在邮箱中添加附件并点击发送，或复制下方内容发送至" : "Draft only. Attach any files and send in your email app, or copy the text below and email"} info@tianqipackaging.com</p>
                    <textarea id="draft" aria-label={cn ? "询盘草稿" : "Inquiry draft"} readOnly value={text} rows={10} onFocus={e => e.target.select()} className="w-full rounded-xl border p-4 text-sm" />
                    <div className="flex flex-wrap gap-4 items-center">
                      <a className="rounded-xl bg-primary px-5 py-3 text-white" href={mailto}>{cn ? "打开邮箱" : "Open email app"}</a>
                      <button className="rounded-xl border px-5 py-3" onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(text);
                          setCopied(true);
                        } catch {
                          document.getElementById("draft")?.focus();
                        }
                      }}>{copied ? (cn ? "已复制" : "Copied") : (cn ? "复制草稿" : "Copy draft")}</button>
                      <button onClick={() => setDraft(false)} className="underline">{cn ? "返回修改" : "Edit details"}</button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {reference && <button type="button" onClick={()=>setReference("")} className="rounded-xl bg-[#eaf4f1] px-4 py-3 text-sm font-semibold">{product} · {cn?"图库编号":"Design"} #{reference} ×</button>}
                    {industry && <div className="rounded-xl bg-[#eaf4f1] p-4 text-sm leading-6">
                      <strong>{sectorName}</strong>
                      <p>{cn ? "请提供" : "Please include "}{industry.ask[cn ? 1 : 0]}</p>
                      <button type="button" onClick={()=>setSector("")} className="underline">{cn?"移除行业":"Clear industry"}</button>
                    </div>}
                    {others.length>0 && <div className="rounded-xl bg-[#fcebd6] p-4 text-sm">
                      <p className="mb-2 font-semibold">{cn?"同时询价（可在项目详情中分别注明用量和尺寸）":"Also quote these items. List individual quantities and sizes in the project details."}</p>
                      {others.map(item=><button key={item.slug} type="button" className="mr-2 rounded-full bg-white px-3 py-2" onClick={()=>setExtra(prev=>prev.filter(x=>x!==item.slug))}>{item.name} ×</button>)}
                    </div>}
                    <label className="flex items-center gap-3 font-medium">
                      <input type="checkbox" checked={sample} onChange={e => setSample(e.target.checked)} className="h-5 w-5 accent-black" />
                      {cn ? "我想先申请打样" : "I’d like a sample before production"}
                    </label>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">{t.form.nameLabel}</label>
                        <input type="text" id="name" name="name" required value={form.name} onChange={handleChange} placeholder={t.form.namePlaceholder} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition" />
                      </div>
                      <div>
                        <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-2">{t.form.companyLabel}</label>
                        <input type="text" id="company" name="company" required value={form.company} onChange={handleChange} placeholder={t.form.companyPlaceholder} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition" />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">{t.form.emailLabel}</label>
                        <input type="email" id="email" name="email" required value={form.email} onChange={handleChange} placeholder={t.form.emailPlaceholder} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition" />
                      </div>
                      <div>
                        <label htmlFor="country" className="block text-sm font-semibold text-gray-700 mb-2">{t.form.countryLabel}</label>
                        <input type="text" id="country" name="country" required value={form.country} onChange={handleChange} placeholder={t.form.countryPlaceholder} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition" />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="product" className="block text-sm font-semibold text-gray-700 mb-2">{t.form.productLabel}</label>
                        <select id="product" name="product" required value={form.product} onChange={handleChange} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition bg-white">
                          <option value="">{t.form.productDefault}</option>
                          {products.filter(item=>!extra.includes(item.slug)).map(item => <option key={item.slug} value={item.slug}>{item.name}</option>)}
                          <option value="other">{cn ? "其他 / 需要建议" : "Other / Need advice"}</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="quantity" className="block text-sm font-semibold text-gray-700 mb-2">{t.form.quantityLabel}</label>
                        <select id="quantity" name="quantity" value={form.quantity} onChange={handleChange} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition bg-white">
                          <option value="">{t.form.quantityDefault}</option>
                          {t.form.quantityOptions.map((opt, i) => <option key={opt} value={i}>{opt}</option>)}
                        </select>
                      </div>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <label className="text-sm font-semibold text-gray-700">{cn?"尺寸与单位":"Dimensions with units"}
                        <input className="mt-2 w-full rounded-xl border px-4 py-3 font-normal" value={dimensions} onChange={e=>setDimensions(e.target.value)} placeholder="180 × 120 × 45 mm"/>
                      </label>
                      <label className="text-sm font-semibold text-gray-700">{cn?"期望到货日":"Target delivery date"}
                        <input type="date" className="mt-2 w-full min-w-0 rounded-xl border bg-white px-4 py-3 font-normal" value={deadline} onChange={e=>setDeadline(e.target.value)} />
                      </label>
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">{t.form.messageLabel}</label>
                      {hint && <p className="mb-2 text-sm text-stone-600">{cn ? "建议注明：" : "Helpful details: "}{hint}</p>}
                      <textarea id="message" name="message" value={form.message} onChange={handleChange} rows={5} placeholder={cn ? "图库编号、收货城市、期望到货日期及其他要求" : "Gallery reference #, delivery city, target arrival date and other requirements"} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition resize-none" />
                    </div>
                    <button type="submit" className="w-full bg-[#103d42] text-white py-4 rounded-xl font-semibold hover:bg-accent hover:text-accent-foreground transition disabled:opacity-60">
                      {cn ? "预览询盘邮件" : "Preview inquiry email"}
                    </button>
                    <p className="text-sm text-gray-600 text-center">{cn ? "此表单仅生成草稿，请在邮箱中完成发送。" : "This form prepares a draft. Send it from your own email account."}</p>
                  </form>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-primary mb-6">{t.sidebar.contactTitle}</h3>
                <ul className="space-y-5 text-sm">
                  <li className="flex gap-3 items-start">
                    <div className="w-9 h-9 bg-accent/10 rounded-xl flex items-center justify-center shrink-0"><Mail size={16} className="text-accent" /></div>
                    <div>
                      <p className="text-gray-400 text-xs mb-0.5">{t.sidebar.emailLabel}</p>
                      <a href="mailto:info@tianqipackaging.com" className="break-all text-primary font-medium hover:underline transition">info@tianqipackaging.com</a>
                    </div>
                  </li>
                  <li className="flex gap-3 items-start">
                    <div className="w-9 h-9 bg-accent/10 rounded-xl flex items-center justify-center shrink-0"><Clock size={16} className="text-accent" /></div>
                    <div>
                      <p className="text-gray-400 text-xs mb-0.5">{t.sidebar.hoursLabel}</p>
                      <p className="text-primary font-medium">{t.sidebar.hours}</p>
                    </div>
                  </li>
                  <li className="flex gap-3 items-start">
                    <div className="w-9 h-9 bg-accent/10 rounded-xl flex items-center justify-center shrink-0"><MapPin size={16} className="text-accent" /></div>
                    <div>
                      <p className="text-gray-400 text-xs mb-0.5">{t.sidebar.addressLabel}</p>
                      <p className="text-primary font-medium">
                        {t.sidebar.address.map((line, i) => <span key={i}>{line}{i < t.sidebar.address.length - 1 && <br />}</span>)}
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl bg-stone-100 p-6">
                <h3 className="mb-3 font-bold">{cn ? "打样与交期" : "Sampling and lead time"}</h3>
                <p className="text-sm leading-6">{cn ? "100 件起订，视结构与工艺而定。可在量产前申请数码样。样品、设计稿和订单细节确认后，常规生产约需 20–25 天，运输时间另计。" : "Orders start at 100 pieces depending on structure and finishes. Ask for a digital sample before production. Standard production takes about 20–25 days after sample, artwork and order approval. Allow extra time for shipping."}</p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </main>
  );
}

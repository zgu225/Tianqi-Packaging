"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useLang } from "@/context/LanguageContext";
import { getLocalizedProductCategories } from "@/data/products";
import { translations } from "@/lib/translations";

function ProductMenu({ mobile = false, light = false, onNavigate }: {
    mobile?: boolean;
    light?: boolean;
    onNavigate?: () => void;
}) {
    const { lang } = useLang();
    const [open, setOpen] = useState(false);
    const root = useRef<HTMLDivElement>(null);
    const toggle = useRef<HTMLButtonElement>(null);
    const id = mobile ? "mobile-products" : "desktop-products";
    const path = usePathname();

    useEffect(() => setOpen(false), [path]);
    useEffect(() => {
        if (!open) return;
        const outside = (e: PointerEvent) => {
            if (!root.current?.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener("pointerdown", outside);
        return () => document.removeEventListener("pointerdown", outside);
    }, [open]);

    const close = () => {
        setOpen(false);
        onNavigate?.();
    };

    return (
        <div ref={root} className="relative"
            onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
            onKeyDown={e => {
                if (e.key === "Escape" && open) {
                    setOpen(false);
                    toggle.current?.focus();
                }
            }}>
            <button ref={toggle} type="button" aria-expanded={open} aria-controls={id}
                onClick={() => setOpen(value => !value)}
                className={`flex items-center gap-1 font-medium ${mobile ? "w-full justify-between" : "py-3 text-sm"} ${light ? "text-white" : "text-primary"}`}>
                {translations[lang].nav.products}
                <ChevronDown size={16} className={`transition-transform ${open ? "rotate-180" : ""}`} />
            </button>
            <div hidden={!open} id={id} className={mobile ? "mt-3 border-l pl-4" : "absolute -left-8 top-full max-h-[72vh] w-72 overflow-auto rounded-xl border bg-white p-4 text-primary shadow-xl"}>
                {open && <>
                    <Link href="/products" onClick={close} className="block rounded-lg bg-stone-100 px-3 py-3 text-sm font-semibold hover:bg-amber-100">
                        {lang === "cn" ? "全部产品" : "All products"} →
                    </Link>
                    {getLocalizedProductCategories(lang).map(category => (
                        <details key={category.slug} className="group border-b last:border-0">
                            <summary className="flex cursor-pointer list-none items-center justify-between px-3 py-3 text-sm font-semibold hover:text-amber-800 [&::-webkit-details-marker]:hidden">
                                {category.name}
                                <ChevronDown size={15} className="transition-transform group-open:rotate-180" />
                            </summary>
                            <div className="pb-2">
                                {category.subcategories.map(item => (
                                    <Link key={item.slug} onClick={close} href={`/products/${category.slug}/${item.slug}`}
                                        className="block rounded-lg px-5 py-2.5 text-sm text-stone-600 hover:bg-stone-100 hover:text-primary">
                                        {item.name}
                                    </Link>
                                ))}
                            </div>
                        </details>
                    ))}
                </>}
            </div>
        </div>
    );
}

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();
    const { lang, setLang } = useLang();
    const t = translations[lang].nav;


    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        handleScroll();
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const originalNav = pathname === "/finishes";
    const navLinks = [
        ...originalNav ? [] : [
            { name: lang === "cn" ? "行业方案" : "Industries", href: "/#industries" },
            { name: lang === "cn" ? "定制流程" : "Services", href: "/#services" },
        ],
        { name: t.finishes, href: "/finishes" },
        { name: t.about, href: "/about" },
        ...(originalNav ? [{ name: t.contact, href: "/contact" }] : []),
    ];

    const textColor = "text-gray-900";

    const LangToggle = () => (
        <div className={`flex items-center gap-0.5 rounded-full border p-0.5 border-gray-200`}>
            {(["en", "cn"] as const).map((l) => (
                <button
                    key={l}
                    onClick={() => setLang(l)}
                    className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase transition-all ${
                        lang === l
                            ? "bg-accent text-primary"
                            : "text-gray-400 hover:text-gray-700"
                    }`}
                >
                    {l.toUpperCase()}
                </button>
            ))}
        </div>
    );

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300 ${
                !originalNav ? "bg-white border-b border-stone-100 shadow-sm" : isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
            }`}
        >
            <div className={originalNav ? "container mx-auto px-6 flex justify-between items-center" : "mx-auto flex h-20 max-w-[1560px] items-center justify-between px-6 text-[#103d42] sm:px-10 lg:px-[5%]"}>
                <Link href="/" className="text-2xl font-bold tracking-tighter text-primary">
                    {originalNav ? <>Tianqi<span className="text-accent">.</span></> :
                      <span className="inline-flex items-center gap-2 text-[#103d42]"><span className="text-3xl">Tianqi<span className="text-amber-500">.</span></span><span className="hidden text-[10px] font-bold uppercase tracking-[.15em] sm:inline">Packaging</span></span>}
                </Link>

                <div className={originalNav ? "hidden lg:flex items-center gap-6" : "hidden lg:flex items-center gap-4 xl:gap-6"}>
                    <Link href="/" className={`text-sm font-medium transition-colors hover:text-accent ${textColor}`}>
                        {originalNav ? t.introduction : (lang === "cn" ? "首页" : "Home")}
                    </Link>

                    <ProductMenu />

                    {navLinks.map((link) => (
                        <Link key={link.name} href={link.href} className={`text-sm font-medium transition-colors hover:text-accent ${textColor}`}>
                            {link.name}
                        </Link>
                    ))}
                    <LangToggle />
                    {!originalNav && <Link href="/contact" className="rounded-full bg-[#103d42] px-5 py-3 text-sm font-semibold text-white hover:bg-[#246165]">{t.getQuote} →</Link>}
                </div>

                {!originalNav && <Link href="/contact" onClick={()=>setIsMobileMenuOpen(false)} className="ml-auto mr-4 rounded-full bg-[#103d42] px-4 py-2.5 text-sm font-semibold text-white lg:hidden">{t.getQuote}</Link>}
                <button aria-label={lang === "cn" ? "导航菜单" : "Navigation menu"} aria-expanded={isMobileMenuOpen} className="lg:hidden text-primary" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {isMobileMenuOpen && (
                <div className="absolute top-full left-0 w-full max-h-[75dvh] overflow-y-auto bg-white shadow-lg py-6 px-6 lg:hidden flex flex-col gap-4">
                    <Link href="/" className="text-gray-800 font-medium hover:text-accent" onClick={() => setIsMobileMenuOpen(false)}>
                        {originalNav ? t.introduction : (lang === "cn" ? "首页" : "Home")}
                    </Link>
                    <ProductMenu mobile onNavigate={() => setIsMobileMenuOpen(false)} />
                    {navLinks.map((link) => (
                        <Link key={link.name} href={link.href} className="text-gray-800 font-medium hover:text-accent" onClick={() => setIsMobileMenuOpen(false)}>
                            {link.name}
                        </Link>
                    ))}
                    <div className="pt-2 border-t border-gray-100">
                        <LangToggle />
                    </div>
                </div>
            )}
        </nav>
    );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Sun, Thermometer } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import box from "./navy-box.png";

type Text = { en: string; cn: string };
type Finish = { id: string; name: Text; description: Text; applications: Text };

const metal: Finish[] = [
  {
    id: "gold", name: { en: "Gold foil", cn: "烫金" },
    description: { en: "Warm metallic foil catches the light on fine lines and lettering. Try it against dark, uncoated paper.", cn: "暖金色金属箔让细线与字标随光线明暗变化，适合搭配深色无涂布纸。" },
    applications: { en: "Gift sets, fragrance and jewellery boxes", cn: "礼品套装、香水盒、珠宝盒" },
  },
  {
    id: "silver", name: { en: "Silver foil", cn: "烫银" },
    description: { en: "Cool, reflective silver gives the lettering a crisp edge. Move the light to see how the highlights travel across the design.", cn: "冷调银箔勾勒出清晰的文字轮廓。调节光线，观察高光如何掠过图案。" },
    applications: { en: "Watch boxes, electronics and stationery", cn: "手表盒、电子产品包装、文具" },
  },
];

const gold = ["#986327", "#efc777", "#fff6cf", "#d7a64a", "#a56d29", "#ffe8a2"];
const silver = ["#737c8b", "#d9e5fa", "#fff", "#abb8c6", "#767985", "#eef4ff"];
const spectrum = ["#f5a1d1", "#ab9ff9", "#7bdfff", "#aeffcf", "#fff3ac", "#ffaba1"];
const gloss = ["#061122", "#364565", "#b2c7df", "#29384e", "#050a15", "#405068"];
const palettes: Record<string, string[]> = {
  gold, silver, "three-d-foil": gold, "cold-foil": ["#a34e35", "#f9ac89", "#fff5df", "#d38a6e", "#a2523a", "#ffc9b4"],
  "raised-uv": gloss, "spot-uv": gloss, "reverse-uv": ["#0c1622", "#697889", "#f1f3ef", "#455565", "#142031"],
  "security-foil": ["#a4d3de", "#8be4bc", "#fef5cd", "#94b1fa", "#ead5fb"],
  "glitter-screen-uv": ["#984971", "#e2a3ce", "#ffefdd", "#aa7197"],
  "embossed-texture": ["#192130", "#344153", "#4c5b70", "#253044"],
  "optically-variable-ink": ["#62edb5", "#41b5d5", "#8e79fa", "#e493db"],
  "thermochromic-ink": ["#70cbff", "#ff987e"],
  "holographic-hot-foil": spectrum, "cast-cure": spectrum,
};

function Artwork({ id, level }: { id: string; level: number }) {
  const heat = id === "thermochromic-ink";
  const emboss = id === "embossed-texture";
  const raised = emboss || id === "raised-uv" || id === "three-d-foil";
  const diffract = id === "cast-cure";
  const variable = id === "optically-variable-ink";
  const ink = palettes[id] || gold;
  const start = level * 9 - 420;
  const relief = emboss ? "#253043" : id === "three-d-foil" ? "#92612b" : "#0b1221";
  const fill = heat ? `hsl(${201 - 190 * level / 100} 84% 72%)` : "url(#foil)";
  return (
    <svg viewBox="0 0 1254 1254" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="foil" gradientUnits="userSpaceOnUse" spreadMethod="reflect"
          x1={start} y1="0" x2={start + (variable ? 850 : 590)} y2="195">
          {ink.map((color, i) => <stop key={i} offset={i / (ink.length - 1)} stopColor={color} />)}
        </linearGradient>
        <pattern id="weave" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
          <path d="M0 1H12M1 0V12" stroke="#a4aec2" strokeWidth="1.7" />
          <path d="M0 4H12M4 0V12" stroke="#000" strokeWidth="2" />
        </pattern>
        <pattern id="prism" width="52" height="52" patternUnits="userSpaceOnUse">
          <path d="M0 26L26 0 52 26 26 52Z M9 26L26 9 43 26 26 43Z M18 26L26 18 34 26 26 34Z" fill="none" stroke="white" strokeWidth="3" />
        </pattern>
        <pattern id="sparkles" width="85" height="89" patternUnits="userSpaceOnUse">
          {Array.from({ length: 95 }, (_, i) =>
            <circle key={i} cx={42 + Math.sin(i*37)*42} cy={44 + Math.cos(i*13)*44} r={1 + i%3} fill={i%4 ? "#fff5dd" : "#481739"} opacity={0.35 + 0.6 * Math.abs(Math.cos(i+level/14))} />
          )}
        </pattern>
        <g id="stamp">
          <path d="M69 69H871V871H69Z M81 81H859V859H81Z" fillRule="evenodd" />
          <path d="M94 94H846V846H94Z M97 97H843V843H97Z" fillRule="evenodd" />
          <g transform="translate(470 365)">
            {Array.from({ length: 24 }, (_, i) => (
              <path key={i} transform={`rotate(${i*15})`} fillRule="evenodd"
                d="M0 -184 Q81 -88 0 -17 Q-81 -88 0 -184 Z M0 -161 Q54 -87 0 -33 Q-54 -87 0 -161 Z" />
            ))}
            <circle r="14" />
          </g>
          <text x="478" y="679" textAnchor="middle" fontFamily="Georgia, Times New Roman, serif" fontSize="116" letterSpacing="18">TIANQI</text>
          <text x="475" y="748" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="600" fontSize="28" letterSpacing="12">PACKAGING</text>
        </g>
        <mask id="field"><rect width="940" height="940" fill="white"/><use href="#stamp" fill="black" /></mask>
      </defs>
      {/* Project the artwork onto the photographed lid, leaving the sidewalls untouched. */}
      <g transform="matrix(.991 .179 -.211 .919 244 44)">
        {emboss && <rect x="28" y="15" width="888" height="910" fill="url(#weave)" opacity=".36" />}
        {id === "reverse-uv" && <rect x="85" y="85" width="770" height="770" fill="#748196" opacity=".44" mask="url(#field)" />}
        {diffract && <>
          <rect x="98" y="98" width="744" height="744" fill={fill} opacity=".25"/>
          <rect x="98" y="98" width="744" height="744" fill="url(#prism)" opacity=".24" />
        </>}
        {raised && <>
          <use href="#stamp" x="5" y="7" fill="#02050a" opacity=".8"/>
          <use href="#stamp" x="3" y="4" fill={relief}/>
          <use href="#stamp" x="-2" y="-3" fill={emboss ? "#99a7b9" : "#fff8dc"} opacity=".9" />
        </>}
        <use href="#stamp" fill={fill} opacity={id === "spot-uv" ? .78 : 1} />
        {id === "glitter-screen-uv" && <use href="#stamp" fill="url(#sparkles)"/>}
        {id === "security-foil" && <>
          <use href="#stamp" fill="url(#prism)" opacity=".7"/>
          <circle cx="760" cy="204" r="73" fill={fill}/>
          <circle cx="760" cy="204" r="68" fill="url(#prism)" stroke="#344b76" strokeWidth="3"/>
          {Array.from({length: 18}, (_, i) => <ellipse key={i} cx="760" cy="204" rx="19" ry="62" fill="none" stroke="#324171" strokeWidth="2" transform={`rotate(${i*10} 760 204)`} />)}
        </>}
      </g>
    </svg>
  );
}

export default function FinishPreview({ processes }: { processes: Finish[] }) {
  const { lang } = useLang();
  const cn = lang === "cn";
  const [id, setId] = useState("gold");
  const [level, setLevel] = useState(50);
  const [plain, setPlain] = useState(false);
  const choices = [...metal, ...processes];
  const selected = choices.find(item => item.id === id)!;
  const heat = id === "thermochromic-ink";
  const label = heat ? (cn ? "模拟温度" : "Simulated heat") : (cn ? "光线角度" : "Light angle");
  return (
    <section className="mx-auto max-w-7xl px-5 pb-12 pt-5 sm:px-8 lg:pt-10">
      <div className="grid items-start gap-6 lg:grid-cols-[1.14fr_1fr] lg:gap-12">
        <div className="sticky top-[76px] z-10 bg-stone-50 py-2 lg:top-24">
          <div className="relative mx-auto aspect-square w-[min(100%,39svh)] overflow-hidden rounded-2xl bg-stone-200 lg:w-full">
            <Image src={box} alt={cn ? "深蓝色纸质礼盒" : "Midnight blue paper gift box"} priority fill placeholder="blur" sizes="(min-width:1024px) 600px, 420px" />
            {!plain && <Artwork id={id} level={level} />}
            <button type="button" aria-pressed={plain} onClick={() => setPlain(!plain)} className="absolute bottom-3 right-3 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold shadow-sm hover:bg-amber-100">
              {plain ? (cn ? "显示工艺" : "Show finish") : (cn ? "查看原盒" : "View plain box")}
            </button>
          </div>
          <div className="mt-3 flex items-center justify-between gap-4 text-sm">
            <span className="font-semibold" aria-live="polite">{plain ? (cn ? "原盒" : "Plain box") : selected.name[lang]}</span>
            <label className="flex items-center gap-2 text-xs text-stone-700">
              {heat ? <Thermometer size={15}/> : <Sun size={15}/>}
              {label}
              <input disabled={plain} type="range" min="0" max="100" value={level} onChange={e => setLevel(Number(e.target.value))} className="h-7 w-20 cursor-pointer accent-stone-900 sm:w-36" />
            </label>
          </div>
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">{cn ? "纸盒工艺预览" : "Explore box finishes"}</h1>
          <p className="mb-5 mt-2 text-sm leading-6 text-stone-600">{cn ? "选择工艺，在同一款礼盒上比较光泽、颜色和纹理。" : "Choose a finish to compare colour, shine and texture on the same box."}</p>
          <div className="grid grid-cols-2 gap-2" role="group" aria-label={cn ? "选择工艺" : "Choose a finish"}>
            {choices.map(item => {
              const active = item.id === id && !plain;
              return <button key={item.id} type="button" aria-pressed={active}
                onClick={() => { setId(item.id); setPlain(false); }}
                className={`flex min-h-12 items-center gap-2 rounded-xl border px-2 py-2 text-left text-xs font-medium transition-colors sm:px-3 sm:text-sm ${active ? "border-primary bg-primary text-white" : "border-stone-200 bg-white hover:border-stone-500"}`}>
                <span className="h-6 w-6 shrink-0 rounded-full border border-black/10" style={{ background: `linear-gradient(130deg, ${palettes[item.id].join(",")})` }} />
                {item.name[lang]}
                {active && <Check size={15} className="ml-auto shrink-0 text-accent"/>}
              </button>;
            })}
          </div>
          <div className="mt-5 border-t border-stone-300 pt-4 text-sm leading-6 text-stone-700" aria-live="polite">
            <h2 className="mb-1 text-lg font-semibold text-primary">{selected.name[lang]}</h2>
            <p>{selected.description[lang]}</p>
            <p className="mt-2"><strong>{cn ? "适用场景　" : "Best for · "}</strong>{selected.applications[lang]}</p>
          </div>
          <p className="mt-4 text-xs leading-5 text-stone-500">{cn ? "AI 生成纸盒，工艺为屏幕模拟。实际色泽、反光与触感请以实物样为准。" : "Digital simulation on an AI-generated box. Confirm colour, reflectivity and texture with a physical sample."}</p>
        </div>
      </div>
    </section>
  );
}

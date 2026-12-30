import { useState } from "react";
import Link from "next/link";
import { Camera, BatteryFull, Aperture, ImageIcon, ArrowRight } from "lucide-react";

type Pair = [string, string];
type Format = {
  ref: number;
  title: Pair;
  closed: string;
  opened: Pair;
  layout: Pair;
  use: Pair;
  paper: Pair;
};
const formats: Format[] = [
  { ref: 5, title: ["Accordion", "风琴折页"], closed: "70 × 105",
    opened: ["280 × 105 mm flat", "展开 280 × 105 mm"],
    layout: ["4 panels per side · 3 alternating folds", "每面 4 栏，正反交替折 3 次"],
    use: ["Show a short setup sequence in one row. Keep each step inside its panel so the folds stay clear of the drawings.", "适合快速安装指南。展开即可连贯查看四个步骤，每栏放一幅图，避开折线。"],
    paper: ["120 gsm uncoated paper · full colour on both sides", "120 克双胶纸，双面彩印"] },
  { ref: 16, title: ["Booklet", "骑马订手册"], closed: "105 × 148",
    opened: ["210 × 148 mm spread", "跨页 210 × 148 mm"],
    layout: ["16 pages including covers · saddle stitched", "含封面封底共 16 页，书脊骑马订"],
    use: ["Group setup, everyday use and troubleshooting into chapters. Put the illustration beside its instructions and add page numbers for lookup.", "适合多语言或多章节说明。安装、操作和故障排查分章，图文左右对照，页码方便查找。"],
    paper: ["170 gsm matte cover · 100 gsm uncoated pages", "170 克哑粉纸封面，100 克双胶纸内页"] },
  { ref: 15, title: ["Fold-out sheet", "海报折页"], closed: "105 × 148",
    opened: ["420 × 296 mm flat", "展开 420 × 296 mm"],
    layout: ["4 × 2 panels · accordion fold, then cross fold", "横向 4 栏、纵向 2 排，风琴折后再对折"],
    use: ["Use one side for an overview and the reverse for individual steps. Check the folded orientation before printing the front panel.", "适合整机结构图或装配图。正面展示全貌，背面分步讲解，打样时检查折后封面的朝向。"],
    paper: ["90 gsm uncoated paper · full colour on both sides", "90 克双胶纸，双面彩印"] },
  { ref: 14, title: ["Pivot cards", "铆钉卡册"], closed: "65 × 130",
    opened: ["4 rotating cards", "4 张旋转卡片"],
    layout: ["Rounded corners · single pivot at the base", "圆角模切，底部单点铆合"],
    use: ["Give each task its own colour and card. Place the heading at the top so it stays visible when the cards fan out.", "适合工具速查和操作提示。每张卡对应一项任务，用颜色区分，标题放在扇形展开后可见的顶部。"],
    paper: ["300 gsm card · two-sided print · matte lamination", "300 克白卡，双面印刷，哑膜覆面"] },
];

const pages = [
  { icon: Camera, label: ["Camera", "相机概览"] },
  { icon: BatteryFull, label: ["Battery", "电池安装"] },
  { icon: Aperture, label: ["Capture", "拍摄设置"] },
  { icon: ImageIcon, label: ["Review", "回看照片"] },
];

function Sample({ id, lang, closed }: { id: number; lang: number; closed: boolean }) {
  const pivot = id === 14;
  const poster = id === 15 && !closed;
  const book = id === 16 && !closed;
  const count = closed ? 1 : book ? 2 : 4;
  const width = closed ? pivot ? "26%" : "35%" : book ? "76%" : "96%";
  return (
    <div className="flex aspect-[1.58] items-center justify-center overflow-hidden rounded-xl bg-[#e1ebe8]">
      <div className="relative flex drop-shadow-lg" style={{width, aspectRatio: pivot ? (closed ? "1/2" : "2/1") : poster || book ? "210/148" : count * 2/3}}>
        {poster && <div className="absolute inset-x-0 top-0 flex h-1/2 items-center justify-center gap-3 bg-[#103d42] text-white">
          <Camera className="h-2/5 w-auto" strokeWidth={1.25} />
          <span className="text-sm font-semibold sm:text-lg">{lang ? "相机快速入门" : "Camera quick start"}</span>
          {[25,50,75].map(x => <span key={x} className="absolute inset-y-0 border-r border-dashed border-white/40" style={{left:x+"%"}}/>)}
        </div>}
        {pages.slice(0,count).map(({icon: Icon, label}, i) => (
          <div key={i} style={pivot && !closed ? {position:"absolute",width:"25%",left:"37.5%",transformOrigin:"50% 90%",transform:"translateY(6%) rotate("+ (i-1.5)*31+"deg)"} : undefined}
            className={`relative flex flex-1 flex-col items-center justify-evenly bg-[#fffdf7] text-[#103d42] ${poster ? "mt-auto h-1/2 border-t border-dashed border-slate-400" : "h-full"} ${pivot ? "rounded-lg border border-stone-300" : i ? book ? "border-l border-stone-300 shadow-inner" : "border-l border-dashed border-slate-400" : ""}`}>
            <span className="flex h-[16%] w-[84%] items-center justify-center rounded-sm text-[10px] font-bold text-white sm:text-xs" style={{backgroundColor:["#116561","#a64b2a","#2a547a","#785485"][i]}}>0{i+1}</span>
            <Icon className="h-[23%] w-auto" strokeWidth={1.35}/>
            <span className="text-center text-[9px] font-semibold sm:text-xs">{label[lang]}</span>
            <div className="h-[12%] w-[70%] border-y border-stone-300"><div className="mt-[8%] border-t border-stone-300"/></div>
            {pivot && <span className="h-[7%] aspect-square rounded-full border border-stone-400 bg-stone-200"/>}
            {book && <span className="text-[10px]">{i+2}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ManualExplorer({ cn }: { cn: boolean }) {
  const [index, choose] = useState(0);
  const [closed, fold] = useState(false);
  const item = formats[index];
  const lang = cn ? 1 : 0;
  return (
    <section className="container mx-auto px-5 pt-10 md:px-6">
      <h2 className="text-2xl font-bold text-[#103d42] md:text-3xl">{cn ? "说明书怎么折、怎么订？" : "Compare manual formats"}</h2>
      <p className="mt-2 text-sm text-gray-600">{cn ? "以相机说明书为例，切换成品和展开图。尺寸、纸张和页数均为打样参考，可按包装内径调整。" : "Explore a sample camera guide. Dimensions, paper and page counts are illustrative and can be tailored to your packaging."}</p>
      <div className="my-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {formats.map((format,i) => <button key={format.ref} type="button" aria-pressed={index===i} onClick={()=>{choose(i);fold(false)}} className="rounded-full border border-teal-900/20 px-4 py-2.5 text-sm font-semibold text-[#103d42] aria-pressed:bg-[#103d42] aria-pressed:text-white">{format.title[lang]}</button>)}
      </div>
      <div className="grid gap-6 rounded-2xl border border-stone-200 bg-stone-50 p-3 md:grid-cols-2 md:items-center md:p-6 lg:gap-10">
        <div>
          <Sample id={item.ref} lang={lang} closed={closed}/>
          <div className="mt-3 flex items-center justify-center gap-2">
            {(cn ? ["成品","展开"] : ["Closed","Open"]).map((label,i)=><button key={i} type="button" aria-pressed={closed===(i===0)} onClick={()=>fold(i===0)} className="rounded-lg border border-stone-200 px-4 py-2 text-sm font-semibold aria-pressed:border-teal-700 aria-pressed:bg-white aria-pressed:text-teal-800">{label}</button>)}
          </div>
          <p aria-live="polite" className="mt-2 text-center text-sm text-gray-600">{closed ? item.closed+" mm" : item.opened[lang]}</p>
        </div>
        <div aria-live="polite" className="px-1 pb-2">
          <h3 className="text-xl font-bold text-[#103d42]">{item.title[lang]} · #{item.ref}</h3>
          <p className="my-3 text-sm leading-6 text-gray-600">{item.use[lang]}</p>
          <dl className="divide-y divide-stone-200 text-sm">
            {[[cn?"成品尺寸":"Closed size",item.closed+" mm"],[cn?"展开规格":"Open format",item.opened[lang]],[cn?"折法与装订":"Construction",item.layout[lang]],[cn?"纸张与印刷":"Paper & print",item.paper[lang]]].map(([key,value])=><div key={key} className="grid grid-cols-[32%_1fr] gap-2 py-2.5"><dt className="text-gray-500">{key}</dt><dd className="font-medium">{value}</dd></div>)}
          </dl>
          <Link className="mt-4 inline-flex items-center gap-3 rounded-full bg-[#103d42] px-5 py-3 text-sm font-semibold text-white" href={`/contact?product=instruction-manual&ref=${item.ref}`}>{cn?"按此款式询价":"Quote this format"} <ArrowRight size={16}/></Link>
        </div>
      </div>
    </section>
  );
}

const notes: Record<string, Record<number, Pair>> = {
  "instruction-manual": {
    13: ["Flip pages over a top coil. The tent base keeps diagrams upright on a workbench.", "上方线圈翻页，三角底座可立在操作台上，方便边看图边装配。"],
    14: ["Rotate one card at a time. Colour tabs separate tools or tasks.", "底部铆合，单张旋转翻阅。彩色页签可按工具或工序分类。"],
    15: ["Unfold to see all parts together. Reserve the back for a parts list and steps.", "整张打开查看零件位置，背面可放配件清单和装配步骤。"],
    16: ["A small booklet for the accessory compartment. Use facing pages for diagrams and captions.", "适合放进配件格。左右页可安排示意图、图例和操作提示。"],
    1: ["Pair a labelled drawing with numbered steps. Leave the centre fold clear of labels.", "结构图与编号步骤左右对照，标注避开中缝，方便按图查找。"],
    4: ["Use a separate cover and section index for longer, multilingual guides.", "独立封面搭配章节索引，适合页数较多的多语言使用手册。"],
    5: ["Follow one panel per step. Alternate folds let the sheet open into a continuous strip.", "正反交替折叠，每栏一个步骤，拉开后可连续阅读。"],
    6: ["Match the insert to the tray recess. Put the first setup step on the visible face.", "按内托凹位设计折后尺寸，开箱第一眼即可看到入门提示。"],
  },
  notebook: {
    13: ["Top coil flips behind the pad for one-handed note taking.", "顶部线圈可向背面翻折，适合单手记录。"],
    14: ["Exposed stitching along the spine. Allow a wider inner margin for the thread.", "书脊外露穿线，内页靠装订侧留宽边。"],
    15: ["Removable inserts and divider tabs for a refillable planner.", "活页环搭配索引隔页，计划页用完可替换。"],
    16: ["A shaped cover and matching pages cut to a curved outline.", "封面与内页沿弧线模切，保留完整书写区。"],
    1: ["Rigid covers protect the pages and frame a foil motif.", "硬壳保护内页，封面可安排烫印图案。"],
    4: ["Slotted pages lift off the discs for reordering.", "蘑菇孔内页可沿装订盘取下并重排。"],
    6: ["An elastic closure holds loose notes inside during travel.", "松紧带固定封面，方便夹放票据和便签。"],
    11: ["Separate tray recesses hold the notebook and pen in place.", "内托分设笔槽和本册位，适合成套赠送。"],
  },
  envelope: {
    13: ["Short-end opening with a curved flap for cards or gift notes.", "短边开口配弧形封舌，便于抽取礼金或卡片。"],
    14: ["Four curved flaps overlap to close a square invitation.", "四片弧形封舌交叠扣合，适合方形请柬。"],
    15: ["A translucent outer layer reveals the artwork beneath.", "半透明外层透出内卡图案，可搭配丝带。"],
    16: ["Expandable side folds make room for a stack of documents.", "侧边折裥可展开，为多页文件留出厚度。"],
    1: ["A broad flap gives a wax seal room to sit over the point.", "封舌尖端预留火漆位置，适合婚礼邀请。"],
    4: ["Printed lining reveals a second pattern as the flap opens.", "打开封舌后露出印花内衬，可呼应内卡设计。"],
    6: ["Align the window with the address on the folded insert.", "按内页折叠后的地址位置确定开窗范围。"],
    9: ["A scalloped flap echoes the outline of the matching card.", "波浪边封舌与内卡轮廓呼应。"],
  },
  "diy-cards": {
    13: ["Paper sails rise from the central fold when opened.", "打开卡片时，立体帆船从中缝升起。"],
    14: ["A shaped birthday card stands on its folded base.", "蛋糕轮廓模切，折叠底座可独立摆放。"],
    15: ["Two intricate cut panels open to reveal the invitation.", "两侧镂空门页向外打开，露出中央请柬。"],
    16: ["Linked characters unfold into a standing paper chain.", "连续动物轮廓配风琴折，展开后可立放。"],
    2: ["A heart opening frames a contrasting inner sheet.", "心形开口露出对比色内页。"],
    3: ["Layered flowers unfold between the two leaves.", "多层花瓣随两侧卡页展开，形成立体花束。"],
    7: ["A fitted box keeps blank cards and envelopes together.", "定制盒位可整套收纳空白卡片和信封。"],
    12: ["A folded support turns the card into a desktop display.", "背面折叠支撑，可作为桌面展示卡。"],
  },
};

export function PrintNote({ slug, id, cn }: { slug: string; id: number; cn: boolean }) {
  const note = notes[slug]?.[id];
  return note ? <p className="px-3 pt-2 text-sm leading-6 text-gray-600">{note[cn ? 1 : 0]}</p> : null;
}

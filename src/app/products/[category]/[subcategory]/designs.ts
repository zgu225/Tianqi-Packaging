import playing_cards from "./playing-cards.jpg";
import tarot_cards from "./tarot-cards.jpg";
import calendar_box from "./calendar-box.jpg";
import cosmetics_box from "./cosmetics-box.jpg";
import electronics_box from "./electronics-box.jpg";
import gifts_box from "./gifts-box.jpg";
import jewelry_box from "./jewelry-box.jpg";
import watch_box from "./watch-box.jpg";
import diy_cards from "./diy-cards.jpg";
import envelope from "./envelope.jpg";
import instruction_manual from "./instruction-manual.jpg";
import notebook from "./notebook.jpg";

type Design = { ref: number; en: string; cn: string };

// References 13–16 are the four quadrants in reading order.
// Original references stay tied to their numbered files, even when reordered.
export const designs: Record<string, { sheet: string; items: Design[] }> = {
  "playing-cards": {
    sheet: playing_cards.src,
    items: [
      { ref: 13, en: "Circus tuck box", cn: "帐篷异形盒" },
      { ref: 14, en: "Twin deck case", cn: "双副翻盖盒" },
      { ref: 15, en: "Round cards", cn: "圆形扑克牌" },
      { ref: 16, en: "Tower drawer", cn: "塔式抽屉盒" },
      { ref: 1, en: "Classic tuck box", cn: "经典插口盒" },
      { ref: 2, en: "Ribbon drawer", cn: "拉带抽屉盒" },
      { ref: 7, en: "Collector’s library", cn: "书架套装" },
      { ref: 12, en: "Travel case", cn: "便携牌包" },
    ],
  },
  "tarot-cards": {
    sheet: tarot_cards.src,
    items: [
      { ref: 13, en: "Sun disc deck", cn: "日轮圆牌" },
      { ref: 14, en: "Arched deck", cn: "尖拱异形牌" },
      { ref: 15, en: "Triptych case", cn: "三联展示盒" },
      { ref: 16, en: "Oval deck", cn: "椭圆牌" },
      { ref: 2, en: "Pull-out drawer", cn: "抽屉式牌盒" },
      { ref: 4, en: "Illustrated backs", cn: "图案牌背" },
      { ref: 5, en: "Deck with guidebook", cn: "牌书套装" },
      { ref: 7, en: "Gilded edges", cn: "烫金牌边" },
    ],
  },
  "calendar-box": {
    sheet: calendar_box.src,
    items: [
      { ref: 13, en: "Pyramid drawers", cn: "金字塔抽屉盒" },
      { ref: 14, en: "Radial compartments", cn: "圆盘分格盒" },
      { ref: 15, en: "Holiday train", cn: "列车造型盒" },
      { ref: 16, en: "Arched village", cn: "拱门村庄盒" },
      { ref: 3, en: "Book-style doors", cn: "书式翻盖盒" },
      { ref: 5, en: "Twin-door drawers", cn: "双开门抽屉盒" },
      { ref: 6, en: "Desk calendar", cn: "三角台历" },
      { ref: 10, en: "House calendar", cn: "房屋造型盒" },
    ],
  },
  "cosmetics-box": {
    sheet: cosmetics_box.src,
    items: [
      { ref: 13, en: "Shell compact", cn: "贝壳粉饼盒" },
      { ref: 14, en: "Prism carton", cn: "棱柱口红盒" },
      { ref: 15, en: "Fan display", cn: "扇形彩妆盒" },
      { ref: 16, en: "Window carrier", cn: "手提开窗盒" },
      { ref: 1, en: "Cream drawer", cn: "面霜抽屉盒" },
      { ref: 2, en: "Skincare duo", cn: "护肤双瓶套装" },
      { ref: 6, en: "Mirror palette", cn: "镜面粉盘" },
      { ref: 8, en: "Tube with lid", cn: "圆筒天地盖" },
    ],
  },
  "electronics-box": {
    sheet: electronics_box.src,
    items: [
      { ref: 13, en: "Cable window", cn: "线材开窗盒" },
      { ref: 14, en: "Headphone mailer", cn: "耳机折叠邮寄盒" },
      { ref: 15, en: "Speaker tube", cn: "音箱圆筒盒" },
      { ref: 16, en: "Fold-out display", cn: "展开式展示盒" },
      { ref: 1, en: "Accessory tray", cn: "配件分格托盘" },
      { ref: 3, en: "Hanging carton", cn: "挂孔纸盒" },
      { ref: 4, en: "Slim sleeve", cn: "长条套筒盒" },
      { ref: 6, en: "Molded tray", cn: "模塑内托" },
    ],
  },
  "gifts-box": {
    sheet: gifts_box.src,
    items: [
      { ref: 13, en: "Petal closure", cn: "花瓣锁口盒" },
      { ref: 14, en: "Swivel trays", cn: "旋转分层盒" },
      { ref: 15, en: "Pillow carton", cn: "枕形盒" },
      { ref: 16, en: "House carrier", cn: "屋形手提盒" },
      { ref: 1, en: "Ribbon gift set", cn: "丝带礼盒" },
      { ref: 5, en: "Compartment set", cn: "分格礼盒" },
      { ref: 7, en: "Tall ribbon box", cn: "高身礼盒" },
      { ref: 8, en: "Display window", cn: "开窗展示盒" },
    ],
  },
  "jewelry-box": {
    sheet: jewelry_box.src,
    items: [
      { ref: 13, en: "Heart ring case", cn: "心形戒指盒" },
      { ref: 14, en: "Arched double doors", cn: "拱形双开门" },
      { ref: 15, en: "Round earring box", cn: "圆形耳饰盒" },
      { ref: 16, en: "Faceted bangle box", cn: "多边形手镯盒" },
      { ref: 2, en: "Slim necklace case", cn: "长条项链盒" },
      { ref: 6, en: "Jewelry organizer", cn: "分格首饰盒" },
      { ref: 8, en: "Ring drawer", cn: "抽屉戒指盒" },
      { ref: 10, en: "Pendant window", cn: "吊坠开窗盒" },
    ],
  },
  "watch-box": {
    sheet: watch_box.src,
    items: [
      { ref: 13, en: "Hexagonal case", cn: "六边形翻盖盒" },
      { ref: 14, en: "Round watch box", cn: "圆筒手表盒" },
      { ref: 15, en: "Fold-out display", cn: "四面展开盒" },
      { ref: 16, en: "Full-length window", cn: "长条开窗盒" },
      { ref: 1, en: "Classic hinged case", cn: "经典翻盖盒" },
      { ref: 6, en: "Two-watch case", cn: "双表位礼盒" },
      { ref: 7, en: "Geometric wrap", cn: "几何包覆盒" },
      { ref: 9, en: "Pull-tab drawer", cn: "拉带抽屉盒" },
    ],
  },
  "diy-cards": {
    sheet: diy_cards.src,
    items: [
      { ref: 13, en: "Pop-up sailboat", cn: "帆船立体卡" },
      { ref: 14, en: "Cake silhouette", cn: "蛋糕异形卡" },
      { ref: 15, en: "Lace gatefold", cn: "镂空双开卡" },
      { ref: 16, en: "Animal accordion", cn: "动物风琴卡" },
      { ref: 2, en: "Heart cutout", cn: "心形贺卡" },
      { ref: 3, en: "Floral pop-up", cn: "花束立体卡" },
      { ref: 7, en: "Boxed card kit", cn: "盒装卡片套组" },
      { ref: 12, en: "Standing card", cn: "立式贺卡" },
    ],
  },
  "envelope": {
    sheet: envelope.src,
    items: [
      { ref: 13, en: "Lucky money pocket", cn: "中式红包" },
      { ref: 14, en: "Petal fold", cn: "花瓣折封" },
      { ref: 15, en: "Translucent sleeve", cn: "半透明信封" },
      { ref: 16, en: "Expanding file", cn: "风琴文件袋" },
      { ref: 1, en: "Wax seal", cn: "火漆封口" },
      { ref: 4, en: "Printed liner", cn: "印花内衬" },
      { ref: 6, en: "Address window", cn: "地址开窗" },
      { ref: 9, en: "Scalloped edge", cn: "波浪边封口" },
    ],
  },
  "instruction-manual": {
    sheet: instruction_manual.src,
    items: [
      { ref: 13, en: "Spiral easel", cn: "台式线圈手册" },
      { ref: 14, en: "Pivot cards", cn: "铆钉扇形手册" },
      { ref: 15, en: "Fold-out poster", cn: "海报折页" },
      { ref: 16, en: "Pocket booklet", cn: "口袋说明书" },
      { ref: 1, en: "Illustrated spread", cn: "图解跨页" },
      { ref: 4, en: "Bound guide", cn: "装订指南" },
      { ref: 5, en: "Accordion fold", cn: "风琴折页" },
      { ref: 6, en: "In-box guide", cn: "随盒说明书" },
    ],
  },
  "notebook": {
    sheet: notebook.src,
    items: [
      { ref: 13, en: "Reporter pad", cn: "上翻采访本" },
      { ref: 14, en: "Stab binding", cn: "日式线装本" },
      { ref: 15, en: "Ring organizer", cn: "活页计划本" },
      { ref: 16, en: "Rainbow die cut", cn: "彩虹异形本" },
      { ref: 1, en: "Foil hardcover", cn: "烫金精装本" },
      { ref: 4, en: "Disc binding", cn: "蘑菇孔装订本" },
      { ref: 6, en: "Elastic journal", cn: "松紧带手账" },
      { ref: 11, en: "Pen gift set", cn: "笔记本礼盒" },
    ],
  },
};

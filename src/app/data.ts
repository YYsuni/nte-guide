import archive from "./characters.json";
export type Character = (typeof archive)[number];
export const upcoming = [
  {
    id: "nitsa",
    name: "妮夏",
    en: "Nitsa",
    rank: "S",
    el: "魂",
    role: "主力输出",
  },
  {
    id: "ellie",
    name: "绘莉",
    en: "Ellie",
    rank: "S",
    el: "咒",
    role: "生存辅助",
  },
];
export const roster = [
  ...upcoming,
  ...archive,
  {
    id: "heiyu",
    name: "黑羽",
    el: "魂",
    rank: "S",
    role: "辅助",
    en: "Blackbird",
  },
  {
    id: "haniel",
    name: "哈尼娅",
    el: "魂",
    rank: "A",
    role: "辅助",
    en: "Haniel",
  },
];
export const dates = ["2026.12.17 — 2027.01.07", "2027.01.07 — 2027.01.28"];
export const official =
  "https://yh.wanmei.com/m/news/gamebroad/20261209/265464.html";
export const guide = "https://www.taptap.cn/moment/879840795098614280";
export const calendar = "https://www.taptap.cn/moment/879823507813304046";
const boss: Record<string, string> = {
  安魂曲: "倾诉花种",
  浔: "倾诉花种",
  翳: "倾诉花种",
  EXE: "倾诉花种",
  曳尔沐: "海之泪",
  娜娜莉: "妄想彼端的一页",
  伊洛伊: "妄想彼端的一页",
  薄荷: "妄想彼端的一页",
  白藏: "护巢残片",
  残虹: "护巢残片",
  哈尼娅: "护巢残片",
  海月: "护巢残片",
  哈索尔: "斑斓的票根",
  黑羽: "斑斓的票根",
  埃德嘉: "斑斓的票根",
  达芙蒂尔: "上膛骑士火花塞",
  明音凛: "上膛骑士火花塞",
  "异能者·零": "上膛骑士火花塞",
  早雾: "上膛骑士火花塞",
  真红: "上膛骑士火花塞",
};
export function items(c: Character) {
  const i = upcoming.indexOf(c);
  if (i < 0)
    return boss[c.name]
      ? [{ name: boss[c.name], qty: 86, from: "等级突破 · 异象追猎" }]
      : [];
  const names = i
    ? [
        "斑斓的票根",
        "模糊数符",
        "未解数符",
        "扭曲数符",
        "未熄的燃枝",
        "初次的期许",
        "已知的倦怠",
        "黑帽子",
      ]
    : [
        "护巢残片",
        "悬想幻妄",
        "渴念幻妄",
        "超验幻妄",
        "空心花籽",
        "思维的同频",
        "信仰的共鸣",
        "心跳夜",
      ];
  return names.map((name, k) => ({
    name,
    qty: [86, 57, 58, 79, 35, 40, 42, 65][k],
    from:
      k === 0
        ? i
          ? "异象追猎 · 斑蝶"
          : "异象追猎 · 囿巢鸟"
        : k === 4
          ? i
            ? "异象巡礼 · 审判官"
            : "异象巡礼 · 贵腐巢母"
          : k < 4
            ? "等级突破"
            : i
              ? "诡计舞台 · 惊喜派对"
              : "诡计舞台 · 心电感应",
  }));
}

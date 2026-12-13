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

const titles: Record<string, string> = {
  Worldboss_material_01: "倾诉花种",
  Worldboss_material_02: "上膛骑士火花塞",
  Worldboss_material_03: "妄想彼端的一页",
  Worldboss_material_04: "水月色拨片",
  Worldboss_material_05: "护巢残片",
  Worldboss_material_06: "斑斓的票根",
  Worldboss_material_07: "海之泪",
  OrdinaryMonMaterial_01_lv1: "失落絮语",
  OrdinaryMonMaterial_01_lv2: "茫昧絮语",
  OrdinaryMonMaterial_01_lv3: "悖谬絮语",
  OrdinaryMonMaterial_02_lv1: "褪色掠影",
  OrdinaryMonMaterial_02_lv2: "失焦掠影",
  OrdinaryMonMaterial_02_lv3: "晦暗掠影",
  OrdinaryMonMaterial_03_lv1: "模糊数符",
  OrdinaryMonMaterial_03_lv2: "未解数符",
  OrdinaryMonMaterial_03_lv3: "扭曲数符",
  OrdinaryMonMaterial_04_lv1: "悬想幻妄",
  OrdinaryMonMaterial_04_lv2: "渴念幻妄",
  OrdinaryMonMaterial_04_lv3: "超验幻妄",
  weeklycloneboss_a01_01: "好狗狗印章",
  weeklycloneboss_a02_01: "名为炫耀的裙袂",
  weeklycloneboss_a03_01: "记忆的永恒",
  SkillUpMaterial_01_lv1: "雏鸟的希冀",
  SkillUpMaterial_01_lv2: "白鸽的振翅",
  SkillUpMaterial_01_lv3: "橄榄枝",
  SkillUpMaterial_02_lv1: "新兵的怯懦",
  SkillUpMaterial_02_lv2: "尉官的谨慎",
  SkillUpMaterial_02_lv3: "白蔷薇",
  SkillUpMaterial_03_lv1: "初次的期许",
  SkillUpMaterial_03_lv2: "已知的倦怠",
  SkillUpMaterial_03_lv3: "黑帽子",
  SkillUpMaterial_04_lv1: "思维的同频",
  SkillUpMaterial_04_lv2: "信仰的共鸣",
  SkillUpMaterial_04_lv3: "心跳夜",
  SkillUpMaterial_05_lv1: "水波的迟疑",
  SkillUpMaterial_05_lv2: "倒悬的轻响",
  SkillUpMaterial_05_lv3: "第二人",
};
// 追猎、普通掉落、巡礼、诡计舞台的系列编号
const recipes: Record<string, [number, number, number, number]> = {
  哈尼娅: [5, 3, 2, 5],
  埃德嘉: [6, 1, 1, 1],
  海月: [5, 4, 1, 2],
  翳: [1, 4, 2, 4],
  薄荷: [3, 2, 1, 2],
  阿德勒: [4, 3, 2, 3],
  九原: [7, 2, 2, 2],
  伊洛伊: [3, 2, 1, 2],
  卡厄斯: [7, 4, 3, 4],
  哈索尔: [6, 4, 1, 4],
  娜娜莉: [3, 2, 1, 2],
  安魂曲: [1, 1, 2, 5],
  小吱: [7, 1, 1, 1],
  早雾: [2, 3, 1, 3],
  明音凛: [2, 4, 1, 4],
  残虹: [5, 3, 3, 3],
  法帝娅: [4, 2, 2, 4],
  浔: [1, 1, 2, 1],
  灵可: [4, 1, 2, 2],
  白藏: [5, 3, 1, 3],
  真红: [2, 1, 2, 1],
  达芙蒂尔: [2, 4, 2, 5],
  "异能者·零": [2, 1, 1, 1],
  黑羽: [6, 3, 3, 5],
  曳尔沐: [7, 2, 4, 1],
  EXE: [1, 3, 4, 5],
  妮夏: [5, 4, 4, 4],
  绘莉: [6, 3, 5, 3],
};

const hunts = [
  "赛润妮缇",
  "无首铁驭",
  "黑之书",
  "音霸魔王",
  "囿巢鸟",
  "斑蝶",
  "海囚",
];
const weekly = [
  "墨菲克斯",
  "永不谢幕的阿拉克涅",
  "讨债人",
  "贵腐巢母",
  "审判官",
];
const stages = ["小心鸽子", "扑克茶会", "惊喜派对", "心电感应", "越狱艺术"];

export function items(c: Character) {
  const recipe = recipes[c.name];
  if (!recipe) return [];
  const [hunt, mob, week, stage] = recipe;
  function drop(id: string, level: number, skill: number, from: string) {
    return {
      name: titles[id],
      path: "/drops/" + id + ".webp",
      level,
      skill,
      from,
      slot: -1,
    };
  }
  const source = "异象巡礼 · " + weekly[week - 1];
  return [
    drop("Worldboss_material_0" + hunt, 86, 0, "异象追猎 · " + hunts[hunt - 1]),
    ...[17, 18, 15].map((n, i) =>
      drop(
        "OrdinaryMonMaterial_0" + mob + "_lv" + (i + 1),
        n,
        [40, 40, 64][i],
        "普通异象掉落",
      ),
    ),
    week < 4
      ? drop("weeklycloneboss_a0" + week + "_01", 0, 35, source)
      : {
          name: week === 4 ? "空心花籽" : "未熄的燃枝",
          path: "",
          slot: week === 4 ? 4 : 12,
          level: 0,
          skill: 35,
          from: source,
        },
    ...[40, 42, 65].map((n, i) =>
      drop(
        "SkillUpMaterial_0" + stage + "_lv" + (i + 1),
        0,
        n,
        "诡计舞台 · " + stages[stage - 1],
      ),
    ),
  ];
}

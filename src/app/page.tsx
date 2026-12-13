"use client";
import { useEffect, useRef, useState } from "react";
import RedeemCodes from "./redeem-codes";
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
  Check,
  Flame,
  Orbit,
  Layers3,
  NotebookTabs,
  Radio,
} from "lucide-react";
import {
  upcoming,
  roster,
  dates,
  official,
  calendar,
  guide,
  items,
  type Character,
} from "./data";
const tabs = ["首页", "角色图鉴", "养成计划", "版本情报"];
const titles = ["绯愿的终幕曲", "妮夏", "绘莉"];
function Icon({ i, k }: { i: number; k: number }) {
  const x = [418, 475, 531, 587][k % 4],
    y = (i ? 3202 : 2376) + (k < 4 ? 94 : 0);
  return (
    <span
      className="sprite"
      style={{ backgroundPosition: 19 - x + "px " + (19 - y) + "px" }}
    />
  );
}
function Section({ title, sub }: { title: string; sub: string }) {
  return (
    <h2 className="flex items-center gap-3">
      <i />
      {title}
      <small>{sub}</small>
    </h2>
  );
}
function Portrait({ c }: { c: Character }) {
  return upcoming.includes(c) ? (
    <div className={"portrait " + c.id} />
  ) : (
    <img className="portrait" src={"/" + c.id + ".webp"} alt="" />
  );
}
export default function Home() {
  const [tab, setTab] = useState(0),
    [slide, setSlide] = useState(0),
    [el, setEl] = useState("全部"),
    [query, setQuery] = useState(""),
    [only, setOnly] = useState(false);
  const [selected, select] = useState<Character | null>(null),
    [saved, setSaved] = useState<string[]>([]),
    [done, setDone] = useState<string[]>([]);
  const dialog = useRef<HTMLDialogElement>(null),
    search = useRef<HTMLInputElement>(null);
  useEffect(() => {
    try {
      setSaved(JSON.parse(localStorage.getItem("nte-stars") || "[]"));
      setDone(JSON.parse(localStorage.getItem("nte-done") || "[]"));
    } catch {}
    function key(e: KeyboardEvent) {
      if (
        e.key === "/" &&
        document.activeElement !== search.current &&
        !dialog.current?.open
      ) {
        e.preventDefault();
        search.current?.focus();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  function toggle(id: string, star = false) {
    const list = star ? saved : done,
      next = list.includes(id) ? list.filter((v) => v !== id) : [...list, id];
    (star ? setSaved : setDone)(next);
    try {
      localStorage.setItem(
        star ? "nte-stars" : "nte-done",
        JSON.stringify(next),
      );
    } catch {}
  }
  function go(n: number, fav = false) {
    setTab(n);
    setOnly(fav);
    setQuery("");
    setEl("全部");
    window.scrollTo(0, 0);
  }
  function open(c: Character) {
    select(c);
    dialog.current?.showModal();
    if (dialog.current) dialog.current.scrollTop = 0;
  }
  function mark(c: Character) {
    return (
      <button
        className={"star " + (saved.includes(c.id) ? "on" : "")}
        aria-label={"收藏" + c.name}
        aria-pressed={saved.includes(c.id)}
        onClick={() => toggle(c.id, true)}
      >
        <Bookmark
          size={18}
          fill={saved.includes(c.id) ? "currentColor" : "none"}
        />
      </button>
    );
  }
  const results = roster.filter(
    (c) =>
      (!only || saved.includes(c.id)) &&
      (el === "全部" || el === c.el) &&
      [c.name, c.en, c.id, c.role, ...items(c).map((m) => m.name)]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  function plan(c: Character) {
    const list = items(c),
      i = upcoming.indexOf(c),
      count = list.filter((m) => done.includes(c.id + m.name)).length;
    return (
      <div className="plan" key={c.id}>
        <div className="flex items-center gap-4">
          <h3>{c.name}</h3>
          <span>
            {c.el} · {c.role}
          </span>
          {mark(c)}
        </div>
        {i >= 0 && (
          <p>
            {dates[i]}　·　{!i ? "上" : "下"}半限定
          </p>
        )}
        {list.length > 0 ? (
          <>
            <h4>
              {i < 0 ? "核心突破材料" : "突破与技能材料"}{" "}
              <b>
                {count} / {list.length}
              </b>
            </h4>
            <progress max={list.length} value={count} />
            {list.map((m, k) => (
              <button
                key={k}
                onClick={() => toggle(c.id + m.name)}
                className="item"
                aria-pressed={done.includes(c.id + m.name)}
              >
                {i >= 0 && <Icon i={i} k={k} />}
                <span>
                  {m.name}
                  <small>{m.from}</small>
                </span>
                <strong>× {m.qty}</strong>
                <i>
                  <Check size={14} />
                </i>
              </button>
            ))}
          </>
        ) : (
          <p>本站暂未收录该角色的材料，可前往图鉴来源查看。</p>
        )}
        <p>
          {i < 0
            ? "已收录的材料仅作参考。"
            : "前瞻数量为社区估算，不含通用货币和经验道具。"}
          以游戏内为准。
        </p>
        <a
          target="_blank"
          href={
            i >= 0
              ? guide
              : "https://gachage.win/zh/nte/characters/" + c.id + "/"
          }
        >
          查看资料来源 ↗
        </a>
      </div>
    );
  }
  return (
    <>
      <header>
        <div className="wrap flex items-center">
          <button className="brand flex items-center" onClick={() => go(0)}>
            <img src="/icon.svg" alt="" />
            异环档案
          </button>
          <nav>
            {tabs.map((t, i) => (
              <button
                key={t}
                className={tab === i ? "active" : ""}
                onClick={() => go(i)}
              >
                {t}
              </button>
            ))}
          </nav>
          <label className="search">
            <Search size={18} />
            <input
              ref={search}
              value={query}
              placeholder="搜索角色、材料"
              onChange={(e) => {
                setTab(1);
                setOnly(false);
                setEl("全部");
                setQuery(e.target.value);
                window.scrollTo(0, 0);
              }}
            />
            {query ? (
              <button aria-label="清空搜索" onClick={() => setQuery("")}>
                <X size={15} />
              </button>
            ) : (
              <kbd>/</kbd>
            )}
          </label>
          <button
            className={"fav " + (only ? "on" : "")}
            onClick={() => go(1, !only)}
            aria-label="我的收藏"
          >
            <Bookmark size={21} />
          </button>
        </div>
      </header>
      <main>
        {tab === 0 && (
          <>
            <div className={"hero slide" + slide}>
              <div className="visual" key={slide} />
              <div className="wrap relative h-full">
                <div className="copy" key={titles[slide]}>
                  <div className="eyebrow">
                    <b>VER 1.6</b>
                    <span />
                    {slide
                      ? slide === 1
                        ? "上半限定角色"
                        : "下半限定角色"
                      : "版本前瞻"}
                  </div>
                  <h1>{titles[slide]}</h1>
                  <p className="flex items-center gap-2">
                    <CalendarDays size={18} />
                    {slide ? dates[slide - 1] : "2026.12.17 版本更新后开启"}
                  </p>
                  <div className="flex gap-3">
                    <button
                      className="primary"
                      onClick={() =>
                        slide ? open(upcoming[slide - 1]) : go(3)
                      }
                    >
                      {slide ? "查看养成材料" : "查看版本情报"}
                      <ArrowRight size={18} />
                    </button>
                    <button className="secondary" onClick={() => go(2)}>
                      <NotebookTabs size={17} />
                      养成计划
                    </button>
                  </div>
                </div>
                <div className="controls">
                  <div className="flex gap-2">
                    {titles.map((t, i) => (
                      <button
                        key={t}
                        aria-label={t}
                        className={slide === i ? "current" : ""}
                        onClick={() => setSlide(i)}
                      />
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <button
                      aria-label="上一张"
                      onClick={() => setSlide((slide + 2) % 3)}
                    >
                      <ChevronLeft />
                    </button>
                    <button
                      aria-label="下一张"
                      onClick={() => setSlide((slide + 1) % 3)}
                    >
                      <ChevronRight />
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="wrap"><RedeemCodes /></div>
            <section className="wrap">
              <div className="heading">
                <Section title="前瞻角色" sub="UPCOMING" />
                <button onClick={() => go(1)}>
                  全部角色 <ChevronRight size={16} />
                </button>
              </div>
              <div className="pair">
                {upcoming.map((c, i) => (
                  <article key={c.id} className={"feature " + c.id}>
                    <button className="details" onClick={() => open(c)}>
                      <span className="phase">1.6 {i ? "下" : "上"}半</span>
                      <span className="flex gap-3 items-center">
                        <strong>{c.name}</strong>
                        <em>S</em>
                      </span>
                      <span className="role">
                        {i ? <Orbit /> : <Flame />}
                        {c.el}
                        <i />
                        {c.role}
                      </span>
                      <span className="mats">
                        {[0, 4, 3, 7].map((k) => (
                          <Icon key={k} i={i} k={k} />
                        ))}
                      </span>
                      <span className="link">
                        养成材料 <ArrowRight size={16} />
                      </span>
                    </button>
                    {mark(c)}
                  </article>
                ))}
              </div>
            </section>
          </>
        )}
        {(tab === 1 || tab === 0) && (
          <section className="wrap">
            <div className="heading">
              <Section
                title={only ? "我的收藏" : "角色图鉴"}
                sub="CHARACTERS"
              />
              {!tab ? (
                <button onClick={() => go(1)}>
                  查看全部 <ChevronRight size={16} />
                </button>
              ) : (
                <button onClick={() => setOnly(!only)}>
                  <Bookmark size={16} />
                  {only ? "全部角色" : "只看收藏"}
                </button>
              )}
            </div>
            {tab === 1 && (
              <div className="filters">
                {["全部", "魂", "咒", "光", "暗", "灵", "相"].map((x) => (
                  <button
                    className={el === x ? "selected" : ""}
                    onClick={() => setEl(x)}
                    key={x}
                  >
                    {x}
                  </button>
                ))}
              </div>
            )}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
              {(tab ? results : roster.slice(2, 8)).map((c) => (
                <article className="person" key={c.id}>
                  <button onClick={() => open(c)}>
                    <Portrait c={c} />
                    <strong>{c.name}</strong>
                    <small>
                      {c.el}　/　{c.role}
                    </small>
                  </button>
                  {mark(c)}
                </article>
              ))}
            </div>
            {tab === 1 && !results.length && (
              <p className="py-10">
                暂无匹配角色。
                <button className="on" onClick={() => go(1)}>
                  查看全部角色
                </button>
              </p>
            )}
          </section>
        )}
        {tab === 2 && (
          <section className="wrap">
            <Section title="养成计划" sub="PLANNER" />
            <p className="my-5">
              勾选已备齐的材料，进度保存在当前浏览器。收藏已收录材料的角色后，也会在这里显示。
            </p>
            <div className="pair items-start">
              {roster
                .filter(
                  (c) =>
                    upcoming.includes(c) ||
                    (saved.includes(c.id) && items(c).length),
                )
                .map(plan)}
            </div>
          </section>
        )}
        {tab === 3 && (
          <section className="wrap">
            <Section title="版本情报" sub="VERSION 1.6" />
            <RedeemCodes archive />
            <div className="news">
              <h3>绯愿的终幕曲</h3>
              <p>
                国服将于 2026 年 12 月 17 日更新，开放全新正篇「嘉年华不妙夜」。
              </p>
              <h4>
                <Layers3 />
                限定棋盘
              </h4>
              {upcoming.map((c, i) => (
                <button className="item" key={c.id} onClick={() => open(c)}>
                  <span>
                    {c.name} · {i ? "残虹" : "伊洛伊"}复刻
                    <small>{dates[i]} 05:59</small>
                  </span>
                  <ArrowUpRight />
                </button>
              ))}
              <h4>
                <Radio />
                养成提醒
              </h4>
              <p>
                妮夏可以提前刷取囿巢鸟掉落的护巢残片。绘莉的突破材料来自斑蝶，技能材料「未熄的燃枝」需要等新异象巡礼「审判官」开放后再获取。
              </p>
              <div className="flex flex-wrap gap-6 mt-6">
                <a href={official} target="_blank">
                  官方前瞻回顾 ↗
                </a>
                <a href={calendar} target="_blank">
                  活动与卡池日程 ↗
                </a>
                <a target="_blank" href="/preview.jpg">
                  查看官方长图 ↗
                </a>
              </div>
            </div>
          </section>
        )}
      </main>
      <footer className="wrap">
        异环档案　/　非官方资料站　·　资料整理于 2026.12.13{" "}
        <a href="https://yh.wanmei.com/main.html" target="_blank">
          异环官网 ↗
        </a>
      </footer>
      <dialog
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <button
            className="close"
            aria-label="关闭"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          {selected && plan(selected)}
        </div>
      </dialog>
    </>
  );
}

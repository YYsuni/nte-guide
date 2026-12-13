"use client";
import { useState, useRef, useEffect } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Search,
  CalendarDays,
  Gift,
  X,
  Flame,
  Orbit,
  Gem,
  Radio,
  Layers3,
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
import RedeemCodes from "./redeem-codes";
import Drops from "./drop-guide";

function Heading({ title, en }: { title: string; en: string }) {
  return (
    <h2>
      <i />
      {title}
      <small>{en}</small>
    </h2>
  );
}

function Materials({ c }: { c: Character }) {
  const index = upcoming.indexOf(c);
  return (
    <div className="materials">
      {items(c).map((m, k) => {
        const slot = index * 8 + k;
        return (
          <div className="material" key={m.name}>
            {index >= 0 && k === 7 ? (
              <img
                className="loot-icon"
                src={index ? "/drops/hat.webp" : "/drops/heartbeat.webp"}
                alt=""
              />
            ) : index < 0 ? (
              <Gem />
            ) : (
              <div
                className="sprite"
                style={{
                  backgroundPosition:
                    ((slot % 4) * 100) / 3 +
                    "% " +
                    (Math.floor(slot / 4) * 100) / 3 +
                    "%",
                }}
              />
            )}
            <div>
              <b>{m.name}</b>
              <small>{m.from}</small>
            </div>
            <strong>×{m.qty}</strong>
          </div>
        );
      })}
    </div>
  );
}

function Source({ c }: { c: Character }) {
  const featured = upcoming.includes(c);
  return (
    <div className="source">
      <p>
        {featured
          ? "前瞻数量为社区估算，不含通用货币及经验道具。"
          : "本站仅收录部分突破材料。"}
        以游戏内为准。
      </p>
      <a
        href={
          featured
            ? guide
            : "https://gachage.win/zh/nte/characters/" + c.id + "/"
        }
        target="_blank"
        rel="noreferrer"
      >
        资料来源 <ArrowUpRight size={14} />
      </a>
    </div>
  );
}

export default function Home() {
  const [slide, setSlide] = useState(0),
    [query, setQuery] = useState(""),
    [selected, select] = useState<Character | null>(null);
  const [news, setNews] = useState(false),
    [active, setActive] = useState("top");
  const dialog = useRef<HTMLDialogElement>(null),
    search = useRef<HTMLInputElement>(null);
  const c = upcoming[slide];
  function show(info = false, person: Character | null = null) {
    setNews(info);
    select(person);
    dialog.current?.showModal();
    if (dialog.current) dialog.current.scrollTop = 0;
  }
  function jump(id: string) {
    document.getElementById(id)?.scrollIntoView();
  }
  function change(i: number) {
    setSlide(i);
    dialog.current?.close();
  }
  useEffect(() => {
    function scroll() {
      setActive(
        ["archive", "materials"].find(
          (id) =>
            (document.getElementById(id)?.getBoundingClientRect().top ?? 999) <=
            110,
        ) ?? "top",
      );
    }
    function keys(e: KeyboardEvent) {
      if (dialog.current?.open || e.target === search.current) return;
      if (e.key === "/") {
        e.preventDefault();
        jump("archive");
        search.current?.focus({ preventScroll: true });
      }
      if (window.scrollY < 200 && ["ArrowLeft", "ArrowRight"].includes(e.key))
        setSlide((n) => 1 - n);
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("keydown", keys);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("keydown", keys);
    };
  }, []);
  const results = roster.filter((person) =>
    [person.name, person.en, person.id, ...items(person).map((m) => m.name)]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <div id="top" className={slide ? "rose" : "blue"}>
      <header className={active !== "top" ? "solid" : ""}>
        <div className="wrap bar">
          <a className="brand" href="#top">
            <img src="/icon.svg" alt="" />
            异环档案
          </a>
          <nav>
            {[
              ["top", "首页"],
              ["materials", "养成材料"],
              ["archive", "角色图鉴"],
            ].map(([id, label]) => (
              <a
                key={id}
                className={active === id ? "active" : ""}
                href={"#" + id}
              >
                {label}
              </a>
            ))}
            <button onClick={() => show(true)}>版本情报</button>
          </nav>
          <div className="tools">
            <button
              aria-label="搜索角色或材料"
              onClick={() => {
                jump("archive");
                search.current?.focus({ preventScroll: true });
              }}
            >
              <Search size={21} />
            </button>
            <button onClick={() => show()}>
              <Gift size={18} />
              兑换码
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="stage" aria-label="1.6 前瞻角色">
          <img
            key={c.id}
            className="art"
            src={"/" + c.id + ".webp"}
            fetchPriority="high"
            alt={c.name + " · AI 同人插画"}
          />
          <div className="dust" aria-hidden="true">
            {Array.from({ length: 22 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: ((i * 37) % 98) + "%",
                  animationDelay: -i * 1.7 + "s",
                  animationDuration: 7 + (i % 6) + "s",
                }}
              />
            ))}
          </div>
          <div className="wrap frame">
            <div className="caption" key={slide}>
              <div className="version">
                <span>V1.6</span>绯愿的终幕曲 <i /> {slide ? "下" : "上"}半前瞻
              </div>
              <h1>
                {c.name}
                <span>{c.en.toUpperCase()}</span>
              </h1>
              <div className="attributes">
                <em>S</em>
                <i />
                {slide ? <Orbit /> : <Flame />}
                {c.el}
                <i />
                {c.role}
              </div>
              <p className="date">
                <CalendarDays size={17} />
                {dates[slide]}
              </p>
              <div className="actions">
                <a className="cta" href="#materials">
                  查看养成材料 <ArrowRight size={19} />
                </a>
                <button onClick={() => show(true)}>
                  版本情报 <ArrowUpRight size={18} />
                </button>
              </div>
            </div>
            <div className="switcher">
              <div className="count">
                <b>0{slide + 1}</b>
                <span>
                  <i style={{ left: slide * 50 + "%" }} />
                </span>
                02
              </div>
              <div className="portraits">
                <button
                  aria-label="上一位角色"
                  onClick={() => change(1 - slide)}
                >
                  <ChevronLeft />
                </button>
                {upcoming.map((p, i) => (
                  <button
                    key={p.id}
                    className="thumb"
                    aria-pressed={slide === i}
                    onClick={() => change(i)}
                    aria-label={"切换至" + p.name}
                  >
                    <img src={"/" + p.id + ".webp"} alt="" />
                  </button>
                ))}
                <button
                  aria-label="下一位角色"
                  onClick={() => change(1 - slide)}
                >
                  <ChevronRight />
                </button>
              </div>
            </div>
          </div>
        </section>
        <div className="wrap">
          <RedeemCodes />
          <section id="materials">
            <div className="line">
              <Heading title={c.name + " · 养成材料"} en="MATERIALS" />
              <button onClick={() => change(1 - slide)}>
                切换至{upcoming[1 - slide].name}
                <ArrowRight size={17} />
              </button>
            </div>
            <Materials c={c} />
            <Source c={c} />
            <Drops />
          </section>
          <section id="archive">
            <div className="line">
              <Heading title="角色图鉴" en="CHARACTERS" />
              {process.env.NODE_ENV === "development" && (
                <a className="studio-link" href="/studio">
                  曳尔沐 · 3D 预览 <ArrowUpRight size={16} />
                </a>
              )}
              <label className="search">
                <Search size={17} />
                <input
                  placeholder="搜索角色或材料"
                  ref={search}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                {query ? (
                  <button aria-label="清除" onClick={() => setQuery("")}>
                    <X size={16} />
                  </button>
                ) : (
                  <kbd>/</kbd>
                )}
              </label>
            </div>
            <div className="gallery">
              {results.map((p) => (
                <button
                  key={p.id}
                  className={"person " + p.id}
                  onClick={() => show(false, p)}
                >
                  <img src={"/" + p.id + ".webp"} alt="" loading="lazy" />
                  <div>
                    <strong>{p.name}</strong>
                    <small>
                      {p.el} · {p.role}
                    </small>
                  </div>
                  <ArrowUpRight size={17} />
                </button>
              ))}
            </div>
            {!results.length && <p>没有找到匹配的角色或材料。</p>}
          </section>
        </div>
      </main>
      <footer className="wrap">
        <p>
          异环档案　/　非官方资料站　·　2026.12.13
          <br />
          妮夏、绘莉插画与部分材料图标为 AI 重绘，游戏内容以官方为准。
        </p>
        <a
          target="_blank"
          rel="noreferrer"
          href="https://yh.wanmei.com/main.html"
        >
          异环官网 ↗
        </a>
        <a aria-label="返回顶部" href="#top">
          <ArrowUp />
        </a>
      </footer>
      <dialog
        ref={dialog}
        aria-label={news ? "版本情报" : (selected?.name ?? "兑换码")}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="panel">
          <button
            aria-label="关闭"
            className="close"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          {selected ? (
            <>
              <Heading
                title={selected.name}
                en={selected.rank + " / " + selected.el + " / " + selected.role}
              />
              <Materials c={selected} />
              {process.env.NODE_ENV === "development" &&
                selected.id === "yeermu" && (
                  <a className="studio-link" href="/studio">
                    打开 3D 预览 <ArrowUpRight size={16} />
                  </a>
                )}
              {!items(selected).length && (
                <p>暂未收录该角色的详细材料，可前往资料来源查看。</p>
              )}
              <Source c={selected} />
            </>
          ) : news ? (
            <>
              <Heading title="绯愿的终幕曲" en="V1.6" />
              <p>
                国服将于 2026 年 12 月 17 日更新，开放全新正篇「嘉年华不妙夜」。
              </p>
              <h4>
                <Layers3 />
                限定棋盘
              </h4>
              {upcoming.map((p, i) => (
                <button
                  key={p.id}
                  className="event"
                  onClick={() => {
                    change(i);
                    jump("materials");
                  }}
                >
                  {p.name} · {i ? "残虹" : "伊洛伊"}复刻
                  <small>{dates[i]} 05:59</small>
                  <ArrowUpRight size={17} />
                </button>
              ))}
              <h4>
                <Radio />
                养成提醒
              </h4>
              <p>
                妮夏可以提前刷取囿巢鸟掉落的护巢残片。绘莉的突破材料来自斑蝶，技能材料「未熄的燃枝」需要等新异象巡礼「审判官」开放后再获取。
              </p>
              <RedeemCodes archive />
              <div className="flex flex-wrap gap-5 mt-6">
                <a href={official} target="_blank" rel="noreferrer">
                  官方前瞻回顾 ↗
                </a>
                <a href={calendar} target="_blank" rel="noreferrer">
                  活动与卡池日程 ↗
                </a>
                <a href="/preview.jpg" target="_blank">
                  官方长图 ↗
                </a>
              </div>
            </>
          ) : (
            <>
              <Heading title="兑换码" en="GIFT CODES" />
              <RedeemCodes archive />
              <p>
                在游戏菜单中打开「设置」，选择「其他」里的兑换码入口，粘贴后确认。
              </p>
            </>
          )}
        </div>
      </dialog>
    </div>
  );
}

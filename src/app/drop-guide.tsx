import ItemIcon from "./item-icon";
import { useState } from "react";
import { items, roster } from "./data";
import { ChevronDown } from "lucide-react";
import records from "./drops.json";
type Drop = { title: string; path: string; effects?: string[] };
const zones: { zone: string; stages: { name: string; drops: Drop[] }[] }[] =
  records.filter((z) => z.zone !== "胡迪尼的诡计舞台");

const catalog = [
  ...new Map(roster.flatMap((c) => items(c)).map((m) => [m.name, m])).values(),
];

export default function Drops() {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const materials = catalog.filter((m) =>
    (m.name + m.from).toLowerCase().includes(term),
  );
  const matches = zones
    .map((zone) => ({
      ...zone,
      stages: zone.stages
        .map((stage) => ({
          ...stage,
          drops: stage.drops.filter((item) =>
            [zone.zone, stage.name, item.title, ...(item.effects ?? [])]
              .join(" ")
              .toLowerCase()
              .includes(term),
          ),
        }))
        .filter((stage) => stage.drops.length),
    }))
    .filter((zone) => zone.stages.length);

  return (
    <details className="drop-guide">
      <summary>
        <span>副本掉落速查</span>
        <small>突破材料 · 技能卡片 · 泡影罐头 · 卡带</small>
        <ChevronDown size={18} />
      </summary>

      <input
        className="drop-search"
        type="search"
        aria-label="搜索副本掉落"
        placeholder="搜索副本、材料或套装效果"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {!materials.length && !matches.length && (
        <p>没有匹配的掉落，试试其他关键词。</p>
      )}
      {materials.length > 0 && (
        <section>
          <h3>角色养成</h3>
          <div className="drop-grid">
            {materials.map((m) => (
              <div key={m.name}>
                <ItemIcon item={m} />
                <span>
                  <b>{m.name}</b>
                  <small>{m.from}</small>
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
      {matches.map((zone) => (
        <section key={zone.zone}>
          <h3>{zone.zone}</h3>
          <div className="drop-grid">
            {zone.stages.map((stage) =>
              stage.drops.map((item) => {
                const effects = "effects" in item ? item.effects : null;
                const label = (
                  <>
                    <img
                      loading="lazy"
                      width={52}
                      height={52}
                      src={item.path}
                      alt=""
                    />
                    <span>
                      <b>{item.title}</b>
                      <small>{stage.name}</small>
                    </span>
                  </>
                );
                return effects ? (
                  <details key={item.path}>
                    <summary>
                      {label}
                      <ChevronDown size={16} />
                    </summary>
                    <p>2 件 · {effects[0]}</p>
                    <p>4 件 · {effects[1]}</p>
                  </details>
                ) : (
                  <div key={item.path}>{label}</div>
                );
              }),
            )}
          </div>
        </section>
      ))}
      <p>副本与套装效果来自旧版采集记录，具体以当前游戏为准。</p>
    </details>
  );
}

import { ChevronDown } from "lucide-react";
import zones from "./drops.json";

export default function Drops() {
  return (
    <details className="drop-guide">
      <summary>
        <span>副本掉落速查</span>
        <small>基础材料 · 技能卡片 · 泡影罐头 · 卡带</small>
        <ChevronDown size={18} />
      </summary>
      {zones.map((zone) => (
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

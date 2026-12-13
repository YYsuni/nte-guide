import type { items } from "./data";

export default function ItemIcon({
  item,
}: {
  item: ReturnType<typeof items>[number];
}) {
  if (item.path)
    return <img className="loot-icon" loading="lazy" src={item.path} alt="" />;
  return (
    <div
      className="sprite"
      title="AI 示意图"
      style={{ backgroundPosition: "0 " + ((item.slot / 4) * 100) / 3 + "%" }}
    />
  );
}

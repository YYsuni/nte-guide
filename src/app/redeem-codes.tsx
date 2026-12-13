"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Gift } from "lucide-react";
import { calendar } from "./data";

const codes = ["CRAZYPUKALAND", "RVRomance", "FINALE1217"];
const expires = Date.parse("2026-12-14T00:00:00+08:00");

export default function RedeemCodes({ archive = false }: { archive?: boolean }) {
  const [expired, setExpired] = useState<boolean | null>(null);
  const [feedback, setFeedback] = useState({ code: "", ok: false });

  useEffect(() => {
    const update = () => setExpired(Date.now() >= expires);
    update();
    const timer = window.setTimeout(update, Math.max(0, expires - Date.now()));
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    if (!feedback.code) return;
    const timer = window.setTimeout(() => setFeedback({ code: "", ok: false }), 2500);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  async function copy(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setFeedback({ code, ok: true });
    } catch {
      setFeedback({ code, ok: false });
    }
  }

  if (expired && !archive) return null;
  return (
    <aside aria-label="国服兑换码" className="mt-6 flex flex-col gap-4 rounded-2xl border border-teal-200/15 bg-linear-to-r from-[#112727] to-[#141822] p-5 lg:flex-row lg:items-center lg:gap-7">
      <div>
        <h3 className="flex items-center gap-2 !text-base">
          <Gift size={19} className="text-teal-200" />
          国服 1.6 前瞻兑换码
          <span className="text-sm font-medium text-teal-200">
            {expired ? "已过期" : "共 300 环晶"}
          </span>
        </h3>
        <p className="mt-1 text-xs">
          北京时间 2026.12.13 23:59 截止 · <a href={calendar} target="_blank" rel="noreferrer">来源 ↗</a>
        </p>
      </div>
      <div className="grid flex-1 gap-2 sm:grid-cols-3">
        {codes.map((code) => (
          <button
            key={code}
            disabled={expired !== false}
            aria-label={expired ? code + " 已过期" : "复制 " + code}
            onClick={() => copy(code)}
            className="flex min-h-11 items-center justify-between gap-1 rounded-lg border border-white/10 bg-white/5 px-3 hover:border-teal-200/50 disabled:cursor-default disabled:opacity-60"
          >
            <code className="select-all text-sm font-semibold">{code}</code>
            <span className="flex items-center gap-1 text-xs text-teal-200" aria-live="polite">
              {expired ? null : feedback.code === code ? (
                feedback.ok ? <><Check size={14}/>已复制</> : "请手动复制"
              ) : <Copy size={16}/>}
            </span>
          </button>
        ))}
      </div>
    </aside>
  );
}

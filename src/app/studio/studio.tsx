"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  ScanFace,
  Maximize,
  Box,
} from "lucide-react";
import type { Viewer } from "./viewer";
import "./studio.css";

export default function Studio() {
  const container = useRef<HTMLDivElement>(null);
  const stage = useRef<Viewer | null>(null);
  const [status, setStatus] = useState("正在载入本地模型…");
  const [mode, setMode] = useState(0);
  const [closeup, setCloseup] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    async function start() {
      try {
        const [{ mount }, response] = await Promise.all([
          import("./viewer"),
          fetch("/preview-model", {
            headers: { "X-Local-Preview": "elyms" },
            signal: controller.signal,
          }),
        ]);
        if (!response.ok)
          throw new Error("找不到本地曳尔沐模型，请检查本机预览文件。");
        const data = await response.arrayBuffer();
        if (!container.current || controller.signal.aborted) return;
        const scene = await mount(container.current, data);
        if (controller.signal.aborted) {
          scene.dispose();
          return;
        }
        stage.current = scene;
        setStatus("");
      } catch (e) {
        if (!controller.signal.aborted)
          setStatus(e instanceof Error ? e.message : "模型载入失败");
      }
    }
    start();
    return () => {
      controller.abort();
      stage.current?.dispose();
      stage.current = null;
    };
  }, []);
  return (
    <main className="studio">
      <div className="viewport" ref={container} aria-label="曳尔沐 3D 模型" />
      <div className="studio-top">
        <a href="/#archive">
          <ArrowLeft size={18} />
          返回图鉴
        </a>
        <span>
          <Box size={17} />
          本地 3D 预览
        </span>
      </div>
      <div className="identity">
        <small>NO. 090　/　ELYMS</small>
        <h1>曳尔沐</h1>
        <p>光　/　辅助</p>
        <p>静态网格 · 非原版贴图</p>
      </div>
      {status ? (
        <div className="loading" role="status">
          {status}
        </div>
      ) : (
        <>
          <div className="camera">
            <button
              title="放大"
              aria-label="放大"
              onClick={() => stage.current?.zoom(0.8)}
            >
              <ZoomIn />
            </button>
            <button
              title="缩小"
              aria-label="缩小"
              onClick={() => stage.current?.zoom(1.25)}
            >
              <ZoomOut />
            </button>
            <button
              title={closeup ? "全身" : "近景"}
              aria-label={closeup ? "全身" : "近景"}
              onClick={() => {
                stage.current?.frame(!closeup);
                setCloseup(!closeup);
              }}
            >
              {closeup ? <Maximize /> : <ScanFace />}
            </button>
            <button
              title="重置视角"
              aria-label="重置视角"
              onClick={() => {
                stage.current?.frame(false);
                setCloseup(false);
              }}
            >
              <RotateCcw />
            </button>
          </div>
          <div className="modes">
            {["模拟配色", "白模", "线框"].map((name, i) => (
              <button
                key={name}
                aria-pressed={mode === i}
                onClick={() => {
                  setMode(i);
                  stage.current?.mode(i);
                }}
              >
                {name}
              </button>
            ))}
          </div>
        </>
      )}
      <div className="help">拖动旋转　·　滚轮或双指缩放　·　右键拖动平移</div>
    </main>
  );
}

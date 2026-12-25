"use client";

import { useEffect, useRef, useState } from "react";
import { terminalScript, type TermLine } from "@/data/terminal";

type Shown = TermLine & { cursor?: boolean };

/**
 * The quick-start terminal. Server-rendered with the full transcript (so the static HTML is complete);
 * on the client it replays the transcript as typed input, unless the visitor prefers reduced motion.
 */
export default function Terminal() {
  const [lines, setLines] = useState<Shown[]>(terminalScript);
  const run = useRef(0);

  const play = () => {
    const my = ++run.current;
    const alive = () => my === run.current;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
    let shown: Shown[] = [];
    const commit = () => setLines([...shown]);
    let i = 0;

    const next = () => {
      if (!alive()) return;
      if (i >= terminalScript.length) {
        shown = [...shown, { cls: "cmd", text: "", cursor: true }];
        commit();
        return;
      }
      const s = terminalScript[i++];
      if (s.cls === "cmd") {
        let j = 0;
        shown = [...shown, { ...s, text: "", cursor: true }];
        const type = () => {
          if (!alive()) return;
          if (j < s.text.length) {
            j++;
            shown[shown.length - 1] = { ...s, text: s.text.slice(0, j), cursor: true };
            commit();
            later(type, 28 + Math.random() * 40);
          } else {
            shown[shown.length - 1] = { ...s, cursor: false };
            commit();
            later(next, s.text.includes("backtest") ? 900 : 420);
          }
        };
        type();
      } else {
        shown = [...shown, s];
        commit();
        later(next, s.cls === "st" ? 90 : s.text.startsWith("Purchased") ? 500 : 260);
      }
    };
    shown = [];
    commit();
    later(next, 500);
    return () => timers.forEach(clearTimeout);
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    return play();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="term" aria-label="A terminal running the quantlean quick start">
      <div className="bar">
        <span>my-quant</span>
        <button type="button" onClick={() => play()}>
          Replay
        </button>
      </div>
      <pre>
        {lines.map((l, idx) => (
          <div key={idx} className={l.cursor ? `${l.cls} cur` : l.cls}>
            {l.text}
          </div>
        ))}
      </pre>
    </div>
  );
}

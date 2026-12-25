import type { ReactNode } from "react";

const rows: { what: string; before: string; after: ReactNode }[] = [
  {
    what: "Setting up",
    before: "Docker, the engine image, a .NET SDK, a Python environment, lean-cli. About 50\u00a0GB and an afternoon.",
    after: (
      <>
        <b>One npm package, 20.7&nbsp;MB.</b> The engine is inside it, already compiled to WebAssembly. Node is the only thing you need, and you have it.
      </>
    ),
  },
  {
    what: "Finding the typo",
    before: "Twenty minutes into the backtest, from a stack trace, after the data loaded and the warm-up ran.",
    after: (
      <>
        <b>Before the engine starts.</b> The whole LEAN API is typed. The editor underlines the mistake and names the method you meant.
      </>
    ),
  },
  {
    what: "Going live",
    before: "A cloud deployment, or a brokerage written in C#.",
    after: (
      <>
        <b>A TypeScript class with seven methods.</b> Paper-trade it on replayed bars first, then point the same <code>main.ts</code> that passed the
        backtest at the venue.
      </>
    ),
  },
  {
    what: "Your keys, your data",
    before: "On somebody's servers, next to somebody's quota.",
    after: (
      <>
        <b>On your machine.</b> No cloud, no account, no quota. Backtests, optimization and live trading all run locally.
      </>
    ),
  },
  {
    what: "Your old strategies",
    before: "Rewritten from scratch for a new engine.",
    after: (
      <>
        <b>Ported line by line.</b> <code>self.set_holdings</code> becomes <code>this.setHoldings</code>; the names are LEAN&apos;s, in camelCase. Same
        statistics on the other side.
      </>
    ),
  },
];

export default function Changes() {
  return (
    <section id="changes" className="light">
      <div className="wrap">
        <h2>Here&apos;s what you get back.</h2>
        <div className="ledger">
          <div className="row head">
            <span></span>
            <span>The way it was</span>
            <span>With quantlean</span>
          </div>
          {rows.map((r) => (
            <div className="row" key={r.what}>
              <div className="what">{r.what}</div>
              <div className="before"><s>{r.before}</s></div>
              <div className="after">{r.after}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

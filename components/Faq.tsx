import type { ReactNode } from "react";

const items: { q: string; a: ReactNode }[] = [
  {
    q: "I have strategies on QuantConnect, in Python.",
    a: (
      <>
        They port line by line. The names are LEAN&apos;s own, in camelCase: <code>self.set_holdings</code> becomes <code>this.setHoldings</code>,{" "}
        <code>self.add_equity</code> becomes <code>this.addEquity</code>. 344 of LEAN&apos;s own Python algorithms made the trip, and 342 reproduce the
        C# statistics to the decimal. Keyword arguments become positional, pandas becomes plain arrays; that&apos;s the whole list.
      </>
    ),
  },
  {
    q: "Can I actually go live, or is this a backtester?",
    a: (
      <>
        You can go live. A brokerage is a TypeScript class with seven methods; the CLI derives its <code>--brokerage</code> flags from the class,
        handles testnet, reconnects, and reconciles open orders after a reconnect. Run the live code path first on replayed bars with every live
        command available, then deploy the same <code>main.ts</code> against the venue. A REST brokerage template and a simulated exchange are in the
        examples.
      </>
    ),
  },
  {
    q: "My data isn't in LEAN's format.",
    a: (
      <>
        <code>quantlean data import</code> streams CSV, JSON, JSONL, Parquet or Excel into LEAN&apos;s zip files, with column mapping and time zones.
        Not ready to buy data? <code>quantlean data generate</code> makes synthetic equity, crypto, forex, futures and option data, so you can
        prototype the strategy before the data.
      </>
    ),
  },
  {
    q: "Does it need an account, a key, or a cloud?",
    a: (
      <>
        No. There is no cloud and nothing to sign up for. Backtests, optimization, research and live trading run on your machine; your API keys stay
        in your workspace.
      </>
    ),
  },
  {
    q: "Is it cross-platform?",
    a: <>One WebAssembly bundle runs wherever Node 20 runs: Linux, macOS, Windows. Nothing compiles on your machine, so nothing breaks on it.</>,
  },
  {
    q: "What does it cost?",
    a: (
      <>
        Nothing. quantlean is MIT. LEAN is Apache 2.0, &copy; QuantConnect Corporation; the engine bundle in the package is a build of LEAN with the
        patches listed in the repository.
      </>
    ),
  },
  {
    q: "How do I know it's the real engine and not a rewrite?",
    a: (
      <>
        Read the patches: there are a handful, all about threads, and every one is in the repository. Then read the test: the same regression harness
        LEAN runs on itself, pointed at the wasm build, with 768 algorithms and their expected statistics.
      </>
    ),
  },
];

export default function Faq() {
  return (
    <section id="faq" className="light">
      <div className="wrap">
        <h2>What you&apos;re probably asking.</h2>
        <div className="faq">
          {items.map((it) => (
            <details key={it.q}>
              <summary>{it.q}</summary>
              <p>{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

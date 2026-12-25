export default function Proof() {
  return (
    <section id="proof" className="dark">
      <div className="wrap">
        <h2>Not a port. The engine.</h2>
        <p className="lede" style={{ marginTop: "1.25rem" }}>
          This is the C# LEAN engine, compiled to WebAssembly. The only patches swap blocking threads for a step loop so it runs inside Node. Then
          it had to prove it: LEAN ships a regression suite of its own algorithms with the exact statistics each must produce, and quantlean replays
          it.
        </p>
        <div className="proof">
          <div><b>768</b><span>of LEAN&apos;s regression algorithms replayed in the wasm engine against their expected statistics</span></div>
          <div><b>342 / 344</b><span>Python algorithms ported to TypeScript and matching the C# reference line by line</span></div>
          <div><b>250 ms</b><span>to boot the engine. Each backtest gets its own worker; a crash in a strategy never takes the CLI down</span></div>
          <div><b>0 changes</b><span>to your tooling. Same lean-cli commands, same project layout, same result JSON and logs</span></div>
        </div>
        <p className="measure" style={{ marginTop: "2.5rem" }}>
          You lose nothing you had: the algorithm framework, indicators, consolidators, universes, option chains, futures, forex, brokerage models,
          the optimizer, the research notebook, the report. You gain a compiler.
        </p>
      </div>
    </section>
  );
}

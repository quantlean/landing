import { links } from "@/data/links";
import Install from "./Install";
import Terminal from "./Terminal";

export default function Hero() {
  return (
    <section className="hero dark">
      <div className="wrap">
        <div>
          <h1>You wanted to test a trading idea. Not install 50&nbsp;GB.</h1>
          <p className="lede">
            quantlean is QuantConnect&apos;s LEAN engine as a 20&nbsp;MB npm package. Write the strategy in TypeScript, get a backtest in a
            minute, go live from the same file. No Docker, no .NET&nbsp;SDK, no Python.
          </p>
          <Install />
          <p className="fine">
            Free and MIT. Node 20 or newer on Linux, macOS or Windows. <a href={links.github}>Source on GitHub.</a>
          </p>
        </div>
        <div>
          <Terminal />
          <p className="term-note">
            Those are LEAN&apos;s own statistics for the sample week, to the decimal: the numbers LEAN&apos;s test suite expects from this
            strategy.
          </p>
        </div>
      </div>
    </section>
  );
}

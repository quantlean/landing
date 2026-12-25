import { links } from "@/data/links";
import { withBase } from "@/lib";

export default function Money() {
  return (
    <section id="money" className="tint">
      <div className="wrap money">
        <div>
          <h2>TypeScript already trades real money. For over a year.</h2>
          <p className="lede">
            Ask the obvious question: does anyone actually run Node.js with capital on the line? TheOneTrade does. A commercial quant trading
            company, running its strategies in production, on real money, for more than a year, on backtest-kit, an MIT-licensed TypeScript trading
            runtime where backtest, paper and live execute the same code.
          </p>
          <p className="measure">
            Not a hobby bot. A business that would notice if the runtime lied to it. They chose a typed language and one runtime for all three modes
            because a bot that dies from a race condition, or that read tomorrow&apos;s candle in the backtest, is a bot that loses money, and the
            compiler was the cheapest guard they could buy.
          </p>
          <p className="measure">quantlean makes the same bet with the LEAN API: one typed language, one file, from the first backtest to the broker.</p>
          <p className="measure scope">
            Trade exchange-listed markets, option chains, futures, forex? That&apos;s quantlean. Perpetuals with funding, staked assets, DEX pairs,
            anything that pays while you hold it? That&apos;s what backtest-kit was built for. Same language, same discipline; pick by what you trade.
          </p>
        </div>
        <div>
          <blockquote>
            &ldquo;Strategy alpha decays. The runtime underneath it doesn&apos;t.&rdquo;
            <footer>TheOneTrade, on why the engine matters more than the edge</footer>
          </blockquote>
          <ul>
            <li>
              <img src={withBase("/theonetrade.png")} alt="" width={128} height={128} />
              <div>
                <a href={links.theOneTrade}>TheOneTrade</a>
                <span>Methodology, case studies and the production stack</span>
              </div>
            </li>
            <li>
              <img src={withBase("/backtest-kit.png")} alt="" width={128} height={128} />
              <div>
                <a href={links.backtestKit}>backtest-kit on npm</a>
                <span>The runtime, with its design notes on every way a trading bot dies</span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

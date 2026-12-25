import { links } from "@/data/links";
import Install from "./Install";

const plain = { background: "none", padding: 0, color: "#fff" } as const;

export default function Final() {
  return (
    <section className="final dark">
      <div className="wrap">
        <h2>A minute from now you&apos;ll have a LEAN backtest on disk.</h2>
        <Install />
        <p className="fine">
          Then <code style={plain}>quantlean init --language typescript</code>, <code style={plain}>quantlean create-project &quot;My Project&quot;</code>,{" "}
          <code style={plain}>quantlean backtest &quot;My Project&quot;</code>. Twenty-seven worked examples are waiting{" "}
          <a href={links.examples}>on GitHub</a>.
        </p>
      </div>
    </section>
  );
}

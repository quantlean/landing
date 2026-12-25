import Editor from "./Editor";

export default function Agents() {
  return (
    <section id="agents" className="light">
      <div className="wrap">
        <h2>The first LEAN your AI agent can&apos;t lie to.</h2>
        <div className="agent">
          <div>
            <p className="lede">
              Coding agents write plausible code. In Python, plausible means a method that doesn&apos;t exist, discovered after warm-up, after the
              data loaded, after you walked away.
            </p>
            <p className="measure">
              quantlean types the entire LEAN API: 6.7&nbsp;MB of signatures, overloads and doc comments generated from the engine&apos;s own
              assemblies. The hallucination dies in the editor. The agent reads the real signature, the next attempt compiles, and the whole
              correction took seconds instead of a backtest.
            </p>
            <p className="punch">That&apos;s the difference between an agent that iterates a strategy fifty times before lunch and one that costs you a weekend.</p>
          </div>
          <Editor />
        </div>
      </div>
    </section>
  );
}

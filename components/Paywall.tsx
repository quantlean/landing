export default function Paywall() {
  return (
    <section id="paywall" className="dark">
      <div className="wrap">
        <h2>
          Open source, behind a <span className="hl">paywall</span>.
        </h2>
        <p className="lede" style={{ marginTop: "1.25rem" }}>
          The engine is free and open source. The command line that runs it is not: before it creates a single file, <code>lean init</code>{" "}
          checks you in with QuantConnect&apos;s servers and asks which paid organization you belong to. No account, no workspace. The engine you
          downloaded sits on your disk and will not start.
        </p>
        <div className="proof mono">
          <div>
            <b>lean init</b>
            <span>without an account it stops at <code>User id: Aborted!</code> and the workspace is never created</span>
          </div>
          <div>
            <b>lean cloud *</b>
            <span>every cloud command, from pushing a project to pulling results, goes through the API</span>
          </div>
          <div>
            <b>lean data download</b>
            <span>every data download, and the <code>--download-data</code> and <code>--data-provider-historical QuantConnect</code> options of a backtest</span>
          </div>
          <div>
            <b>lean live</b>
            <span>live trading with the brokerage modules will not start without the login either</span>
          </div>
        </div>
        <p className="foot-note">Checked on lean 1.0.237.</p>
        <p className="measure" style={{ marginTop: "2.5rem" }}>
          quantlean has no login to abort. No account, no organization, no token: <code>quantlean init</code> creates the workspace, and every
          command after it runs on your machine.
        </p>
      </div>
    </section>
  );
}

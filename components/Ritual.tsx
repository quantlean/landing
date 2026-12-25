export default function Ritual() {
  return (
    <section id="ritual" className="light">
      <div className="wrap">
        <h2>You know the ritual.</h2>
        <div className="ritual">
          <ol>
            <li>Install Docker Desktop. Pull the LEAN image.<span>And wait.</span></li>
            <li>Set up Python. Pin pandas. Pin numpy.<span>And wait.</span></li>
            <li>Write the strategy. Run it.<span>And wait twenty minutes.</span></li>
            <li className="wait">Read this:</li>
            <li className="crash">
              {"Runtime Error: AttributeError : 'MeanReversion' object has no attribute 'set_holding'\n  at on_data in main.py: line 31"}
            </li>
            <li>Fix the typo. Run it again.<span>And wait twenty minutes.</span></li>
          </ol>
          <div className="after">
            <p>That loop is where your evenings go. Not into the idea. Into the plumbing around it.</p>
            <p>Now hand the same loop to an AI agent and watch it pay for the same typo five times in a row, twenty minutes a round, on your bill.</p>
            <p>
              <strong>The strategy was never the slow part. The loop was.</strong> quantlean shortens the loop to the length of a compiler run,
              and the install to the length of an npm install.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

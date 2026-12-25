export type TermLine = { cls: "cmd" | "ok" | "dim" | "st"; text: string };

/** The quick start as it prints. The statistics are LEAN's reference values for the sample week. */
export const terminalScript: TermLine[] = [
  { cls: "cmd", text: "npm install -g quantlean" },
  { cls: "dim", text: "added 1 package" },
  { cls: "cmd", text: "quantlean init --language typescript" },
  { cls: "ok", text: "Successfully created a workspace in ~/my-quant" },
  { cls: "cmd", text: 'quantlean create-project "My Project"' },
  { cls: "ok", text: "Successfully created TypeScript project 'My Project'" },
  { cls: "cmd", text: 'quantlean backtest "My Project"' },
  { cls: "dim", text: "Purchased Stock" },
  { cls: "st", text: "STATISTICS:: Total Orders                1" },
  { cls: "st", text: "STATISTICS:: Net Profit                  1.692%" },
  { cls: "st", text: "STATISTICS:: Compounding Annual Return   271.453%" },
  { cls: "st", text: "STATISTICS:: Drawdown                    2.200%" },
  { cls: "st", text: "STATISTICS:: Sharpe Ratio                8.854" },
  { cls: "st", text: "STATISTICS:: Start Equity                100000" },
  { cls: "st", text: "STATISTICS:: End Equity                  101691.92" },
  { cls: "st", text: "STATISTICS:: Total Fees                  $3.44" },
  { cls: "ok", text: "Successfully ran 'My Project'" },
  { cls: "dim", text: "Results: My Project/backtests/2026-12-25_12-04-11/" },
];

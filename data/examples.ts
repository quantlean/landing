export type ExampleGroup = { name: string; subtitle: string; items: { name: string; description: string }[] };

export const EXAMPLES_URL = "https://github.com/quantlean/quantlean/tree/main/examples";

export const exampleGroups: ExampleGroup[] = [
  {
    name: "backtest",
    subtitle: "historical data",
    items: [
      { name: "backtest-basic", description: "buy and hold on the sample data; the everyday commands" },
      { name: "backtest-indicators", description: "indicator helpers, warm-up, indicator events, charts" },
      { name: "backtest-parameters", description: "config.json parameters, getParameter, --parameter overrides" },
      { name: "backtest-optimize", description: "grid and Euler search, constraints, estimates" },
      { name: "backtest-scheduled-events", description: "date and time rules, onEndOfDay" },
      { name: "backtest-orders", description: "every order type, tickets, order events, brokerage model" },
      { name: "backtest-consolidators", description: "consolidate(), LEAN consolidators, a consolidator in TypeScript" },
      { name: "backtest-history-warmup", description: "history(), setWarmUp, rolling windows" },
      { name: "backtest-framework", description: "Algorithm Framework models, a custom AlphaModel" },
      { name: "backtest-object-store", description: "the object store from the strategy and from the CLI" },
      { name: "backtest-universe-selection", description: "coarse universe selection on generated data" },
      { name: "backtest-crypto", description: "account currency, cash account, Binance brokerage model" },
      { name: "backtest-forex", description: "quote bars, leverage, shorts, Oanda model" },
      { name: "backtest-futures", description: "future chains, filters, the front contract" },
      { name: "backtest-options", description: "option chains, Greeks, a covered call" },
      { name: "backtest-custom-dataset", description: "CSV, JSON, JSONL, Parquet and Excel imports" },
      { name: "backtest-custom-data", description: "a custom data type read from a CSV" },
      { name: "backtest-libraries", description: "npm packages and local libraries" },
      { name: "backtest-multi-file-typescript", description: "module resolution, .env, config hooks" },
      { name: "backtest-javascript", description: "a plain JavaScript strategy" },
      { name: "backtest-report", description: "the HTML report" },
      { name: "backtest-research", description: "QuantBook scripts and the REPL" },
    ],
  },
  {
    name: "paper",
    subtitle: "the live code path on LEAN's paper brokerage",
    items: [
      { name: "paper-replay", description: "paper trading on replayed bars, every live command" },
      { name: "paper-yahoo-finance", description: "an HTTP data adapter for Yahoo Finance" },
      { name: "paper-binance-vision", description: "an HTTP data adapter for Binance Vision archives" },
    ],
  },
  {
    name: "live",
    subtitle: "brokerages written in TypeScript",
    items: [
      { name: "live-sim-brokerage", description: "a brokerage class with options as flags, testnet, reconnects" },
      { name: "live-rest-brokerage-template", description: "a REST exchange adapter: signed requests, polling for fills" },
    ],
  },
];

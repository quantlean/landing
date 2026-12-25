import type { ReactNode } from "react";

const K = ({ children }: { children: ReactNode }) => <span className="k">{children}</span>;
const N = ({ children }: { children: ReactNode }) => <span className="n">{children}</span>;
const T = () => <K>this</K>;

/** The strategy excerpt with a typo that the TypeScript compiler catches. */
export default function Editor() {
  return (
    <div className="editor" aria-label="A typo in a strategy caught by the TypeScript compiler">
      <div className="tab">main.ts</div>
      <pre>
        <div className="ln"><i>14</i><span>{"  onData(data: Slice): "}<K>void</K>{" {"}</span></div>
        <div className="ln"><i>15</i><span>{"    "}<K>if</K>{" ("}<T />{".isWarmingUp || !"}<T />{".bands.isReady) "}<K>return</K>;</span></div>
        <div className="ln"><i>16</i><span>{"    "}<K>const</K>{" price = data.bars.get("}<T />{".spy)?.close;"}</span></div>
        <div className="ln"><i>17</i><span>{"    "}<K>if</K>{" (price === "}<K>undefined</K>{") "}<K>return</K>;</span></div>
        <div className="ln"><i>18</i><span>{"    "}<K>if</K>{" (price < "}<T />{".bands.lowerBand.current.value) {"}</span></div>
        <div className="ln bad"><i>19</i><span>{"      "}<T />.<span className="err">setHolding</span>(<T />{".spy, "}<N>1</N>);</span></div>
        <div className="diag">
          Property <code>setHolding</code> does not exist on type <code>MeanReversion</code>. Did you mean <code>setHoldings</code>? ts(2551)
        </div>
        <div className="ln"><i>20</i><span>{"    }"}</span></div>
        <div className="ln"><i>21</i><span>{"  }"}</span></div>
      </pre>
      <div className="foot">
        <span><b>1 error</b></span>
        <span>0 bars loaded</span>
        <span>0 minutes lost</span>
      </div>
    </div>
  );
}

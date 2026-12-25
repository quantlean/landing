import { links } from "@/data/links";
import { withBase } from "@/lib";

const nav = [
  ["#ritual", "The ritual"],
  ["#paywall", "The paywall"],
  ["#changes", "What changes"],
  ["#agents", "For AI agents"],
  ["#money", "Real money"],
  ["#faq", "Questions"],
  ["#docs", "Documentation"],
];

export default function Header() {
  return (
    <header>
      <div className="wrap">
        <a href="#top" aria-label="quantlean">
          <img src={withBase("/logo-white.png")} alt="quantlean" width={720} height={218} />
        </a>
        <nav>
          {nav.map(([href, label]) => (
            <a key={href} href={href}>{label}</a>
          ))}
          <a href={links.github}>GitHub</a>
        </nav>
      </div>
    </header>
  );
}

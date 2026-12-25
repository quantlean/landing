import { links } from "@/data/links";

export default function Footer() {
  return (
    <footer className="site">
      <div className="wrap">
        <p>quantlean is an independent open-source project and is not affiliated with QuantConnect. LEAN is a trademark of QuantConnect Corporation.</p>
        <nav>
          <a href={links.github}>GitHub</a>
          <a href={links.npm}>npm</a>
          <a href={links.docs}>Design docs</a>
          <a href={links.lean}>QuantConnect LEAN</a>
        </nav>
      </div>
    </footer>
  );
}

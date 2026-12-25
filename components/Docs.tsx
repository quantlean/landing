import { EXAMPLES_URL, exampleGroups } from "@/data/examples";

export default function Docs() {
  return (
    <section id="docs" className="light">
      <div className="wrap">
        <h2>Documentation, in the form of 27 projects that run.</h2>
        <p className="lede" style={{ marginTop: "1.25rem" }}>
          Every example in <code>examples/</code> is a complete project with a README, and the README is its test: the suite copies the folder, runs
          the commands in order and checks the output. What you read is what runs. Together they cover every command and option of the CLI.
        </p>
        <div className="ex">
          {exampleGroups.map((g) => (
            <GroupBlock key={g.name} name={g.name} subtitle={g.subtitle} items={g.items} />
          ))}
        </div>
      </div>
    </section>
  );
}

function GroupBlock({ name, subtitle, items }: (typeof exampleGroups)[number]) {
  return (
    <>
      <h3>
        {name}
        <small>{subtitle}</small>
      </h3>
      {items.map((it) => (
        <a key={it.name} href={`${EXAMPLES_URL}/${it.name}`}>
          <code>{it.name}</code>
          <span>{it.description}</span>
        </a>
      ))}
    </>
  );
}

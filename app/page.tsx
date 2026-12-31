const foundations = [
  { title: "A clear app shell", text: "Start with a responsive layout, purposeful navigation, and reusable UI—not a maze of abstractions." },
  { title: "Security by design", text: "Keep authorization on the server, validate configuration, and treat external integrations as explicit boundaries." },
  { title: "Ship with confidence", text: "Build around readable code, useful checks, accessible states, and a documented path to deployment." },
];

const phases = [
  ["01", "Frame the product", "Scope, users, and requirements"],
  ["02", "Build the foundation", "App shell and shared patterns"],
  ["03", "Add real capabilities", "Auth, data, and integrations"],
  ["04", "Prepare to ship", "Tests, observability, and deployment"],
];

export default function HomePage() {
  return (
    <main className="container">
      <nav className="nav" aria-label="Primary navigation">
        <a className="brand" href="#">SaaS<span>Starter</span></a>
        <div className="navlinks"><a href="#foundations">Foundations</a><a href="#roadmap">Roadmap</a><a href="https://github.com/v9911/saas-starter">GitHub ↗</a></div>
      </nav>
      <header className="hero">
        <div className="eyebrow">A thoughtful product foundation</div>
        <h1>Build the product.<br /><span>Not the boilerplate.</span></h1>
        <p className="lead">A modular, accessible starting point for SaaS teams. Clear structure, sensible defaults, and room to grow—without pretending every product needs the same stack.</p>
        <div className="actions"><a className="button primary" href="#foundations">Explore the foundation ↓</a><a className="button" href="https://github.com/v9911/saas-starter">View source ↗</a></div>
      </header>
      <section className="section" id="foundations">
        <div className="eyebrow">The foundation</div><h2>Small choices. Better products.</h2>
        <div className="cards">{foundations.map((item) => <article className="card" key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      </section>
      <section className="section" id="roadmap">
        <div className="eyebrow">Product lifecycle</div><h2>From idea to a dependable release</h2>
        <div className="steps">{phases.map(([number, title, text]) => <div className="step" key={number}><small>{number}</small><strong>{title}</strong><p>{text}</p></div>)}</div>
      </section>
      <footer className="footer">SaaS Starter · Early foundation release · MIT License · <a href="https://github.com/v9911/saas-starter">Source on GitHub ↗</a></footer>
    </main>
  );
}

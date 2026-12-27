export default function Section({ id, title, intro, children }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="container">
        <header className="section-heading">
          <h2 id={`${id}-title`}>{title}</h2>
        </header>
        <div className="section-body">
          {intro && <p className="section-intro">{intro}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

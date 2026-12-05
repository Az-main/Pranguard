import { tierDetails } from '../data/content';
export function SupportPathway() {
  return (
    <section className="panel">
      <h2>Three tiers of support</h2>
      <div className="tiles">
        {tierDetails.map(([title, body], i) => (
          <article className="inset" key={title}>
            <small>Tier {i + 1}</small>
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

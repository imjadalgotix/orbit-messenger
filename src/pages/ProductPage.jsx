const featureSets = [
  {
    title: 'Structured messaging',
    points: [
      'Topic templates for launches, incidents, and retrospectives',
      'Context-aware composer with slash actions',
      'Inline polls, approvals, and lightweight rituals',
    ],
  },
  {
    title: 'Signals that respect focus',
    points: [
      'Adaptive notification tiers per channel',
      'Calendar-aware availability sharing',
      'Focus profiles that auto-expire when you return',
    ],
  },
  {
    title: 'Enterprise-ready from day one',
    points: [
      'Zero-trust sessions and regional data residency',
      'Role-based identity with audit-ready trails',
      'SSO, SCIM, and automated workspace provisioning',
    ],
  },
]

export default function FeaturesPage() {
  return (
    <div className="page">
      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Feature guide</p>
          <h2>Orbit adapts to every layer of collaboration</h2>
          <p>
            From early-stage crews to global enterprises, the same product foundations scale gracefully. Pick the surface
            you need, plug into your stack, and keep teams aligned.
          </p>
        </div>
      </section>

      <section className="section-block feature-grid">
        {featureSets.map((feature) => (
          <article key={feature.title} className="feature-card">
            <header>
              <span className="chip subtle">Module</span>
              <h3>{feature.title}</h3>
            </header>
            <ul>
              {feature.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </div>
  )
}

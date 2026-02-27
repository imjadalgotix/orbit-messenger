const highlightStats = [
  { label: 'Teams onboarded', value: '48k+' },
  { label: 'Latency across regions', value: '<120ms' },
  { label: 'Daily active members', value: '1.6M' },
]

const previewCards = [
  {
    title: 'Threaded chats',
    description:
      'Organize conversations by topic, switch contexts instantly, and never lose the narrative when projects move fast.',
  },
  {
    title: 'Presence signals',
    description:
      'Real-time indicators keep everyone aligned with subtle cues for availability, focus time, and do-not-disturb.',
  },
  {
    title: 'Drop-in huddles',
    description:
      'Spin up audio rooms straight from any channel. Orbit bridges casual and mission-critical moments seamlessly.',
  },
]

const reasons = [
  {
    title: 'Purpose-built for velocity',
    body: 'Orbit’s workspace primitives mirror how modern product orgs actually collaborate—threads, rituals, and handoffs baked in.',
  },
  {
    title: 'Signals over noise',
    body: 'Adaptive notification tiers, recap cards, and AI summaries keep attention where it matters instead of blasting every ping.',
  },
  {
    title: 'Trust at enterprise scale',
    body: 'Zero-trust sessions, regional data residency, and compliance copilots make security teams as confident as product leads.',
  },
]

export default function LandingPage() {
  return (
    <div className="page">
      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Orbit Messenger</p>
          <h2>Conversations designed for momentum</h2>
          <p>
            Orbit keeps distributed teams in sync with delightful UI, calm notifications, and fast handoffs. Ship ideas
            from spark to launch without breaking flow.
          </p>
        </div>
        <div className="stat-grid">
          {highlightStats.map((stat) => (
            <article key={stat.label} className="stat-card">
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block two-column">
        <div>
          <p className="eyebrow">Signal boosting</p>
          <h3>Channels that stay calm, even when the roadmap is loud</h3>
          <p>
            Orbit blends chat, lightweight tasks, and live rooms into a single tasteful canvas. You can pin decisions,
            summarize threads, and keep priorities highlighted for the entire crew.
          </p>
          <ul className="list">
            <li>Pin decision notes directly inside any conversation.</li>
            <li>Summaries auto-roll up so leadership gets the signal.</li>
            <li>Adaptive themes that match your brand in seconds.</li>
          </ul>
        </div>
        <div className="preview-panel">
          <div className="preview-banner">Orbit OS · Sneak peek</div>
          <div className="preview-window">
            <div className="preview-header">
              <div className="status-dot" />
              <div>
                <strong>Design Crew</strong>
                <p>Daily stand-up · Handoff ready</p>
              </div>
            </div>
            <div className="preview-body">
              <span className="chip">Product</span>
              <span className="chip">Beta</span>
              <span className="chip">Handoff</span>
            </div>
            <footer>
              <button className="ghost-btn">Launch workspace</button>
            </footer>
          </div>
        </div>
      </section>

      <section className="section-block card-grid">
        {previewCards.map((card) => (
          <article key={card.title} className="info-card">
            <h4>{card.title}</h4>
            <p>{card.description}</p>
          </article>
        ))}
      </section>

      <section className="section-block why-grid">
        <div className="section-heading">
          <p className="eyebrow">Why choose Orbit</p>
          <h3>The calmest way to rally every launch</h3>
          <p>Teams choose Orbit when they want a messenger that thinks about rituals, not just chat history.</p>
        </div>
        <div className="reasons-grid">
          {reasons.map((reason) => (
            <article key={reason.title} className="why-card">
              <strong>{reason.title}</strong>
              <p>{reason.body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

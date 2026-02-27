const featureColumns = [
  {
    title: 'Flow-safe messaging',
    features: [
      {
        headline: 'Threads without chaos',
        detail: 'Nested replies, inline summaries, and auto-expiring pins keep every idea anchored to its context.',
      },
      {
        headline: 'Pacing intelligence',
        detail: 'Orbit learns when teams are online together and schedules nudges when they’ll actually land.',
      },
      {
        headline: 'Calm notifications',
        detail: 'Priority filters, digest drops, and follow reminders keep energy focused on critical signals.',
      },
    ],
  },
  {
    title: 'Live collaboration layer',
    features: [
      {
        headline: 'Drop-in huddles',
        detail: 'Launch audio or video instantly out of any channel with shared canvases and quick reactions.',
      },
      {
        headline: 'Moments recorder',
        detail: 'Bookmark key statements and automatically package them into a recap for stakeholders.',
      },
      {
        headline: 'Presence orchestration',
        detail: 'Focus windows, office hours, and travel modes broadcast in subtle UI states—no pings required.',
      },
    ],
  },
  {
    title: 'Enterprise guardrails',
    features: [
      {
        headline: 'Policy-aware workspaces',
        detail: 'Apply retention, legal hold, and territory rules per workspace with one click.',
      },
      {
        headline: 'Zero-trust by default',
        detail: 'Hardware-backed sessions, phishing-resistant MFA, and granular session lifetimes.',
      },
      {
        headline: 'Compliance copilots',
        detail: 'Audit-ready exports, SOC2 dashboards, and automated DLP suggestions stitched into chat.',
      },
    ],
  },
]

export default function FeaturesPage() {
  return (
    <div className="page">
      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Feature suite</p>
          <h2>Everything teams need to move fast without the noise</h2>
          <p>
            Orbit blends modern messaging, ambient meetings, and enterprise-grade controls. Explore the core surfaces
            that keep launches coordinated from concept to rollout.
          </p>
        </div>
      </section>

      <section className="section-block feature-matrix">
        {featureColumns.map((column) => (
          <article key={column.title} className="feature-column">
            <header>
              <span className="chip">{column.title}</span>
            </header>
            <div className="feature-stack">
              {column.features.map((feature) => (
                <div key={feature.headline} className="stack-card">
                  <h4>{feature.headline}</h4>
                  <p>{feature.detail}</p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}

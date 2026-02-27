export default function ContactPage() {
  return (
    <div className="page">
      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Launch Orbit</p>
          <h2>Let’s prepare your workspace</h2>
          <p>
            Tell us about your team, your tooling, and the moments that matter. We’ll craft a tailored onboarding plan and
            share a private preview environment.
          </p>
        </div>
      </section>

      <section className="section-block contact-panel">
        <div className="form-card">
          <h3>Kickoff details</h3>
          <div className="form-grid">
            <label>
              Team name
              <input type="text" placeholder="Orbit Labs" readOnly />
            </label>
            <label>
              Company size
              <input type="text" placeholder="50 - 200" readOnly />
            </label>
            <label>
              Primary timezone
              <input type="text" placeholder="UTC+05:00" readOnly />
            </label>
            <label>
              Communication stack
              <input type="text" placeholder="Linear, Notion, PagerDuty" readOnly />
            </label>
          </div>
          <textarea placeholder="Share context, rituals, or use-cases" readOnly />
          <div className="cta-row">
            <button type="button">Schedule intro</button>
            <button type="button" className="ghost-btn">
              Download deck
            </button>
          </div>
        </div>
        <div className="contact-sidebar">
          <div className="mini-card">
            <p className="eyebrow">Need something specific?</p>
            <h4>We support compliance reviews, migration planning, and custom pilots.</h4>
          </div>
          <ul className="contact-list">
            <li>
              <strong>Migration desk</strong>
              <span>White-glove moves from Slack, Teams, or Discord.</span>
            </li>
            <li>
              <strong>Security hotline</strong>
              <span>24/7 coverage across all regions.</span>
            </li>
            <li>
              <strong>Partner network</strong>
              <span>Certified implementers on every continent.</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  )
}

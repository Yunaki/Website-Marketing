import { Topbar, Footer } from "@/components/Topbar";
import { Hero } from "@/components/Hero";
import { CaseHub } from "@/components/CaseHub";
import { CaseWeekChart } from "@/components/CaseWeekChart";
import { Reveal } from "@/components/Reveal";
import { YunakiDesk } from "@/components/desk/YunakiDesk";

const TICKER = [
  "SSDI initial denials: 64% (FY 2025)",
  "I-130 denials: 28.4% → 41.6% in one year",
  "48% of Chapter 13 filings dismissed",
  "workers comp: 40% initial claim error rate",
  "one immigration RFE = $3,000 to $8,000 attorney time",
  "$262B in healthcare claims denied annually",
  "65% of SSDI denials are preventable",
  "LLMs wrong on immigration facts ~35% of the time",
  "missed RFE deadline = automatic denial, no refund",
];

const TODAY = [
  { title: "Intake that runs itself", text: "One link. Clients answer and upload from their phone. Done." },
  { title: "Every document read", text: "Passports, green cards, I-94s. Field by field, and it never guesses." },
  { title: "Mistakes caught early", text: "Conflicts and gaps flagged before USCIS ever sees them." },
  { title: "Always the right form", text: "Editions, documents, and filing rules for 30 visa types." },
  { title: "Answers in Slack", text: "Ask about any case. Get the file, not a search." },
  { title: "Clients never go quiet", text: "Silence gets a follow-up. Written, sent, chased." },
];

const PRACTICES = [
  { title: "Immigration", chip: "Pilots open", live: true, text: <><strong>Live today:</strong> intake, document reading, and case checks across 30 visa types. I-130 denials jumped 28.4% to 41.6% in FY 2025. Checking beats redoing.</> },
  { title: "SSDI / SSI Disability", chip: "In development", text: <><strong>64% of ~2M annual claims are denied initially.</strong> 65% of those are preventable.</> },
  { title: "Bankruptcy", chip: "Roadmap", text: <><strong>48% of Chapter 13 cases get dismissed</strong>, often on pure arithmetic.</> },
  { title: "Workers Compensation", chip: "Roadmap", text: <><strong>40% of initial claims contain errors.</strong> No dedicated tool exists.</> },
  { title: "Personal Injury / MVA", chip: "Roadmap", text: <><strong>Every fact in the demand package</strong> verified. Dates, bills, chronologies.</> },
  { title: "Healthcare Claims", chip: "Roadmap", text: <><strong>$262B in claims denied annually.</strong> 85% preventable.</> },
];

export default function Home() {
  return (
    <div className="frame">
      <Topbar />
      <Hero />

      <section className="sec-pad" id="watch" style={{ paddingTop: 0 }}>
        <figure className="fig" style={{ marginTop: 24 }}>
          <YunakiDesk />
        </figure>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      </div>

      <section className="hub-band" id="how">
        <Reveal>
          <div className="seclabel">the os</div>
          <h2>Everything orbits one case file.</h2>
          <div className="prose">
            <p>Your clients, your inbox, your channels, your filings. One record runs them all.</p>
          </div>
        </Reveal>
        <CaseHub />
        <CaseWeekChart />
      </section>

      <section className="sec-pad" id="today">
        <Reveal>
          <div className="seclabel">in the product today</div>
          <h2>What pilot firms run today.</h2>
          <div className="prose">
            <p>Not a roadmap. These run on live immigration cases during the pilot.</p>
          </div>
        </Reveal>
        <div className="practices">
          {TODAY.map((c, i) => (
            <Reveal key={c.title} delay={(i % 2) * 0.1} className="practice">
              <div className="practice-head">
                <h3>{c.title}</h3>
                <span className="chip chip-live">Live</span>
              </div>
              <p>{c.text}</p>
            </Reveal>
          ))}
          <div className="practice-foot">
            Under all of it, walls a bank would envy.{" "}
            <a href="/security.html">The guardrails</a>
          </div>
        </div>
      </section>

      <section className="sec-pad" id="practices">
        <Reveal>
          <div className="seclabel">practice areas</div>
          <h2>One OS. Every paperwork-heavy practice.</h2>
          <div className="prose">
            <p>Same failure pattern everywhere: high-volume forms, deterministic rules, brutal penalties for small errors.</p>
          </div>
        </Reveal>
        <div className="practices">
          {PRACTICES.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.1} className="practice">
              <div className="practice-head">
                <h3>{p.title}</h3>
                <span className={`chip${p.live ? " chip-live" : ""}`}>{p.chip}</span>
              </div>
              <p>{p.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sec-pad" id="proof">
        <Reveal>
          <div className="seclabel">proof</div>
          <h2>Case files, not testimonials.</h2>
          <div className="prose">
            <p>Yunaki is pre-launch. No invented clients. Every number is public and sourced.</p>
          </div>
        </Reveal>
        <div className="cf-grid">
          <a className="cf-card" href="/case-files.html#cf-01">
            <span className="cf-id">CF-01 · IMMIGRATION</span>
            <h3>The $8,000 letter</h3>
            <p>One RFE burns 10 to 15 attorney hours and adds months of delay. Miss the deadline and the case is denied.</p>
            <span className="cf-go">Read case file →</span>
          </a>
          <a className="cf-card" href="/case-files.html#cf-03">
            <span className="cf-id">CF-03 · DISABILITY</span>
            <h3>The 64% wall</h3>
            <p>Two million SSDI claims a year. 64% denied at first pass. 65% of those denials were preventable.</p>
            <span className="cf-go">Read case file →</span>
          </a>
          <a className="cf-card" href="/case-files.html#cf-04">
            <span className="cf-id">CF-04 · BANKRUPTCY</span>
            <h3>Dismissed on arithmetic</h3>
            <p>48% of Chapter 13 cases are thrown out. Means-test math and mismatched schedules do most of the damage.</p>
            <span className="cf-go">Read case file →</span>
          </a>
        </div>
        <div className="after-fig-cta">
          <a className="btn" href="/case-files.html">All five case files →</a>
        </div>
      </section>

      <section className="cta-band" id="pilot">
        <Reveal>
          <div className="seclabel">pilots</div>
          <h2>We&apos;re onboarding immigration firms.</h2>
          <p className="lead">
            Client intake, document reading, and case checks on your live
            cases, free during the pilot. Everything it builds stays yours.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-solid" href="/contact.html">Book a pilot ↗</a>
            <a className="btn" href="/case-files.html">Read the case files</a>
          </div>
        </Reveal>
      </section>

      <Footer />
    </div>
  );
}

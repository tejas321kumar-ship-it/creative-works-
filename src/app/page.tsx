import Link from "next/link";
import Cube from "@/components/Cube";
import ServicePillars from "@/components/ServicePillars";
import Cta from "@/components/Cta";
import Statement from "@/components/Statement";
import Stats from "@/components/Stats";
import Wordmark from "@/components/Wordmark";
import WorkLedger from "@/components/WorkLedger";
import Reels from "@/components/Reels";
import SiteCards from "@/components/SiteCards";
import { clients, films, projects, servicesCount, site, testimonials, type Pillar } from "@/data/site";

const sites = projects.filter((p) => p.live);

const pillars: { name: Pillar; line: string }[] = [
  { name: "Creativity", line: "Ideas people stop scrolling for." },
  { name: "Technology", line: "AI voice agents, websites and apps that do the work." },
  { name: "Growth", line: "Campaigns measured in enquiries." },
];


export default function Home() {
  return (
    <>
      {/* Hero: the name, the self-solving cube, then a white card, like the deck cover */}
      <section className="wrap hero" aria-labelledby="hero-title">
        <Wordmark />
        <div className="hero-grid">
          <div className="hero-card hero-copy">
            <span className="tag">Vijayanagar, Bengaluru</span>
            <h1 className="h1" id="hero-title" style={{ marginTop: 22 }}>
              Digital marketing &amp; technology studio for <em>brands that want to grow</em>
            </h1>
            <p className="lead">
              {site.tagline.join(" ")} AI voice agents, videos, design, websites, apps and ads under one roof, so your idea reaches people without changing hands five times.
            </p>
            <div className="hero-actions">
              <Link className="btn" href="/contact/">Start a project <span className="arr" aria-hidden="true">→</span></Link>
              <Link className="btn btn-line" href="/work/">See our work</Link>
            </div>
            <div className="pillars-line" aria-label="What we do">
              {pillars.map((p) => (
                <span key={p.name}><i aria-hidden="true" />{p.name}</span>
              ))}
            </div>
          </div>
          <div className="hero-side">
            <Cube />
            <p>{site.descriptor}. One team for the idea, the making and the numbers.</p>
            <a className="btn btn-line" href={`tel:+${site.phoneRaw}`}>Call {site.phone}</a>
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="wrap" style={{ paddingBottom: "var(--section)" }} aria-labelledby="about-card-title">
        <aside className="about-card">
          <div>
            <span className="tag">Who we are</span>
            <img className="about-logo" style={{ marginTop: 28 }} src="/brand/logo-light.png" alt={`${site.legalName}: ${site.logoTagline}`} width={1165} height={289} fetchPriority="high" />
            <h2 className="h3" id="about-card-title">{site.descriptor}</h2>
            <p className="about-parent">{site.parent}</p>
          </div>
          <div>
            <p className="about-text">
              From building websites to creating engaging videos and managing complete digital campaigns, we help brands connect with their audiences. The poster, the reel, the website and the ad are made by one team, so they all tell the same story.
            </p>
            <dl className="about-facts">
              <div>
                <dt>Studio</dt>
                <dd>{site.address.street}, {site.address.locality}, {site.address.city} {site.address.postalCode}</dd>
              </div>
              <div>
                <dt>Call / WhatsApp</dt>
                <dd><a className="ul" href={`tel:+${site.phoneRaw}`}>{site.phone}</a></dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd><a className="ul" href={`mailto:${site.email}`}>{site.email}</a></dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd><i className="live-dot" aria-hidden="true" />{site.availability}</dd>
              </div>
            </dl>
            <Link className="ul about-more" href="/about/">More about us →</Link>
          </div>
        </aside>
      </section>

      {/* Statement: the promise, read as you scroll */}
      <section className="section wrap" style={{ paddingTop: 0 }} aria-label="Our approach">
        <Statement
          as="p"
          parts={[
            { text: "Most brands have the idea." },
            { text: "Few get it made well,", hl: true },
            { text: "seen by the right people," },
            { text: "and counted.", hl: true },
            { text: "We do all three." },
          ]}
        />
      </section>

      {/* Selected work */}
      <section className="section wrap" style={{ paddingTop: 0 }} aria-labelledby="work-title">
        <div className="head-row">
          <div>
            <span className="tag">Selected work</span>
            <h2 className="h2" id="work-title">Brands we&rsquo;ve built for</h2>
          </div>
          <Link className="btn btn-line" href="/work/">All projects <span className="arr" aria-hidden="true">→</span></Link>
        </div>
        <div data-reveal>
          <WorkLedger items={clients} />
        </div>
      </section>

      {/* Films: the real reels, from each project in src/data/site.ts */}
      {films.length > 0 && (
        <section className="section wrap" style={{ paddingTop: 0 }} aria-labelledby="films-title">
          <div className="head-row">
            <div>
              <span className="tag">Films we made</span>
              <h2 className="h2" id="films-title">Made for the feed</h2>
            </div>
            <p className="lead" style={{ margin: 0, maxWidth: "34ch" }}>Vertical films for temple sevas, pilgrimages and tours. Tap one to watch it with sound.</p>
          </div>
          <Reels items={films} />
        </section>
      )}

      {/* Websites we built */}
      <section className="section wrap" style={{ paddingTop: 0 }} aria-labelledby="sites-title">
        <div className="head-row">
          <div>
            <span className="tag">Websites we&rsquo;ve built</span>
            <h2 className="h2" id="sites-title">Sites that take bookings and orders</h2>
          </div>
        </div>
        <SiteCards items={sites} />
      </section>

      {/* Services in three pillars */}
      <section className="section wrap" style={{ paddingTop: 0 }} aria-labelledby="svc-title">
        <div className="head-row">
          <div>
            <span className="tag">What we do</span>
            <h2 className="h2" id="svc-title">{servicesCount} services, three jobs</h2>
          </div>
          <Link className="btn btn-line" href="/services/">Our services <span className="arr" aria-hidden="true">→</span></Link>
        </div>
        <ServicePillars />
      </section>

      {/* Open Ledger numbers */}
      <section className="section band-purple" aria-labelledby="num-title">
        <div className="wrap">
          <div className="head-row">
            <div>
              <span className="tag">Open ledger</span>
              <h2 className="h2" id="num-title">Numbers you can check</h2>
            </div>
            <p className="lead" style={{ maxWidth: "38ch" }}>Every figure on this site shows where it comes from. If we can&rsquo;t source it, we don&rsquo;t print it.</p>
          </div>
          <Stats />
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="section wrap" style={{ paddingTop: 0 }} aria-labelledby="t-title">
          <span className="tag">In their words</span>
          <h2 className="h2" id="t-title" style={{ marginTop: 14, marginBottom: 40 }}>What clients say</h2>
          <div className="plans">
            {testimonials.map((t) => (
              <figure className="quote" key={t.name} style={{ fontSize: 22 }}>
                <blockquote>{t.text}</blockquote>
                <figcaption>{t.name}, {t.role}, {t.company}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <Cta />
    </>
  );
}

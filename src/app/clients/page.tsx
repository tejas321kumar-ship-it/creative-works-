import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";
import PageHead from "@/components/PageHead";
import { clients } from "@/data/site";

export const metadata: Metadata = {
  title: "Clients",
  description: "Trusted by 100+ clients. Our premium clients include Sevarpane, SDS Tourism, Adigas Yatra and Mind and Body Wellness Centre.",
  alternates: { canonical: "/clients/" },
};

const initials = (n: string) => n.split(/\s+/).filter((w) => /^[A-Z]/.test(w)).slice(0, 2).map((w) => w[0]).join("");

export default function ClientsPage() {
  return (
    <>
      <PageHead tag="Clients" title="Trusted by 100+ clients" lead="From spiritual seva platforms to travel, pilgrimage and wellness brands. Different audiences, one goal: to be seen and to be chosen." />

      {/* Client logos on a moving strip. The list is doubled so the loop is seamless. */}
      <div className="marquee logos" aria-hidden="true">
        <div className="marquee-track">
          {[...clients, ...clients].map((c, k) => (
            <span key={`${c.slug}-${k}`}>
              {c.logo ? (
                <i className={`logo-tile${c.logo.bg === "transparent" ? " bare" : ""}`} style={{ background: c.logo.bg }}>
                  <img src={c.logo.src} alt="" width={c.logo.width} height={c.logo.height} loading="eager" />
                </i>
              ) : (
                c.name
              )}
            </span>
          ))}
        </div>
      </div>

      <section className="section wrap" aria-labelledby="premium-title">
        <div className="head-row">
          <div>
            <span className="tag">Premium clients</span>
            <h2 className="h2" id="premium-title">Our valued clients</h2>
          </div>
          <p className="lead" style={{ margin: 0, maxWidth: "40ch" }}>
            A few of the brands we work with, shown here with their permission. Many more trust us with their marketing behind the scenes.
          </p>
        </div>
        <div className="client-list" data-reveal>
          {clients.map((c) => (
            <Link className="client-row" href={`/work/${c.slug}/`} key={c.slug}>
              <span className="mono" aria-hidden="true">
                {initials(c.name)}
              </span>
              <b>{c.name}</b>
              <span className="m">{c.industry}</span>
              <span className="m">{c.services.join(" · ")}</span>
              <span className="go" aria-hidden="true">→</span>
            </Link>
          ))}
          <div className="client-row more">
            <span className="mono" aria-hidden="true">+</span>
            <b>And many more</b>
            <span className="m">100+ brands across 10+ industries</span>
            <span className="m">Kept private at their request</span>
            <span aria-hidden="true" />
          </div>
        </div>
      </section>

      <Cta title="Your brand could be next." />
    </>
  );
}

import type { Metadata } from "next";
import Cta from "@/components/Cta";
import PageHead from "@/components/PageHead";
import ServicePillars from "@/components/ServicePillars";
import { extras, packages, servicesCount } from "@/data/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI voice agents, video production, graphic design, websites, apps, SEO, Google and Meta ads, social media, content, email and WhatsApp marketing, analytics and AI-powered marketing by Creative Works, Bengaluru.",
  alternates: { canonical: "/services/" },
};


export default function ServicesPage() {
  return (
    <>
      <PageHead
        tag="Services"
        title="Our services"
        lead={`${servicesCount} services in three disciplines, made by one studio. Every engagement is shaped around your brand, so we share a proposal after we talk.`}
      />

      <section className="wrap" aria-label="All services">
        <ServicePillars heading="h2" enquire />
      </section>

      <section className="section wrap" aria-label="Packages">
        {packages.map((block) => (
          <div className="package-block" id={block.id} key={block.id} style={{ scrollMarginTop: 24 }}>
            <div className="head-row">
              <div>
                <span className="tag">Packages</span>
                <h2 className="h2">{block.title}</h2>
              </div>
              <p className="lead" style={{ maxWidth: "40ch" }}>{block.intro}</p>
            </div>
            <div className="plans" data-reveal>
              {block.plans.map((plan) => (
                <article className={`plan${plan.popular ? " popular" : ""}`} key={plan.name}>
                  {plan.popular && <span className="badge">Most chosen</span>}
                  <h3>{plan.name}</h3>
                  <ul>
                    {plan.includes.map((i) => <li key={i}>{i}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        ))}

        <div className="package-block" id="extras">
          <div className="head-row">
            <div>
              <span className="tag">Add-ons</span>
              <h2 className="h2">Also available</h2>
            </div>
          </div>
          <ul className="extras" data-reveal>
            {extras.map((e) => <li key={e}>{e}</li>)}
          </ul>
        </div>
      </section>

      <Cta title="Not sure what you need? Ask us." />
    </>
  );
}

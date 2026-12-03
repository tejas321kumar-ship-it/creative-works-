import Link from "next/link";
import { site, whatsappLink } from "@/data/site";

// Closing call to action: one quiet line, two ways to reach us, and a round WhatsApp button.
export default function Cta({ title = "Got an idea? Let's build it." }: { title?: string }) {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="wrap" style={{ position: "relative" }}>
        <span className="tag">{site.availability}</span>
        <h2 className="h2" id="cta-title" style={{ marginTop: 18 }}>{title}</h2>
        <p className="lead">Tell us what you&rsquo;re making and we&rsquo;ll come back with a considered plan.</p>
        <div className="cta-actions">
          <Link className="btn" href="/contact/">Send an enquiry <span className="arr" aria-hidden="true">→</span></Link>
          <a className="btn btn-line" href={`tel:+${site.phoneRaw}`}>Call {site.phone}</a>
        </div>
      </div>
      <a className="round" href={whatsappLink()} target="_blank" rel="noopener">WhatsApp<br />us</a>
    </section>
  );
}

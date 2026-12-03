import Link from "next/link";
import { pillarLines, services, type Pillar } from "@/data/site";

const PILLARS: Pillar[] = ["Creativity", "Technology", "Growth"];

// Services in three rows, one per discipline: its name and line on the left, its services as tiles on the right.
// The last tile asks the visitor to talk to us, and spans whatever cells the row has left, so a row never ends in a gap.
export default function ServicePillars({ heading = "h3", enquire = false }: { heading?: "h2" | "h3"; enquire?: boolean }) {
  const H = heading;
  return (
    <div className="pillars" data-reveal>
      {PILLARS.map((p) => {
        const list = services.filter((s) => s.pillar === p);
        const fill = (cols: number) => (cols - (list.length % cols)) % cols || cols;
        return (
          <div className="pillar" key={p}>
            <div className="pillar-head">
              <H className="pillar-title"><i aria-hidden="true" />{p}</H>
              <p>{pillarLines[p]}</p>
            </div>
            <ul className="pillar-grid" style={{ "--s3": fill(3), "--s2": fill(2) } as React.CSSProperties}>
              {list.map((s) => (
                <li key={s.name}>
                  <b>{s.name}</b>
                  <span>{s.line}</span>
                  {enquire && <Link className="ul enquire" href={`/contact/?service=${encodeURIComponent(s.name)}`}>Enquire →</Link>}
                </li>
              ))}
              <li className="pillar-cta">
                <Link href="/contact/">
                  <span>Talk to us about {p.toLowerCase()}</span>
                  <i aria-hidden="true">→</i>
                </Link>
              </li>
            </ul>
          </div>
        );
      })}
    </div>
  );
}

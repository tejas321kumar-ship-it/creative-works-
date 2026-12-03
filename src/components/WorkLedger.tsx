import Link from "next/link";
import type { Project } from "@/data/site";

// Project list: one row per client, linking to its project page.
export default function WorkLedger({ items }: { items: Project[] }) {
  return (
    <div className="ledger">
      <div className="ledger-head" aria-hidden="true">
        <span>Client</span>
        <span className="ind">Industry</span>
        <span className="what">What we made</span>
        <span />
      </div>
      {items.map((p) => (
        <Link key={p.slug} href={`/work/${p.slug}/`} className="ledger-row">
          <span className="n">{p.name}</span>
          <span className="m ind">{p.industry}</span>
          <span className="m what">{p.services.join(" · ")}</span>
          <span className="go" aria-hidden="true">→</span>
        </Link>
      ))}
    </div>
  );
}

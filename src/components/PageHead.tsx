import Link from "next/link";

// Page header. With `aside`, the right side holds something (a client's logo), so it never sits empty.
export default function PageHead({
  tag,
  title,
  lead,
  crumb,
  aside,
  children,
}: {
  tag: string;
  title: string;
  lead?: React.ReactNode;
  crumb?: { href: string; label: string };
  aside?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const text = (
    <>
      <nav aria-label="Breadcrumb" className="crumbs">
        <Link href="/">Home</Link>
        {crumb && (
          <>
            {" / "}
            <Link href={crumb.href}>{crumb.label}</Link>
          </>
        )}
        {" / "}
        <span aria-current="page">{tag}</span>
      </nav>
      <h1 className="page-title" data-reveal>{title}</h1>
      {lead && <p className="lead" data-reveal>{lead}</p>}
      {children}
    </>
  );

  if (!aside) return <header className="page-head wrap">{text}</header>;
  return (
    <header className="page-head split wrap">
      <div>{text}</div>
      {aside}
    </header>
  );
}

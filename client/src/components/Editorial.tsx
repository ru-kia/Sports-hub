import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { assetUrl } from "@/lib/assets";

export function SectionHeading({ kicker, title, description, href, linkLabel }: { kicker?: string; title: ReactNode; description?: string; href?: string; linkLabel?: string }) {
  return (
    <div className="section-heading">
      <div>
        {kicker && <div className="eyebrow"><span className="eyebrow-mark" />{kicker}</div>}
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {href && <Link className="text-link" href={href}>{linkLabel ?? "Explore more"}<ArrowUpRight size={15} /></Link>}
    </div>
  );
}

export function Tag({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" | "amber" }) {
  return <span className={`tag tag-${tone}`}>{children}</span>;
}

export function Breadcrumbs({ items }: { items: Array<{ label: string; href?: string }> }) {
  return <nav className="breadcrumbs" aria-label="Breadcrumb">{items.map((item, index) => <span key={`${item.label}-${index}`}>{index > 0 && <span className="breadcrumb-slash">/</span>}{item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}</span>)}</nav>;
}

export function Photo({ src, alt, className = "", loading = "lazy" }: { src: string; alt: string; className?: string; loading?: "eager" | "lazy" }) {
  return <img className={className} src={assetUrl(src)} alt={alt} loading={loading} decoding="async" />;
}

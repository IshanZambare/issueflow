import Link from "next/link";

export default function Brand({ compact = false, href = "/" }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-3" aria-label="IssueFlow home">
      <span className="brand-mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      {!compact && (
        <span className="text-[1.05rem] font-semibold tracking-[-0.025em] text-ink">
          IssueFlow
        </span>
      )}
    </Link>
  );
}

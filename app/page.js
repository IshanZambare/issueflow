import Link from "next/link";
import Brand from "@/components/brand";
import Badge from "@/components/badge";
import { SignInButton } from "@/components/auth-buttons";
import { getCurrentUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

const previewIssues = [
  { title: "Safari login redirect fails after session expiry", type: "Bug", priority: "Critical", status: "In Progress" },
  { title: "Create empty state for issues", type: "Task", priority: "Medium", status: "Review" },
  { title: "Add project search", type: "Feature", priority: "High", status: "Open" },
];

export default async function LandingPage() {
  const user = await getCurrentUser();

  return (
    <div className="landing-shell">
      <header className="landing-nav">
        <Brand />
        <div className="flex items-center gap-3">
          <a href="#product" className="hidden text-sm text-muted hover:text-ink sm:block">Product</a>
          {user ? (
            <Link href="/dashboard" className="button button-dark button-small">Open workspace <span aria-hidden="true">→</span></Link>
          ) : (
            <SignInButton compact />
          )}
        </div>
      </header>

      <main>
        <section className="landing-hero">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Built for focused engineering teams</p>
            <h1>Keep engineering<br />work moving.</h1>
            <p className="hero-description">
              Organize bugs, features, and tasks in one clear workspace—without the project-management overhead.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {user ? (
                <Link href="/dashboard" className="button button-primary">Go to dashboard <span aria-hidden="true">→</span></Link>
              ) : (
                <SignInButton />
              )}
              <a href="#product" className="text-link">See how it works <span aria-hidden="true">↓</span></a>
            </div>
            <p className="mt-5 text-xs text-muted">GitHub OAuth · Your workspace stays private to your account</p>
          </div>

          <div id="product" className="product-preview" aria-label="IssueFlow product preview">
            <div className="preview-topbar">
              <div className="flex items-center gap-2"><span className="preview-logo" /><strong>IssueFlow</strong></div>
              <span className="preview-user">IZ</span>
            </div>
            <div className="preview-layout">
              <aside className="preview-sidebar" aria-hidden="true">
                <span className="active">⌁ <i>Overview</i></span>
                <span>□ <i>Projects</i></span>
                <span>◇ <i>Issues</i></span>
              </aside>
              <div className="preview-main">
                <div className="flex items-end justify-between gap-4">
                  <div><small>PLACEMENTIQ</small><h2>Website launch</h2></div>
                  <span className="preview-add">＋ New issue</span>
                </div>
                <div className="preview-progress"><span style={{ width: "64%" }} /></div>
                <div className="preview-label-row"><span>Active issues</span><span>Example workspace</span></div>
                <div className="preview-issues">
                  {previewIssues.map((issue) => (
                    <div key={issue.title}>
                      <span className="preview-issue-mark">{issue.type === "Bug" ? "◇" : issue.type === "Feature" ? "✦" : "□"}</span>
                      <span className="min-w-0 flex-1"><strong>{issue.title}</strong><small>PlacementIQ Website</small></span>
                      <span className="preview-badges"><Badge>{issue.priority}</Badge><Badge>{issue.status}</Badge></span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="feature-strip" aria-label="IssueFlow features">
          <article><span>01</span><h2>One clear source of truth</h2><p>Projects, issues, comments, and decisions stay connected and searchable.</p></article>
          <article><span>02</span><h2>Attention where it matters</h2><p>Surface unresolved high-priority work before it slows the team down.</p></article>
          <article><span>03</span><h2>Every change has context</h2><p>Persistent activity history explains what changed, when, and by whom.</p></article>
        </section>

        <section className="landing-cta">
          <div><p className="eyebrow light"><span /> A smaller, sharper workflow</p><h2>Ship the work.<br />Skip the busywork.</h2></div>
          <div className="max-w-md"><p>IssueFlow keeps the essential parts of issue management and leaves the enterprise complexity behind.</p><div className="mt-7">{user ? <Link href="/dashboard" className="button button-light">Open your workspace <span>→</span></Link> : <SignInButton />}</div></div>
        </section>
      </main>

      <footer className="landing-footer"><Brand /><p>Focused issue tracking for engineering work.</p></footer>
    </div>
  );
}

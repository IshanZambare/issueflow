import Link from "next/link";
import Brand from "@/components/brand";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-canvas px-6 text-center">
      <div>
        <Brand />
        <p className="mt-16 text-xs font-semibold uppercase tracking-[0.2em] text-moss-600">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-ink">This work item moved.</h1>
        <p className="mx-auto mt-4 max-w-md leading-7 text-muted">The page does not exist, or it is not available in your workspace.</p>
        <Link href="/dashboard" className="button button-primary mt-8">Return to dashboard</Link>
      </div>
    </main>
  );
}

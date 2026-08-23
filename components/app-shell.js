import Brand from "@/components/brand";
import { DesktopNavigation, MobileNavigation } from "@/components/navigation";
import { SignOutButton } from "@/components/auth-buttons";

export default function AppShell({ user, children }) {
  const initial = (user.name || user.email || "I").charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <aside className="app-sidebar">
        <Brand href="/dashboard" />
        <DesktopNavigation />
        <div className="mt-auto border-t border-line pt-5">
          <div className="flex items-center gap-3 px-2 pb-4">
            <span className="avatar" aria-hidden="true">{initial}</span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium text-ink">
                {user.name || "GitHub user"}
              </span>
              <span className="block truncate text-xs text-muted">
                {user.email || "Authenticated with GitHub"}
              </span>
            </span>
          </div>
          <SignOutButton />
        </div>
      </aside>

      <header className="mobile-header">
        <Brand href="/dashboard" />
        <MobileNavigation userInitial={initial} />
      </header>

      <main className="app-main">{children}</main>
    </div>
  );
}

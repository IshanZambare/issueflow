"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const items = [
  { href: "/dashboard", label: "Overview", mark: "⌁" },
  { href: "/projects", label: "Projects", mark: "□" },
  { href: "/issues", label: "Issues", mark: "◇" },
];

function NavItems({ onNavigate }) {
  const pathname = usePathname();

  return items.map((item) => {
    const active =
      pathname === item.href ||
      (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`));

    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={onNavigate}
        className={`nav-link ${active ? "nav-link-active" : ""}`}
      >
        <span className="nav-mark" aria-hidden="true">{item.mark}</span>
        {item.label}
      </Link>
    );
  });
}

export function DesktopNavigation() {
  return <nav className="mt-8 space-y-1" aria-label="Main navigation"><NavItems /></nav>;
}

export function MobileNavigation({ userInitial }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <>
      <button
        type="button"
        className="mobile-menu-button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="sr-only">Toggle navigation</span>
        <span>{userInitial}</span>
        <span aria-hidden="true">{open ? "×" : "≡"}</span>
      </button>
      {open && (
        <div id="mobile-navigation" className="mobile-menu">
          <nav className="space-y-1" aria-label="Mobile navigation">
            <NavItems onNavigate={() => setOpen(false)} />
          </nav>
        </div>
      )}
    </>
  );
}

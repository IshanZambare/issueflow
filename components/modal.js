"use client";

import { useEffect, useState } from "react";

export default function Modal({ trigger, title, description, children, tone = "primary" }) {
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
        onClick={() => setOpen(true)}
        className={tone === "quiet" ? "button button-secondary" : "button button-primary"}
      >
        {tone !== "quiet" && <span aria-hidden="true">＋</span>}
        {trigger}
      </button>
      {open && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setOpen(false)}>
          <section
            className="modal-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-5 border-b border-line px-6 py-5">
              <div>
                <h2 id="modal-title" className="text-lg font-semibold tracking-[-0.02em] text-ink">
                  {title}
                </h2>
                {description && <p className="mt-1 text-sm leading-6 text-muted">{description}</p>}
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setOpen(false)}
                aria-label="Close dialog"
              >
                ×
              </button>
            </div>
            <div className="px-6 py-6">{children}</div>
          </section>
        </div>
      )}
    </>
  );
}

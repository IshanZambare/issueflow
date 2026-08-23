"use client";

import { useFormStatus } from "react-dom";

export function SubmitButton({ children, danger = false }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={danger ? "button button-danger" : "button button-primary"}
    >
      {pending ? "Saving…" : children}
    </button>
  );
}

export function ConfirmSubmitButton({ children, message }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      onClick={(event) => {
        if (!window.confirm(message)) event.preventDefault();
      }}
      className="button button-danger"
    >
      {pending ? "Deleting…" : children}
    </button>
  );
}

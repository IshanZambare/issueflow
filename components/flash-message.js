export default function FlashMessage({ success, error }) {
  if (!success && !error) return null;

  return (
    <div
      className={`flash-message ${error ? "flash-error" : "flash-success"}`}
      role={error ? "alert" : "status"}
    >
      <span aria-hidden="true">{error ? "!" : "✓"}</span>
      {error || success}
    </div>
  );
}

export function safeReturnPath(value, fallback) {
  const path = String(value || "");
  return path.startsWith("/") && !path.startsWith("//") ? path : fallback;
}

export function messagePath(path, kind, message) {
  const url = new URL(path, "http://issueflow.local");
  url.searchParams.set(kind, message);
  return `${url.pathname}${url.search}${url.hash}`;
}

export function readableError(error) {
  console.error(error);
  return "Something went wrong. Please try again.";
}

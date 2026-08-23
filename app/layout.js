import "@/app/globals.css";

export const metadata = {
  title: {
    default: "IssueFlow — Keep engineering work moving",
    template: "%s · IssueFlow",
  },
  description:
    "A focused issue and project workspace for engineering teams to track bugs, features, and tasks.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

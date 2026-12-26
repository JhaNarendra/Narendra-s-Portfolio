import type { Metadata } from "next";

export const email = "naren.kumar.jha@gmail.com";
export const subject = "Genesis Shift account deletion request";

export function gameMetadata(path: string, title: string, description: string): Metadata {
  return {
    title: { absolute: title },
    description,
    openGraph: { title, description, url: path, siteName: "Genesis Shift" },
    twitter: { title, description, card: "summary" },
    robots: { index: false, follow: true },
  };
}

export function Retention() {
  return (
    <section className="my-8 rounded-2xl border bg-muted/40 px-5 py-1">
      <h2 className="mt-4">How long we keep your data</h2>
      <ul>
        <li>We keep your game account, progress and leaderboard records until your game account is deleted.</li>
        <li>We process deletion requests within <strong>30 days</strong> after verifying account ownership.</li>
        <li>We keep support emails and attachments to handle your request and follow up. We delete them within <strong>90 days</strong> after resolving it.</li>
      </ul>
    </section>
  );
}

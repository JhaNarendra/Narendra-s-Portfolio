import Link from "next/link";
import { email, gameMetadata, Retention, subject } from "../support";

export const metadata = gameMetadata(
  "/genesis-shift/delete-account",
  "Delete your Genesis Shift account",
  "Request permanent deletion of a Genesis Shift account and its game data from Celestial S7udio, even without the game installed."
);

export default function DeleteAccountPage() {
  const body = "Please delete my Genesis Shift account and associated game data.\nPlayer ID (if available): ";
  return (
    <main className="prose prose-neutral dark:prose-invert break-words">
      <p className="text-sm font-semibold tracking-wide">Celestial S7udio</p>
      <h1>Delete your Genesis Shift account</h1>
      <p>
        You can request permanent deletion of a guest or signed-in account
        directly by email, even if you have uninstalled the game or cannot sign in.
      </p>
      <a
        className="inline-block rounded-xl bg-foreground px-5 py-3 text-center font-semibold text-background! no-underline!"
        href={`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}
      >
        Email a deletion request
      </a>
      <p>
        Or write to <strong>{email}</strong> with the subject “{subject}”.
        Include your player ID if available. If you cannot access the game or
        generate a code, tell us in the email. We will follow up to verify
        ownership before deleting anything. A player ID alone is insufficient.
      </p>
      <h2>Verify from the game</h2>
      <ol>
        <li>Open the account you want to delete. Pause a run and select <strong>Account deletion</strong>.</li>
        <li>Choose <strong>Prepare email</strong> to include your player ID and generate a verification code.</li>
        <li>Choose <strong>Open email</strong> or copy the request into your email app. Check the details and send the message to the address above.</li>
      </ol>
      <p>
        Preparing a request leaves your account intact and sends no email.
        The code expires after 24 hours. Preparing a new request replaces the
        previous code. Only share your deletion code with the support address
        above. Never send a password or a sign-in code.
      </p>
      <h2>What we delete</h2>
      <p>
        Deletion permanently removes your Genesis Shift account, its sign-in
        links, cloud saves, avatar selection, coins, experience, unlocks, run
        history, leaderboard entries and deletion verification record.
        Your separate Unity Player Account and third-party sign-in accounts
        remain with their providers.
      </p>
      <p>
        After we confirm deletion, you can clear local preferences and cached
        data through your device’s app storage settings. Clearing storage first
        can cause you to lose access to a guest account.
      </p>
      <Retention />
      <p><Link href="/genesis-shift/privacy">Read the Genesis Shift Privacy Policy</Link></p>
    </main>
  );
}

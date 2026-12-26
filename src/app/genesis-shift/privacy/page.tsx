import Link from "next/link";
import { email, gameMetadata, Retention } from "../support";

export const metadata = gameMetadata(
  "/genesis-shift/privacy",
  "Genesis Shift Privacy Policy",
  "How Celestial S7udio handles Genesis Shift player accounts, saved progress, leaderboard scores and support requests."
);

export default function PrivacyPage() {
  return (
    <main className="prose prose-neutral dark:prose-invert break-words">
      <p className="text-sm font-semibold tracking-wide">Celestial S7udio</p>
      <h1>Genesis Shift Privacy Policy</h1>
      <p>
        Celestial S7udio provides Genesis Shift. This policy explains how we use
        information when you play, including when you play as a guest.
        For privacy questions, email <a href={`mailto:${email}`}>{email}</a>.
      </p>
      <p><Link href="/genesis-shift/delete-account">Request account and data deletion →</Link></p>
      <h2>Signing in</h2>
      <p>
        Unity Authentication assigns a player ID to connect your account with
        your progress. Guest players also receive an ID. If you sign in with a
        username and password, Unity Authentication processes those credentials.
        If you choose Unity Player Accounts, Unity and your chosen sign-in
        provider may process your email address and account identifiers to
        verify your identity and link your game profile.
      </p>
      <h2>Saved progress and public scores</h2>
      <p>
        We use Unity Cloud Save and Cloud Code to store and update your player
        profile, avatar, coins, experience, runs, unlocks and in-game coin
        purchases. The game also stores session information, preferences and
        some progress on your device so you can resume play.
      </p>
      <p>
        Unity Leaderboards ranks runs. Other players may see your display name,
        avatar, best score, distance and survival time. Choose a display name
        that you are comfortable sharing publicly.
      </p>
      <h2>Service providers and security</h2>
      <p>
        Unity Gaming Services processes your player ID and network information,
        including your IP address, to connect you to these services and handle
        game requests. When restoring a session, Unity Authentication may also
        receive an installation ID that identifies this copy of the game.
        The game uses HTTPS to encrypt data in transit to Unity services.
        It uses authenticated requests and limits changes
        to protected records to server-side operations. See the{" "}
        <a href="https://unity.com/legal/privacy-policy">Unity Privacy Policy</a>{" "}
        for details of Unity’s practices.
      </p>
      <p>
        We use Google’s Gmail to receive and respond to support requests. We
        use your email address, message, attachments and any player ID or
        deletion verification code you send to resolve your request and confirm
        ownership. The game stores the latest deletion code in a protected cloud
        record. The code expires after 24 hours and a new code replaces it.
      </p>
      <Retention />
      <h2>Your choices</h2>
      <p>
        Contact us to ask about or correct your information. You can{" "}
        <Link href="/genesis-shift/delete-account">request permanent deletion</Link>{" "}
        from the game or by email, even after uninstalling the game.
      </p>
    </main>
  );
}

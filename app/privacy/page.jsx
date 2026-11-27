import { LegalPage, SITE } from "../site";

export const metadata = { title: "Privacy Policy – Bid It Win It" };

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This policy explains what information {SITE.name} (“we”, “us”) collects
        when you use our game and website, and how we use it.
      </p>

      <h2>1. Information we collect</h2>
      <ul>
        <li>
          <strong>Information you provide:</strong> such as your username or
          email if you create an account or contact us.
        </li>
        <li>
          <strong>Automatic information:</strong> device type, operating system,
          app version, language, approximate location (from IP address) and
          in-game activity such as bids and results.
        </li>
        <li>
          <strong>Diagnostics:</strong> crash reports and performance data that
          help us fix bugs.
        </li>
      </ul>
      <p>We do not intentionally collect sensitive personal information.</p>

      <h2>2. How we use information</h2>
      <ul>
        <li>To run the game, show leaderboards and keep your progress.</li>
        <li>
          To improve gameplay, fix bugs and keep the game secure and fair.
        </li>
        <li>To reply to your support requests.</li>
      </ul>

      <h2>3. Sharing</h2>
      <p>
        We do not sell your personal information. We may share it with service
        providers (for example hosting, analytics or crash reporting) who
        process it on our behalf, or when required by law. If the game shows ads
        or uses analytics tools, those providers may collect device identifiers
        under their own privacy policies.
      </p>

      <h2>4. Children</h2>
      <p>
        The game is not directed at children under 13. We do not knowingly
        collect personal information from them. If you believe a child has given
        us information, contact us and we will delete it.
      </p>

      <h2>5. Retention and deletion</h2>
      <p>
        We keep information only as long as needed for the purposes above. You
        can ask us to delete your account and data at any time by emailing us.
      </p>

      <h2>6. Security</h2>
      <p>
        We use reasonable measures to protect your information, but no system is
        completely secure.
      </p>

      <h2>7. Your choices</h2>
      <p>
        You can ask to access, correct or delete your information. Depending on
        where you live, you may have additional rights under local law.
      </p>

      <h2>8. Changes</h2>
      <p>
        We may update this policy. The “Last updated” date above shows when it
        last changed.
      </p>

      <h2>9. Contact</h2>
      <p>
        Questions? Email us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        .
      </p>
    </LegalPage>
  );
}

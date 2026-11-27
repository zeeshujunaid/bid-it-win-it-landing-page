"use client";
import { LegalPage, SITE } from "../site";

export const metadata = { title: "Terms of Service – Bid It Win It" };

export default function Terms() {
  return (
    <LegalPage title="Terms of Service">
      <p>
        By downloading or using {SITE.name}, you agree to these terms. If you do
        not agree, please do not use the game.
      </p>

      <h2>1. Who can play</h2>
      <p>
        You must be at least 13 years old. If you are under 18, you need a
        parent or guardian’s permission. You are responsible for following the
        laws that apply to you.
      </p>

      <h2>2. A game for entertainment only</h2>
      <p>
        {SITE.name} is a game. Coins and items in the game are virtual, have no
        cash value and cannot be exchanged for money, goods or services. There
        are no real prizes and no real-money gambling. Winning an auction only
        affects your in-game progress.
      </p>

      <h2>3. Accounts</h2>
      <p>
        Keep your login details safe. You are responsible for activity on your
        account. Give us accurate information if you create one.
      </p>

      <h2>4. Virtual coins and purchases</h2>
      <p>
        New players may receive free coins. If the game offers optional
        purchases of virtual coins, they are non-transferable, final and
        non-refundable except where the law or the app store’s policy requires
        otherwise.
      </p>

      <h2>5. Fair play</h2>
      <ul>
        <li>
          Do not cheat, use bots, exploit bugs or interfere with other players.
        </li>
        <li>
          Do not reverse engineer, copy or attack the game or its servers.
        </li>
        <li>Do not harass others or use offensive usernames.</li>
      </ul>

      <h2>6. Ownership</h2>
      <p>
        The game, its design, code and content belong to {SITE.name} or its
        licensors. You get a limited, personal licence to play it. You may not
        copy or sell any part of it.
      </p>

      <h2>7. Disclaimer</h2>
      <p>
        The game is provided “as is”, without promises that it will always be
        available or error-free.
      </p>

      <h2>8. Limitation of liability</h2>
      <p>
        To the extent the law allows, we are not liable for indirect or
        incidental losses arising from your use of the game, including loss of
        virtual coins or progress.
      </p>

      <h2>9. Suspension</h2>
      <p>
        We may suspend or remove accounts that break these terms. You can stop
        playing and ask us to delete your account at any time.
      </p>

      <h2>10. Changes</h2>
      <p>
        We may update these terms. Continuing to play after an update means you
        accept it.
      </p>

      <h2>11. Contact</h2>
      <p>
        Questions? Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    </LegalPage>
  );
}

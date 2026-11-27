import Link from "next/link";

// 👉 Put your real details here (used across the whole site)
export const SITE = {
  name: "Bid It Win It",
  email: "zeeshanjunaid.dev@gmail.com",
  github: "https://github.com/zeeshujunaid",
  instagram: "https://www.instagram.com/zeeshu.dev/",
  portfolio: "https://zeeshanjunaidportfolio.vercel.app/",
  updated: "November 27, 2026",
};

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-top">
          <div>
            <span className="logo">
              Bid It <span>Win It</span>
            </span>
            <p style={{ marginTop: ".6rem", maxWidth: "20rem" }}>
              A free live auction game. Bid with in-game coins and outlast the
              clock.
            </p>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              <li>
                <Link href="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms">Terms of Service</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Connect</h4>
            <ul>
              <li>
                <a href={SITE.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={SITE.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Portfolio
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4>Support</h4>
            <ul>
              <li>
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </span>
          <span>
            Bid It Win It is a game for entertainment. Coins have no real-world
            value.
          </span>
        </div>
      </div>
    </footer>
  );
}

export function LegalPage({ title, children }) {
  return (
    <>
      <header className="nav">
        <div className="wrap nav-in">
          <Link href="/" className="logo">
            Bid It <span>Win It</span>
          </Link>
          <nav>
            <Link href="/">Back to home</Link>
          </nav>
        </div>
      </header>
      <main className="legal">
        <div className="wrap narrow">
          <h1>{title}</h1>
          <p className="updated">Last updated: {SITE.updated}</p>
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}

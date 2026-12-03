"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Footer from "./site";

// 👉 Replace with your real links and video
const ANDROID_URL =
  "https://github.com/zeeshujunaid/BidItWinIt/releases/download/BID-IT-WIN-IT-V2.0.0/Bid-IT-Win-IT.apk"; // put your android apk in /public/Bid-It-Win-It.apk
const VIDEO_SRC =
  "https://player.cloudinary.com/embed/?cloud_name=dudx3of1n&public_id=Screen_Recording_20261203_204552_BidItWinIt_1_y3y9b4"; // put your video in /public/gameplay.mp4

/* ---------- Soft UI sounds (Web Audio) ---------- */
function useSfx() {
  const ctx = useRef(null);
  const mutedRef = useRef(false);
  const [muted, setMuted] = useState(false);
  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);
  const unlock = () => {
    if (!ctx.current) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx.current = new AC();
    }
    ctx.current?.state === "suspended" && ctx.current.resume();
  };
  const tone = (f, d, type = "sine", delay = 0, v = 0.1) => {
    const c = ctx.current;
    if (!c || mutedRef.current) return;
    const o = c.createOscillator(),
      g = c.createGain(),
      t = c.currentTime + delay;
    o.type = type;
    o.frequency.value = f;
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + d);
    o.connect(g);
    g.connect(c.destination);
    o.start(t);
    o.stop(t + d);
  };
  const play = useCallback((k) => {
    if (k === "bid") {
      unlock();
      tone(520, 0.12, "triangle");
      tone(780, 0.18, "triangle", 0.07);
    }
    if (k === "rival") tone(280, 0.1, "sine", 0, 0.06);
    if (k === "tick") tone(900, 0.04, "square", 0, 0.03);
    if (k === "win")
      [523, 659, 784, 1047].forEach((f, n) =>
        tone(f, 0.25, "triangle", 0.12 * n),
      );
    if (k === "lose") {
      tone(220, 0.3, "sine");
      tone(165, 0.4, "sine", 0.2);
    }
  }, []);
  return {
    play,
    muted,
    toggle: () => {
      unlock();
      setMuted((m) => !m);
    },
  };
}

function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setSeen(true), io.disconnect()),
      { threshold: 0.12 },
    );
    ref.current && io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${seen ? "in" : ""} ${className}`}>
      {children}
    </div>
  );
}

const LOTS = [
  { name: "Wireless Headphones", cat: "Gadgets", start: 18 },
  { name: "Mirrorless Camera Kit", cat: "Photography", start: 55 },
  { name: "Smart Watch Series 9", cat: "Wearables", start: 30 },
];
const NAMES = [
  "user_2841",
  "hamza.k",
  "sana_77",
  "bilal_pk",
  "zain.b",
  "maryam_a",
];
const TOTAL = 15;

function LiveAuction() {
  const { play, muted, toggle } = useSfx();
  const [i, setI] = useState(0);
  const [price, setPrice] = useState(LOTS[0].start);
  const [time, setTime] = useState(TOTAL);
  const [history, setHistory] = useState([]);
  const [done, setDone] = useState(false);
  const lot = LOTS[i];
  const priceRef = useRef(LOTS[0].start);
  const idRef = useRef(0);
  const lastRef = useRef(null);
  const timeRef = useRef(TOTAL);
  const [outbid, setOutbid] = useState(false);
  useEffect(() => {
    timeRef.current = time;
  }, [time]);
  // one place that adds a bid; keeps only the latest 4 entries
  const addBid = (who, amt) => {
    priceRef.current = amt;
    lastRef.current = who;
    setPrice(amt);
    setHistory((h) => [{ id: ++idRef.current, who, amt }, ...h].slice(0, 4));
  };
  const leader = history[0]?.who;
  const won = done && leader === "You";

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => {
      setTime((s) => Math.max(s - 1, 0));
      // rivals bid more often as the clock runs low, like a real auction
      if (Math.random() < (timeRef.current <= 8 ? 0.5 : 0.3)) {
        const inc = 1 + Math.floor(Math.random() * 4);
        if (lastRef.current === "You") setOutbid(true);
        let who;
        do {
          who = NAMES[Math.floor(Math.random() * NAMES.length)];
        } while (who === lastRef.current);
        addBid(who, priceRef.current + inc);
        if (timeRef.current <= 5) setTime((t) => Math.min(t + 2, TOTAL)); // late bids extend the clock
        play("rival");
      }
    }, 1000);
    return () => clearInterval(t);
  }, [done, play]);

  useEffect(() => {
    time > 0 && time <= 5 && !done && play("tick");
  }, [time, done, play]);
  useEffect(() => {
    if (time === 0 && !done) {
      setDone(true);
      play(leader === "You" ? "win" : "lose");
    }
  }, [time, done, leader, play]);
  useEffect(() => {
    if (!done) return;
    const n = setTimeout(() => {
      const ni = (i + 1) % LOTS.length;
      setI(ni);
      priceRef.current = LOTS[ni].start;
      lastRef.current = null;
      setOutbid(false);
      setPrice(LOTS[ni].start);
      setTime(TOTAL);
      setHistory([]);
      setDone(false);
    }, 4000);
    return () => clearTimeout(n);
  }, [done, i]);

  const bid = () => {
    if (done) return;
    play("bid");
    setOutbid(false);
    addBid("You", priceRef.current + 5);
    setTime((t) => Math.min(t + 3, TOTAL));
  };

  const R = 36,
    C = 2 * Math.PI * R;
  return (
    <div
      className={`auction ${time <= 5 && !done ? "urgent" : ""}`}
      aria-live="polite"
    >
      <div className="a-top">
        <span className="live">
          <i /> Live auction
        </span>
        <button
          className="sound"
          onClick={toggle}
          aria-label={muted ? "Turn sound on" : "Turn sound off"}
        >
          {muted ? "Sound off" : "Sound on"}
        </button>
      </div>
      <p className="cat">{lot.cat}</p>
      <h3>{lot.name}</h3>
      <p className="retail">Virtual item · starts at {lot.start} coins</p>
      <div className="a-mid">
        <div>
          <p className="label">Current bid</p>
          <div className="price" key={price}>
            {price}
            <small> coins</small>
          </div>
        </div>
        <svg
          className="ring"
          viewBox="0 0 84 84"
          aria-label={`${time} seconds left`}
        >
          <circle cx="42" cy="42" r={R} className="ring-bg" />
          <circle
            cx="42"
            cy="42"
            r={R}
            className="ring-fg"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - time / TOTAL)}
          />
          <text x="42" y="48" textAnchor="middle">
            {time}s
          </text>
        </svg>
      </div>
      <p className={`hb ${outbid && !done ? "out" : ""}`}>
        {done
          ? `Winner: ${leader || "no one"}`
          : outbid
            ? "You were outbid. Bid again!"
            : leader === "You"
              ? "You're the highest bidder"
              : leader
                ? `${leader} is leading`
                : "Waiting for the first bid"}
      </p>
      <ul className="history">
        {history.length === 0 && (
          <li className="muted">No bids yet. Be the first.</li>
        )}
        {history.map((h, n) => (
          <li key={h.id} className={h.who === "You" ? "me" : ""}>
            <span>
              {h.who}
              {n === 0 && <em className="tag">Leading</em>}
            </span>
            <span>{h.amt} coins</span>
          </li>
        ))}
      </ul>
      {done ? (
        <div className={`result ${won ? "win" : ""}`}>
          {won
            ? `You won this auction for ${price} coins`
            : `Auction ended · won by ${leader || "no one"}`}
        </div>
      ) : (
        <button className="btn btn-primary btn-block" onClick={bid}>
          Place bid · +5 coins
        </button>
      )}
    </div>
  );
}

function GameplayVideo() {
  return (
    <div className="phone-mockup">
      <div className="phone-screen">
        <div className="phone-notch">
          <span></span>
        </div>

        <iframe
          src={VIDEO_SRC}
          title="Bid It Win It Gameplay"
          allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
          allowFullScreen
          className="phone-video"
        />

        <div className="phone-home-indicator"></div>
      </div>
    </div>
  );
}

const Check = () => (
  <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden>
    <path
      d="M4 10.5l4 4 8-9"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const STEPS = [
  [
    "Choose an auction",
    "Browse live lots in the game. Each one shows its current bid and the time left.",
  ],
  [
    "Place your bid",
    "Every new bid extends the countdown by a few seconds, so you always get a chance to respond.",
  ],
  [
    "Win the lot",
    "When the timer ends, the highest bidder wins the round and climbs the leaderboard.",
  ],
];
const FEATURES = [
  [
    "Real-time bidding",
    "See every bid the moment it happens, with no refresh needed.",
  ],
  ["Just for fun", "Bids use free in-game coins, never real money."],
  [
    "Fair and transparent",
    "One countdown for everyone and a full bid history on every auction.",
  ],
  [
    "Leaderboards",
    "Track your wins, climb the ranks and unlock exclusive auctions.",
  ],
];
const FAQ = [
  [
    "Do I win real prizes or money?",
    "No. Bid It Win It is just a game. Coins and items are virtual and have no real-world value.",
  ],
  [
    "Is Bid It Win It free to download?",
    "Yes. The app is free, and new players receive welcome coins to start bidding.",
  ],
  [
    "How do I win an auction?",
    "Be the highest bidder when the countdown reaches zero.",
  ],
  [
    "Which devices are supported?",
    "Android Use the download buttons on this page.",
  ],
];

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="wrap nav-in">
          <a href="#top" className="logo">
            <img
              src="/textlogo.png"
              alt="Bid It Win It logo"
              className="logo-img"
            />
          </a>
          <nav>
            <a href="#gameplay">Gameplay</a>
            <a href="#how">How it works</a>
            <a href="#faq">FAQ</a>
            <a href={ANDROID_URL} className="btn btn-primary btn-sm">
              Download
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="badge">Free auction game</p>
              <h1>Bid smart. Win every auction.</h1>
              <p className="lead">
                Play fast, live auction rounds against other players. Place your
                bid before the clock runs out and win the round.
              </p>
              <div className="cta">
                <a href={ANDROID_URL} className="btn btn-primary">
                  Download for Android
                </a>
              </div>
              <ul className="trust">
                <li>
                  <Check /> Free to download
                </li>
                <li>
                  <Check /> Welcome coins
                </li>
                <li>
                  <Check /> No real money needed
                </li>
              </ul>
            </div>
            <LiveAuction />
          </div>
        </section>

        <section className="stats">
          <div className="wrap stats-in">
            <div>
              <strong>10+</strong>
              <span>Active players</span>
            </div>
            <div>
              <strong>12+</strong>
              <span>Auctions played</span>
            </div>
            <div>
              <strong>15s</strong>
              <span>Per auction round</span>
            </div>
            <div>
              <strong>4.8</strong>
              <span>Average rating</span>
            </div>
          </div>
        </section>

        <section id="gameplay" className="section">
          <div className="wrap split">
            <Reveal className="split-copy">
              <p className="badge">Gameplay</p>
              <h2>See it in action</h2>
              <p className="lead">
                Watch a full round from start to finish: the countdown, the
                last-second bids and the win.
              </p>
              <ul className="ticks">
                <li>
                  <Check /> Fast rounds you can finish in seconds
                </li>
                <li>
                  <Check /> Live bids from other players
                </li>
                <li>
                  <Check /> Simple, one-tap bidding
                </li>
              </ul>
              <a href={ANDROID_URL} className="btn btn-primary">
                Download and play
              </a>
            </Reveal>
            <Reveal>
              <GameplayVideo />
            </Reveal>
          </div>
        </section>

        <section id="how" className="section alt">
          <div className="wrap">
            <Reveal>
              <h2>How it works</h2>
            </Reveal>
            <Reveal>
              <ol className="steps">
                {STEPS.map(([t, d], n) => (
                  <li key={t}>
                    <span>{n + 1}</span>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <Reveal>
              <h2>Why players love it</h2>
            </Reveal>
            <Reveal>
              <div className="features">
                {FEATURES.map(([t, d]) => (
                  <article key={t}>
                    <h3>{t}</h3>
                    <p>{d}</p>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="faq" className="section alt">
          <div className="wrap narrow">
            <Reveal>
              <h2>Frequently asked questions</h2>
            </Reveal>
            <Reveal>
              <div className="faq">
                {FAQ.map(([q, a]) => (
                  <details key={q}>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="final">
          <div className="wrap">
            <Reveal>
              <h2>Ready to place your first bid?</h2>
              <p className="lead">
                Download Bid It Win It and claim your welcome coins.
              </p>
              <div className="cta center">
                <a href={ANDROID_URL} className="btn btn-primary">
                  Download for Android
                </a>
                <h3 className="btn btn-primary">
                  Download For Iphone Coming Soon
                </h3>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

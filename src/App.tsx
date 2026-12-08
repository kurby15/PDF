import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: string | HTMLElement,
        options: {
          videoId: string;
          height: string | number;
          width: string | number;
          playerVars: Record<string, number | string>;
          events: {
            onReady: (event: { target: YouTubePlayer }) => void;
            onStateChange: (event: {
              data: number;
              target: YouTubePlayer;
            }) => void;
          };
        },
      ) => YouTubePlayer;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YouTubePlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  destroy: () => void;
}

const YOUTUBE_VIDEO_ID = "zpWpBvg07nI";
const YOUTUBE_START_SECONDS = 0;
const CAL_YEAR = 2026;
const CAL_MONTH = 11;
const BIRTHDAY = 17;

const sections = [
  "calendar",
  "welcome",
  "memories",
  "notes",
  "letter",
  "wish",
  "always",
];

const loveNotes = [
  { id: 0, text: "You make my ordinary days feel special." },
  { id: 1, text: "Your smile is still my favorite thing." },
  { id: 2, text: "I'm always proud of you." },
  { id: 3, text: "You deserve every beautiful thing in this world." },
  { id: 4, text: "Thank you for being my favorite person." },
  { id: 5, text: "I hope you never forget how loved you are." },
  { id: 6, text: "If I could choose again, I'd still choose you." },
  { id: 7, text: "You make life a little sweeter." },
  { id: 8, text: "I wish I could hug you right now." },
  { id: 9, text: "You are my favorite notification." },
  { id: 10, text: "Even the smallest moments with you mean a lot." },
  {
    id: 11,
    text: "I hope today makes you smile as much as you make me smile.",
  },
  { id: 12, text: "You will always have someone cheering for you." },
  { id: 13, text: "I love the little things that make you, you." },
  { id: 14, text: "You are one of my favorite blessings." },
  { id: 15, text: "Here's another reason to smile today." },
  {
    id: 16,
    text: "Happy Birthday, my baby. This little bottle is full of reasons why I love you.",
  },
];

const memories = [
  {
    caption: "One of my favorite days.",
    date: "15",
    className: "memory-one",
  },
  {
    caption: "fav photo",
    date: "kasi na shoot ng birthday ko raw",
    className: "memory-two",
  },
  {
    caption: "My favorite person.",
    date: "you, always",
    className: "memory-three",
  },
  {
    caption: "🤭🤭🤭",
    date: "sa pinsan niya 🫶🫶🫶",
    className: "memory-four",
  },
];

function Flower({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 80" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M40 70c-2-18 4-32 2-45" />
        <path d="M40 54c-8-10-15-9-19-8 4 9 11 12 19 8Z" />
        <path d="M42 44c8-9 15-8 18-6-4 8-10 10-18 6Z" />
      </g>
      <g fill="currentColor" opacity=".92">
        <ellipse cx="42" cy="19" rx="7" ry="13" />
        <ellipse cx="42" cy="19" rx="7" ry="13" transform="rotate(72 42 19)" />
        <ellipse cx="42" cy="19" rx="7" ry="13" transform="rotate(144 42 19)" />
        <ellipse cx="42" cy="19" rx="7" ry="13" transform="rotate(216 42 19)" />
        <ellipse cx="42" cy="19" rx="7" ry="13" transform="rotate(288 42 19)" />
        <circle cx="42" cy="19" r="4" fill="#f8e9ce" />
      </g>
    </svg>
  );
}

function PhotoPlaceholder({ label = "your photo here" }: { label?: string }) {
  return (
    <div className="photo-placeholder">
      <svg viewBox="0 0 120 100" aria-hidden="true">
        <path d="M25 83c8-25 21-36 35-36s28 11 36 36" />
        <circle cx="60" cy="31" r="17" />
        <path d="M43 27c8-17 31-16 35 4M49 31c7 5 14 6 23 0" />
        <path
          className="tiny-heart"
          d="M88 26c-7-7-16 2 0 13 16-11 7-20 0-13Z"
        />
      </svg>
      <span>{label}</span>
    </div>
  );
}

function GiftButton({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button className="gift-button" onClick={onClick}>
      <span>{children}</span>
      <span aria-hidden="true">↗</span>
    </button>
  );
}

function Calendar({ onOpen }: { onOpen: () => void }) {
  const [selected, setSelected] = useState(false);
  const daysInMonth = new Date(CAL_YEAR, CAL_MONTH + 1, 0).getDate();
  const startOffset = (new Date(CAL_YEAR, CAL_MONTH, 1).getDay() + 6) % 7;
  const monthName = new Date(CAL_YEAR, CAL_MONTH, 1).toLocaleString("en-US", {
    month: "long",
  });
  const openBirthday = () => {
    setSelected(true);
    window.setTimeout(onOpen, 1550);
  };

  return (
    <section id="calendar" className="section calendar-section">
      <div className="calendar-copy">
        <span className="eyebrow">a little date to remember</span>
        <h1>December, a month made special because of you.</h1>
        <p>There's one little day I can't wait to celebrate.</p>
        <Flower className="calendar-flower" />
      </div>
      <div className={`calendar-paper ${selected ? "is-opening" : ""}`}>
        <div className="paper-pin">with love, always</div>
        <div className="calendar-head">
          <span>{String(CAL_MONTH + 1).padStart(2, "0")}</span>
          <div>
            <h2>{monthName}</h2>
          </div>
          <span className="calendar-year">{CAL_YEAR}</span>
        </div>
        <div className="weekdays">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
        <div className="calendar-grid">
          {Array.from({ length: startOffset }, (_, i) => (
            <span
              key={`empty-${i}`}
              className="calendar-day"
              aria-hidden="true"
            />
          ))}
          {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) =>
            day === BIRTHDAY ? (
              <button
                key={day}
                className="calendar-day birthday-date"
                onClick={openBirthday}
                aria-label={`Open ${monthName} ${BIRTHDAY} birthday surprise`}
              >
                {day}
                <span className="date-heart" aria-hidden="true">
                  ♥
                </span>
              </button>
            ) : (
              <span key={day} className="calendar-day">
                {day}
              </span>
            ),
          )}
        </div>
        <div className="birthday-hint">
          <span className="scribble-arrow">↖</span> tap the day with my whole
          heart
        </div>
        <div className="calendar-reveal">
          <span>♡</span>
          <p>
            I've been waiting for this day.
            <br />
            <strong>Happy Birthday, my love!</strong>
          </p>
        </div>
      </div>
      <div className="corner-note">
        17 / 12
        <br />
        <i>the loveliest day</i>
      </div>
    </section>
  );
}

function Welcome({ onNext }: { onNext: () => void }) {
  return (
    <section id="welcome" className="section welcome-section">
      <div className="welcome-ornament">
        A day just for you <span>♡</span>
      </div>
      <div className="welcome-photo-wrap">
        <div className="photo-tape" />
        <div className="main-polaroid">
          <img
            className="memory-photo"
            src="/1.jpg"
            alt="Her wearing headphones"
            loading="lazy"
          />
          <p>my favorite view</p>
        </div>
        <Flower className="welcome-flower" />
        <span className="photo-date">17 · DEC</span>
      </div>
      <div className="welcome-copy">
        <span className="eyebrow">
          for the girl who makes everything brighter
        </span>
        <h2>
          Happy Birthday,
          <br />
          <em>My Pretty Girl.</em>
        </h2>
        <p>
          Today is your day, and I hope I can make it a little more special.
        </p>
        <GiftButton onClick={onNext}>There's something for you...</GiftButton>
      </div>
      <div className="stitched-heart">♡</div>
    </section>
  );
}

function Memories({ onPhoto }: { onPhoto: (index: number) => void }) {
  return (
    <section id="memories" className="section memories-section">
      <header className="section-heading">
        <span className="eyebrow">pages from us</span>
        <h2>
          Our little <em>memories</em>
        </h2>
        <p>A few moments I keep returning to.</p>
      </header>
      <div className="scrapbook">
        <div className="paper-scrap scrap-one">
          love lives
          <br />
          in the little things
        </div>
        {memories.map((memory, i) => (
          <button
            className={`memory-polaroid ${memory.className}`}
            key={memory.caption}
            onClick={() => onPhoto(i)}
          >
            <span className="tape" />
            {i === 0 ? (
              <img
                className="memory-photo"
                src="/eat.jpg"
                alt="Ramen, dumplings, and drinks shared over dinner"
                loading="lazy"
              />
            ) : i === 1 ? (
              <img
                className="memory-photo"
                src="/favperson.jpeg"
                alt="A portrait from the birthday photo shoot"
                loading="lazy"
              />
            ) : i === 2 ? (
              <img
                className="memory-photo"
                src="/2.jpeg"
                alt="Her taking a mirror selfie"
                loading="lazy"
              />
            ) : i === 3 ? (
              <video
                className="memory-video"
                src="/cutie.mp4"
                aria-hidden="true"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
              />
            ) : (
              <PhotoPlaceholder label={`replace with photo ${i + 1}`} />
            )}
            <strong>{memory.caption}</strong>
            <small>{memory.date}</small>
          </button>
        ))}
        <div className="pressed-flower">
          <Flower />
        </div>
        <div className="paper-scrap scrap-two">
          you + me
          <br />
          <span>my favorite story</span>
        </div>
        <svg className="thread-heart" viewBox="0 0 120 100" aria-hidden="true">
          <path d="M7 48c23 8 36 4 44-10 15-27 53-8 39 15-9 14-29 15-33-1-4-18 28-26 52 5" />
        </svg>
      </div>
    </section>
  );
}

function Bottle({
  shaking,
  remaining,
  onNote,
}: {
  shaking: boolean;
  remaining: number[];
  onNote: (id: number) => void;
}) {
  const noteMarks = [
    "◒",
    "⌁",
    "♡",
    "♪",
    "▰",
    "✦",
    "☕",
    "◈",
    "⌂",
    "✉",
    "❋",
    "☾",
    "❀",
    "◇",
    "♥",
    "☼",
    "✿",
  ];
  return (
    <div className={`bottle-wrap ${shaking ? "shaking" : ""}`}>
      <div className="bottle-cap">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="bottle-neck" />
      <div className="glass-bottle">
        <div className="glass-shine" />
        <div className="bottle-bottom-shine" />
        {remaining.map((id, slotIndex) => {
          const row = Math.floor(slotIndex / 4);
          const column = slotIndex % 4;
          const rotation = ((id * 37) % 57) - 28;
          const horizontalShift =
            (id % 2 === 0 ? 1 : -1) * (8 + ((id * 5) % 7));
          const verticalShift = -40 - ((id * 11) % 36);
          const bounceRotation =
            (id % 2 === 0 ? 1 : -1) * (20 + ((id * 7) % 11));
          const isFinalNote = id === 16 && remaining.length > 1;

          return (
            <button
              key={id}
              className={`bottle-note ${(id + 1) % 3 === 0 ? "is-green" : ""}`}
              onClick={() => onNote(id)}
              disabled={shaking || isFinalNote}
              aria-label={
                isFinalNote
                  ? "Open the last note after the others"
                  : `Open love note ${id + 1}`
              }
              style={
                {
                  left: `${6 + column * 52 + (row % 2) * 12}px`,
                  bottom: `${12 + row * 38}px`,
                  rotate: `${rotation}deg`,
                  "--dx": `${horizontalShift}px`,
                  "--dy": `${verticalShift}px`,
                  "--rot": `${bounceRotation}deg`,
                } as React.CSSProperties
              }
            >
              <span>{noteMarks[id]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MusicPlayer({
  hidden = false,
  autoPlay = false,
}: {
  hidden?: boolean;
  autoPlay?: boolean;
}) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const playerContainer = useRef<HTMLDivElement>(null);
  const player = useRef<YouTubePlayer | null>(null);
  const playerId = useRef(
    `music-player-${Math.random().toString(36).slice(2)}`,
  );

  useEffect(() => {
    const stopOtherPlayer = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail !== playerId.current && player.current) {
        player.current.pauseVideo();
        setPlaying(false);
      }
    };

    window.addEventListener("romantic-music-play", stopOtherPlayer);
    return () =>
      window.removeEventListener("romantic-music-play", stopOtherPlayer);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      if (
        !player.current ||
        typeof player.current.getDuration !== "function" ||
        typeof player.current.getCurrentTime !== "function"
      ) {
        return;
      }
      const duration = player.current.getDuration();
      const current = player.current.getCurrentTime();
      setProgress(duration > 0 ? Math.min(100, (current / duration) * 100) : 0);
    }, 300);
    return () => window.clearInterval(id);
  }, [playing]);

  useEffect(() => () => player.current?.destroy(), []);

  const loadYouTubeApi = () =>
    new Promise<void>((resolve) => {
      if (window.YT?.Player) {
        resolve();
        return;
      }

      const previousReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previousReady?.();
        resolve();
      };

      if (
        !document.querySelector(
          "script[src='https://www.youtube.com/iframe_api']",
        )
      ) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        document.head.appendChild(script);
      }
    });

  const hasAutoStarted = useRef(false);

  const togglePlayback = async () => {
    if (playing) {
      player.current?.pauseVideo();
      setPlaying(false);
      return;
    }

    window.dispatchEvent(
      new CustomEvent("romantic-music-play", { detail: playerId.current }),
    );
    setPlaying(true);

    await loadYouTubeApi();
    if (!window.YT?.Player || !playerContainer.current) return;

    if (!player.current) {
      const host = document.createElement("div");
      host.setAttribute("aria-hidden", "true");
      playerContainer.current.appendChild(host);
      player.current = new window.YT.Player(host, {
        videoId: YOUTUBE_VIDEO_ID,
        height: 1,
        width: 1,
        playerVars: {
          start: YOUTUBE_START_SECONDS,
          loop: 1,
          playlist: YOUTUBE_VIDEO_ID,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: ({ target }) => {
            target.seekTo(YOUTUBE_START_SECONDS, true);
            target.playVideo();
          },
          onStateChange: ({ data, target }) => {
            if (data === 0) {
              target.seekTo(YOUTUBE_START_SECONDS, true);
              target.playVideo();
            }
            if (data === 2) setPlaying(false);
          },
        },
      });
    } else {
      player.current.seekTo(YOUTUBE_START_SECONDS, true);
      player.current.playVideo();
    }
  };

  useEffect(() => {
    if (autoPlay && !hasAutoStarted.current) {
      hasAutoStarted.current = true;
      void togglePlayback();
    }
  }, [autoPlay]);

  if (hidden) {
    return (
      <div
        ref={playerContainer}
        className="youtube-player-hidden"
        aria-hidden="true"
      />
    );
  }

  return (
    <div className="music-player">
      <div
        ref={playerContainer}
        className="youtube-player-host"
        aria-hidden="true"
      />
      <div className={`album ${playing ? "spinning" : ""}`}>
        <span>♡</span>
      </div>
      <div className="track-copy">
        <strong>I Want to Keep You</strong>
        <span>for you, always</span>
        <div className="track-line">
          <i style={{ width: `${progress}%` }} />
        </div>
      </div>
      <div className={`equalizer ${playing ? "active" : ""}`}>
        <i />
        <i />
        <i />
      </div>
      <button
        onClick={togglePlayback}
        aria-label={playing ? "Pause music" : "Play music"}
      >
        {playing ? "Ⅱ" : "▶"}
      </button>
    </div>
  );
}

function SectionNav({ current }: { current: number }) {
  const go = (direction: number) => {
    const target = Math.max(
      0,
      Math.min(sections.length - 1, current + direction),
    );
    document
      .getElementById(sections[target])
      ?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <aside className="section-nav" aria-label="Section navigation">
      <button
        onClick={() => go(-1)}
        disabled={current === 0}
        aria-label="Previous section"
      >
        ↑
      </button>
      <span>
        {String(current + 1).padStart(2, "0")}
        <i />
        {String(sections.length).padStart(2, "0")}
      </span>
      <button
        onClick={() => go(1)}
        disabled={current === sections.length - 1}
        aria-label="Next section"
      >
        ↓
      </button>
    </aside>
  );
}

function NotesSection() {
  const [shaking, setShaking] = useState(false);
  const [openNote, setOpenNote] = useState<number | null>(null);
  const [remaining, setRemaining] = useState<number[]>(() =>
    loveNotes.map((note) => note.id),
  );
  const remainingRef = useRef(remaining);

  const openNoteById = (id: number) => {
    const currentRemaining = remainingRef.current;
    if (
      !currentRemaining.includes(id) ||
      (id === 16 && currentRemaining.length > 1)
    ) {
      return;
    }

    const nextRemaining = currentRemaining.filter((noteId) => noteId !== id);
    remainingRef.current = nextRemaining;
    setRemaining(nextRemaining);
    setOpenNote(id);
  };

  const pickRandomNote = () => {
    const currentRemaining = remainingRef.current;
    if (currentRemaining.length === 0) return;

    const availableIds =
      currentRemaining.length > 1
        ? currentRemaining.filter((id) => id !== 16)
        : currentRemaining;
    const id = availableIds[Math.floor(Math.random() * availableIds.length)];
    openNoteById(id);
  };

  const shake = () => {
    if (shaking || remainingRef.current.length === 0) return;
    setShaking(true);
    window.setTimeout(() => {
      setShaking(false);
      pickRandomNote();
    }, 900);
  };

  const refillJar = () => {
    const allNoteIds = loveNotes.map((note) => note.id);
    remainingRef.current = allNoteIds;
    setRemaining(allNoteIds);
  };

  const jarIsEmpty = remaining.length === 0;

  return (
    <section id="notes" className="section notes-section">
      <header>
        <h2>Little notes, just for you</h2>
        <p>Give it a little shake, or tap them one by one.</p>
      </header>
      <Bottle shaking={shaking} remaining={remaining} onNote={openNoteById} />
      <button
        className="shake-button"
        onClick={shake}
        disabled={jarIsEmpty || shaking}
      >
        <span>{jarIsEmpty ? "All opened ♡" : "Shake it!"}</span>
        {!jarIsEmpty && <i>↝</i>}
      </button>
      <p className="notes-left">{remaining.length} notes left</p>
      {jarIsEmpty && (
        <>
          <p className="empty-jar-message">
            the jar is empty, every note is yours now
          </p>
          <button className="refill-jar" onClick={refillJar}>
            refill the jar
          </button>
        </>
      )}
      {openNote !== null &&
        createPortal(
          <div
            className="note-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Love note"
          >
            <button
              className="overlay-backdrop"
              onClick={() => setOpenNote(null)}
              aria-label="Close note"
            />
            <article className="unfolded-note">
              <span className="note-number">
                note{" "}
                {String(loveNotes.length - remaining.length).padStart(2, "0")} /
                17
              </span>
              <div className="note-flower">✿</div>
              <p>{loveNotes.find((note) => note.id === openNote)?.text}</p>
              <span className="note-signoff">love, always ♡</span>
              <button
                className="close-note"
                onClick={() => setOpenNote(null)}
                aria-label="Close note"
              >
                ×
              </button>
            </article>
          </div>,
          document.body,
        )}
    </section>
  );
}

const birthdayLetter = [
  "Dear you,",
  "Happy birthday! Today I just want to say thank you for being born into this world. Seriously, the world feels warmer, sweeter, and so much more fun because you're in it.",
  "I'm grateful for every moment, every laugh, every little conversation, and every memory we have made together.",
  "I hope you always remember how special you are. You deserve happiness, peace, love, and everything your heart wishes for.",
  "Thank you for being you.",
  "Happy Birthday, my love. I love you, always. ♡",
].map((text) => Array.from(text));
const greetingLength = birthdayLetter[0].length;
const letterLength = birthdayLetter.reduce(
  (length, line) => length + line.length,
  0,
);

function WrittenLetter() {
  const article = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(0);
  const complete = visible >= letterLength;

  useEffect(() => {
    if (complete) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    let count = 0;
    const typeNext = () => {
      count += 1;
      setVisible(count);
      if (count < letterLength) {
        let lineStart = 0;
        let previousCharacter = "";
        let reachedLineEnd = false;
        for (const line of birthdayLetter) {
          const lineEnd = lineStart + line.length;
          if (count >= lineStart && count <= lineEnd) {
            previousCharacter = line[count - lineStart - 1] ?? "";
            reachedLineEnd = count === lineEnd;
            break;
          }
          lineStart += line.length;
        }

        const delay = reachedLineEnd
          ? 260
          : /[,.!?]/.test(previousCharacter)
            ? motion.matches
              ? 0
              : 150
            : previousCharacter === " "
              ? 18
              : motion.matches
                ? 8
                : 38 + Math.random() * 28;

        timer = window.setTimeout(typeNext, delay);
      }
    };
    timer = window.setTimeout(typeNext, 650);
    return () => {
      window.clearTimeout(timer);
    };
  }, [complete]);

  let offset = 0;
  return (
    <article
      className="poster-letter"
      ref={article}
      tabIndex={-1}
      aria-label="Birthday letter"
    >
      {birthdayLetter.map((line, index) => {
        const Tag =
          index === 0
            ? "span"
            : index === birthdayLetter.length - 1
              ? "strong"
              : "p";
        const lineStart = offset;
        const cut = Math.max(0, visible - lineStart);
        const lineActive =
          visible >= lineStart && visible <= lineStart + line.length;
        offset += line.length;
        return (
          <Tag key={index}>
            <span className="sr-only">{line.join("")}</span>
            <span aria-hidden="true">
              {line.slice(0, cut).join("")}
              {lineActive && cut > 0 && !complete && (
                <span className="writing-caret" aria-hidden="true" />
              )}
              <span className="invisible">{line.slice(cut).join("")}</span>
            </span>
          </Tag>
        );
      })}
      <button
        className={`min-h-11 text-sm underline underline-offset-4 ${complete ? "invisible" : ""}`}
        onClick={() => {
          setVisible(letterLength);
          article.current?.focus({ preventScroll: true });
        }}
      >
        Reveal the whole letter
      </button>
    </article>
  );
}

function Letter() {
  const [open, setOpen] = useState(false);
  const section = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const envelope = useRef<HTMLButtonElement>(null);
  const interacted = useRef(false);

  useEffect(() => {
    if (!interacted.current) return;
    section.current?.scrollIntoView({ behavior: "instant", block: "start" });
    (open ? heading.current : envelope.current)?.focus({ preventScroll: true });
  }, [open]);

  return (
    <section
      id="letter"
      ref={section}
      className={`section ${open ? "birthday-letter-reveal" : "letter-section"}`}
    >
      {open ? (
        <>
          <div className="icing-drip" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="birthday-poster">
            <div className="party-portrait">
              <div className="balloon balloon-yellow">
                <i />
              </div>
              <div className="balloon balloon-orange">
                <i />
              </div>
              <div className="balloon balloon-red">
                <i />
              </div>
              <div className="balloon balloon-pink">
                <i />
              </div>
              <div className="portrait-circle">
                <img
                  className="birthday-portrait-image"
                  src="/bebe.png"
                  alt="Her childhood photo"
                />
              </div>
              <div className="party-hat">
                <span>✿</span>
                <i />
                <i />
                <i />
              </div>
            </div>
            <h2 ref={heading} tabIndex={-1}>
              Happy
              <br />
              <strong>Birthday</strong>
            </h2>
            <WrittenLetter />
          </div>
          <button
            className="close-poster-letter"
            onClick={() => setOpen(false)}
          >
            fold the letter back up <span aria-hidden="true">×</span>
          </button>
        </>
      ) : (
        <>
          <header className="section-heading">
            <span className="eyebrow">words I want you to keep</span>
            <h2>
              A letter for <em>you</em>
            </h2>
            <p>There are some things that deserve to be written down.</p>
          </header>
          <button
            ref={envelope}
            className="envelope-scene"
            onClick={() => {
              interacted.current = true;
              setOpen(true);
            }}
            aria-label="Open your letter"
          >
            <div className="envelope-back" />
            <div className="envelope-flap" />
            <div className="envelope-front" />
            <div className="heart-seal">♥</div>
          </button>
          <span className="open-prompt">tap the seal to open</span>
        </>
      )}
      <MusicPlayer hidden autoPlay={open} />
    </section>
  );
}

function Cake({ blown, onBlow }: { blown: boolean; onBlow: () => void }) {
  return (
    <div className={`cake-scene ${blown ? "blown" : ""}`}>
      <div className="confetti" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => (
          <i key={i} style={{ "--i": i } as React.CSSProperties} />
        ))}
      </div>
      <div className="cake">
        <div className="cake-top">
          {Array.from({ length: 10 }, (_, i) => (
            <i className={`ganache-drip drip-${i + 1}`} key={i} />
          ))}
        </div>
        <div className="candles" aria-hidden="true">
          {["2", "2"].map((digit) => (
            <div className="number-candle" key={digit}>
              {digit}
              <span className="flame" />
            </div>
          ))}
        </div>
        <div className="cake-flavor">salted caramel</div>
        <div className="cake-body">
          <div className="cake-piping" />
        </div>
        <div className="cake-plate" />
      </div>
      <button className="wish-button" onClick={onBlow} disabled={blown}>
        {blown ? "your wish is on its way" : "Make a birthday wish ♡"}
      </button>
    </div>
  );
}

function Wish() {
  const [blown, setBlown] = useState(false);
  return (
    <section id="wish" className="section wish-section">
      <div className="wish-copy">
        <span className="eyebrow">one tiny wish</span>
        <h2>
          Make a wish,
          <br />
          <em>birthday girl.</em>
        </h2>
        <p>
          Close your eyes, think of something beautiful, and keep it secret.
        </p>
        <div className={`wish-message ${blown ? "visible" : ""}`}>
          I hope all your wishes find their way to you. ♡
        </div>
      </div>
      <Cake blown={blown} onBlow={() => setBlown(true)} />
      <div className="party-ribbon ribbon-one" />
      <div className="party-ribbon ribbon-two" />
    </section>
  );
}

function Always({ onReplay }: { onReplay: () => void }) {
  return (
    <section id="always" className="section always-section">
      <div className="closing-photo">
        <div className="final-polaroid">
          <img
            className="final-photo"
            src="/lifetime.jpg"
            alt="The two of us holding our certificates together"
            loading="lazy"
          />
          <span>us, in every lifetime</span>
        </div>
        <div className="orbit-heart">♥</div>
      </div>
      <div className="closing-copy">
        <span className="eyebrow">and one last thing</span>
        <h2>
          To more birthdays,
          <br />
          more memories,
          <br />
          <em>and more years with you.</em>
        </h2>
        <p>
          If I could give you one thing, it would be the ability to see yourself
          through my eyes. Then you'd know just how special you are to me.
        </p>
        <GiftButton onClick={onReplay}>Replay our little world</GiftButton>
      </div>
      <footer>
        Made with love, just for you. <span>♡</span>
      </footer>
    </section>
  );
}

export default function App() {
  const [current, setCurrent] = useState(0);
  const [modalPhoto, setModalPhoto] = useState<number | null>(null);

  useEffect(() => {
    const elements = sections.map((id) => document.getElementById(id));
    let frame = 0;
    const update = () => {
      frame = 0;
      const middle = window.innerHeight / 2;
      const index = elements.findIndex((element) => {
        const rect = element?.getBoundingClientRect();
        return rect && rect.top <= middle && rect.bottom > middle;
      });
      if (index !== -1) setCurrent(index);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    elements.forEach((element) => {
      if (element) observer.observe(element);
    });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  const goTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <main>
      <div className="page-progress">
        <i style={{ height: `${((current + 1) / sections.length) * 100}%` }} />
      </div>
      <Calendar onOpen={() => goTo("welcome")} />
      <Welcome onNext={() => goTo("memories")} />
      <Memories onPhoto={setModalPhoto} />
      <NotesSection />
      <Letter />
      <Wish />
      <Always onReplay={() => goTo("calendar")} />
      <SectionNav current={current} />
      {modalPhoto !== null && (
        <div
          className="photo-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Memory photo"
        >
          <button
            className="overlay-backdrop"
            onClick={() => setModalPhoto(null)}
            aria-label="Close photo"
          />
          <div className="enlarged-photo">
            {modalPhoto === 0 ? (
              <img
                className="memory-photo memory-preview"
                src="/eat.jpg"
                alt="Ramen, dumplings, and drinks shared over dinner"
              />
            ) : modalPhoto === 1 ? (
              <img
                className="memory-photo memory-preview"
                src="/favperson.jpeg"
                alt="A portrait from the birthday photo shoot"
              />
            ) : modalPhoto === 2 ? (
              <img
                className="memory-photo memory-preview"
                src="/2.jpeg"
                alt="Her taking a mirror selfie"
              />
            ) : modalPhoto === 3 ? (
              <video
                className="memory-video memory-preview"
                src="/cutie.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-label="Video memory"
              />
            ) : (
              <PhotoPlaceholder
                label={`replace with your memory ${modalPhoto + 1}`}
              />
            )}
            <p>{memories[modalPhoto].caption}</p>
            {modalPhoto === 3 && (
              <small className="memory-credit">
                {memories[modalPhoto].date}
              </small>
            )}
            <button
              onClick={() => setModalPhoto(null)}
              aria-label="Close photo"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

import { useEffect, useState } from "react";
import type React from "react";
import { folders, profile, type Board, type Content, type Figure, type Project, type Shot } from "./data";
import "./App.css";
import torontoImg from "./assets/toronto-me.webp";
import avatarImg from "./assets/avatar.webp";

type Win =
  | { kind: "folder"; id: string }
  | { kind: "project"; id: string }
  | { kind: "about" };

const winKey = (w: Win) => (w.kind === "about" ? "about" : `${w.kind}:${w.id}`);

const allProjects: Project[] = folders.flatMap((f) => f.projects);

function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(t);
  }, []);
  return now.toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

// 이모지면 글자로, 이미지 경로면 img로 보여줌
function Glyph({ icon, alt, board }: { icon: string; alt: string; board?: Board }) {
  const isImage = /[./]/.test(icon);
  if (isImage && board) {
    return (
      <span className="glyph sign">
        <img src={icon} alt={alt} />
        <span
          className="led"
          style={{ left: board.left, top: board.top, width: board.width, height: board.height }}
          aria-hidden="true"
        >
          {/* 같은 글씨를 두 번 이어 붙여서 끊김 없이 흐르게 함 */}
          <span className="led-track">
            <span>{board.text}&nbsp;&nbsp;★&nbsp;&nbsp;</span>
            <span>{board.text}&nbsp;&nbsp;★&nbsp;&nbsp;</span>
          </span>
        </span>
      </span>
    );
  }
  return isImage ? (
    <img className="glyph glyph-img" src={icon} alt={alt} />
  ) : (
    <span className="glyph">{icon}</span>
  );
}

// 눈동자가 마우스 쪽을 본다: 두 눈의 가운데에서 커서 방향을 재서 두 눈에 똑같이 넘긴다 (사시 방지)
function lookAtCursor(e: React.MouseEvent<HTMLElement>) {
  const eyes = e.currentTarget.querySelectorAll<HTMLElement>(".eye");
  if (eyes.length < 2) return;
  const a = eyes[0].getBoundingClientRect();
  const b = eyes[1].getBoundingClientRect();
  const dx = e.clientX - (a.left + b.right) / 2;
  const dy = e.clientY - (a.top + a.bottom) / 2;
  const reach = Math.min(Math.hypot(dx, dy) / 30, 1); // 가까우면 조금만, 멀면 끝까지
  const angle = Math.atan2(dy, dx);
  eyes.forEach((eye) => {
    eye.style.setProperty("--x", `${Math.cos(angle) * reach * 32}%`);
    eye.style.setProperty("--y", `${Math.sin(angle) * reach * 32}%`);
  });
}

function lookAhead(e: React.MouseEvent<HTMLElement>) {
  e.currentTarget.querySelectorAll<HTMLElement>(".eye").forEach((eye) => {
    eye.style.removeProperty("--x");
    eye.style.removeProperty("--y");
  });
}

// GitHub 공식 마크 (Octicons mark-github). 옆 3D 이모지와 맞게 위에서 빛 받는 그라데이션
function GitHubMark() {
  return (
    <svg className="dock-svg" viewBox="0 0 16 16" aria-hidden="true">
      <defs>
        <linearGradient id="gh-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a5058" />
          <stop offset="1" stopColor="#0d1117" />
        </linearGradient>
      </defs>
      <path
        fill="url(#gh-fill)"
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
      />
    </svg>
  );
}

// LinkedIn 공식 "in" 로고. GitHub 마크처럼 위에서 빛 받는 그라데이션
function LinkedInMark() {
  return (
    <svg className="dock-svg" viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id="li-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a9df0" />
          <stop offset="1" stopColor="#0a66c2" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="4.5" fill="url(#li-fill)" />
      <path
        fill="#fff"
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zM7.119 20.452H3.555V9h3.564v11.452z"
      />
    </svg>
  );
}

// 메일: 봉투
function MailMark() {
  return (
    <svg className="dock-svg" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="4.5" width="20" height="15" rx="3" fill="#8a6ad8" />
      <path fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="m5.5 8.5 6.5 5 6.5-5" />
    </svg>
  );
}

function Window({
  title,
  index,
  onClose,
  onFocus,
  children,
}: {
  title: string;
  index: number;
  onClose: () => void;
  onFocus: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className="window"
      style={{ zIndex: 10 + index, translate: `${index * 24}px ${index * 24}px` }}
      onMouseDown={onFocus}
    >
      <div className="window-bar">
        <div className="traffic">
          <button className="dot red" aria-label="Close" onClick={onClose} />
          <span className="dot yellow" />
          <span className="dot green" />
        </div>
        <span className="window-title">{title}</span>
      </div>
      <div className="window-body">{children}</div>
    </div>
  );
}

// 본문 중간 이미지 (+ 캡션). 클릭하면 새 탭에서 크게
function Figures({ list }: { list: Figure[] }) {
  return list.map((f) => (
    <figure key={f.src} className="figure" style={f.width ? { width: f.width } : undefined}>
      <a href={f.src} target="_blank" rel="noreferrer" className="diagram shot">
        <img src={f.src} alt={f.alt} loading="lazy" />
      </a>
      {f.caption && <figcaption>{f.caption}</figcaption>}
    </figure>
  ));
}

type Txt = (t: string) => React.ReactNode;
const plain: Txt = (t) => t;

// string[]이면 일반 불릿. ItemGroup이면 numbered(1, 2, 3) / sub(a, b 또는 불릿) 형식대로 표시
// text: 글자 안의 xref를 링크로 바꿔서 보여주는 함수
function ItemList({ content, className, text = plain }: { content: Content; className?: string; text?: Txt }) {
  if (Array.isArray(content)) {
    return <ul className={className}>{content.map((t) => <li key={t}>{text(t)}</li>)}</ul>;
  }
  const Tag = content.numbered ? "ol" : "ul";
  const cls = ["steps", content.sub === "letter" && "lettered"].filter(Boolean).join(" ");
  return (
    <Tag className={cls}>
      {content.items.map((s) =>
        typeof s === "string" ? (
          <li key={s}>{text(s)}</li>
        ) : (
          <li key={s.label}>
            {s.title ? (
              <>
                <strong>{s.label}</strong> → {s.title}
              </>
            ) : content.bold ? (
              <strong>{s.label}</strong>
            ) : (
              s.label
            )}
            {s.points && <ul>{s.points.map((t) => <li key={t}>{text(t)}</li>)}</ul>}
            {s.images && <Figures list={s.images} />}
            {s.outcome && <p className="outcome">→ {s.outcome}</p>}
          </li>
        ),
      )}
    </Tag>
  );
}

// xrefs에 있는 글자를 누르면 그 프로젝트 창이 열리게
function linkify(refs: Record<string, string> | undefined, onOpen: (id: string) => void): Txt {
  const keys = Object.keys(refs ?? {});
  if (!refs || keys.length === 0) return plain;
  const re = new RegExp(`(${keys.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`);
  return (t) =>
    t.split(re).map((part, i) =>
      i % 2 ? (
        <button key={i} type="button" className="xref" onClick={() => onOpen(refs[part])}>
          {part}
        </button>
      ) : (
        part
      ),
    );
}

function ProjectDetail({ p, onOpen }: { p: Project; onOpen: (id: string) => void }) {
  const text = linkify(p.xrefs, onOpen);
  const diagram = p.diagram && (
    <a href={p.diagram} target="_blank" rel="noreferrer" className="diagram">
      <img src={p.diagram} alt={p.diagramAlt ?? `${p.title} diagram`} />
    </a>
  );
  const shots = (list?: Shot[]) =>
    list?.map((s) => (
      <a key={s.src} href={s.src} target="_blank" rel="noreferrer" className="diagram shot">
        <img src={s.src} alt={s.alt} loading="lazy" />
      </a>
    ));
  return (
    <article className="project">
      <h2>{p.heading ?? p.title}</h2>
      <p className="subtitle">
        {p.meta
          ? p.meta.map((m, i) => (
              <span key={i}>
                {i > 0 && " · "}
                {typeof m === "string" ? m : <a href={m.url} target="_blank" rel="noreferrer">{m.label}</a>}
              </span>
            ))
          : p.subtitle}
      </p>
      {p.stack.length > 0 && (
        <ul className="chips">
          {p.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      )}
      {diagram}
      <h3>Problem</h3>
      {shots(p.problemImages)}
      <ItemList content={p.problem} text={text} />
      {p.cause && (
        <>
          <h3>Cause</h3>
          <ItemList content={p.cause} text={text} />
        </>
      )}
      <h3>Solution</h3>
      <ItemList content={p.solution} text={text} />
      <h3>Result</h3>
      {shots(p.resultImages)}
      <ItemList content={p.result} className="results" text={text} />
      {p.improvement && (
        <>
          <h3>Improvement</h3>
          <ItemList content={p.improvement} text={text} />
        </>
      )}
      {p.note && <p className="note">{p.note}</p>}
      {p.links && (
        <p className="links">
          {p.links.map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noreferrer">{l.label} ↗</a>
          ))}
        </p>
      )}
    </article>
  );
}

export default function App() {
  const clock = useClock();
  const [wins, setWins] = useState<Win[]>([]);

  const open = (w: Win) =>
    setWins((prev) => [...prev.filter((x) => winKey(x) !== winKey(w)), w]);
  const close = (w: Win) =>
    setWins((prev) => prev.filter((x) => winKey(x) !== winKey(w)));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setWins((prev) => prev.slice(0, -1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="desktop">
      <header className="menubar">
        <span className="brand">● {profile.name}</span>
        <button onClick={() => open({ kind: "about" })}>About</button>
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={`mailto:${profile.email}`}>Contact</a>
        <span className="clock">{clock}</span>
      </header>

      <div className="home">
      <section className="hello">
        <button
          className="hello-avatar"
          onClick={() => open({ kind: "about" })}
          onMouseMove={lookAtCursor}
          onMouseLeave={lookAhead}
          aria-label="About me"
        >
          <img src={avatarImg} alt="Jay's avatar" />
          <span className="eye eye-l" aria-hidden="true"><i /></span>
          <span className="eye eye-r" aria-hidden="true"><i /></span>
        </button>
        <div className="hello-text">
          <h1>{profile.name}</h1>
          <p className="status">● Open to web design &amp; development roles · {profile.location}</p>
          <p>I design and build what people actually use.</p>
          <button className="hello-more" onClick={() => open({ kind: "about" })}>More about me →</button>
        </div>
      </section>

      <main className="icons">
        {folders.map((f) => (
          <button
            key={f.id}
            className="icon"
            onClick={() =>
              f.projects.length === 1
                ? open({ kind: "project", id: f.projects[0].id })
                : open({ kind: "folder", id: f.id })
            }
          >
            <Glyph icon={f.icon} alt={f.label} board={f.board} />
            <span className="label">{f.label}</span>
          </button>
        ))}
      </main>
      </div>

      <aside className="sticky">
        <p>More projects (Shelfie, Blink-FIT) are moving in soon.</p>
      </aside>

      {wins.map((w, i) => {
        const focus = () => open(w);
        const onClose = () => close(w);
        if (w.kind === "about") {
          return (
            <Window key="about" title="About Me" index={i} onClose={onClose} onFocus={focus}>
              <article className="project">
                <img className="about-photo" src={torontoImg} alt="Jay on the Toronto waterfront, looking up at the sky" />
                <h2>{profile.name}</h2>
                <p className="subtitle">{profile.role} · {profile.location}</p>
                {profile.about.map((t) => <p key={t}>{t}</p>)}
                <h3>Stack</h3>
                {profile.stack.map((g) => (
                  <div className="stack-group" key={g.group}>
                    <span className="stack-label">{g.group}</span>
                    <ul className="chips">{g.items.map((s) => <li key={s}>{s}</li>)}</ul>
                  </div>
                ))}
                <h3>Links</h3>
                <div className="link-row">
                  <a href={profile.github} target="_blank" rel="noreferrer"><GitHubMark />GitHub</a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedInMark />LinkedIn</a>
                  <a href={`mailto:${profile.email}`} title={profile.email}><MailMark />Email</a>
                </div>
              </article>
            </Window>
          );
        }
        if (w.kind === "folder") {
          const f = folders.find((x) => x.id === w.id)!;
          return (
            <Window key={winKey(w)} title={f.label} index={i} onClose={onClose} onFocus={focus}>
              <div className="files">
                {f.projects.map((p) => (
                  <button key={p.id} className="file" onClick={() => open({ kind: "project", id: p.id })}>
                    <Glyph icon={p.icon} alt={p.title} />
                    <span className="label">{p.title}</span>
                    <span className="hint">{p.subtitle}</span>
                  </button>
                ))}
              </div>
            </Window>
          );
        }
        const p = allProjects.find((x) => x.id === w.id)!;
        return (
          <Window key={winKey(w)} title={p.title} index={i} onClose={onClose} onFocus={focus}>
            <ProjectDetail p={p} onOpen={(id) => open({ kind: "project", id })} />
          </Window>
        );
      })}

      <nav className="dock">
        {/* data-label: hover하면 위에 뜨는 유리 라벨 */}
        <a href={profile.linkedin} target="_blank" rel="noreferrer" data-label="LinkedIn" aria-label="LinkedIn">
          <LinkedInMark />
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer" data-label="GitHub" aria-label="GitHub">
          <GitHubMark />
        </a>
        <a href={`mailto:${profile.email}`} data-label="Contact" aria-label="Contact">✉️</a>
      </nav>
    </div>
  );
}

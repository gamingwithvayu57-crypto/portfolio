import { useState, useRef, type MouseEvent } from "react";
import { PROJECTS, ORDER, FILE_MAP, LEG_SEGMENTS } from "../data/projectsData";

interface ProjectModalProps {
  projectKey: string;
  onClose: () => void;
  onNavigate: (key: string) => void;
  onOpenLightbox: (images: [string, string][], index: number) => void;
}

export function ProjectModal({ projectKey, onClose, onNavigate, onOpenLightbox }: ProjectModalProps) {
  const P = PROJECTS[projectKey];
  const idx = ORDER.findIndex(o => o.k === projectKey);
  const total = ORDER.length;
  const prevOrder = ORDER[(idx + total - 1) % total];
  const nextOrder = ORDER[(idx + 1) % total];

  const [activeLeg, setActiveLeg] = useState<string>("femur");
  const [snoozeCount, setSnoozeCount] = useState<number>(0);
  const [alarmMinOffset, setAlarmMinOffset] = useState<number>(0);
  const lensRef = useRef<HTMLDivElement | null>(null);
  const zoomerRef = useRef<HTMLDivElement | null>(null);

  if (!P) return null;

  const fileName = FILE_MAP[projectKey] || "PROJECT.EXE";

  const baseHour = 6;
  const totalMinutes = alarmMinOffset;
  const displayHour = baseHour + Math.floor(totalMinutes / 60);
  const displayMins = (totalMinutes % 60).toString().padStart(2, "0");
  const formattedTime = `0${displayHour}:${displayMins} AM`;

  const getSnoozeState = (count: number) => {
    if (count === 0) {
      return {
        pill: "01 / INITIAL ALARM",
        text: "The alarm rings at 06:00 AM. Intended goal: Rise and prepare for morning commitments. Action available: Snooze vs. Get up."
      };
    }
    if (count === 1) {
      return {
        pill: "02 / SNOOZE 1 · WORKAROUND BEGUN",
        text: "First snooze tapped (+5 min). User returns to rest. Immediate physical discomfort of rising is temporarily mitigated."
      };
    }
    if (count === 2) {
      return {
        pill: "03 / SNOOZE 2 · GOAL CONFLICT",
        text: "Alarm triggers again. Visible gap between intended schedule (06:00) and actual physical action. Coping safety net maintained."
      };
    }
    if (count === 3) {
      return {
        pill: "04 / SNOOZE 3 · TRANSITION BUFFER",
        text: "Third snooze loop (+15 min total). Cognitive friction intensifies between sleep inertia and impending external obligations."
      };
    }
    return {
      pill: `05 / SNOOZE ${count} · CRITICAL THRESHOLD`,
      text: `Repeated cyclic snoozing active (+${totalMinutes} min delayed). The user reaches the limit where external consequences force the cycle to stop!`
    };
  };

  // Gather all images in this project for lightbox
  const allImages: [string, string][] = [];
  if (P.cover) {
    allImages.push([P.cover, P.title]);
  }
  if (P.sections) {
    P.sections.forEach(s => {
      if (s.imgs) {
        s.imgs.forEach(([src, cap]) => {
          allImages.push([src, cap]);
        });
      }
    });
  }
  if (P.special === "podo") {
    allImages.push(["/img/podo-grid.jpg", "Podomeres glyph construction sheet"]);
  }

  const handlePointerMoveLens = (e: MouseEvent<HTMLDivElement>) => {
    const z = zoomerRef.current;
    const lens = lensRef.current;
    if (!z || !lens) return;
    const r = z.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const f = 3;
    lens.style.left = `${x - 90}px`;
    lens.style.top = `${y - 90}px`;
    lens.style.backgroundImage = "url('/img/podo-grid.jpg')";
    lens.style.backgroundSize = `${r.width * f}px ${r.height * f}px`;
    lens.style.backgroundPosition = `${-x * f + 90}px ${-y * f + 90}px`;
  };

  const currentLegData = LEG_SEGMENTS.find(s => s.k === activeLeg) || LEG_SEGMENTS[2];

  return (
    <div
      className="modal"
      role="dialog"
      aria-label={P.title}
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="mwin">
        <div className="tb">
          <span className="t">{fileName}</span>
          <button className="x" onClick={onClose} aria-label="Close">
            X
          </button>
        </div>
        <div className="mbody">
          <div className="lvbar">
            <span>
              LEVEL {idx + 1} / {total}
            </span>
            <span className="hp" aria-hidden="true">
              {ORDER.map((_, i) => (
                <i key={i} className={i <= idx ? "on" : ""} />
              ))}
            </span>
          </div>

          {P.special === "podo" ? (
            /* Podomeres custom layout */
            <>
              <div className="podo-hero">
                <p className="kick">{P.kicker}</p>
                <h1>{P.title}</h1>
                <p>{P.sub}</p>
                <p className="def">
                  <b>po·do·mere</b> (n.) one segment of an arthropod’s leg. Insects have five of them, from hip to claw.
                </p>
              </div>
              <dl className="meta">
                {P.meta.map(([dt, dd]) => (
                  <div key={dt}>
                    <dt>{dt}</dt>
                    <dd>{dd}</dd>
                  </div>
                ))}
              </dl>
              <div className="prose">
                <h3>Inspiration</h3>
                <p>
                  I started by watching insects. I kept detailed notes and sketches of different species, recording the
                  shapes and features of their legs: how long each segment runs, the ratio between one segment and the next,
                  and the angle at which each joint bends.
                </p>
                <p>
                  Those measurements became the rules of the alphabet. Strokes are built as short jointed segments instead
                  of smooth curves, so every letter looks like it could take a step.
                </p>
              </div>

              {/* Insect leg anatomical interactive diagram */}
              <div className="leg">
                <h3>How a leg reads as a letter · tap a segment</h3>
                <div className="leg-wrap">
                  <svg viewBox="0 0 440 230" role="img" aria-label="Diagram of an insect leg divided into five segments">
                    <path
                      d="M10 40 q30 -30 70 -10 q20 12 10 36 q-20 30 -60 20 q-30 -8 -20 -46z"
                      fill="#E6E9EC"
                      stroke="#BCC3CA"
                    />
                    <text x="22" y="22" fontFamily="IBM Plex Mono" fontSize="10" fill="#9AA2AB">
                      thorax
                    </text>
                    <g
                      className={`seg ${activeLeg === "coxa" ? "on" : ""}`}
                      onClick={() => setActiveLeg("coxa")}
                      onMouseEnter={() => setActiveLeg("coxa")}
                      style={{ cursor: "pointer" }}
                    >
                      <line x1="70" y1="58" x2="96" y2="86" />
                      <circle cx="96" cy="86" r="5" />
                      <text x="58" y="104">
                        coxa
                      </text>
                    </g>
                    <g
                      className={`seg ${activeLeg === "trochanter" ? "on" : ""}`}
                      onClick={() => setActiveLeg("trochanter")}
                      onMouseEnter={() => setActiveLeg("trochanter")}
                      style={{ cursor: "pointer" }}
                    >
                      <line x1="96" y1="86" x2="114" y2="96" />
                      <circle cx="114" cy="96" r="5" />
                      <text x="96" y="122">
                        trochanter
                      </text>
                    </g>
                    <g
                      className={`seg ${activeLeg === "femur" ? "on" : ""}`}
                      onClick={() => setActiveLeg("femur")}
                      onMouseEnter={() => setActiveLeg("femur")}
                      style={{ cursor: "pointer" }}
                    >
                      <line x1="114" y1="96" x2="236" y2="34" />
                      <circle cx="236" cy="34" r="6" />
                      <text x="150" y="52">
                        femur
                      </text>
                    </g>
                    <g
                      className={`seg ${activeLeg === "tibia" ? "on" : ""}`}
                      onClick={() => setActiveLeg("tibia")}
                      onMouseEnter={() => setActiveLeg("tibia")}
                      style={{ cursor: "pointer" }}
                    >
                      <line x1="236" y1="34" x2="330" y2="168" />
                      <circle cx="330" cy="168" r="5" />
                      <text x="292" y="92">
                        tibia
                      </text>
                    </g>
                    <g
                      className={`seg ${activeLeg === "tarsus" ? "on" : ""}`}
                      onClick={() => setActiveLeg("tarsus")}
                      onMouseEnter={() => setActiveLeg("tarsus")}
                      style={{ cursor: "pointer" }}
                    >
                      <polyline points="330,168 356,180 380,186 400,186 414,180" />
                      <path
                        d="M414 180 q10 -2 12 8"
                        stroke="#16181D"
                        strokeWidth="3"
                        fill="none"
                        strokeLinecap="round"
                      />
                      <text x="356" y="210">
                        tarsus + claw
                      </text>
                    </g>
                    <g fontFamily="IBM Plex Mono" fontSize="9" fill="#9AA2AB">
                      <text x="214" y="22">
                        knee
                      </text>
                      <path d="M244 44 a14 14 0 0 1 -2 16" stroke="#9AA2AB" fill="none" />
                      <text x="250" y="60">
                        angle
                      </text>
                    </g>
                  </svg>
                  <div className="legcard" id="legcard">
                    <p className="n">{currentLegData.n}</p>
                    <p className="l">{currentLegData.l}</p>
                    <p>{currentLegData.t}</p>
                  </div>
                </div>
                <div className="legtabs" id="legtabs">
                  {LEG_SEGMENTS.map(s => (
                    <button
                      key={s.k}
                      className={activeLeg === s.k ? "on" : ""}
                      onClick={() => setActiveLeg(s.k)}
                    >
                      {s.n}
                    </button>
                  ))}
                </div>
              </div>

              {/* Steps */}
              <div className="sec" style={{ paddingTop: "22px" }}>
                <h3>Process</h3>
                <ol className="steps">
                  <li>
                    <b>Observe</b>Notes and sketches of insect legs across species.
                  </li>
                  <li>
                    <b>Measure</b>Segment proportions, ratios and the bend at each joint.
                  </li>
                  <li>
                    <b>Construct</b>Each glyph drawn on a square grid with diagonal guides for the joint angles.
                  </li>
                  <li>
                    <b>Set</b>Digitised in Illustrator, composed into the poster in InDesign and Photoshop.
                  </li>
                </ol>
              </div>

              {/* Specimen Zoomer */}
              <div className="sec">
                <h3>Specimen · numerals, punctuation, lowercase, capitals · hover to look closer</h3>
                <div
                  className="zoomer"
                  ref={zoomerRef}
                  onPointerMove={handlePointerMoveLens}
                  onClick={() => onOpenLightbox([["/img/podo-grid.jpg", "Podomeres glyph construction sheet"]], 0)}
                >
                  <img
                    src="/img/podo-grid.jpg"
                    alt="Podomeres glyph construction sheet: every numeral, punctuation mark, lowercase and capital letter drawn on a grid, beside its finished form"
                  />
                  <div className="lens" ref={lensRef} />
                </div>
                <p style={{ fontFamily: "var(--mono)", fontSize: "11px", color: "var(--ink-2)", margin: "8px 0 0" }}>
                  Left of each pair: the glyph on its construction grid. Right: the finished form, with alternates in grey.
                </p>
              </div>

              <div className="sec" style={{ paddingTop: 0 }}>
                <h3>The poster</h3>
                <p style={{ margin: 0, maxWidth: "62ch" }}>
                  The display poster lays out the Podomeres letterforms at large size, alongside notes on the design
                  process and the insect studies behind them.
                </p>
              </div>
            </>
          ) : (
            /* Standard project body */
            <>
              <header className="ph">
                <img className="cover" src={P.cover} alt={P.title} />
                <div>
                  <p className="kick">{P.kicker.toUpperCase()}</p>
                  <h1>{P.title}</h1>
                  <p className="sub">{P.sub}</p>
                </div>
              </header>
              <dl className="meta">
                {P.meta.map(([dt, dd]) => (
                  <div key={dt}>
                    <dt>{dt.toUpperCase()}</dt>
                    <dd>
                      {dd.startsWith("http") ? (
                        <a
                          href={dd}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            color: "var(--blue)",
                            textDecoration: "underline",
                            wordBreak: "break-all"
                          }}
                        >
                          {dd} ↗
                        </a>
                      ) : (
                        dd
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              {P.sections &&
                P.sections.map((s, sIdx) => (
                  <section key={sIdx} className="cs">
                    <div className="cs-text">
                      <h3>{s.h}</h3>
                      <div dangerouslySetInnerHTML={{ __html: s.html }} />
                    </div>

                    {projectKey === "behaviour-decode" && sIdx === 3 && (
                      <div className="snooze-interactive-wrap">
                        <span className="demo-badge">Interactive UX Simulation</span>
                        <div className="snooze-clock-frame">
                          <div className="snooze-clock-time">{formattedTime}</div>
                          <div className="snooze-clock-status">
                            {snoozeCount === 0 ? "● ALARM RINGING (06:00)" : `● SNOOZED × ${snoozeCount} (+${totalMinutes} MIN DELAY)`}
                          </div>
                        </div>
                        <button
                          type="button"
                          className="snooze-btn-arcade"
                          onClick={() => {
                            setSnoozeCount(c => c + 1);
                            setAlarmMinOffset(m => m + 5);
                          }}
                        >
                          TAP SNOOZE (+5 MIN)
                        </button>
                        <div className="snooze-state-card">
                          <span className="state-pill">{getSnoozeState(snoozeCount).pill}</span>
                          <p>{getSnoozeState(snoozeCount).text}</p>
                        </div>
                        <div className="snooze-ctrl-row">
                          <button
                            type="button"
                            onClick={() => {
                              setSnoozeCount(0);
                              setAlarmMinOffset(0);
                            }}
                          >
                            ↺ Reset 06:00 AM
                          </button>
                          <a
                            href="https://behaviour-decode.vercel.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Open Live Study ↗
                          </a>
                        </div>
                      </div>
                    )}

                    {s.swatches && (
                      <div className="pal">
                        {s.swatches.map(([c, n, d]) => (
                          <div key={c} className="sw">
                            <i style={{ background: c }} />
                            <b>{n}</b>
                            <code>{c}</code>
                            <span>{d}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {s.groups &&
                      s.groups.map(([t, sw, d], gIdx) => (
                        <div key={gIdx} className="pgroup">
                          <p className="pg-t">
                            <b>{t}</b>
                            <span>{d}</span>
                          </p>
                          <div className="pchips">
                            {sw.map(([c, n]) => (
                              <span key={c}>
                                <i style={{ background: c }} />
                                {n}
                                <code>{c}</code>
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}

                    {s.type && (
                      <div className="tspec">
                        <div className="tcard brand">
                          <small>Brand typeface</small>
                          <p
                            className="big"
                            style={{
                              fontFamily: "'Barlow Semi Condensed','Arial Narrow',sans-serif",
                              fontWeight: 600
                            }}
                          >
                            Conduit ITC
                          </p>
                          <span>Logo and brand moments. Modern, legible, cool but warm.</span>
                        </div>
                        <div className="tcard">
                          <small>Primary · Poppins</small>
                          <p
                            style={{
                              fontFamily: "Poppins,sans-serif",
                              fontWeight: 700,
                              fontSize: "26px",
                              margin: 0,
                              lineHeight: 1.1
                            }}
                          >
                            Living Room
                          </p>
                          <p
                            style={{
                              fontFamily: "Poppins,sans-serif",
                              fontWeight: 500,
                              fontSize: "17px",
                              margin: "2px 0 0"
                            }}
                          >
                            Sofas, rugs &amp; lighting
                          </p>
                          <p
                            style={{
                              fontFamily: "Poppins,sans-serif",
                              fontWeight: 300,
                              fontSize: "14px",
                              margin: "2px 0 0"
                            }}
                          >
                            Level 1 · Turn left after the atrium
                          </p>
                          <span>Light, Medium and Bold give signs a clear order: zone, category, direction.</span>
                        </div>
                        <div className="tcard">
                          <small>Secondary · Museo Slab &amp; Roboto</small>
                          <p style={{ fontFamily: "Roboto,sans-serif", fontSize: "15px", margin: 0 }}>
                            Roboto for long information: product details, policies, offers.
                          </p>
                          <span>Museo Slab adds a crafted, furniture-like warmth to accent lines.</span>
                        </div>
                      </div>
                    )}

                    {s.vids && (
                      <div className="vgal">
                        {s.vids.map(([src, poster, cap, w], vIdx) => (
                          <figure key={vIdx} className={w || ""}>
                            <video
                              src={src}
                              poster={poster}
                              muted
                              loop
                              playsInline
                              autoPlay
                              controls
                              aria-label={cap}
                            />
                            <figcaption>{cap}</figcaption>
                          </figure>
                        ))}
                      </div>
                    )}

                    {s.imgs && (
                      <div className="gal">
                        {s.imgs.map(([src, cap, w], iIdx) => (
                          <figure key={iIdx} className={w || ""}>
                            <button
                              onClick={() => {
                                const foundIdx = allImages.findIndex(x => x[0] === src);
                                onOpenLightbox(allImages, foundIdx >= 0 ? foundIdx : 0);
                              }}
                              aria-label={`Enlarge: ${cap}`}
                            >
                              <img src={src} alt={cap} loading="lazy" />
                            </button>
                            <figcaption>{cap}</figcaption>
                          </figure>
                        ))}
                      </div>
                    )}
                  </section>
                ))}
            </>
          )}

          {/* Level bottom next/prev */}
          <div className="mnext">
            <button className="pbtn" onClick={() => onNavigate(prevOrder.k)} aria-label={`Previous Level: ${prevOrder.n}`}>
              ◄ {prevOrder.n}
            </button>
            <button className="pbtn pbtn-close" onClick={onClose} aria-label="Close window">
              ✕ CLOSE
            </button>
            <button className="pbtn" onClick={() => onNavigate(nextOrder.k)} aria-label={`Next Level: ${nextOrder.n}`}>
              {nextOrder.n} ►
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

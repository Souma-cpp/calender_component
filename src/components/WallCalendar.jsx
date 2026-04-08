import { useState, useEffect, useCallback, useRef } from "react";
import "./WallCalendar.css";

const MO = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DH = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

const IMG = [
  "https://picsum.photos/seed/winterjan/800/450",
  "https://picsum.photos/seed/mountainfeb/800/450",
  "https://picsum.photos/seed/springmar/800/450",
  "https://picsum.photos/seed/blossomapril/800/450",
  "https://picsum.photos/seed/greenmay/800/450",
  "https://picsum.photos/seed/oceanjune/800/450",
  "https://picsum.photos/seed/summerjuly/800/450",
  "https://picsum.photos/seed/goldenaug/800/450",
  "https://picsum.photos/seed/autumnsep/800/450",
  "https://picsum.photos/seed/fallexoct/800/450",
  "https://picsum.photos/seed/mistynov/800/450",
  "https://picsum.photos/seed/frostdec/800/450",
];

const GRAD = [
  "linear-gradient(135deg, #1a3a5c, #4a8ab5)",
  "linear-gradient(135deg, #2d1b4e, #7b4fa2)",
  "linear-gradient(135deg, #2d5a27, #85c97f)",
  "linear-gradient(135deg, #5a4a1f, #d4b96a)",
  "linear-gradient(135deg, #1a472a, #3ca55c)",
  "linear-gradient(135deg, #1a3d5c, #2ba0d4)",
  "linear-gradient(135deg, #4a3520, #c48c4a)",
  "linear-gradient(135deg, #5c3a1a, #d4893c)",
  "linear-gradient(135deg, #5c2a0a, #c45a2a)",
  "linear-gradient(135deg, #3a2010, #8a5a30)",
  "linear-gradient(135deg, #2a3040, #5a6a80)",
  "linear-gradient(135deg, #2a3a4a, #7a9ab0)",
];

const HOL = {
  "1-1": "New Year", "1-26": "Republic Day", "3-8": "Holi", "3-29": "Good Friday",
  "5-1": "May Day", "8-15": "Independence Day", "10-2": "Gandhi Jayanti",
  "10-12": "Dussehra", "11-1": "Diwali", "12-25": "Christmas",
};

const dimFn = (y, m) => new Date(y, m + 1, 0).getDate();
const fdayFn = (y, m) => { const d = new Date(y, m, 1).getDay(); return d === 0 ? 6 : d - 1; };
const toN = (d) => d ? d.y * 10000 + d.m * 100 + d.d : 0;
const same = (a, b) => a && b && a.y === b.y && a.m === b.m && a.d === b.d;
const inRange = (o, s, e) => {
  if (!s || !e || !o) return false;
  const v = toN(o), a = toN(s), b = toN(e);
  const [lo, hi] = a < b ? [a, b] : [b, a];
  return v > lo && v < hi;
};

function rangeText(s, e) {
  if (!s) return "";
  const sf = `${s.d} ${MO[s.m].slice(0, 3)}`;
  if (!e) return sf;
  const ef = `${e.d} ${MO[e.m].slice(0, 3)}`;
  const [a, b] = toN(s) <= toN(e) ? [sf, ef] : [ef, sf];
  return `${a} → ${b}`;
}

const NK = "wc_n";
const ldN = () => { try { return JSON.parse(localStorage.getItem(NK)) || {}; } catch { return {}; } };
const svN = (n) => { try { localStorage.setItem(NK, JSON.stringify(n)); } catch { } };

function boom() {
  const c = document.createElement("div");
  c.className = "conf-wrap"; document.body.appendChild(c);
  const cols = ["#fb923c", "#f59e0b", "#ef4444", "#22c55e", "#a855f7", "#f97316"];
  for (let i = 0; i < 30; i++) {
    const p = document.createElement("div");
    p.className = "conf-p";
    Object.assign(p.style, {
      left: `${Math.random() * 100}%`, top: `${15 + Math.random() * 20}%`,
      width: `${3 + Math.random() * 5}px`, height: `${3 + Math.random() * 5}px`,
      background: cols[~~(Math.random() * cols.length)],
      borderRadius: Math.random() > 0.5 ? "50%" : "1px",
      animationDelay: `${Math.random() * 0.3}s`,
      animationDuration: `${0.6 + Math.random() * 0.6}s`,
    });
    c.appendChild(p);
  }
  setTimeout(() => c.remove(), 1800);
}

function CalendarContent({
  year, month, imgLoaded, onImgLoad,
  notes, start, end, hov, pick, now,
  onClickDay, onHoverDay, onLeaveDay,
  noteText, onNoteTxtChange, onNoteBlur, saved,
  onPrev, onNext, rangePill, clearRange, turning,
  isOverlay = false,
}) {
  const days = dimFn(year, month);
  const fd = fdayFn(year, month);
  const rows = Math.ceil((days + fd) / 7);
  const cells = rows * 7;
  const prevDim = dimFn(year, month === 0 ? 11 : month - 1);
  const pe = pick && hov ? { y: year, m: month, d: hov } : end;

  return (
    <div className="cal-card">
      <div className="hero">
        <div
          className={`hero__grad ${imgLoaded ? "hero__grad--hide" : ""}`}
          style={{ background: GRAD[month] }}
        />
        <img
          className={`hero__img ${imgLoaded ? "hero__img--ok" : ""}`}
          src={IMG[month]}
          alt={MO[month]}
          onLoad={onImgLoad}
        />
        <div className="hero__scrim" />
        <div className="hero__accent">
          <div className="hero__tri2" />
          <div className="hero__tri1" />
        </div>
        <div className="hero__label">
          <div className="hero__year">{year}</div>
          <div className="hero__month">{MO[month]}</div>
        </div>
      </div>

      <div className="nav-bar">
        <button className="nav-btn" onClick={onPrev} disabled={turning || isOverlay}>
          <svg viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" /></svg>
          Prev
        </button>
        <div className="nav-center">
          <div className="nav-month">{MO[month]}</div>
          <div className="nav-year">{year}</div>
        </div>
        <button className="nav-btn" onClick={onNext} disabled={turning || isOverlay}>
          Next
          <svg viewBox="0 0 24 24"><path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z" /></svg>
        </button>
      </div>

      <div className="bottom">
        <div className="notes-col">
          <div className="notes-col__title">Notes</div>
          <div className="notes-col__ctx">
            {start
              ? `${start.d} ${MO[start.m].slice(0, 3)} ${start.y}`
              : `${MO[month].slice(0, 3)} ${year}`}
          </div>
          {!isOverlay ? (
            <>
              <textarea
                className="notes-col__area"
                value={noteText}
                onChange={onNoteTxtChange}
                onBlur={onNoteBlur}
                placeholder=""
                rows={5}
              />
              <div className={`notes-col__saved ${saved ? "notes-col__saved--on" : ""}`}>
                ✓ Saved
              </div>
            </>
          ) : (
            <textarea className="notes-col__area" value={noteText} readOnly rows={5} />
          )}
        </div>

        <div className="grid-col">
          {rangePill}

          <div className="day-hdrs">
            {DH.map(d => (
              <div key={d} className={`day-h ${d === "SAT" || d === "SUN" ? "day-h--r" : ""}`}>{d}</div>
            ))}
          </div>

          <div className="date-grid">
            {Array.from({ length: cells }).map((_, i) => {
              const dn = i - fd + 1;
              const isThis = dn >= 1 && dn <= days;

              if (dn < 1) {
                const col = i % 7;
                return (
                  <div key={i} className="dc">
                    <div className={`dn dn--faded ${col >= 5 ? "dn--r" : ""}`}>{prevDim + dn}</div>
                  </div>
                );
              }
              if (!isThis) {
                const col = i % 7;
                return (
                  <div key={i} className="dc">
                    <div className={`dn dn--faded ${col >= 5 ? "dn--r" : ""}`}>{dn - days}</div>
                  </div>
                );
              }

              const obj = { y: year, m: month, d: dn };
              const td = now && dn === now.getDate() && month === now.getMonth() && year === now.getFullYear();
              const sN = toN(start), eN = toN(pe), oN = toN(obj);
              const [lo, hi] = sN <= eN ? [sN, eN] : [eN, sN];
              const isS = start && pe && oN === lo;
              const isE = start && pe && oN === hi;
              const only = same(obj, start) && !pe;
              const sel = isS || isE || only;
              const inR = inRange(obj, start, pe);
              const col = i % 7;
              const wk = col >= 5;
              const hol = HOL[`${month + 1}-${dn}`];
              const hasNote = !!notes[`${year}-${month}-${dn}`];

              const cc = [
                "dc",
                (inR || sel) && start && pe ? "dc--in" : "",
                isS && pe ? "dc--rs" : "",
                isE && pe ? "dc--re" : "",
              ].filter(Boolean).join(" ");

              const nc = [
                "dn",
                sel ? "dn--sel" : "",
                td && !sel ? "dn--today" : "",
                wk && !sel && !td ? "dn--r" : "",
              ].filter(Boolean).join(" ");

              return (
                <div
                  key={i}
                  className={cc}
                  onClick={isOverlay ? undefined : () => onClickDay(dn)}
                  onMouseEnter={isOverlay ? undefined : () => onHoverDay(dn)}
                  onMouseLeave={isOverlay ? undefined : onLeaveDay}
                  title={hol || undefined}
                >
                  <div className={nc}>
                    {dn}
                    {hol && <span className="dot dot--h" />}
                    {hasNote && !hol && <span className="dot dot--n" />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WallCalendar() {
  const now = new Date();
  const [vY, setVY] = useState(now.getFullYear());
  const [vM, setVM] = useState(now.getMonth());
  const [start, setStart] = useState(null);
  const [end, setEnd] = useState(null);
  const [hov, setHov] = useState(null);
  const [pick, setPick] = useState(false);
  const [notes, setNotes] = useState(ldN);
  const [txt, setTxt] = useState("");
  const [imgOk, setImgOk] = useState(false);
  const [saved, setSaved] = useState(false);
  const [turning, setTurning] = useState(false);

  // Page-flip state: stores the OLD month that's peeling away
  const [flipFrom, setFlipFrom] = useState(null); // { m, y, dir }
  const [flipImgOk, setFlipImgOk] = useState(false);

  const st = useRef(null);

  const nk = start ? `${start.y}-${start.m}-${start.d}` : `${vY}-${vM}`;

  useEffect(() => { setTxt(notes[nk] || ""); }, [nk]); // eslint-disable-line
  useEffect(() => { setImgOk(false); }, [vM, vY]);
  useEffect(() => {
    const h = (e) => {
      if (e.target.closest("textarea") || turning) return;
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [turning]); // eslint-disable-line

  const go = useCallback((dir) => {
    if (turning) return;
    setTurning(true);

    // Save current month for the flip overlay (old page)
    setFlipFrom({ m: vM, y: vY, dir: dir > 0 ? "next" : "prev" });
    setFlipImgOk(imgOk); // preserve current image loaded state for overlay

    // Calculate new month and year outside updater to avoid React StrictMode double-fire
    let nextM = vM + dir;
    let nextY = vY;
    if (nextM < 0) {
      nextM = 11;
      nextY -= 1;
    } else if (nextM > 11) {
      nextM = 0;
      nextY += 1;
    }

    setVM(nextM);
    setVY(nextY);

    // Clear flip overlay after animation completes
    setTimeout(() => {
      setFlipFrom(null);
      setTurning(false);
    }, 850);
  }, [turning, vM, vY, imgOk]);

  const click = useCallback((day) => {
    const d = { y: vY, m: vM, d: day };
    if (!pick || !start) {
      setStart(d); setEnd(null); setPick(true);
    } else {
      if (same(d, start)) { setStart(null); setPick(false); return; }
      setEnd(d); setPick(false); boom();
    }
  }, [vY, vM, pick, start]);

  const save = useCallback(() => {
    const u = { ...notes };
    if (txt.trim()) u[nk] = txt; else delete u[nk];
    setNotes(u); svN(u); setSaved(true);
    if (st.current) clearTimeout(st.current);
    st.current = setTimeout(() => setSaved(false), 2000);
  }, [notes, nk, txt]);

  const clr = useCallback(() => {
    setStart(null); setEnd(null); setPick(false); setHov(null);
  }, []);

  const pe = pick && hov ? { y: vY, m: vM, d: hov } : end;

  const rangePill = (start || pick) ? (
    <div className="range-pill">
      <span>{pick && !pe ? "Pick end…" : rangeText(start, pe)}</span>
      <button className="range-pill__x" onClick={clr}>✕</button>
    </div>
  ) : null;

  return (
    <div className="wall-cal">
      <div className="flip-wrap">
        <CalendarContent
          year={vY} month={vM}
          imgLoaded={imgOk}
          onImgLoad={() => setImgOk(true)}
          notes={notes}
          start={start} end={end} hov={hov} pick={pick} now={now}
          onClickDay={click}
          onHoverDay={(d) => pick && setHov(d)}
          onLeaveDay={() => setHov(null)}
          noteText={txt}
          onNoteTxtChange={(e) => setTxt(e.target.value)}
          onNoteBlur={save}
          saved={saved}
          onPrev={() => go(-1)}
          onNext={() => go(1)}
          rangePill={rangePill}
          clearRange={clr}
          turning={turning}
        />

        {flipFrom && (
          <>
            <div className={`flip-shadow flip-shadow--${flipFrom.dir}`} />

            <div className={`flip-page flip-page--${flipFrom.dir}`}>
              <CalendarContent
                year={flipFrom.y} month={flipFrom.m}
                imgLoaded={flipImgOk}
                onImgLoad={() => { }}
                notes={notes}
                start={start} end={end} hov={null} pick={false} now={now}
                onClickDay={() => { }}
                onHoverDay={() => { }}
                onLeaveDay={() => { }}
                noteText={txt}
                onNoteTxtChange={() => { }}
                onNoteBlur={() => { }}
                saved={false}
                onPrev={() => { }}
                onNext={() => { }}
                rangePill={null}
                clearRange={() => { }}
                turning={true}
                isOverlay={true}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

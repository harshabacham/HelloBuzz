import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { GOOGLE_PLAY_URL } from './ui/StoreBadges';

// Hand-lettered marker paths, baseline y = 0, x-height 112, ascender 196.
export const GLYPHS = {
  h: {
    d: 'M12 -196 L5 0 M10 -66 C20 -104 44 -114 64 -114 C88 -114 98 -94 96 -58 L93 0',
    w: 104,
    asc: true,
  },
  e: {
    d: 'M12 -58 L96 -68 C96 -104 74 -116 52 -116 C26 -116 8 -92 8 -58 C8 -24 28 0 56 0 C78 0 92 -12 100 -28',
    w: 108,
    asc: false,
  },
  l: {
    d: 'M20 -196 L14 -14 C14 -2 22 2 34 -2',
    w: 48,
    asc: true,
  },
  o: {
    d: 'M56 -112 C26 -114 8 -90 8 -56 C8 -22 26 2 54 0 C84 -2 100 -24 100 -58 C100 -90 80 -114 52 -112',
    w: 108,
    asc: false,
  },
  b: {
    d: 'M14 -196 L8 0 M12 -58 C14 -96 34 -112 56 -112 C84 -112 102 -90 102 -56 C102 -22 84 0 56 0 C32 0 14 -16 12 -58',
    w: 110,
    asc: true,
  },
  u: {
    d: 'M12 -112 L8 -40 C8 -10 24 2 50 0 C74 -2 90 -18 94 -48 M96 -112 L92 0',
    w: 108,
    asc: false,
  },
  z: {
    d: 'M10 -110 L96 -112 L10 -2 L98 0',
    w: 108,
    asc: false,
  },
  k: { d: 'M12 -196 L4 0 M90 -112 L12 -46 M40 -72 L96 0', w: 100, asc: true },
  d: {
    d: 'M96 -60 C96 -98 76 -112 54 -112 C26 -112 8 -90 8 -56 C8 -22 26 0 54 0 C78 0 94 -16 96 -60 M100 -196 L94 0',
    w: 108,
    asc: true,
  },
  a: {
    d: 'M96 -60 C96 -98 76 -112 54 -112 C26 -112 8 -90 8 -56 C8 -22 26 0 54 0 C78 0 94 -16 96 -60 M100 -112 L94 0',
    w: 108,
    asc: false,
  },
  r: { d: 'M10 -112 L5 0 M10 -62 C18 -98 40 -114 72 -106', w: 78, asc: false },
  s: { d: 'M90 -98 C72 -120 26 -122 24 -86 C22 -56 88 -62 86 -28 C84 2 32 6 8 -16', w: 98, asc: false },
  w: { d: 'M6 -112 L26 0 L54 -82 L82 0 L102 -112', w: 108, asc: false },
};

export const HAND = [
  { r: -10, dy: 8, adv: -8 },
  { r: 7, dy: -10, adv: -12 },
  { r: -6, dy: 12, adv: -6 },
  { r: 9, dy: -6, adv: -14 },
  { r: -8, dy: 10, adv: -8 },
  { r: 12, dy: -12, adv: -10 },
  { r: -7, dy: 6, adv: -8 },
  { r: 8, dy: -8, adv: -14 },
  { r: -11, dy: 11, adv: -6 },
  { r: 6, dy: -6, adv: -10 },
  { r: -9, dy: 8, adv: -8 },
];

export const SX = 1.5;
export const STROKE = 30;
export const KNOCKOUT = 16;

export function layoutLines(lines) {
  const letters = [];
  let base = 0;
  let n = 0;
  let minX = Infinity;
  let maxX = -Infinity;
  let top = Infinity;

  lines.forEach((line, li) => {
    const asc = [...line.text].some((c) => GLYPHS[c] && GLYPHS[c].asc);
    if (li > 0) base += asc ? 208 : 128;
    let x = line.indent;
    for (const ch of line.text) {
      const g = GLYPHS[ch];
      if (!g) continue;
      const h = HAND[n % HAND.length];
      const w = g.w * SX;
      const y = base + h.dy;
      const isAccent = line.accentChars && line.accentChars.includes(ch);
      letters.push({
        ch,
        strokes: g.d.split(/(?=M)/).map((t) => t.trim()),
        x,
        y,
        w,
        r: h.r,
        cx: x + w / 2,
        cy: y - 60,
        i: n,
        color: isAccent ? line.accentColor || '#E3FF42' : line.color || null,
      });
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x + w);
      top = Math.min(top, y - (g.asc ? 196 : 116));
      x += w + h.adv;
      n++;
    }
  });

  const pad = 22;
  const vx = minX - pad;
  const vy = top - pad;
  return {
    letters,
    vb: {
      x: vx,
      y: vy,
      w: maxX - minX + pad * 2,
      h: base + 24 - top + pad * 2,
    },
  };
}

export const WIDE = [
  { text: 'elloh', indent: 0, color: '#FFFFFF', accentChars: 'h', accentColor: '#E3FF42' },
];

export const NARROW = [
  { text: 'elloh', indent: 0, color: '#FFFFFF', accentChars: 'h', accentColor: '#E3FF42' },
];

export function springStep(s, target, k, c, dt) {
  const a = k * (target - s.p) - c * s.v;
  s.v += a * dt;
  s.p += s.v * dt;
}

const SPRING_K = 70;
const SPRING_C = 2 * Math.sqrt(SPRING_K) * 0.62;

const DEFAULT_COLUMNS = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Community', href: '/community' },
      { label: 'People', href: '/people' },
      { label: 'How It Works', href: '/how-it-works' },
    ],
  },
  {
    title: 'Trust & App',
    links: [
      { label: 'Safety', href: '/safety' },
      { label: 'Get on Google Play', href: GOOGLE_PLAY_URL },
      { label: 'Circle Formats', href: '/community' },
      { label: 'Neighborhood Hosts', href: '/people' },
    ],
  },
  {
    title: 'Showcase',
    links: [
      { label: 'com.hellobuzz.in', href: GOOGLE_PLAY_URL },
      { label: 'Check-In Flow', href: '/how-it-works' },
      { label: 'Member Stories', href: '/people' },
    ],
  },
];

const INK = '#FFFFFF';
const BG = '#111110';

const CSS =
  ".mwf-root{position:relative;isolation:isolate;overflow:hidden;box-sizing:border-box;width:100%;display:flex;flex-direction:column;padding:clamp(24px,3.5vw,48px);font-family:var(--font-sans,'Plus Jakarta Sans',ui-sans-serif,system-ui,sans-serif);font-size:11px;line-height:1.45;letter-spacing:.09em;text-transform:uppercase;-webkit-font-smoothing:antialiased;touch-action:pan-y;border-top:1px solid rgba(255,255,255,.1)}" +
  ".mwf-root *,.mwf-root *::before,.mwf-root *::after{box-sizing:border-box}" +
  ".mwf-root a{color:inherit;text-decoration:none}" +
  ".mwf-root button{font:inherit;letter-spacing:inherit;text-transform:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer}" +
  ".mwf-root ul{list-style:none;margin:0;padding:0}" +
  ".mwf-root p{margin:0}" +
  ".mwf-stage{position:relative;flex:1 1 auto;min-height:240px;display:block}" +
  ".mwf-svg{position:absolute;left:0;top:0;width:100%;height:100%;max-width:none;display:block;overflow:visible;cursor:default}" +
  ".mwf-in,.mwf-in>g{transform-box:fill-box;transform-origin:center}" +
  ".mwf-in{opacity:0;transform:translateY(34px);transition:opacity .35s ease,transform 1.2s cubic-bezier(.2,.7,.1,1);transition-delay:calc(var(--i) * 95ms + 80ms)}" +
  ".mwf-on .mwf-in{opacity:1;transform:none}" +
  ".mwf-dr{stroke-dasharray:1 2;stroke-dashoffset:1.05;transition:stroke-dashoffset .8s cubic-bezier(.6,0,.3,1);transition-delay:calc(var(--i) * 95ms + var(--j) * 170ms + 120ms)}" +
  ".mwf-on .mwf-dr{stroke-dashoffset:0}" +
  ".mwf-l{cursor:grab;touch-action:none}" +
  ".mwf-root[data-drag],.mwf-root[data-drag] .mwf-l{cursor:grabbing}" +
  ".mwf-cols{position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:28px 24px;padding-top:clamp(20px,2.6vw,36px)}" +
  ".mwf-rise{opacity:0;transform:translateY(14px);transition:opacity .9s cubic-bezier(.2,.7,.1,1),transform .9s cubic-bezier(.2,.7,.1,1);transition-delay:calc(850ms + var(--i) * 90ms)}" +
  ".mwf-on .mwf-rise{opacity:1;transform:none}" +
  ".mwf-h{color:rgba(255,255,255,.46);margin-bottom:10px;font-weight:700}" +
  ".mwf-ul li+li{margin-top:5px}" +
  ".mwf-link{position:relative;display:inline-block;padding:2px 0;color:rgba(255,255,255,.88);transition:transform .45s cubic-bezier(.2,.7,.1,1),color .3s ease}" +
  ".mwf-link::after{content:'';position:absolute;left:0;right:0;bottom:0;height:1px;background:#E3FF42;transform:scaleX(0);transform-origin:right center;transition:transform .5s cubic-bezier(.2,.7,.1,1)}" +
  ".mwf-link:hover,.mwf-link:focus-visible{transform:translateX(4px);color:#E3FF42}" +
  ".mwf-link:hover::after,.mwf-link:focus-visible::after{transform:scaleX(1);transform-origin:left center}" +
  ".mwf-root a:focus-visible,.mwf-root button:focus-visible{outline:2px solid #E3FF42;outline-offset:4px;border-radius:2px}" +
  ".mwf-mail{position:relative;display:inline-grid;text-align:left}" +
  ".mwf-mail>span{grid-area:1/1;transition:opacity .35s ease,transform .45s cubic-bezier(.2,.7,.1,1)}" +
  ".mwf-mail .mwf-done{opacity:0;transform:translateY(6px);color:#E3FF42}" +
  ".mwf-mail.is-copied .mwf-addr{opacity:0;transform:translateY(-6px)}" +
  ".mwf-mail.is-copied .mwf-done{opacity:1;transform:none}" +
  ".mwf-mail .mwf-addr{text-transform:none;letter-spacing:.02em;font-size:12px}" +
  ".mwf-time{margin-top:12px;color:rgba(255,255,255,.7);font-variant-numeric:tabular-nums}" +
  ".mwf-avail{margin-top:4px;color:rgba(255,255,255,.6)}" +
  ".mwf-strip{position:relative;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px 22px;margin-top:clamp(22px,3vw,40px);padding-top:16px;border-top:1px solid rgba(255,255,255,.14);color:rgba(255,255,255,.55)}" +
  ".mwf-top{display:inline-flex;align-items:center;gap:8px;color:#E3FF42;font-weight:700}" +
  ".mwf-top svg{width:12px;height:12px;transition:transform .5s cubic-bezier(.2,.7,.1,1)}" +
  ".mwf-top:hover svg,.mwf-top:focus-visible svg{transform:translateY(-3px)}" +
  "@media (max-width:820px){.mwf-cols{grid-template-columns:repeat(3,minmax(0,1fr))}.mwf-contact{grid-column:1/-1}}" +
  "@media (max-width:640px){.mwf-cols{gap:26px 16px}.mwf-stage{min-height:230px}}" +
  "@media (prefers-reduced-motion: reduce){.mwf-in,.mwf-rise{opacity:1;transform:none;transition:none}.mwf-dr{stroke-dashoffset:0;transition:none}.mwf-l{cursor:default}.mwf-link,.mwf-link::after,.mwf-top svg{transition:none}}";

function useNarrow(ref) {
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const read = () => setNarrow(el.clientWidth < 640);
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);

  return narrow;
}

export default function MarkerWordmarkFooter({
  columns = DEFAULT_COLUMNS,
  email = 'childsafety@hellobuzz.in',
  timeZone = 'Asia/Kolkata',
  zoneLabel = 'IST',
  availability = 'elloh · Android Showcase',
  owner = 'elloh',
  year = 2026,
  height = 'clamp(580px, 84svh, 820px)',
  className = '',
  style,
}) {
  const rootRef = useRef(null);
  const svgRef = useRef(null);
  const gRefs = useRef([]);
  const springs = useRef([]);
  const pointer = useRef({ x: 0, y: 0, active: false });
  const raf = useRef(0);
  const last = useRef(0);
  const kick = useRef({ x: 0, y: 0, power: 0, at: 0 });
  const drag = useRef({ i: -1, gx: 0, gy: 0 });
  const copyTimer = useRef(0);

  const [on, setOn] = useState(false);
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState('');
  const narrow = useNarrow(rootRef);

  const lay = layoutLines(narrow ? NARROW : WIDE);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setOn(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.18 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const read = () => {
      try {
        setTime(
          new Intl.DateTimeFormat('en-GB', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
            timeZone,
          }).format(new Date()),
        );
      } catch {
        setTime('');
      }
    };
    read();
    const id = window.setInterval(read, 15000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    springs.current = lay.letters.map(() => ({
      x: { p: 0, v: 0 },
      y: { p: 0, v: 0 },
      r: { p: 0, v: 0 },
    }));
    gRefs.current.forEach((g) => {
      if (g) g.style.transform = '';
    });

    const frame = (now) => {
      const dt = Math.min(0.033, Math.max(0.001, (now - last.current) / 1000));
      last.current = now;
      let busy = false;
      const kk = kick.current;
      const kickAge = (now - kk.at) / 1000;

      lay.letters.forEach((l, i) => {
        const s = springs.current[i];
        const g = gRefs.current[i];
        if (!s || !g) return;
        let tx = 0;
        let ty = 0;
        let tr = 0;
        let k = SPRING_K;
        let c = SPRING_C;
        const dr = drag.current;

        if (dr.i === i) {
          tx = Math.max(-320, Math.min(320, pointer.current.x - dr.gx));
          ty = Math.max(-260, Math.min(220, pointer.current.y - dr.gy));
          tr = Math.max(-22, Math.min(22, s.x.v * 0.03));
          k = 210;
          c = 2 * Math.sqrt(k) * 0.9;
        } else if (pointer.current.active && dr.i < 0) {
          const dx = pointer.current.x - l.cx;
          const dy = pointer.current.y - l.cy;
          const f = Math.exp(-(dx * dx + dy * dy) / (2 * 230 * 230));
          tr = Math.max(-1, Math.min(1, dx / 260)) * f * 9;
          tx = Math.max(-1, Math.min(1, dx / 260)) * f * 14;
          ty = -f * 20;
        }

        if (kk.power > 0 && kickAge < 0.05) {
          const dx = l.cx - kk.x;
          const dy = l.cy - kk.y;
          const f = Math.exp(-(dx * dx + dy * dy) / (2 * 200 * 200));
          s.y.v += 520 * f * kk.power;
          s.r.v += (dx >= 0 ? 1 : -1) * 260 * f * kk.power;
        }

        springStep(s.x, tx, k, c, dt);
        springStep(s.y, ty, k, c, dt);
        springStep(s.r, tr, k * 0.8, c * 0.9, dt);
        g.style.transform =
          'translate(' +
          s.x.p.toFixed(2) +
          'px,' +
          s.y.p.toFixed(2) +
          'px) rotate(' +
          s.r.p.toFixed(2) +
          'deg)';

        if (
          Math.abs(s.x.p) +
            Math.abs(s.y.p) +
            Math.abs(s.r.p) +
            Math.abs(s.x.v) +
            Math.abs(s.y.v) +
            Math.abs(s.r.v) >
          0.02
        ) {
          busy = true;
        }
      });

      kk.power = 0;
      raf.current =
        busy || pointer.current.active || drag.current.i >= 0
          ? requestAnimationFrame(frame)
          : 0;
    };

    const wake = () => {
      if (reduce.matches || raf.current) return;
      last.current = performance.now();
      raf.current = requestAnimationFrame(frame);
    };

    const toSvg = (cx, cy) => {
      const svg = svgRef.current;
      const m = svg && svg.getScreenCTM();
      if (!svg || !m) return null;
      const p = svg.createSVGPoint();
      p.x = cx;
      p.y = cy;
      return p.matrixTransform(m.inverse());
    };

    const root = rootRef.current;
    if (!root) return undefined;

    const move = (e) => {
      const p = toSvg(e.clientX, e.clientY);
      if (!p) return;
      pointer.current.x = p.x;
      pointer.current.y = p.y;
      pointer.current.active = true;
      wake();
    };

    const leave = () => {
      pointer.current.active = false;
      wake();
    };

    const down = (e) => {
      const p = toSvg(e.clientX, e.clientY);
      if (!p || reduce.matches || e.button > 0) return;
      const t = e.target;
      const hit = t && t.closest ? t.closest('[data-i]') : null;
      pointer.current.x = p.x;
      pointer.current.y = p.y;
      pointer.current.active = true;

      if (hit) {
        const i = Number(hit.getAttribute('data-i'));
        const s = springs.current[i];
        if (!s) return;
        drag.current = { i, gx: p.x - s.x.p, gy: p.y - s.y.p };
        root.setAttribute('data-drag', '');
        try {
          root.setPointerCapture(e.pointerId);
        } catch {
          // Pointer capture not supported everywhere
        }
        e.preventDefault();
      } else if (t && t.closest && t.closest('.mwf-stage')) {
        kick.current = { x: p.x, y: p.y, power: 1, at: performance.now() };
      }
      wake();
    };

    const up = () => {
      if (drag.current.i < 0) return;
      drag.current = { i: -1, gx: 0, gy: 0 };
      root.removeAttribute('data-drag');
      wake();
    };

    root.addEventListener('pointermove', move);
    root.addEventListener('pointerleave', leave);
    root.addEventListener('pointerdown', down);
    root.addEventListener('pointerup', up);
    root.addEventListener('pointercancel', up);

    return () => {
      root.removeEventListener('pointerup', up);
      root.removeEventListener('pointercancel', up);
      root.removeEventListener('pointermove', move);
      root.removeEventListener('pointerleave', leave);
      root.removeEventListener('pointerdown', down);
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [narrow]);

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(email);
      ok = true;
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
    }
  };

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  const rootStyle = { minHeight: height, background: BG, color: INK, ...style };
  const vb = lay.vb;

  return (
    <footer
      ref={rootRef}
      className={'mwf-root' + (on ? ' mwf-on' : '') + (className ? ' ' + className : '')}
      style={rootStyle}
      aria-label="Footer"
    >
      <style>{CSS}</style>
      <div className="mwf-stage">
        <svg
          ref={svgRef}
          className="mwf-svg"
          viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="elloh"
          fill="none"
          stroke={INK}
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {lay.letters.map((l, i) => (
            <g
              key={`${narrow}-${i}`}
              transform={`translate(${l.x.toFixed(1)} ${l.y.toFixed(1)}) rotate(${l.r} ${(l.w / 2).toFixed(1)} -60)`}
            >
              <g className="mwf-in" style={{ '--i': i }}>
                <g
                  className="mwf-l"
                  data-i={i}
                  ref={(el) => {
                    gRefs.current[i] = el;
                  }}
                >
                  <g transform={`scale(${SX} 1)`}>
                    {l.strokes.map((d, j) => (
                      <path
                        key={`k${j}`}
                        className="mwf-dr"
                        d={d}
                        pathLength={1}
                        stroke={BG}
                        strokeWidth={STROKE + KNOCKOUT}
                        style={{ '--j': j }}
                      />
                    ))}
                    {l.strokes.map((d, j) => (
                      <path
                        key={`i${j}`}
                        className="mwf-dr"
                        d={d}
                        pathLength={1}
                        stroke={l.color || INK}
                        style={{ '--j': j }}
                      />
                    ))}
                  </g>
                </g>
              </g>
            </g>
          ))}
        </svg>
      </div>

      <div className="mwf-cols">
        {columns.map((c, ci) => (
          <nav
            key={c.title}
            className="mwf-rise"
            style={{ '--i': ci }}
            aria-label={c.title}
          >
            <p className="mwf-h">{c.title}</p>
            <ul className="mwf-ul">
              {c.links.map((l) => (
                <li key={l.label}>
                  {l.href.startsWith('/') ? (
                    <Link className="mwf-link" to={l.href}>
                      {l.label}
                    </Link>
                  ) : (
                    <a
                      className="mwf-link"
                      href={l.href}
                      {...(l.href.startsWith('http')
                        ? { target: '_blank', rel: 'noreferrer noopener' }
                        : {})}
                    >
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="mwf-rise mwf-contact" style={{ '--i': columns.length }}>
          <p className="mwf-h">Say elloh</p>
          <button
            type="button"
            className={'mwf-mail mwf-link' + (copied ? ' is-copied' : '')}
            onClick={copy}
            aria-label={`Copy email address ${email}`}
          >
            <span className="mwf-addr">{email}</span>
            <span className="mwf-done" aria-hidden="true">
              Copied to clipboard
            </span>
          </button>
          <span
            style={{
              position: 'absolute',
              width: 1,
              height: 1,
              overflow: 'hidden',
              clip: 'rect(0 0 0 0)',
            }}
            role="status"
          >
            {copied ? 'Email address copied' : ''}
          </span>
          {time ? (
            <p className="mwf-time">
              {time} {zoneLabel}
            </p>
          ) : null}
          {availability ? <p className="mwf-avail">{availability}</p> : null}
        </div>
      </div>

      <div className="mwf-strip mwf-rise" style={{ '--i': columns.length + 1 }}>
        <button type="button" className="mwf-top" onClick={toTop}>
          <svg
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            aria-hidden="true"
          >
            <path d="M6 11V1.5M2 5.5l4-4 4 4" />
          </svg>
          Back to top
        </button>
        <p>
          © {year} {owner}
        </p>
      </div>
    </footer>
  );
}

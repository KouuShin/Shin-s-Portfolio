import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';

/* Adapted from Bencho Card swap, MIT: https://bencho.dev/licence */
/* ══ Card swap ════════════════════════════════════════════
   A stack of photo cards in depth, each a step further back and up
   to the right, slanted. Press the front card, or drag and fling it,
   and it goes straight to the back while the rest step forward.
   With Auto on it also does that by itself every few seconds,
   pausing while a pointer is on the stack.

   ── A CARD IS ITS SLOT ──────────────────────────────────
   The order is the only state: which card is in front, which is
   behind it. A slot is a fixed transform, so moving a card is
   changing its slot and letting the transition carry it — the card
   sent back takes the back slot's paint order AT ONCE and travels
   there behind the others. That needs the paint order to be the
   z-index and not the depth, so the stage is flat (no preserve-3d)
   and the perspective sits on the stage itself, aimed at the
   block's middle as it was when it sat on .csw. */

/* The portfolio uses landscape screenshots, not the demo's small
   portrait photographs. Reserve a 760 × 480 canvas for a 560 × 340
   card plus three steps, and scale the whole canvas to its container.
   Only four slots are painted even when the collection is longer. */
const W = 760;
const H = 480;
const CW = 560;
const CH = 340;
const STEP_X = 34;
const STEP_Y = 26;
const STEP_Z = 70;

export type SwapCard = { id: string; title: string; src?: string };
type Props = {
  cards: SwapCard[];
  activeId: string;
  onSelect: (id: string) => void;
  renderMedia?: (card: SwapCard, front: boolean) => ReactNode;
  auto?: boolean;
  every?: number;
};
const slot = (k: number) =>
  `translate3d(${k * STEP_X}px, ${-k * STEP_Y}px, ${-k * STEP_Z}px) skewY(6deg)`;

export function CardSwap({ cards, activeId, onSelect, renderMedia,
  /* off by default: a stack that reshuffles itself on a timer is a
     thing that keeps moving while you are reading the page */
  auto = false,
  /* seconds between swaps, when it is on */
  every = 4,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [reduced, setReduced] = useState(false);
  /* The parent's selection is the order's source of truth, so filters,
     the index, arrow controls and gestures cannot disagree. */
  const first = Math.max(0, cards.findIndex(c => c.id === activeId));
  const order = [...cards.slice(first), ...cards.slice(0, first)].map(c => c.id);
  const els = useRef<Record<string, HTMLDivElement | null>>({});
  const st = useRef({ hover: false, drag: null as null | { id: string; real: boolean; pid: number; x: number; y: number; dx: number; dy: number; t: number } });
  const unhook = useRef(() => {});

  /* send the front card to the back: it takes the back slot now, from
     wherever it is — the front slot, or where a drag left it */
  /* every card goes back to its slot: no drag survives a swap, so a
     card can never be left holding where a hand once put it */
  const settle = useCallback(() => {
    for (const el of Object.values(els.current)) if (el) { el.style.transition = ''; el.style.transform = ''; }
  }, []);
  const swap = useCallback((direction = 1) => {
    unhook.current();
    st.current.drag = null;
    settle();
    if (cards.length > 1) onSelect(cards[(first + direction + cards.length) % cards.length].id);
  }, [cards, first, onSelect, settle]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const resize = () => setScale(el.clientWidth / W);
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(preference.matches);
    sync();
    preference.addEventListener('change', sync);
    return () => { observer.disconnect(); preference.removeEventListener('change', sync); };
  }, []);
  const collectionKey = cards.map(c => c.id).join('|');
  useEffect(() => {
    unhook.current(); st.current.drag = null; settle();
  }, [activeId, collectionKey, scale, settle]);

  /* ── the drag ────────────────────────────────────────────
     Only the card that was grabbed moves, and the window hears the
     gesture, so it cannot be lost off the edge of the block or picked
     up by a card the pointer passes over. A real press takes over from
     a scripted one. Past a little way the card is on a rubber band, so
     a long drag cannot carry it out of the block. */
  useEffect(() => () => unhook.current(), []);
  const grab = (e: ReactPointerEvent<HTMLDivElement>, id: string, front: boolean) => {
    const s = st.current;
    if (s.drag && e.nativeEvent.isTrusted && !s.drag.real) { unhook.current(); s.drag = null; settle(); }
    if (!front || s.drag || e.button !== 0 || cards.length < 2) return;
    const el = e.currentTarget;
    s.drag = { id, real: e.nativeEvent.isTrusted, pid: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0, t: performance.now() };
    el.style.transition = 'none';
    const rub = (d: number) => 160 * Math.tanh(d / 160);
    const mine = (ev: PointerEvent) => !!s.drag && ev.pointerId === s.drag.pid && ev.isTrusted === s.drag.real;
    const cancel = () => { s.drag = null; unhook.current(); settle(); };
    const mv = (ev: PointerEvent) => {
      if (!mine(ev) || !s.drag) return;
      const d = s.drag;
      d.dx = ev.clientX - d.x;
      d.dy = ev.clientY - d.y;
      /* Vertical touch gestures belong to page scrolling. Horizontal
         distances stay in screen pixels; only the drawing is scaled. */
      if (ev.pointerType === 'touch' && Math.abs(d.dy) > 10 && Math.abs(d.dy) > Math.abs(d.dx)) { cancel(); return; }
      if (reduced) return;
      const x = rub(d.dx / Math.max(scale, .1)), y = rub(d.dy / Math.max(scale, .1));
      el.style.transform = `${slot(0)} translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(x * 0.05).toFixed(2)}deg)`;
    };
    const up = (ev: PointerEvent) => {
      if (!mine(ev) || !s.drag) return;
      const d = s.drag;
      s.drag = null;
      unhook.current();
      const far = Math.hypot(d.dx, d.dy);
      const quick = far / Math.max(1, performance.now() - d.t) > 0.6;
      /* a press, or a drag far or quick enough: to the back */
      if (ev.type !== 'pointercancel' && (far < 6 || far > 70 || (quick && far > 24))) { swap(); return; }
      /* not far enough: it springs back into the front slot */
      settle();
    };
    window.addEventListener('pointermove', mv);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    window.addEventListener('blur', cancel);
    unhook.current = () => {
      window.removeEventListener('pointermove', mv);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      window.removeEventListener('blur', cancel);
      unhook.current = () => {};
    };
  };

  /* the timer: one swap every few seconds, unless a hand is on it */
  useEffect(() => {
    if (!auto || reduced || cards.length < 2) return;
    const id = window.setInterval(() => {
      if (!st.current.hover && !st.current.drag && !document.hidden && !root.current?.contains(document.activeElement)) swap();
    }, Math.max(1.5, every) * 1000);
    return () => window.clearInterval(id);
  }, [auto, every, reduced, cards.length, swap]);

  if (!cards.length) return null;
  return <div ref={root} className="csw" role="region" aria-roledescription="carousel"
    aria-label="Project cards. Press Enter or Space for the next project, or use the arrow keys." tabIndex={0}
    style={{ aspectRatio: `${W} / ${H}` }}
    onKeyDown={e => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault(); swap(e.key === 'ArrowLeft' ? -1 : 1);
      }
    }}
    onPointerEnter={() => { st.current.hover = true; }}
    onPointerLeave={() => { st.current.hover = false; }}>
    <div className="csw-canvas" style={{ width: W, height: H, transform: `scale(${scale})` }}>
      <div className="csw-stage" style={{ width: CW, height: CH }}>
        {cards.map(c => {
          const k = order.indexOf(c.id);
          const front = k === 0;
          return <div key={c.id} ref={el => { if (el) els.current[c.id] = el; else delete els.current[c.id]; }}
            className="csw-card" data-front={front || undefined} data-hidden={k > 3 || undefined} aria-hidden={!front}
            /* the slot is a variable the stylesheet turns into the
               transform; the drag writes the transform itself, which
               wins until it is cleared */
            style={{ zIndex: cards.length - k, '--t': slot(Math.min(k, 3)) } as CSSProperties}
            onPointerDown={e => grab(e, c.id, front)}>
            <div className="csw-media">{renderMedia ? renderMedia(c, front) : <img className="csw-photo" src={c.src} alt={c.title} draggable={false}/>}</div>
            <div className="csw-tag">{c.title}</div>
          </div>;
        })}
      </div>
    </div>
  </div>;
}

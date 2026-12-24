'use client';

import { useEffect, useRef } from 'react';

/**
 * The hero's moving part. A plate of wall-thickness readings is scanned on
 * load, then each reading leaves the plate as the page scrolls and settles,
 * sorted thick to thin, into the rules of the table below.
 *
 * One canvas sits behind the hero and the table. Positions come from the DOM:
 * `[data-plate]` is where readings start, each `[data-rule]` is where a slice
 * of the sorted readings ends up.
 */

const THICK = 10.2;
const THIN = 4.8;
const SWEEP_MS = 1700;
const EMPTY_CELL = '#D3DCE1';
const RULE_HEIGHT = 6;

const SCALE: [number, number, number][] = [
  [200, 50, 43], // red, thin
  [238, 122, 44],
  [244, 201, 60],
  [116, 191, 116],
  [42, 165, 168],
  [45, 98, 163], // blue, full thickness
];

// Thin patches, placed around the portrait. x and y are fractions of the plate.
const PATCHES = [
  { x: 0.14, y: 0.26, r: 0.13, depth: 5.0 },
  { x: 0.88, y: 0.16, r: 0.12, depth: 4.2 },
  { x: 0.93, y: 0.62, r: 0.1, depth: 5.2 },
  { x: 0.05, y: 0.72, r: 0.09, depth: 3.4 },
  { x: 0.48, y: 0.02, r: 0.1, depth: 2.4 },
];

interface Cell {
  value: number;
  fill: string;
  text: string;
  x: number;
  y: number;
  ruleIndex: number;
  toX: number;
  toY: number;
  toW: number;
  delay: number;
}

const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/** Repeatable noise in 0–1, so the plate looks the same on every visit. */
function noise(i: number, j: number) {
  const n = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

function readingAt(u: number, v: number, i: number, j: number) {
  let value =
    9.75 +
    0.3 * Math.sin(u * 7 + v * 3) +
    0.2 * Math.cos(v * 9 - u * 4) +
    (noise(i, j) - 0.5) * 0.6;
  for (const p of PATCHES) {
    const d = (u - p.x) ** 2 + (v - p.y) ** 2;
    value -= p.depth * Math.exp(-d / (2 * p.r * p.r * 0.6));
  }
  return clamp(value, THIN, THICK);
}

function colourOf(value: number) {
  const t = clamp((value - THIN) / (THICK - THIN)) * (SCALE.length - 1);
  const k = Math.min(Math.floor(t), SCALE.length - 2);
  const rgb = SCALE[k].map((c, n) =>
    Math.round(mix(c, SCALE[k + 1][n], t - k))
  );
  const luminance = 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2];
  return {
    fill: `rgb(${rgb.join(',')})`,
    text: luminance > 128 ? '#12303F' : '#F4F7F8',
  };
}

export default function ScanField({ children }: { children: React.ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!wrap || !canvas || !ctx) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const family = getComputedStyle(document.body).fontFamily;

    let cells: Cell[] = [];
    let ranges: [number, number][] = [];
    let size = 44;
    let plate = { left: 0, top: 0, width: 0, height: 0 };
    let width = 0;
    let height = 0;
    let raf = 0;
    let visible = true;
    let sweepStart = 0;
    let swept = still;
    let scroll = window.scrollY;
    let hover = -1;
    let hoverAmount = 0;

    const measure = () => {
      const box = wrap.getBoundingClientRect();
      const plateEl = wrap.querySelector<HTMLElement>('[data-plate]');
      if (!plateEl) return;
      const p = plateEl.getBoundingClientRect();
      plate = {
        left: p.left - box.left,
        top: p.top - box.top,
        width: p.width,
        height: p.height,
      };
      width = box.width;
      height = box.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const rows = Math.round(plate.height / (plate.width < 560 ? 36 : 46));
      size = plate.height / rows;
      const cols = Math.ceil(plate.width / size);

      cells = [];
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const value = readingAt((i + 0.5) / cols, (j + 0.5) / rows, i, j);
          cells.push({
            value,
            ...colourOf(value),
            x: plate.left + i * size,
            y: plate.top + j * size,
            ruleIndex: 0,
            toX: 0,
            toY: 0,
            toW: 0,
            delay: noise(j, i + 40) * 0.4,
          });
        }
      }

      const rules = [...wrap.querySelectorAll<HTMLElement>('[data-rule]')].map(
        el => {
          const r = el.getBoundingClientRect();
          return {
            left: r.left - box.left,
            top: r.top - box.top,
            width: r.width,
          };
        }
      );
      const sorted = [...cells].sort((a, b) => b.value - a.value);
      const perRule = Math.ceil(sorted.length / Math.max(rules.length, 1));
      sorted.forEach((cell, rank) => {
        const r = Math.floor(rank / perRule);
        const rule = rules[r];
        if (!rule) return;
        const inRule = Math.min(perRule, sorted.length - r * perRule);
        cell.ruleIndex = r;
        cell.toW = rule.width / inRule;
        cell.toX = rule.left + (rank - r * perRule) * cell.toW;
        cell.toY = rule.top;
      });

      // Each rule fills as it rises into comfortable reading range.
      const vh = window.innerHeight;
      const pageTop = box.top + window.scrollY;
      ranges = rules.map((rule, r) => {
        const end = Math.max(pageTop + rule.top - vh * 0.86, 240 + r * 60);
        return [Math.max(end - Math.max(vh * 0.5, 320), 8 + r * 24), end];
      });
    };

    const drawCell = (
      c: Cell,
      x: number,
      y: number,
      w: number,
      h: number,
      label: number
    ) => {
      ctx.fillStyle = c.fill;
      ctx.fillRect(x, y, w, h);
      if (label > 0.02) {
        ctx.globalAlpha = label * 0.82;
        ctx.fillStyle = c.text;
        ctx.font = `500 ${Math.round(w * 0.29)}px ${family}`;
        ctx.fillText(c.value.toFixed(1), x + w / 2, y + h / 2 + 0.5);
        ctx.globalAlpha = 1;
      }
    };

    const draw = (now: number) => {
      raf = 0;
      if (!sweepStart) sweepStart = now;
      const sweep = swept ? 1 : clamp((now - sweepStart) / SWEEP_MS);
      if (sweep === 1) swept = true;

      const target = window.scrollY;
      scroll = still ? target : mix(scroll, target, 0.22);
      if (Math.abs(target - scroll) < 0.4) scroll = target;

      const hoverTarget = hover >= 0 ? 1 : 0;
      hoverAmount = mix(hoverAmount, hoverTarget, 0.3);
      if (Math.abs(hoverTarget - hoverAmount) < 0.02) hoverAmount = hoverTarget;

      ctx.clearRect(0, 0, width, height);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const gap = 1;
      const sweepEase = 1 - Math.pow(1 - sweep, 2);
      const beam = plate.left + (plate.width + size) * sweepEase;
      const flying: [Cell, number][] = [];

      for (const c of cells) {
        const [from, to] = ranges[c.ruleIndex] ?? [1e9, 1e9 + 1];
        const raw = clamp((scroll - from) / (to - from));
        const p = still ? 0 : clamp((raw - c.delay) / 0.6);
        const seen = clamp((beam - c.x) / (size * 1.6));

        if (seen < 1 || p > 0) {
          ctx.fillStyle = EMPTY_CELL;
          ctx.fillRect(c.x, c.y, size - gap, size - gap);
        }
        if (seen === 0) continue;
        if (p > 0) {
          flying.push([c, p]);
          continue;
        }
        ctx.globalAlpha = seen;
        drawCell(c, c.x, c.y, size - gap, size - gap, seen === 1 ? 1 : 0);
        ctx.globalAlpha = 1;
      }

      if (still) {
        for (const c of cells) {
          ctx.fillStyle = c.fill;
          ctx.fillRect(c.toX, c.toY, c.toW + 0.4, RULE_HEIGHT);
        }
      }

      for (const [c, p] of flying) {
        const across = ease(p);
        const down = ease(clamp(p * 1.15 - 0.15));
        const shape = ease(clamp(p * 1.6 - 0.6));
        drawCell(
          c,
          mix(c.x, c.toX, across),
          mix(c.y, c.toY, down),
          mix(size - gap, c.toW + 0.4, shape),
          mix(size - gap, RULE_HEIGHT, shape),
          clamp(1 - shape * 4)
        );
      }

      if (!swept) {
        ctx.fillStyle = '#12303F';
        ctx.fillRect(beam, plate.top, 3, plate.height);
      }

      // The reading under the pointer, enlarged.
      const h = cells[hover];
      if (h && swept && hoverAmount > 0.02) {
        const s = size * mix(1, 1.7, hoverAmount);
        const x = h.x + size / 2 - s / 2;
        const y = h.y + size / 2 - s / 2;
        ctx.fillStyle = '#12303F';
        ctx.fillRect(x - 3, y - 3, s + 6, s + 6);
        drawCell(h, x, y, s, s, 1);
      }

      if (!swept || scroll !== target || hoverAmount !== hoverTarget) request();
    };

    const request = () => {
      if (!raf && visible) raf = requestAnimationFrame(draw);
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const box = wrap.getBoundingClientRect();
      const x = e.clientX - box.left - plate.left;
      const y = e.clientY - box.top - plate.top;
      const cols = Math.ceil(plate.width / size);
      const i = Math.floor(x / size);
      const j = Math.floor(y / size);
      const inside = x >= 0 && y >= 0 && x < plate.width && y < plate.height;
      const next = inside && window.scrollY < 40 ? j * cols + i : -1;
      if (next === hover) return;
      hover = next;
      if (next < 0 || hoverAmount < 0.5) hoverAmount = 0;
      request();
    };

    const onLeave = () => {
      if (hover < 0) return;
      hover = -1;
      hoverAmount = 0;
      request();
    };

    const onScroll = () => {
      hover = -1;
      request();
    };

    const resize = new ResizeObserver(() => {
      measure();
      request();
    });
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      request();
    });

    measure();
    request();
    document.fonts.ready.then(() => {
      measure();
      request();
    });
    resize.observe(wrap);
    seen.observe(wrap);
    window.addEventListener('scroll', onScroll, { passive: true });
    wrap.addEventListener('pointermove', onPointer, { passive: true });
    wrap.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      seen.disconnect();
      window.removeEventListener('scroll', onScroll);
      wrap.removeEventListener('pointermove', onPointer);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative isolate overflow-hidden">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      />
      {children}
    </div>
  );
}

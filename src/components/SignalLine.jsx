import { useEffect, useRef } from 'react';

const HEIGHT = 96;
const STEP = 1.5; // px between sampled points
const PULSES = [
  { speed: 70, offset: 0, width: 70, amplitude: 30, wavelength: 26 },
  { speed: 70, offset: 0.36, width: 110, amplitude: 18, wavelength: 44 },
  { speed: 70, offset: 0.7, width: 50, amplitude: 24, wavelength: 18 },
];

const bell = (distance, width) => Math.exp(-((distance / width) ** 2));

function buildPath(width, time, pointer) {
  const mid = HEIGHT / 2;
  const margin = 200; // lets pulses enter and leave fully off-screen
  const span = width + margin * 2;
  let path = '';

  for (let x = 0; x <= width + STEP; x += STEP) {
    let y = 0;
    for (const p of PULSES) {
      const center = ((time * p.speed + p.offset * span) % span) - margin;
      y += p.amplitude * bell(x - center, p.width) * Math.sin(((x - center) / p.wavelength) * Math.PI * 2 + time * 2);
    }
    y += pointer.strength * 26 * bell(x - pointer.x, 60) * Math.sin(x / 4 - time * 8);

    // Flatten both ends so the signal settles into a plain divider
    const edge = Math.min(1, x / 80, Math.max(0, width - x) / 80);
    const limited = Math.max(-mid + 2, Math.min(mid - 2, y * edge));
    path += `${x ? 'L' : 'M'}${Math.min(x, width)} ${(mid + limited).toFixed(1)}`;
  }
  return path;
}

/** Divider that carries a moving signal and reacts to the cursor. */
export default function SignalLine() {
  const svgRef = useRef(null);
  const pathRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = { x: 0, strength: 0, target: 0 };
    let width = svg.clientWidth;
    let time = 4;
    let last = null;
    let frame = null;
    let visible = false;

    const draw = () => pathRef.current.setAttribute('d', buildPath(width, time, pointer));

    const tick = (now) => {
      const delta = last === null ? 0 : Math.min((now - last) / 1000, 0.05);
      last = now;
      time += delta;
      pointer.strength += (pointer.target - pointer.strength) * Math.min(1, delta * 6);
      draw();
      frame = requestAnimationFrame(tick);
    };

    // Run only while on screen, and never when reduced motion is requested
    const update = () => {
      const shouldRun = visible && !reducedMotion.matches;
      if (shouldRun && frame === null) {
        last = null;
        frame = requestAnimationFrame(tick);
      } else if (!shouldRun && frame !== null) {
        cancelAnimationFrame(frame);
        frame = null;
      }
    };

    const onPointerMove = (e) => {
      pointer.x = e.clientX - svg.getBoundingClientRect().left;
      pointer.target = 1;
    };
    const onPointerLeave = () => {
      pointer.target = 0;
    };

    const resizeObserver = new ResizeObserver(() => {
      width = svg.clientWidth;
      draw();
    });
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });

    resizeObserver.observe(svg);
    visibilityObserver.observe(svg);
    reducedMotion.addEventListener('change', update);
    svg.addEventListener('pointermove', onPointerMove);
    svg.addEventListener('pointerleave', onPointerLeave);

    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      reducedMotion.removeEventListener('change', update);
      svg.removeEventListener('pointermove', onPointerMove);
      svg.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <svg ref={svgRef} aria-hidden="true" className="block w-full text-accent" style={{ height: HEIGHT }}>
      <path ref={pathRef} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

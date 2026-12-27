import { useEffect, useRef } from "react";

// Seeded positions keep the network in the same place across theme changes.
export default function Mesh() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current!,
      ctx = el.getContext("2d");
    if (!ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const host = el.parentElement!;
    let seed = 713,
      frame = 0,
      last = 0,
      w = 0,
      h = 0,
      visible = true,
      mx = -500,
      my = -500;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const nodes = Array.from({ length: 115 }, () => ({
      x: rand(),
      y: rand(),
      phase: rand() * 6.28,
      r: rand() ** 4 * 2.3 + 0.6,
    }));
    function render(t: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      const pts = nodes.slice(0, w < 700 ? 60 : 115).map((n) => {
        let x = n.x * w + Math.sin(t + n.phase) * 14,
          y = n.y * h + Math.cos(t * 0.8 + n.phase) * 12;
        const force = Math.max(0, 1 - Math.hypot(x - mx, y - my) / 165);
        x += (mx - x) * force * 0.3;
        y += (my - y) * force * 0.3;
        return { x, y, r: n.r + force * 2, force };
      });
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i],
          color = i % 3 ? "113,142,255" : "69,221,255";
        const limit = Math.min(201, Math.max(112, w * 0.15));
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j],
            d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d > limit) continue;
          ctx.strokeStyle =
            "rgba(" +
            color +
            "," +
            ((1 - d / limit) * 0.55 + a.force * 0.35) +
            ")";
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
          if ((i + j) % 11 === 0) {
            const f = (t * 0.4 + i * 0.12) % 1;
            ctx.fillStyle = "rgba(" + color + ",.9)";
            ctx.fillRect(a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f, 2, 2);
          }
        }
        ctx.fillStyle = "rgba(" + color + ",.86)";
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = a.r > 1.5 ? 10 : 0;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }
    function loop(t: number) {
      if (t - last > 33) {
        render(t * 0.00038);
        last = t;
      }
      frame = requestAnimationFrame(loop);
    }
    function reset() {
      cancelAnimationFrame(frame);
      w = el.clientWidth;
      h = el.clientHeight;
      const s = Math.min(devicePixelRatio, 1.6);
      el.width = w * s;
      el.height = h * s;
      ctx?.setTransform(s, 0, 0, s, 0, 0);
      render(0);
      if (visible && !reduce.matches && !document.hidden)
        frame = requestAnimationFrame(loop);
    }
    function point(e: PointerEvent) {
      if (reduce.matches || e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
      host.style.setProperty("--px", mx + "px");
      host.style.setProperty("--py", my + "px");
      host.style.setProperty("--dx", (mx / w - 0.5) * 14 + "px");
      host.style.setProperty("--dy", (my / h - 0.5) * 10 + "px");
    }
    function clear() {
      mx = my = -500;
      host.removeAttribute("style");
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      reset();
    });
    io.observe(el);
    const ro = new ResizeObserver(reset);
    ro.observe(el);
    host.addEventListener("pointermove", point);
    host.addEventListener("pointerleave", clear);
    document.addEventListener("visibilitychange", reset);
    reduce.addEventListener("change", reset);
    reset();
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      host.removeEventListener("pointermove", point);
      host.removeEventListener("pointerleave", clear);
      document.removeEventListener("visibilitychange", reset);
      reduce.removeEventListener("change", reset);
    };
  }, []);
  return <canvas aria-hidden="true" ref={ref} className="mesh" />;
}

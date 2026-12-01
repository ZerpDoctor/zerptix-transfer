import { useEffect, useRef, useState } from "react";
import { Bars, BookButton, Icon, prefersStill, useInView } from "./zx";

/** Slow sound waves along the bottom of the hero. Pauses when off screen. */
const Waves = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = prefersStill();
    let w = 0, h = 0, visible = true, frame = 0, last = 0;
    const layers = [
      { color: "99,102,241", alpha: 0.7, amp: 0.3, len: 1.4, speed: 0.35, y: 0.5 },
      { color: "96,165,250", alpha: 0.5, amp: 0.24, len: 2.1, speed: -0.45, y: 0.54 },
      { color: "165,180,252", alpha: 0.38, amp: 0.2, len: 1.0, speed: 0.25, y: 0.46 },
      { color: "99,102,241", alpha: 0.35, amp: 0.15, len: 3.2, speed: -0.6, y: 0.58 },
      { color: "251,146,60", alpha: 0.28, amp: 0.14, len: 2.8, speed: 0.6, y: 0.52 },
    ];
    const draw = (time: number) => {
      const t = time / 1000;
      ctx.clearRect(0, 0, w, h);
      layers.forEach((l) => {
        const g = ctx.createLinearGradient(0, 0, w, 0);
        g.addColorStop(0, `rgba(${l.color},0)`);
        g.addColorStop(0.5, `rgba(${l.color},${l.alpha})`);
        g.addColorStop(1, `rgba(${l.color},0)`);
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 8) {
          const u = x / w;
          const y =
            h * l.y +
            Math.sin(Math.PI * u) * h * l.amp *
              Math.sin(u * Math.PI * 2 * l.len + t * l.speed * 2) *
              (0.75 + 0.25 * Math.sin(u * 9 - t * 0.8));
          if (x) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        }
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
    };
    const loop = (now: number) => {
      if (!visible || document.hidden) {
        frame = 0;
        return;
      }
      if (now - last >= 32) {
        last = now;
        draw(now);
      }
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!frame && !still) frame = requestAnimationFrame(loop);
    };
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    watch.observe(canvas);
    window.addEventListener("resize", size);
    document.addEventListener("visibilitychange", start);
    size();
    start();
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      window.removeEventListener("resize", size);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return <canvas ref={ref} id="waves" />;
};

/** True on phone-sized screens, where the call card is left out. */
const usePhone = () => {
  const query = "(max-width: 620px)";
  const [phone, setPhone] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const list = window.matchMedia(query);
    const update = () => setPhone(list.matches);
    list.addEventListener("change", update);
    return () => list.removeEventListener("change", update);
  }, []);
  return phone;
};

const route = [
  { label: "Answered", detail: "Answered in under 1 ring" },
  { label: "Classified", detail: "Burst Pipe · Kitchen" },
  { label: "Routed", detail: "ETA 22 min" },
];

/** The call being answered, classified and routed, on a loop. */
const CallCard = () => {
  const [ref, live] = useInView<HTMLDivElement>({ live: true });
  const [tick, setTick] = useState(() => (prefersStill() ? 4 : 0));

  useEffect(() => {
    if (prefersStill()) return;
    const timer = window.setInterval(() => !document.hidden && setTick((t) => t + 1), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const phase = tick % 9;
  return (
    <div ref={ref} className={`call${phase >= 4 ? " done" : ""}${live ? " live-anim" : ""}`}>
      <div className="call-head">
        <span className="mono live"><span className="live-dot" />PHONE CALL — 2:14 AM</span>
        <span className="badge badge-green call-captured">CAPTURED</span>
      </div>
      <div className="caller">
        <span className="avatar"><Icon name="phone" /></span>
        <div><strong>Sarah M.</strong><span>Burst pipe - water everywhere!</span></div>
      </div>
      <div className="wavebar">
        <span className="mono">Active Call • <b>00:{42 + phase}</b></span>
        <Bars />
      </div>
      <ol className="route">
        {route.map((r, i) => (
          <li key={r.label} className={phase >= i + 1 ? "on" : ""}>
            <span className="node"><Icon name="check" /></span>
            <div><em>{r.label}</em><strong>{r.detail}</strong></div>
          </li>
        ))}
      </ol>
    </div>
  );
};

export const Hero = () => {
  const phone = usePhone();
  return (
  <section className="zx hero" id="top">
    <div className="hero-bg" aria-hidden="true">
      <div className="hero-grid" />
    </div>
    <div className="wrap hero-layout">
      <div className="hero-copy">
        <div className="pill"><span className="pulse-dot" />Real-Time Intake &amp; Dispatch</div>
        <h1>
          Never miss an emergency restoration call again&nbsp;&mdash;{" "}
          <span className="grad">Answered, Classified, and Routed, Every Time.</span>
        </h1>
        <p className="lede">No missed calls, no lost jobs - every emergency call handled 24/7 - no exceptions</p>
        <div>
          <BookButton>Schedule Your Free Audit</BookButton>
        </div>
      </div>
      {!phone && (
        <div className="call-stage" aria-hidden="true">
          <CallCard />
        </div>
      )}
    </div>
    <Waves />
  </section>
  );
};

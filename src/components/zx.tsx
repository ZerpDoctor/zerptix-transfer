/* Small building blocks shared by the redesigned sections. */
import React, { Suspense, useEffect, useRef, useState } from "react";
import "@/styles/zerptix.css";

const BookingModal = React.lazy(() =>
  import("./BookingModal").then((m: any) => ({ default: m.BookingModal as React.ComponentType<any> })),
);

/** An orange button that opens the existing booking popup. */
export const BookButton = ({ children, size = "lg" }: { children: string; size?: "sm" | "lg" }) => {
  const button = (
    <button type="button" className={`btn btn-cta btn-${size}`}>
      {children}
    </button>
  );
  return (
    <Suspense fallback={button}>
      <BookingModal>{button}</BookingModal>
    </Suspense>
  );
};

const PATHS: Record<string, string> = {
  drop: "M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5S12.5 5.5 12 3c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7z",
  flame: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.500 2.500z",
  clock: "M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20M12 6v6l4 2",
  phone: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z",
  voicemail: "M6 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8M18 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8M6 16h12",
  inbox: "M22 12h-6l-2 3h-4l-2-3H2M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.500-6.900A2 2 0 0 0 16.800 4H7.200a2 2 0 0 0-1.700 1.100z",
  bolt: "M13 2 3 14h9l-1 8 10-12h-9l1-8z",
  calendar: "M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM16 2v4M8 2v4M3 10h18",
  alert: "M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20M12 8v4M12 16h.01",
  pin: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0zM12 7a3 3 0 1 0 0 6a3 3 0 1 0 0-6",
  trend: "m22 7-8.500 8.500-5-5L2 17M16 7h6v6",
  check: "M20 6 9 17l-5-5",
  monitor: "M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 21h8M12 17v4",
};
const PHONE_X = `${PATHS.phone}M16 3l5 5M21 3l-5 5`;
const FORWARD = `${PATHS.phone}M18 2l4 4-4 4M14 6h8`;
const KEYPAD = "M5 4h.01M12 4h.01M19 4h.01M5 11h.01M12 11h.01M19 11h.01M5 18h.01M12 18h.01M19 18h.01";

export const Icon = ({ name }: { name: string }) => (
  <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
    <path
      d={name === "phone-x" ? PHONE_X : name === "forward" ? FORWARD : name === "keypad" ? KEYPAD : PATHS[name]}
      style={name === "keypad" ? { strokeWidth: 3.2 } : undefined}
    />
  </svg>
);

export const prefersStill = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True once the element has been on screen (or, with `live`, only while it is). */
export function useInView<T extends Element>({ live = false, threshold = 0.18 } = {}) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (live) setSeen(entry.isIntersecting);
        else if (entry.isIntersecting) {
          setSeen(true);
          watch.disconnect();
        }
      },
      { threshold: live ? 0 : threshold },
    );
    watch.observe(el);
    return () => watch.disconnect();
  }, [live, threshold]);
  return [ref, seen] as const;
}

type RevealProps = React.HTMLAttributes<HTMLElement> & { as?: any; delay?: number };

/** Fades its content up the first time it scrolls into view, and follows the pointer on cards. */
export const Reveal = ({ as: Tag = "div", delay, className = "", style, children, ...rest }: RevealProps) => {
  const [ref, seen] = useInView<HTMLElement>();
  const isCard = /(^| )card( |$)/.test(className);
  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      data-in={seen ? "" : undefined}
      style={delay ? { ...style, ["--d" as any]: `${delay}s` } : style}
      onPointerMove={
        isCard
          ? (e: React.PointerEvent<HTMLElement>) => {
              const r = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
              e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
            }
          : undefined
      }
      {...rest}
    >
      {children}
    </Tag>
  );
};

export const Bars = () => (
  <span className="bars" aria-hidden="true">
    {Array.from({ length: 24 }, (_, n) => (
      <i
        key={n}
        style={{
          ["--h" as any]: (0.3 + Math.abs(Math.sin(n * 1.7)) * 0.7).toFixed(2),
          animationDelay: `${-(n % 9) * 0.13}s`,
        }}
      />
    ))}
  </span>
);

export const seq = (i: number) => ({ ["--i" as any]: i }) as React.CSSProperties;

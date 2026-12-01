import React, { useEffect, useRef, useState } from "react";
import { Bars, Icon, Reveal, seq, useInView } from "./zx";

/** A mock panel whose rows play in the first time it is seen. */
const Panel = ({ className = "", children }: { className?: string; children: React.ReactNode }) => {
  const [ref, seen] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={`panel ${className}`} data-play={seen}>
      {children}
    </div>
  );
};

const intake = [
  { name: "Sarah M.", issue: "Burst pipe - water everywhere!", time: "2:14 AM" },
  { name: "Mike R.", issue: "Basement flooded, need help now", time: "4:47 AM" },
  { name: "Lisa K.", issue: "Water heater leaked overnight", time: "6:02 AM" },
];

const bookings = [
  { day: "NOW", time: "ETA 22 min", name: "Sarah M.", issue: "Burst Pipe · Kitchen" },
  { day: "TODAY", time: "10:00 AM", name: "Mike R.", issue: "Basement Flood" },
  { day: "TODAY", time: "1:00 PM", name: "Lisa K.", issue: "Water Heater Leak" },
];

const calls = {
  emergency: {
    tab: "Emergency Call",
    icon: "bolt",
    when: "2:14 AM",
    length: "00:42",
    lines: [
      ["Caller", "Pipe burst in my kitchen, water everywhere!"],
      ["Agent", "Okay, this sounds urgent - we're on it. Shut off the water if you can. Can I get your address?"],
      ["Caller", "414 Oak Street."],
      ["Agent", "Got it. Dispatching our team now - someone's reaching out within 10 minutes."],
    ],
  },
  standard: {
    tab: "Standard Booking",
    icon: "calendar",
    when: "10:32 AM",
    length: "01:15",
    lines: [
      ["Caller", "Hi, I noticed some mold in my bathroom and wanted to get someone out to take a look."],
      ["Agent", "Got it. Is anyone in the home having any breathing issues or symptoms from it?"],
      ["Caller", "No, nothing like that."],
      ["Agent", "Good. I have Thursday at 10 AM or Friday at 2 PM - which works for you?"],
    ],
  },
} as const;

type Mode = keyof typeof calls;
const modes = Object.keys(calls) as Mode[];

const Triage = () => {
  const [ref, seen] = useInView<HTMLDivElement>();
  const [liveRef, live] = useInView<HTMLDivElement>({ live: true });
  const [mode, setMode] = useState<Mode>("emergency");
  const [replaying, setReplaying] = useState(false);

  // hide the lines for one frame so the conversation plays again after switching tabs
  useEffect(() => {
    if (!replaying) return;
    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setReplaying(false));
    });
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, [replaying]);

  return (
    <div ref={ref} className={`panel triage${live ? " live-anim" : ""}`} data-mode={mode} data-play={seen && !replaying}>
      <div ref={liveRef}>
        <div className="tabs" role="tablist">
          {modes.map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              id={`tab-${m}`}
              aria-controls={`pane-${m}`}
              aria-selected={mode === m}
              onClick={() => {
                if (m === mode) return;
                setMode(m);
                setReplaying(true);
              }}
            >
              <Icon name={calls[m].icon} />
              {calls[m].tab}
            </button>
          ))}
        </div>
        <div className="panes">
          {modes.map((m) => (
            <div
              key={m}
              className="pane"
              role="tabpanel"
              id={`pane-${m}`}
              aria-labelledby={`tab-${m}`}
              {...(mode === m ? {} : ({ inert: "" } as any))}
            >
              <div className="pane-head">
                <span className="mono live"><span className="live-dot" />PHONE CALL — {calls[m].when}</span>
                <span className="badge badge-tone"><Icon name="bolt" />Answered in under 1 ring</span>
              </div>
              <div className="wavebar">
                <span className="mono"><Icon name="phone" />Active Call • <b>{calls[m].length}</b></span>
                <Bars />
              </div>
              {calls[m].lines.map(([who, text], i) => (
                <div key={text} className={`msg seq${who === "Agent" ? " agent" : ""}`} style={seq(i)}>
                  <span className="who">{who}</span>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Reputation = () => (
  <Panel className="rep">
    <div className="pane-head">
      <span className="panel-title mono">Reputation Growth</span>
      <span className="badge badge-green"><Icon name="trend" />Zero missed requests</span>
    </div>
    <div className="stars" role="img" aria-label="5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} className="seq" style={seq(i)} viewBox="0 0 24 24">
          <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2L5.8 21 7 14.2 2 9.3l6.9-1z" />
        </svg>
      ))}
    </div>
    <svg className="chart" viewBox="0 0 560 190" aria-hidden="true">
      <defs>
        <linearGradient id="cl" x1="0" x2="560" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3b82f6" />
          <stop offset=".55" stopColor="#6366f1" />
          <stop offset="1" stopColor="#4ade80" />
        </linearGradient>
        <linearGradient id="ca" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#4f46e5" stopOpacity=".45" />
          <stop offset="1" stopColor="#4f46e5" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path className="gridline" d="M0 40H560M0 90H560M0 140H560" />
      <path className="area" fill="url(#ca)" d="M10 160C60 156 120 142 180 135S260 128 320 110S400 82 450 73S520 60 545 56V190H10Z" />
      <path className="line" pathLength={1} stroke="url(#cl)" d="M10 160C60 156 120 142 180 135S260 128 320 110S400 82 450 73S520 60 545 56" />
      <g className="tip">
        <circle cx="545" cy="56" r="12" fill="#4ade80" opacity=".2" />
        <circle cx="545" cy="56" r="5.5" fill="#4ade80" />
      </g>
    </svg>
  </Panel>
);

const steps = [
  {
    title: "THE INTAKE",
    sub: "Every Emergency. Captured.",
    text: "When a homeowner's pipe bursts at 2 AM and they search for water damage restoration, every call hits our system instantly. No missed calls while your crew is on a job. No voicemails that disappear. Every single emergency inquiry is logged, tagged, and ready for action - even at 3 AM on a Sunday.",
    visual: (
      <Panel>
        <div className="panel-title mono">Incoming Emergencies</div>
        <ul className="rows">
          {intake.map((r, i) => (
            <li key={r.name} className="row seq" style={seq(i)}>
              <div><strong>{r.name}</strong><span>{r.issue}</span><small><Icon name="clock" />{r.time}</small></div>
              <b className="badge badge-green">CAPTURED</b>
            </li>
          ))}
        </ul>
      </Panel>
    ),
  },
  {
    title: "THE AI TRIAGE",
    sub: "Instant. Personal. 24/7.",
    text: "Our AI responds within seconds - not hours. It assesses the severity of the emergency, asks key questions about the damage type and affected areas, calms the homeowner, and collects insurance details. Leads don't go cold on our watch - and panicking customers get immediate reassurance.",
    visual: <Triage />,
  },
  {
    title: "THE BOOKING",
    sub: "Appointments Scheduled.",
    text: "The AI routes every call to the right next step instantly - emergencies get dispatched straight to your team, non-emergency leads get booked directly onto your calendar. Insurance info collected, severity triaged, all before your competitor even picks up the phone. No back-and-forth, no phone tag.",
    visual: (
      <Panel>
        <div className="panel-title mono">Calendar Bookings</div>
        <ul className="rows">
          {bookings.map((b, i) => (
            <li key={b.name} className={`row book seq${b.day === "NOW" ? " now" : ""}`} style={seq(i)}>
              <time className="when"><em>{b.day}</em><b>{b.time}</b></time>
              <div><strong>{b.name}</strong><span><Icon name="pin" />{b.issue}</span></div>
            </li>
          ))}
        </ul>
      </Panel>
    ),
  },
  {
    title: "THE REPUTATION",
    sub: "Reviews On Autopilot.",
    text: "After every completed restoration job, our system automatically requests a Google review at the perfect moment. Drive up your ranking and star rating on autopilot - which means more emergency calls at a lower acquisition cost.",
    visual: <Reputation />,
  },
];

export const HowItWorks = () => {
  const list = useRef<HTMLDivElement>(null);

  // the centre line fills as you scroll through the four steps
  useEffect(() => {
    let queued = 0;
    const update = () => {
      queued = 0;
      const el = list.current;
      if (!el) return;
      const mark = window.innerHeight * 0.6;
      const box = el.getBoundingClientRect();
      if (!box.height) return;
      el.style.setProperty("--prog", Math.min(1, Math.max(0, (mark - box.top) / box.height)).toFixed(3));
      el.querySelectorAll(".step").forEach((s) => {
        const r = s.getBoundingClientRect();
        s.toggleAttribute("data-passed", r.top + r.height / 2 <= mark);
      });
    };
    const onScroll = () => {
      if (!queued) queued = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      cancelAnimationFrame(queued);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="zx section pipeline" id="how-it-works">
      <div className="wrap">
        <Reveal className="head">
          <span className="eyebrow">How It Works</span>
          <h2>The Zerptix Pipeline</h2>
          <p className="sub">From Emergency Call to Instant Dispatch</p>
          <p>
            A fully automated system that handles the entire intake journey - emergencies dispatched instantly,
            everything else booked straight onto your calendar - so you can focus on what you do best: mitigating damage
            and restoring homes.
          </p>
        </Reveal>

        <div className="steps" ref={list}>
          <div className="spine" aria-hidden="true"><i /></div>
          {steps.map((s, i) => (
            <article key={s.title} className={i % 2 ? "step flip" : "step"}>
              <Reveal className="step-copy">
                <span className="step-num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p className="step-sub">{s.sub}</p>
                <p>{s.text}</p>
              </Reveal>
              <span className="step-node" aria-hidden="true" />
              {s.visual}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

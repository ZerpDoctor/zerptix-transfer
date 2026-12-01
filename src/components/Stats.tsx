import { useEffect, useState } from "react";
import { Icon, Reveal, prefersStill, useInView } from "./zx";

/** Counts up to `end` the first time it is seen. */
const Count = ({ end, prefix = "", suffix = "" }: { end: number; prefix?: string; suffix?: string }) => {
  const [ref, seen] = useInView<HTMLDivElement>();
  const [value, setValue] = useState(end);

  useEffect(() => {
    if (!seen || prefersStill()) return;
    const t0 = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const k = Math.min(1, Math.max(0, (now - t0) / 1300));
      setValue(Math.round(end * (1 - Math.pow(1 - k, 3))));
      if (k < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [seen, end]);

  return (
    <div ref={ref} className="num">
      {prefix}{value.toLocaleString("en-US")}{suffix}
    </div>
  );
};

const meter = (v: string) => (
  <div className="meter" style={{ ["--v" as any]: v }} aria-hidden="true"><i /></div>
);

const fails = [
  { icon: "voicemail", text: "Straight to voicemail" },
  { icon: "inbox", text: "Full mailbox - can't leave a message" },
  { icon: "keypad", text: "Press 1, press 2... still no one" },
  { icon: "forward", text: 'Routed to the "emergency line" - still no answer' },
];

export const Stats = () => (
  <section className="zx section" id="stats">
    <div className="wrap">
      <Reveal className="head">
        <h2>The Cost of a Missed Call</h2>
        <p>Industry-backed averages - your numbers will vary based on your market and job mix.</p>
      </Reveal>

      <div className="stats">
        <Reveal as="article" className="card stat t-water">
          <span className="chip"><Icon name="drop" /></span>
          <Count end={3200} prefix="$" />
          <p>average mitigation &amp; dry-out invoice for water damage</p>
          <small>(before rebuild work begins)</small>
        </Reveal>
        <Reveal as="article" className="card stat t-fire" delay={0.08}>
          <span className="chip"><Icon name="flame" /></span>
          <Count end={4500} prefix="$" />
          <p>average emergency stabilization invoice for fire damage</p>
          <small>(before rebuild work begins)</small>
        </Reveal>
        <Reveal as="article" className="card stat t-night" delay={0.16}>
          <span className="chip"><Icon name="clock" /></span>
          <Count end={45} suffix="%" />
          <p>of high-intent restoration calls come in after standard business hours</p>
          {meter("45%")}
        </Reveal>
        <Reveal as="article" className="card stat t-alert" delay={0.24}>
          <span className="chip"><Icon name="phone-x" /></span>
          <div className="num">&lt;3%</div>
          <p>of callers sent to voicemail actually leave a message - the rest just call your competitor</p>
          {meter("3%")}
        </Reveal>
      </div>

      <Reveal className="missed card">
        <div className="missed-top">
          <div className="trio" aria-hidden="true">
            <span><Icon name="phone" /></span>
            <span><Icon name="phone" /></span>
            <span className="lost"><Icon name="phone-x" /></span>
          </div>
          <div>
            <h3><span className="grad">1 in 3</span> after-hours emergency calls to restoration companies go unanswered.</h3>
            <p>We've tracked this across hundreds of calls to real restoration businesses.</p>
          </div>
        </div>
        <h4 className="kicker">What "missed" actually looks like</h4>
        <ul className="fails">
          {fails.map((f) => (
            <li key={f.text}><Icon name={f.icon} />{f.text}</li>
          ))}
        </ul>
        <p className="missed-close">
          Each one is a potential customer, gone to the next name on the list. See what this means for your business below.
        </p>
      </Reveal>
    </div>
  </section>
);

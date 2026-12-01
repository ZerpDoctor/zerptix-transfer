import { Icon, Reveal } from "./zx";

const services = [
  {
    icon: "bolt",
    title: "Emergency Dispatch",
    text: "When a call is flagged as a genuine emergency, we instantly alert your on-call team with full job details - no waiting, no voicemail, no missed dispatch.",
  },
  {
    icon: "phone",
    title: "Automated Voice Intake",
    text: "24/7 intelligent voice assistants that handle both emergency and non-emergency calls, gather critical damage info, and calm the caller.",
  },
  {
    icon: "calendar",
    title: "Direct Calendar Booking",
    text: "For non-emergency dispatches, seamlessly schedule qualified leads directly onto your calendar, complete with all necessary damage information.",
  },
  {
    icon: "alert",
    title: "Damage Assessment Triage",
    text: "Automated severity classification across water, fire, and mold - including IICRC water categorization (1-3) - to prioritize your highest value emergency calls.",
  },
];

export const Services = () => (
  <section className="zx section band" id="services">
    <div className="wrap wrap-mid">
      <Reveal className="head">
        <h2>Stop bleeding leads.</h2>
        <p>
          In the emergency services industry, the first responder wins the job. Our infrastructure ensures you never miss
          a midnight emergency call again.
        </p>
      </Reveal>
      <div className="features">
        {services.map((s, i) => (
          <Reveal as="article" key={s.title} className="card feature" delay={i % 2 ? 0.08 : 0}>
            <span className="chip"><Icon name={s.icon} /></span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

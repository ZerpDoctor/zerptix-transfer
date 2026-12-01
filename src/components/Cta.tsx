import { BookButton, Reveal } from "./zx";

export const Cta = () => (
  <section className="zx section" id="cta">
    <div className="wrap wrap-mid">
      <Reveal className="cta">
        <div className="rings" aria-hidden="true"><i /><i /><i /></div>
        <h2>Ready to capture every emergency?</h2>
        <p>
          Stop losing jobs to missed calls. Book a free consultation and see exactly how much revenue you're leaving on
          the table - and how our AI system recovers it.
        </p>
        <BookButton>Stop Missing Midnight Emergencies</BookButton>
      </Reveal>
    </div>
  </section>
);

import { useState } from "react";
import { Reveal } from "./zx";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

type FieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  max: number;
  step: number;
  before?: string;
  after?: string;
};

const Field = ({ id, label, value, onChange, max, step, before, after }: FieldProps) => {
  const fill = Math.min(100, Math.max(0, ((Number(value) || 0) / max) * 100));
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="input">
        {before && <span>{before}</span>}
        <input id={id} type="number" inputMode="numeric" min={0} value={value} onChange={(e) => onChange(e.target.value)} />
        {after && <span>{after}</span>}
      </div>
      <input
        className="range"
        type="range"
        min={0}
        max={max}
        step={step}
        value={Number(value) || 0}
        aria-label={label}
        style={{ ["--p" as any]: `${fill}%` }}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};

const num = (v: string) => Math.max(0, Number(v) || 0);

export const Calculator = () => {
  const [calls, setCalls] = useState("100");
  const [jobValue, setJobValue] = useState("3500");
  const [missRate, setMissRate] = useState("25");

  // calls x share missed x average job value x 30% close rate
  const lost = num(calls) * (num(missRate) / 100) * num(jobValue) * 0.3;

  return (
    <section className="zx section section-tight" id="calculator">
      <div className="wrap wrap-mid">
        <Reveal className="head">
          <h2>What are you losing?</h2>
          <p>Your business, your numbers.</p>
        </Reveal>
        <Reveal className="calc card">
          <div className="calc-inputs">
            <Field id="calls" label="How many calls do you get per month?" value={calls} onChange={setCalls} max={200} step={5} />
            <Field id="jobValue" label="Average job value" value={jobValue} onChange={setJobValue} max={20000} step={100} before="$" />
            <Field id="missRate" label="What % of calls do you estimate you're missing?" value={missRate} onChange={setMissRate} max={100} step={1} after="%" />
          </div>
          <div className="calc-out">
            <p className="calc-label">Potential Revenue Left on the Table</p>
            <output className="calc-num" htmlFor="calls jobValue missRate">{money.format(lost)}</output>
            <p className="calc-per">per month</p>
            <p className="calc-note">*Assumes a standard 30% close rate on recovered leads.</p>
          </div>
        </Reveal>
        <Reveal as="p" className="disclaimer">
          This is an estimate based on industry averages and the numbers you entered, not a guarantee of results. Actual
          recovered revenue depends on your specific call volume, lead quality, and close rate.
        </Reveal>
      </div>
    </section>
  );
};

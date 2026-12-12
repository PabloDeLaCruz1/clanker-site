"use client";

import { type FormEvent, useRef, useState } from "react";

type Urgency = "low" | "medium" | "high";

type FormState = {
  fullName: string;
  email: string;
  industry: string;
  currentWorkflow: string;
  biggestBottleneck: string;
  desiredOutcome: string;
  companyName: string;
  teamSize: string;
  phone: string;
  urgency: Urgency;
  consent: boolean;
};

type Errors = Partial<Record<keyof FormState, string>>;

type IntakeResult = {
  payload: {
    submittedAt: string;
    source: string;
    contact: { name: string; email: string; phone: string };
    company: { name: string; industry: string; size: string };
    request: {
      currentWorkflow: string;
      biggestBottleneck: string;
      desiredOutcome: string;
      urgency: Urgency;
    };
    consent: boolean;
  };
  problem: string;
  outcome: string;
  firstStep: string;
};

const initialState: FormState = {
  fullName: "",
  email: "",
  industry: "",
  currentWorkflow: "",
  biggestBottleneck: "",
  desiredOutcome: "",
  companyName: "",
  teamSize: "",
  phone: "",
  urgency: "medium",
  consent: false,
};

function clean(v: string) {
  return v.replace(/<[^>]*>/g, "").trim();
}

function suggestFirstStep(industry: string) {
  const map: Record<string, string> = {
    Legal: "Automate client intake summary + matter checklist generation.",
    Healthcare: "Automate patient intake summary + follow-up task routing.",
    Finance: "Automate lead qualification summary + risk-note prep.",
    Consulting: "Automate discovery intake + proposal brief draft.",
  };
  return map[industry] ?? "Automate intake normalization + first action checklist.";
}

const example: FormState = {
  ...initialState,
  fullName: "Marin Sample",
  email: "marin@example.com",
  companyName: "Pine & Paper Studio",
  industry: "Consulting",
  teamSize: "2-10",
  currentWorkflow: "After each discovery call, we copy notes into a spreadsheet and draft a proposal by hand.",
  biggestBottleneck: "We retype the same project details in three places.",
  desiredOutcome: "Give each project lead a draft proposal to review the same day.",
};

const prompts = [
  { key: "currentWorkflow", label: "How does it work today?", min: 20, hint: "Walk through the steps, from the first request to the handoff." },
  { key: "biggestBottleneck", label: "Where does it slow down?", min: 10, hint: "Which task causes the most waiting or rework?" },
  { key: "desiredOutcome", label: "What would success look like?", min: 10, hint: "Describe one change you could check." },
] as const;

const industries = ["Legal", "Healthcare", "Finance", "Real Estate", "E-commerce", "Consulting", "Other"];

function validate(state: FormState, step: number): Errors {
  const errors: Errors = {};
  if (step === 1) {
    for (const { key, min } of prompts) {
      if (clean(state[key]).length < min) errors[key] = "Enter at least " + min + " characters.";
    }
    if (!state.industry) errors.industry = "Select an industry.";
  } else {
    if (clean(state.fullName).length < 2) errors.fullName = "Use at least two characters.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(state.email))) errors.email = "Enter a valid sample email.";
    if (!state.consent) errors.consent = "Confirm the simulated permission to continue.";
  }
  return errors;
}

export default function Home() {
  const [form, setForm] = useState<FormState>(initialState);
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState<IntakeResult | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  function edit<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm({ ...form, [key]: value });
    setErrors({ ...errors, [key]: undefined });
  }

  function go(next: number) {
    setStep(next);
    setErrors({});
    setResult(null);
    requestAnimationFrame(() => heading.current?.focus());
  }

  function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const problems = validate(form, step);
    setErrors(problems);
    if (Object.keys(problems).length) {
      const section = event.currentTarget;
      requestAnimationFrame(() => section.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    if (step === 1) return go(2);

    const payload = {
      submittedAt: new Date().toISOString(),
      source: "client-intake-form-v0",
      contact: { name: clean(form.fullName), email: clean(form.email), phone: clean(form.phone) },
      company: { name: clean(form.companyName), industry: form.industry, size: form.teamSize },
      request: {
        currentWorkflow: clean(form.currentWorkflow),
        biggestBottleneck: clean(form.biggestBottleneck),
        desiredOutcome: clean(form.desiredOutcome),
        urgency: form.urgency,
      },
      consent: form.consent,
    };
    setResult({
      payload,
      problem: payload.request.biggestBottleneck,
      outcome: payload.request.desiredOutcome,
      firstStep: suggestFirstStep(form.industry),
    });
    setStep(3);
    requestAnimationFrame(() => heading.current?.focus());
  }

  function field(key: keyof FormState) {
    return {
      id: key,
      "aria-invalid": Boolean(errors[key]),
      "aria-describedby": errors[key] ? key + "-error" : undefined,
    };
  }

  function error(key: keyof FormState) {
    return errors[key] && <span className="error" id={key + "-error"}>{errors[key]}</span>;
  }

  return (
    <>
      <header>
        <div className="frame bar">
          <div className="brand">
            <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
              <rect width="34" height="34" rx="8" fill="currentColor"/>
              <path d="M8 10H22A4 4 0 0 1 22 18H12A4 4 0 0 0 12 26H20M18 22L22 26 18 30" fill="none" stroke="white" strokeWidth="2.5" transform="translate(0 -2)"/>
              <circle cx="8" cy="8" r="3" fill="#ffe381"/>
            </svg>
            Workflow intake
          </div>
          <span className="stamp">Local prototype</span>
        </div>
      </header>
      <main className="frame" data-deployment-marker="intake-revival-2026-07-26">
        <div className="hero">
          <div>
            <h1>Build a workflow brief.</h1>
            <p>Use fictional details. Nothing is sent, and no one will be contacted.</p>
          </div>
          {step === 1 && JSON.stringify(form) === JSON.stringify(initialState) ? (
            <button className="secondary" onClick={() => { setForm(example); go(1); }}>Try a sample workflow</button>
          ) : (
            <a className="secondary jump" href="#preview">{result ? "Read the brief" : "View draft"}</a>
          )}
        </div>
        <div className="desk">
          <section className="editor" id="editor" aria-labelledby="step">
            <ol className="tabs" aria-label="Intake progress">
              {["Workflow", "Contact", "Review"].map((label, index) => (
                <li key={label} aria-current={step === index + 1 ? "step" : undefined}>
                  <span>{index + 1}</span>{label}
                </li>
              ))}
            </ol>
            <h2 id="step" tabIndex={-1} ref={heading}>
              {step === 1 ? "Map the work" : step === 2 ? "Add a sample contact" : "Your brief is ready"}
            </h2>
            {!result ? (
              <form autoComplete="off" onSubmit={advance} noValidate>
                {step === 1 ? (
                  <>
                    {prompts.map(({ key, label, hint, min }) => (
                      <div key={key}>
                        <div className="line">
                          <label htmlFor={key}>{label}</label>
                          <span className="count">{clean(form[key]).length < min ? min + " characters min." : "Ready"}</span>
                        </div>
                        <textarea {...field(key)} required rows={key === "currentWorkflow" ? 3 : 2} placeholder={hint} value={form[key]} onChange={e => edit(key, e.target.value)}/>
                        {error(key)}
                      </div>
                    ))}
                    <div className="pair">
                      <div>
                        <label htmlFor="industry">Industry</label>
                        <select {...field("industry")} required value={form.industry} onChange={e => edit("industry", e.target.value)}>
                          <option value="">Select an industry</option>
                          {industries.map(value => <option key={value}>{value}</option>)}
                        </select>
                        {error("industry")}
                      </div>
                      <div>
                        <label htmlFor="urgency">Urgency</label>
                        <select id="urgency" value={form.urgency} onChange={e => edit("urgency", e.target.value as Urgency)}>
                          <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
                        </select>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <label htmlFor="fullName">Full name</label>
                      <input {...field("fullName")} required value={form.fullName} onChange={e => edit("fullName", e.target.value)}/>
                      {error("fullName")}
                    </div>
                    <div>
                      <label htmlFor="email">Work email</label>
                      <input {...field("email")} type="email" required placeholder="sample@example.com" value={form.email} onChange={e => edit("email", e.target.value)}/>
                      {error("email")}
                    </div>
                    <div className="pair">
                      <div>
                        <label htmlFor="companyName">Company <small>(optional)</small></label>
                        <input id="companyName" value={form.companyName} onChange={e => edit("companyName", e.target.value)}/>
                      </div>
                      <div>
                        <label htmlFor="teamSize">Team size <small>(optional)</small></label>
                        <select id="teamSize" value={form.teamSize} onChange={e => edit("teamSize", e.target.value)}>
                          <option value="">Select size</option>
                          {["1", "2-10", "11-50", "51-200", "200+"].map(value => <option key={value}>{value}</option>)}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="phone">Phone <small>(optional)</small></label>
                      <input type="tel" id="phone" value={form.phone} onChange={e => edit("phone", e.target.value)}/>
                    </div>
                    <div>
                      <label className="check">
                        <input {...field("consent")} required type="checkbox" checked={form.consent} onChange={e => edit("consent", e.target.checked)}/>
                        Simulate permission to follow up with this fictional contact.
                      </label>
                      {error("consent")}
                    </div>
                  </>
                )}
                <div className="actions">
                  {step === 2 && <button type="button" className="secondary" onClick={() => go(1)}>Back</button>}
                  <button className="primary" type="submit">{step === 1 ? "Next: contact" : "Generate brief"} <span aria-hidden="true">→</span></button>
                </div>
              </form>
            ) : (
              <>
                <p>This is a local preview. No intake was submitted.</p>
                <div className="first">
                  <h3>Suggested first step</h3>
                  <p>{result.firstStep}</p>
                </div>
                <details>
                  <summary>Inspect normalized JSON</summary>
                  <pre tabIndex={0}>{JSON.stringify(result.payload, null, 2)}</pre>
                </details>
                <div className="actions">
                  <button className="secondary" onClick={() => go(2)}>Edit details</button>
                  <button className="primary" onClick={() => { setForm(initialState); go(1); }}>Start over</button>
                </div>
              </>
            )}
          </section>
          <aside id="preview" aria-label="Workflow summary" tabIndex={-1}>
            <div className="paper">
              <div className="line">
                <span className="stamp">{result ? "Brief" : "Live draft"}</span>
                <span className="file">WF / 01</span>
              </div>
              <h2>{form.industry || "Workflow"} brief</h2>
              <svg className="route" aria-hidden="true" viewBox="0 0 356 94" fill="none" stroke="currentColor" strokeWidth="2.25">
                <path strokeDasharray="5 4" d="M57 52H96Q110 52 110 38T124 24H174M201 32H240Q254 32 254 46T268 60H301"/>
                <g transform="rotate(-9 36 48)">
                  <path fill="white" d="M14 17H49L60 28V78H14Z"/>
                  <path d="M49 17V29H60M22 40H49M22 48H49M22 56H39"/>
                </g>
                <path d="M164 12H202V22L190 35 202 49V59H164V49L176 35 164 22Z" fill="#ffe381"/>
                <path d="M157 12H209M157 59H209M172 21H194L183 30Z" fill="currentColor"/>
                <circle cx="319" cy="57" r="25" fill="currentColor"/>
                <path stroke="white" strokeWidth="4" d="m306 56 9 9 17-18"/>
              </svg>
              <dl>
                <dt>Current workflow</dt><dd>{clean(form.currentWorkflow) || "Your process will appear here."}</dd>
                <dt>Bottleneck</dt><dd>{clean(form.biggestBottleneck) || "Where the work gets stuck."}</dd>
                <dt>Target outcome</dt><dd>{clean(form.desiredOutcome) || "The change you want to see."}</dd>
              </dl>
              <div className="line foot"><span>Urgency</span><strong>{form.urgency}</strong></div>
            </div>
            <a href="#editor" className="back">{result ? "Back to review" : "Back to form"}</a>
          </aside>
        </div>
      </main>
    </>
  );
}

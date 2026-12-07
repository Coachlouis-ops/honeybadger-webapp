import { steps } from "@/lib/steps";

export function Steps() {
  return (
    <div className="steps">
      {steps.map((step, index) => (
        <div key={step.n} style={{ display: "contents" }}>
          <article className={`step step-${step.n}`}>
            <div className="step-num">{step.n}</div>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </article>
          {index < steps.length - 1 ? (
            <div className="arrow-down" aria-hidden="true">
              ↓
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

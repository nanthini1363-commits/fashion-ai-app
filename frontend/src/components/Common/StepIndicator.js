import React from "react";

export default function StepIndicator({ steps, current }) {
  return (
    <div className="steps">
      {steps.map((s, i) => (
        <div key={s} className="step-item">
          <div className={`step-circle${i < current ? " done" : i === current ? " active" : ""}`}>
            {i < current ? "✓" : i + 1}
          </div>
          <span className={`step-label${i < current ? " done" : i === current ? " active" : ""} hide-mob`}>
            {s}
          </span>
          {i < steps.length - 1 && (
            <div className={`step-line${i < current ? " done" : ""}`} />
          )}
        </div>
      ))}
    </div>
  );
}

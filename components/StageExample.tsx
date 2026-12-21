"use client";

import { useState } from "react";

// This example illustrates one validation rule. No CRM data or calls are involved.
export function StageExample() {
  const [hasNextStep, setHasNextStep] = useState(false);
  return (
    <aside className="stage-example" aria-labelledby="example-heading">
      <div className="stage-topline">
        <span className="eyebrow">
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor"
            strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M10 1.7 17 4.5v4.7c0 4.2-3 7.1-7 9.1-4-2-7-4.9-7-9.1V4.5Z" />
            <path d="m6.7 9.7 2.1 2.1 4.6-4.6" />
          </svg>
          Salesforce
        </span>
        <span className="stage-label">Simulation</span>
      </div>
      <h2 id="example-heading">Can the deal advance?</h2>
      <p className="stage-context">
        An agent tries to move a deal from Prospecting to Qualification. Salesforce requires a next step.
      </p>
      <fieldset>
        <legend>Next Step</legend>
        <div className="stage-choices">
          {["Leave blank", "Schedule a call"].map((label, index) => (
            <label key={label}>
              <input type="radio" name="next-step" checked={hasNextStep === (index === 1)}
                onChange={() => setHasNextStep(index === 1)} />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="stage-result" data-allowed={hasNextStep} role="status" aria-atomic="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <path d={hasNextStep ? "m7.8 12 2.8 2.7 5.7-5.6" : "M6 6l12 12"} />
        </svg>
        <div>
          <strong>{hasNextStep ? "Update allowed" : "Update blocked"}</strong>
          <p>Saved stage · {hasNextStep ? "Qualification" : "Prospecting"}</p>
        </div>
      </div>
    </aside>
  );
}

import type { ReactNode } from "react";

type Props = {
  id: string;
  label: string;
  hint?: string;
  problem?: string;
  /** Gets the ids of the hint and the error, to pass on as aria-describedby. */
  children: (a11y: { id: string; "aria-invalid": true | undefined; "aria-describedby": string | undefined }) => ReactNode;
};

export function Field({ id, label, hint, problem, children }: Props) {
  const about = [hint && `${id}-hint`, problem && `${id}-problem`].filter(Boolean).join(" ");
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children({ id, "aria-invalid": problem ? true : undefined, "aria-describedby": about || undefined })}
      {hint && (
        <p id={`${id}-hint`} className="note">
          {hint}
        </p>
      )}
      <Problem id={id} text={problem} />
    </div>
  );
}

export function Problem({ id, text }: { id: string; text?: string }) {
  if (!text) return null;
  return (
    <p id={`${id}-problem`} className="problem">
      {text}
    </p>
  );
}

/** What every field for a mobile number has in common. */
export const phoneInput = { type: "tel", inputMode: "tel", dir: "ltr", placeholder: "۰۹۱۲ ۰۰۰ ۰۰۰۰" } as const;

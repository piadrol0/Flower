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
    <div>
      <label htmlFor={id} className="mb-1.5 block font-medium text-wine">
        {label}
      </label>
      {children({ id, "aria-invalid": problem ? true : undefined, "aria-describedby": about || undefined })}
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-soft">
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
    <p id={`${id}-problem`} className="mt-1.5 text-[0.95rem] font-medium text-[#a3263f]">
      {text}
    </p>
  );
}

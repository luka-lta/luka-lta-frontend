import { Fragment, type ReactNode } from "react"
import { cn } from "@/lib/utils"

export interface CaseLabelField {
  term: string;
  value: ReactNode;
}

interface CaseLabelProps {
  fields: CaseLabelField[];
  className?: string;
  /** Fließtext-Werte in Sora statt Mono: Mono bleibt Daten vorbehalten */
  hasProseValues?: boolean;
}

/** Museumsschild einer Vitrine: feste Felder in fester Reihenfolge */
export function CaseLabel({ fields, className, hasProseValues = false }: CaseLabelProps) {
  return (
    <dl className={cn("case-label grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5", className)}>
      {fields.map((field) => (
        <Fragment key={field.term}>
          <dt className="text-muted-foreground">{field.term}</dt>
          <dd className={cn("text-foreground", hasProseValues && "font-sans text-sm tracking-normal")}>{field.value}</dd>
        </Fragment>
      ))}
    </dl>
  );
}

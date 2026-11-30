import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
export function ReferencePage({
  label,
  title,
  introduction,
  children,
}: {
  label: string;
  title: string;
  introduction?: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-6xl px-6 md:px-10 py-10 md:py-16">
      <header className="mb-10 md:mb-14">
        <p className="small-caps text-[10px] text-muted-foreground mb-5">{label}</p>
        <h1 className="font-display text-3xl md:text-5xl leading-tight break-words">{title}</h1>
        {introduction && (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {introduction}
          </p>
        )}
      </header>
      {children}
    </div>
  );
}
export function SourceLink({
  work,
  chapter,
  children,
}: {
  work: string;
  chapter: string;
  children: ReactNode;
}) {
  return (
    <Link
      to="/library/$work/$chapter"
      params={{ work, chapter }}
      className="underline decoration-border underline-offset-4 hover:text-ink"
    >
      {children}
    </Link>
  );
}

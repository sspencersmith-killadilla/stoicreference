import { ShareBar } from "./share/ShareBar";

type Props = {
  text: string;
  author: string;
  source: string;
  /** Permalink path on this site, e.g. /q/ma-4-7. Optional for non-canonical passages. */
  permalinkPath?: string;
  /** Optional interpretation to include in the copied text. */
  interpretation?: string;
};

export function ShareQuote(p: Props) {
  const head = `"${p.text}"\n— ${p.author}, ${p.source}`;
  return (
    <ShareBar
      title={`${p.author} — ${p.source}`}
      text={head}
      path={p.permalinkPath}
      copyText={p.interpretation ? `${head}\n\nModern reading: ${p.interpretation}` : head}
      image={{ text: p.text, author: p.author, source: p.source }}
    />
  );
}

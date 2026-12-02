import { useState } from "react";
import { Button } from "@/components/ui/button";
import { citationText, type ReceptionParallel } from "@/data/reception";

export function CopyCitation({ parallel }: { parallel: ReceptionParallel }) {
  const [status, setStatus] = useState("");
  async function copy() {
    const { plain, markdown } = citationText(parallel);
    try {
      if (typeof ClipboardItem !== "undefined" && navigator.clipboard.write) {
        await navigator.clipboard.write([
          new ClipboardItem({
            "text/plain": new Blob([`${plain}\n\n${markdown}`], { type: "text/plain" }),
          }),
        ]);
      } else await navigator.clipboard.writeText(`${plain}\n\n${markdown}`);
      setStatus("Citation copied (plain text and Markdown).");
    } catch {
      setStatus("Copy failed. Select the passage to copy it manually.");
    }
  }
  return (
    <span className="inline-flex items-center gap-3">
      <Button variant="outline" size="sm" onClick={copy}>
        Copy Citation
      </Button>
      <span role="status" className="text-xs text-muted-foreground">
        {status}
      </span>
    </span>
  );
}

import { useEffect, useState } from "react";
import { Volume2, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
export function ReadAloud({ text }: { text: string }) {
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    setSupported("speechSynthesis" in window);
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, [text]);
  function play() {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    speech.rate = 0.9;
    speech.onend = () => setSpeaking(false);
    speech.onerror = (e) => {
      setSpeaking(false);
      if (e.error !== "canceled" && e.error !== "interrupted")
        setError("Read-aloud is unavailable in this browser.");
    };
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
    setSpeaking(true);
    setError("");
  }
  return (
    <span className="inline-flex items-center gap-2">
      <Button
        variant="ghost"
        size="icon"
        disabled={!supported}
        aria-label={speaking ? "Stop reading" : "Read aloud"}
        title={speaking ? "Stop reading" : "Read aloud"}
        onClick={play}
      >
        {speaking ? <Square /> : <Volume2 />}
      </Button>
      {error && (
        <span role="status" className="text-xs text-muted-foreground">
          {error}
        </span>
      )}
    </span>
  );
}

"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Props = {
  words: string[];
  typeSpeed?: number; // ms per character
  deleteSpeed?: number;
  holdMs?: number; // pause after fully typed
  startDelay?: number;
  className?: string;
  cursorClassName?: string;
  loop?: boolean; // if false, types each once and stops on the last
};

export function Typewriter({
  words,
  typeSpeed = 55,
  deleteSpeed = 28,
  holdMs = 1500,
  startDelay = 200,
  className,
  cursorClassName,
  loop = true
}: Props) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [phase, setPhase] = useState<"idle" | "typing" | "holding" | "deleting" | "done">("idle");

  useEffect(() => {
    const t = setTimeout(() => setPhase("typing"), startDelay);
    return () => clearTimeout(t);
  }, [startDelay]);

  useEffect(() => {
    if (phase === "idle" || phase === "done") return;

    const word = words[wordIndex] ?? "";

    if (phase === "typing") {
      if (text === word) {
        const t = setTimeout(() => setPhase("holding"), 30);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => {
        setText(word.slice(0, text.length + 1));
      }, typeSpeed + Math.random() * 30);
      return () => clearTimeout(t);
    }

    if (phase === "holding") {
      const last = wordIndex === words.length - 1;
      if (!loop && last) {
        setPhase("done");
        return;
      }
      const t = setTimeout(() => setPhase("deleting"), holdMs);
      return () => clearTimeout(t);
    }

    if (phase === "deleting") {
      if (text === "") {
        setWordIndex((wordIndex + 1) % words.length);
        setPhase("typing");
        return;
      }
      const t = setTimeout(() => {
        setText(text.slice(0, -1));
      }, deleteSpeed);
      return () => clearTimeout(t);
    }
  }, [phase, text, wordIndex, words, typeSpeed, deleteSpeed, holdMs, loop]);

  return (
    <span className={cn("inline-flex items-baseline", className)}>
      <span>{text}</span>
      <span
        aria-hidden
        className={cn(
          "ml-[2px] inline-block w-[2px] translate-y-[2px] bg-[hsl(var(--accent))] blink",
          cursorClassName
        )}
        style={{ height: "1em" }}
      />
    </span>
  );
}

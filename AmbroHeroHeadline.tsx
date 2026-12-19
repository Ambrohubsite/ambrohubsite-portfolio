/*
 * AMBROHUB hero headline — cinematic word-by-word reveal with a cyan
 * energy underline. A mounted-state flag triggers the CSS keyframe
 * animation after hydration so it renders reliably on every mobile
 * device, tablet, and desktop browser.
 */

import { useEffect, useState } from "react";

type WordDef = { text: string; cyan?: boolean; line: number; delay: number };

const WORDS: WordDef[] = [
  { text: "I", line: 0, delay: 0.15 },
  { text: "BUILD", line: 0, delay: 0.28 },
  { text: "DIGITAL", line: 0, delay: 0.41 },
  { text: "EXPERIENCES", line: 1, delay: 0.54 },
  { text: "THAT", line: 1, delay: 0.67 },
  { text: "TURN", cyan: true, line: 2, delay: 0.8 },
  { text: "CLICKS", cyan: true, line: 2, delay: 0.93 },
  { text: "INTO", cyan: true, line: 3, delay: 1.06 },
  { text: "CLIENTS.", cyan: true, line: 3, delay: 1.19 },
];

const LINE_INDICES = [0, 1, 2, 3];

export function AmbroHeroHeadline() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Defer to the next frame so the animation starts after hydration on
    // every device (some mobile browsers skip animations applied during SSR).
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div className={`ambro-hero w-full max-w-[1000px] text-left${ready ? " is-ready" : ""}`}>
      <h1 aria-label="I build digital experiences that turn clicks into clients.">
        {LINE_INDICES.map((lineNum) => {
          const wordsInLine = WORDS.filter((w) => w.line === lineNum);
          return (
            <span className="line" key={lineNum}>
              {wordsInLine.map((word) => (
                <span
                  key={word.text}
                  className={`word${word.cyan ? " cyan" : ""}`}
                  style={{ animationDelay: `${word.delay}s` }}
                >
                  {word.text}
                </span>
              ))}
            </span>
          );
        })}
      </h1>
      <span className="energy-line" />
    </div>
  );
}

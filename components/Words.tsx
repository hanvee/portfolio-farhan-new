import { Fragment } from "react";

/**
 * Splits a heading into inline-block words so GSAP can reveal them one by one.
 * Spaces stay real text nodes outside the spans, so wrapping and spacing at rest
 * are the same as plain text.
 */
export function Words({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span data-w="">{word}</span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

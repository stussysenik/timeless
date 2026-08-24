import { scoreRingInner } from "~/core/format";

interface Props {
  score: number;
  size?: "sm" | "md" | "lg";
}

/** Longevity score rendered as an SVG ring. The SVG markup is generated
 *  deterministically by the core (scoreRingInner) and injected via innerHTML. */
export function ScoreRing(props: Props) {
  const cls =
    props.size === "sm"
      ? "score-ring score-ring--sm"
      : props.size === "lg"
        ? "score-ring score-ring--lg"
        : "score-ring";
  return <span class={cls} innerHTML={scoreRingInner(props.score)} />;
}

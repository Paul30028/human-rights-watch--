import { highlightKeyword, HighlightPart } from "@/lib/highlightKeyword";

interface HighlightedTextProps {
  text: string;
  keyword: string;
  className?: string;
  highlightClassName?: string;
}

export default function HighlightedText({
  text,
  keyword,
  className = "",
  highlightClassName = "bg-yellow-200 font-bold",
}: HighlightedTextProps) {
  const parts = highlightKeyword(text, keyword);

  return (
    <span className={className}>
      {parts.map((part, idx) =>
        part.isHighlight ? (
          <span key={idx} className={highlightClassName}>
            {part.text}
          </span>
        ) : (
          <span key={idx}>{part.text}</span>
        )
      )}
    </span>
  );
}

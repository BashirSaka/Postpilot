import { useEffect, useState } from "react";

export default function TextType({
  text,
  as: Tag = "span",
  className = "",
  typingSpeed = 100,
  deletingSpeed = 60,
  pauseDuration = 1800,
  showCursor = true,
  cursorCharacter = "|",
}) {
  const words = Array.isArray(text) ? text : [text];
  const [wordIndex, setWordIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const word = words[wordIndex % words.length];

  useEffect(() => {
    let delay = deleting ? deletingSpeed : typingSpeed;
    if (!deleting && length === word.length) delay = pauseDuration;

    const timer = setTimeout(() => {
      if (!deleting && length < word.length) {
        setLength(length + 1);
      } else if (!deleting) {
        setDeleting(true);
      } else if (length > 0) {
        setLength(length - 1);
      } else {
        setDeleting(false);
        setWordIndex((i) => i + 1);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [word, length, deleting, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <Tag className={className}>
      {word.slice(0, length)}
      {showCursor && <span className="animate-pulse">{cursorCharacter}</span>}
    </Tag>
  );
}

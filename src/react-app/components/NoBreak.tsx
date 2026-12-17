/** Evita que "E-commerce.BR" quebre a linha no hífen. */
export default function NoBreak({ text, word = 'E-commerce.BR' }: { text: string; word?: string }) {
  const parts = text.split(word);
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && <span className="whitespace-nowrap">{word}</span>}
        </span>
      ))}
    </>
  );
}

// Shows the client's message and highlights the quoted words.
export default function OriginalText({ text, point }) {
  // Array.from keeps positions correct even when the message has emojis
  const chars = Array.from(text);
  const show = point && point.start !== null;
  return (
    <section className="card">
      <h2>Original request</h2>
      <p className="original">
        {show ? (
          <>
            {chars.slice(0, point.start).join("")}
            <mark>{chars.slice(point.start, point.end).join("")}</mark>
            {chars.slice(point.end).join("")}
          </>
        ) : (
          text
        )}
      </p>
    </section>
  );
}

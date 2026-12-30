// Vague words. Nothing is chosen until the client's answer is entered.
export default function ForkCards({ forks, onChoose }) {
  if (forks.length === 0) return null;
  return (
    <section className="card">
      <h2>Fork Cards: what does the client mean?</h2>
      {forks.map((f) => (
        <div key={f.id} className="point">
          <b>“{f.word}”</b>
          <div>
            {f.options.map((option) => (
              <button
                key={option}
                className={f.choice === option ? "chosen" : "plain"}
                onClick={() => onChoose(f.id, option)}
              >
                {option}
              </button>
            ))}
          </div>
          <input
            placeholder="Or write the client's own answer"
            value={f.choice}
            onChange={(e) => onChoose(f.id, e.target.value)}
          />
        </div>
      ))}
    </section>
  );
}

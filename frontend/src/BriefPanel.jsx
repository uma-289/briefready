import { CATEGORIES } from "./brief";

// The editable brief, grouped by category.
export default function BriefPanel({ points, onSelect, onChange }) {
  return (
    <section className="card">
      <h2>Brief</h2>
      {CATEGORIES.map((category) => {
        const list = points.filter((p) => p.category === category);
        return (
          <div key={category}>
            <h3>{category}</h3>
            {list.length === 0 && <p className="muted">To be confirmed</p>}
            {list.map((p) => (
              <div key={p.id} className="point" onClick={() => onSelect(p.id)}>
                <span className={"tag " + p.label}>{p.label}</span>
                {p.edited && <span className="tag edited">Edited by user</span>}
                <textarea
                  rows="2"
                  value={p.text}
                  onFocus={() => onSelect(p.id)}
                  onChange={(e) => onChange(p.id, { text: e.target.value, edited: true })}
                />
                <label>
                  Status:{" "}
                  <select
                    value={p.label}
                    onChange={(e) => onChange(p.id, { label: e.target.value, edited: true })}
                  >
                    <option>Confirmed</option>
                    <option>Unclear</option>
                    <option>Missing</option>
                  </select>
                </label>
                {p.quote && <small>Quote: “{p.quote}”</small>}
                {p.note && <small className="note">{p.note}</small>}
              </div>
            ))}
          </div>
        );
      })}
    </section>
  );
}

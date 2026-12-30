import { useState } from "react";

// Paste the client's reply and settle conflicts.
export default function ReplyMerge({ busy, conflicts, onMerge, onResolve }) {
  const [reply, setReply] = useState("");
  return (
    <section className="card">
      <h2>Reply Merge</h2>
      <textarea
        rows="4"
        placeholder="Paste the client's reply here"
        value={reply}
        onChange={(e) => setReply(e.target.value)}
      />
      <button disabled={busy || reply.trim().length < 2} onClick={() => onMerge(reply)}>
        {busy ? "Working..." : "Merge reply"}
      </button>
      {conflicts.map((c) => (
        <div key={c.point_id} className="conflict">
          <b>Conflict: please choose</b>
          <p>Before: {c.old_text} {c.old_quote && <i>(“{c.old_quote}”)</i>}</p>
          <p>Reply: {c.text} <i>(“{c.reply_quote}”)</i></p>
          {c.negated && <p>Check carefully: a “no” or “not” is near these words.</p>}
          <button onClick={() => onResolve(c, false)}>Keep before</button>
          <button onClick={() => onResolve(c, true)}>Use reply</button>
        </div>
      ))}
    </section>
  );
}

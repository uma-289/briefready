import { useEffect, useState } from "react";
import { post } from "./api";
import { briefText } from "./brief";
import OriginalText from "./OriginalText";
import BriefPanel from "./BriefPanel";
import ForkCards from "./ForkCards";
import ReplyMerge from "./ReplyMerge";
import "./App.css";

const EMPTY = { text: "", points: [], forks: [], questions: [], conflicts: [], done: false };
const KEY = "briefready-draft";

function loadDraft() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || EMPTY;
  } catch {
    return EMPTY;
  }
}

export default function App() {
  const [draft, setDraft] = useState(loadDraft);
  const [selected, setSelected] = useState(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState("");
  const { text, points, forks, questions, conflicts, done } = draft;

  // The draft stays only in this browser
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(draft));
    } catch {
      // storage is blocked: the app still works
    }
  }, [draft]);

  const update = (changes) => setDraft((d) => ({ ...d, ...changes }));

  const changePoint = (id, changes) =>
    setDraft((d) => ({
      ...d,
      points: d.points.map((p) => (p.id === id ? { ...p, ...changes } : p)),
    }));

  async function run(task) {
    setBusy(true);
    setMessage("");
    try {
      await task();
    } catch (error) {
      setMessage(error.message);
    }
    setBusy(false);
  }

  const analyze = () =>
    run(async () => {
      const data = await post("/api/analyze", { text });
      update({ ...data, conflicts: [], done: true });
    });

  const merge = (reply) =>
    run(async () => {
      const data = await post("/api/reply", { reply, points });
      setDraft((d) => ({
        ...d,
        conflicts: data.conflicts,
        points: d.points
          .map((p) => {
            const u = data.updates.find((x) => x.point_id === p.id);
            if (!u) return p;
            return {
              ...p,
              text: u.text,
              label: u.negated ? "Unclear" : "Confirmed",
              quote: "",
              start: null,
              end: null,
              note: `From reply: "${u.reply_quote}"`,
            };
          })
          .concat(data.new_points),
      }));
      const count = data.updates.length + data.new_points.length;
      setMessage(`${count} point(s) updated, ${data.conflicts.length} conflict(s).`);
    });

  function resolve(conflict, useReply) {
    if (useReply) {
      changePoint(conflict.point_id, {
        text: conflict.text,
        label: "Confirmed",
        quote: "",
        start: null,
        end: null,
        note: `From reply: "${conflict.reply_quote}"`,
      });
    }
    update({ conflicts: conflicts.filter((c) => c.point_id !== conflict.point_id) });
  }

  async function copy(value, buttonName) {
  try {
    await navigator.clipboard.writeText(value);
    setCopied(buttonName);
    setMessage("Copied successfully!");

    setTimeout(() => {
      setCopied("");
    }, 2000);
  } catch {
    setMessage("Copy failed. Please select the text and copy it.");
  }
}

  const blocked =
    conflicts.length > 0 ||
    points.some((p) => p.label !== "Confirmed" && ["Deliverables", "Features", "Dates"].includes(p.category)) ||
    forks.some((f) => !f.choice);

  return (
    <main>
      <h1>BriefReady</h1>
      <p>Turn a client message into a clear brief, without guessing.</p>

      <section className="card">
        <textarea
          rows="5"
          maxLength="4000"
          placeholder="Paste the client's request here"
          value={text}
          onChange={(e) => setDraft({ ...EMPTY, text: e.target.value })}
        />
        <p className="muted">
          Remove phone numbers, passwords and private details. Your text is sent to an AI service (Groq).
        </p>
        <button disabled={busy || text.trim().length < 10} onClick={analyze}>
          {busy ? "Working..." : "Analyze request"}
        </button>
        <button className="plain" onClick={() => setDraft(EMPTY)}>Clear</button>
      </section>

      {message && <p className="message" role="status">{message}</p>}

      {done && (
        <>
          <p className={blocked ? "status wait" : "status ready"}>
            {blocked ? "Not ready: some points need the client's answer." : "Ready: work can start."}
          </p>

          <div className="columns">
            <OriginalText text={text} point={points.find((p) => p.id === selected)} />
            <BriefPanel points={points} onSelect={setSelected} onChange={changePoint} />
          </div>

          <ForkCards
            forks={forks}
            onChoose={(id, choice) =>
              update({ forks: forks.map((f) => (f.id === id ? { ...f, choice } : f)) })
            }
          />

          <section className="card">
            <h2>Questions for the client (most important first)</h2>
            <ol>
              {questions.map((q, i) => (
                <li key={i}>{q.priority === 1 && <b>[Blocking] </b>}{q.text}</li>
              ))}
            </ol>
            <button onClick={() => copy(questions.map((q, i) => `${i + 1}. ${q.text}`).join("\n"), "questions")}>
  {copied === "questions" ? "✓ Copied!" : "Copy questions"}
</button>
          </section>

          <ReplyMerge busy={busy} conflicts={conflicts} onMerge={merge} onResolve={resolve} />

          <section className="card">
            <h2>Final brief and checklist</h2>
            <pre>{briefText(points, forks)}</pre>
            <button onClick={() => copy(briefText(points, forks), "brief")}>
  {copied === "brief" ? "✓ Copied!" : "Copy brief"}
</button>
          </section>
        </>
      )}
    </main>
  );
}

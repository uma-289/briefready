export const CATEGORIES = [
  "Deliverables", "Features", "Content", "Constraints", "Dates", "Responsibilities",
];

// Builds the text that the user copies. Only Confirmed points are written as facts.
export function briefText(points, forks) {
  let out = "PROJECT BRIEF\n";
  for (const category of CATEGORIES) {
    out += `\n${category}\n`;
    const list = points.filter((p) => p.category === category);
    const done = list.filter((p) => p.label === "Confirmed");
    done.forEach((p) => {
      out += `- ${p.text}${p.edited ? " (Edited by user)" : ""}\n`;
    });
    if (done.length === 0 || done.length < list.length) out += "- To be confirmed\n";
  }
  if (forks.length) {
    out += "\nMeanings\n";
    forks.forEach((f) => {
      out += `- ${f.word}: ${f.choice || "To be confirmed"}\n`;
    });
  }
  out += "\nCHECKLIST\n";
  points
    .filter((p) => p.label === "Confirmed" && ["Deliverables", "Features"].includes(p.category))
    .forEach((p) => {
      out += `[ ] ${p.text}\n`;
    });
  return out;
}

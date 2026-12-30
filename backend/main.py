"""BriefReady backend. Run with: uvicorn main:app --reload"""
import json
import os
import time

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from ai import ANALYZE_PROMPT, REPLY_PROMPT, ask_ai
from prooflock import find_quote, is_negated

load_dotenv()
app = FastAPI(title="BriefReady API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)

CATEGORIES = ["Deliverables", "Features", "Content", "Constraints",
              "Dates", "Responsibilities"]
recent_calls = {}


class AnalyzeInput(BaseModel):
    text: str = Field(min_length=10, max_length=4000)


class ReplyInput(BaseModel):
    reply: str = Field(min_length=2, max_length=4000)
    points: list[dict] = Field(max_length=60)


def limit_rate(request: Request):
    """Allow 6 AI calls per minute from one address."""
    forwarded = request.headers.get("x-forwarded-for", "")
    ip = forwarded.split(",")[-1].strip() or request.client.host
    now = time.time()
    calls = [t for t in recent_calls.get(ip, []) if now - t < 60]
    if len(calls) >= 6:
        raise HTTPException(429, "Too many requests. Please wait one minute.")
    recent_calls[ip] = calls + [now]


async def safe_ask(prompt, text):
    try:
        data = await ask_ai(prompt, text)
        if not isinstance(data, dict):
            raise ValueError("AI did not return an object")
        return data
    except Exception as error:
        print("AI error:", error)
        raise HTTPException(502, "The AI service failed. Please try again.")


def items(data, key):
    """Return only the well-formed entries of an AI list."""
    value = data.get(key)
    return [v for v in value if isinstance(v, dict)] if isinstance(value, list) else []


def check_point(source, raw, point_id):
    """Apply Proof Lock to one point suggested by the AI."""
    category = raw.get("category")
    point = {
        "id": point_id,
        "category": category if category in CATEGORIES else "Features",
        "text": str(raw.get("text") or ""),
        "label": raw.get("label") if raw.get("label") in
                 ("Confirmed", "Unclear", "Missing") else "Unclear",
        "quote": str(raw.get("quote") or ""),
        "start": None, "end": None, "note": "", "edited": False,
    }
    if point["label"] == "Missing":
        point["quote"] = ""
        return point
    span = find_quote(source, point["quote"])
    if span is None:
        point.update(label="Unclear", quote="",
                     note="No matching words found. Please check.")
        return point
    point["start"], point["end"] = span
    point["quote"] = source[span[0]:span[1]]
    if is_negated(source, span[0], point["quote"]):
        point.update(label="Unclear",
                     note="A word like 'no' or 'not' is near these words.")
    return point


@app.get("/api/health")
def health():
    return {"ok": True}


@app.post("/api/analyze")
async def analyze(data: AnalyzeInput, request: Request):
    limit_rate(request)
    result = await safe_ask(ANALYZE_PROMPT, data.text)
    points = [check_point(data.text, raw, f"p{i}")
              for i, raw in enumerate(items(result, "points"), 1)]
    forks = []
    for raw in items(result, "forks"):
        span = find_quote(data.text, str(raw.get("quote") or raw.get("word") or ""))
        options = raw.get("options")
        if span and isinstance(options, list) and len(options) >= 2:
            forks.append({"id": f"f{len(forks) + 1}",
                          "word": str(raw.get("word") or ""),
                          "options": [str(o) for o in options[:3]],
                          "choice": ""})
    questions = []
    for raw in items(result, "questions"):
        priority = raw.get("priority")
        questions.append({"text": str(raw.get("text") or ""),
                          "priority": priority if priority in (1, 2, 3) else 2})
    questions.sort(key=lambda q: q["priority"])
    return {"points": points, "forks": forks, "questions": questions[:8]}


@app.post("/api/reply")
async def merge_reply(data: ReplyInput, request: Request):
    limit_rate(request)
    old = {p.get("id"): p for p in data.points}
    brief = [{k: p.get(k) for k in ("id", "category", "text", "label")}
             for p in data.points]
    message = json.dumps({"points": brief, "reply": data.reply})
    result = await safe_ask(REPLY_PROMPT, message)

    updates, conflicts = [], []
    for raw in items(result, "updates"):
        point = old.get(raw.get("point_id"))
        span = find_quote(data.reply, str(raw.get("quote") or ""))
        if point is None or span is None:
            continue  # Proof Lock: ignore anything the reply does not say
        quote = data.reply[span[0]:span[1]]
        change = {"point_id": point["id"], "text": str(raw.get("text") or quote),
                  "reply_quote": quote,
                  "negated": is_negated(data.reply, span[0], quote)}
        # Any change to a Confirmed point must be approved by the user
        if raw.get("conflict") or point.get("label") == "Confirmed":
            change["old_text"] = point.get("text", "")
            change["old_quote"] = point.get("quote", "")
            conflicts.append(change)
        else:
            updates.append(change)

    new_points = []
    for i, raw in enumerate(items(result, "new_points"), 1):
        span = find_quote(data.reply, str(raw.get("quote") or ""))
        if span:
            quote = data.reply[span[0]:span[1]]
            point = check_point(data.reply, {**raw, "label": "Confirmed"},
                                f"r{int(time.time())}-{i}")
            point.update(start=None, end=None, note=f'From reply: "{quote}"')
            new_points.append(point)
    return {"updates": updates, "conflicts": conflicts, "new_points": new_points}

"""Proof Lock: a quote is accepted only if it is really in the text."""
import re

NEGATIONS = r"\b(no|not|never|without|don't|dont|doesn't|won't)\b"


def find_quote(text, quote):
    """Return (start, end) of the quote in the text, or None.
    Only differences in spaces and capital letters are allowed."""
    words = (quote or "").split()
    if not words:
        return None
    pattern = r"\s+".join(re.escape(word) for word in words)
    # Do not match inside a bigger word ("app" inside "happy")
    if words[0][0].isalnum():
        pattern = r"(?<!\w)" + pattern
    if words[-1][-1].isalnum():
        pattern = pattern + r"(?!\w)"
    match = re.search(pattern, text, re.IGNORECASE)
    return match.span() if match else None


def is_negated(text, start, quote):
    """True if a word like 'no' comes just before the quote."""
    before = re.split(r"[.!?,;\n]", text[:start])[-1].replace("\u2019", "'")
    if re.search(NEGATIONS, quote.replace("\u2019", "'"), re.IGNORECASE):
        return False  # the quote already contains the "no"
    return bool(re.search(NEGATIONS, before, re.IGNORECASE))

from prooflock import find_quote, is_negated

TEXT = "We need a Contact   Page. No online payment. We are happy."


def test_case_and_spaces_are_ignored():
    assert find_quote(TEXT, "contact page") is not None


def test_invented_quote_is_rejected():
    assert find_quote(TEXT, "login page") is None


def test_part_of_a_word_is_rejected():
    assert find_quote(TEXT, "app") is None


def test_negation_is_noticed():
    start, _ = find_quote(TEXT, "online payment")
    assert is_negated(TEXT, start, "online payment")


if __name__ == "__main__":
    for name, test in list(globals().items()):
        if name.startswith("test_"):
            test()
            print("PASS", name)

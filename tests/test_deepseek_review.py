import json
import sys
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import deepseek_review as dr  # noqa: E402

GOOD = {"severity": "P2", "file": "a.md", "line": 3, "title": "Sai số", "detail": "2 + 2 = 5"}


def reply(content, finish="stop"):
    return {"choices": [{"finish_reason": finish, "message": {"content": content}}]}


class Parse(unittest.TestCase):
    def test_clean_and_sorted(self):
        self.assertEqual(dr.parse(reply('{"findings": []}')), [])
        found = dr.parse(reply(json.dumps({"findings": [GOOD, dict(GOOD, severity="P0")]})))
        self.assertEqual([item["severity"] for item in found], ["P0", "P2"])

    def test_broken_reply_is_never_clean(self):
        for bad in (reply('{"findings": []}', "length"), reply("ok"), reply("{}"), reply("[]"), reply(None), {},
                    reply('{"findings": {}}'), reply('{"findings": ["x"]}'),
                    reply(json.dumps({"findings": [dict(GOOD, severity="high")]})),
                    reply(json.dumps({"findings": [dict(GOOD, detail="")]}))):
            with self.subTest(bad=bad), self.assertRaises(dr.ReviewError):
                dr.parse(bad)


class Render(unittest.TestCase):
    def test_marker_footer_and_no_mentions(self):
        text = dr.render([dict(GOOD, detail="hỏi @codex review")], "a" * 40, "m")
        self.assertTrue(text.startswith(dr.marker("a" * 40)))
        self.assertIn("`a.md:3`", text)
        self.assertNotIn("@codex", text)
        self.assertTrue(text.endswith(dr.FOOTER))


class Parts(unittest.TestCase):
    def test_one_group_per_lesson_and_one_for_the_rest(self):
        groups, skipped = dr.parts(["CLAUDE.md", "lessons/README.md", "lessons/P02.spec.md", "lessons/P02/lesson.md",
                                    "lessons/P02/deck-src/p01.js", "lessons/P02/a.pptx", "lessons/P03/slides.json"])
        self.assertEqual(groups, [["CLAUDE.md"],
                                  ["lessons/P02.spec.md", "lessons/P02/lesson.md"], ["lessons/P03/slides.json"]])
        self.assertEqual(skipped, ["lessons/README.md", "lessons/P02/deck-src/p01.js", "lessons/P02/a.pptx"])


class Ask(unittest.TestCase):
    def test_runaway_thinking_is_concluded_from_its_notes(self):
        first = reply("", "length")
        first["choices"][0]["message"]["reasoning_content"] = "GHI CHÉP"
        with mock.patch.object(dr, "call", side_effect=[first, reply(json.dumps({"findings": [GOOD]}))]) as call:
            self.assertEqual(dr.ask("d", "t", "m", "k"), ([GOOD], True))
        self.assertEqual(call.call_args_list[0].kwargs, {"max_tokens": dr.THINK_TOKENS, "reasoning_effort": dr.EFFORT})
        self.assertIn("GHI CHÉP", call.call_args.args[0][-1]["content"])
        with mock.patch.object(dr, "call", side_effect=[first, reply("", "length")]), self.assertRaises(dr.ReviewError):
            dr.ask("d", "t", "m", "k")

    def test_cut_without_notes_is_no_review(self):
        with mock.patch.object(dr, "call", return_value=reply("", "length")), self.assertRaises(dr.ReviewError):
            dr.ask("d", "t", "m", "k")


class Main(unittest.TestCase):
    def test_no_key_is_exit_2(self):
        with mock.patch.dict("os.environ", {}, clear=True), mock.patch("sys.stderr"):
            self.assertEqual(dr.main(["1"]), 2)

    def test_missing_cli_is_no_review(self):
        with self.assertRaises(dr.ReviewError):
            dr.run("no-such-command-here")

    def test_crash_is_not_findings(self):
        with mock.patch.object(dr, "review", side_effect=KeyError("body")), mock.patch("sys.stderr"):
            self.assertEqual(dr.main(["1"]), 2)

    def test_exit_codes(self):
        pull = json.dumps({"head": {"sha": "s"}, "base": {"sha": "b", "ref": "main"}, "title": "t"})

        def run(*cmd, data=None):
            return pull if cmd[0] == "gh" else "s" if cmd[1] == "rev-parse" else "a.md"
        for answer, code in ((([], False), 0), (([GOOD], True), 1), (([], True), 4)):
            with self.subTest(code=code), mock.patch.object(dr, "run", run), mock.patch("builtins.print"), \
                    mock.patch.object(dr, "ask", return_value=answer), \
                    mock.patch.dict("os.environ", {"DEEPSEEK_API_KEY": "k"}):
                self.assertEqual(dr.main(["1", "--dry-run"]), code)


if __name__ == "__main__":
    unittest.main()

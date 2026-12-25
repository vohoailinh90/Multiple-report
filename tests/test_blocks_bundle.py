import re
import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path

BUNDLE = Path(__file__).resolve().parents[1] / "scripts/deckgen/blocks/bundle.js"
PRELUDE = "const ID='L99',N=60;const tok=()=>{};\n"


@unittest.skipUnless(shutil.which("node"), "node is not installed")
class BundleTest(unittest.TestCase):
    def bundle(self, pages, *args, prelude=PRELUDE):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        src, out = Path(self.tmp.name, "src"), Path(self.tmp.name, "out")
        src.mkdir()
        (src / "prelude.js").write_text(prelude)
        for number, code in pages.items():
            (src / f"p{number:02d}.js").write_text(code)
        run = subprocess.run(["node", str(BUNDLE), str(src), str(out), *args], capture_output=True, text=True)
        return run, [p.read_text() for p in sorted(out.glob("send-*.js"))] if out.exists() else []

    def created(self, code):
        script = "let n=0;new Function('create','update',require('fs').readFileSync(0,'utf8'))(()=>{n++},()=>{});console.log(n)"
        run = subprocess.run(["node", "-e", script], input=code, capture_output=True, text=True)
        self.assertEqual(run.returncode, 0, run.stderr)
        return int(run.stdout)

    def test_page_ending_in_a_comment_still_runs(self):
        run, sends = self.bundle({1: "P='PAGE';R(0,0,9,9,W); // main block\n", 2: "P='PAGE';R(0,0,9,9,W);"})
        self.assertEqual(run.returncode, 0, run.stderr)
        self.assertEqual([self.created(s) for s in sends], [2])

    def test_page_ids_follow_moda_order(self):
        _, sends = self.bundle({n: "P='PAGE';" for n in (1, 26, 27, 52, 53)})
        self.assertEqual(re.findall(r"P='(p_\w+)'", "".join(sends)), ["p_a", "p_z", "p_aa", "p_az", "p_ba"])

    def test_page_id_reaches_prelude_helpers(self):
        _, sends = self.bundle({n: "D();" for n in (2, 3)}, prelude=PRELUDE + "const D=()=>create('text',{pageId:'PAGE'});\n")
        script = "const a=[];new Function('create','update',require('fs').readFileSync(0,'utf8'))((t,o)=>{a.push(o.pageId)},()=>{});console.log(a.join())"
        run = subprocess.run(["node", "-e", script], input=sends[0], capture_output=True, text=True)
        self.assertEqual(run.stdout.strip(), "p_b,p_c", run.stderr)

    def test_splits_by_node_count_and_by_length(self):
        many = "P='PAGE';for(let i=0;i<200;i++)R(i,0,9,9,W);"
        _, sends = self.bundle({n: many for n in (1, 2, 3)})
        self.assertEqual([self.created(s) for s in sends], [400, 200])
        _, sends = self.bundle({n: "P='PAGE';/*" + "x" * 7000 + "*/" for n in (1, 2)})
        self.assertEqual(len(sends), 2)
        self.assertTrue(all(len(s) <= 16384 for s in sends))

    def test_page_with_too_many_nodes_is_refused(self):
        run, sends = self.bundle({1: "P='PAGE';for(let i=0;i<600;i++)R(i,0,9,9,W);"})
        self.assertEqual((run.returncode, sends), (1, []))


if __name__ == "__main__":
    unittest.main()

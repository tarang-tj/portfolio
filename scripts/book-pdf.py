"""Print book/<lane>.html to PDF and put the lane's resume on page 2.

Run after `node scripts/build-book.mjs`:  python3 scripts/book-pdf.py [--no-resume] [lane ...]
Output: book/out/TJ-Jammalamadaka-<lane>-project-book.pdf (ignored by git: the resume has a phone number).

Fails, and removes that lane's old PDF, if: the page's own fit check reports a sheet that
overflows, a picture that did not load or a missing web font; the page count differs from the
count the HTML declares (a sheet went missing or was added); any page, the resume included, is
not US Letter; or the resume is missing and --no-resume was not passed.
"""
import re
import subprocess
import sys
import tempfile
from pathlib import Path

from pypdf import PdfReader, PdfWriter

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "book" / "out"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
RESUMES = Path.home() / "Desktop" / "Resume" / "template-version-1"
RESUME_FOR = {
    "finance": "base-v3-financial-analyst.pdf",
    "data": "base-v3-data-analytics-engineer.pdf",
    "supply-chain": "base-v3-supply-chain.pdf",
    "ai": "base-v3-ai-engineer.pdf",
}
LETTER = (612, 792)  # points


def fail(msg):
    print(f"FAIL: {msg}")
    sys.exit(1)


def render(html: Path, pdf: Path) -> str:
    """One Chrome run prints the PDF and returns the fit check's verdict for that same layout."""
    cmd = [CHROME, "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
           "--virtual-time-budget=10000", "--dump-dom", f"--print-to-pdf={pdf}", html.as_uri()]
    try:
        dom = subprocess.run(cmd, check=True, capture_output=True, timeout=180, text=True).stdout
    except (subprocess.SubprocessError, OSError) as err:
        fail(f"Chrome could not render {html.name}: {err}")
    if not pdf.exists():
        fail(f"Chrome wrote no PDF for {html.name}")
    verdict = re.search(r'data-overflow="([^"]*)"', dom)
    if not verdict:
        fail(f"{html.name}: the fit check did not run, so overflow is unknown")
    return verdict.group(1)


def build(lane: str, with_resume: bool):
    target = OUT / f"TJ-Jammalamadaka-{lane}-project-book.pdf"
    target.unlink(missing_ok=True)  # a failed run must not leave an old PDF that looks current
    html = ROOT / "book" / f"{lane}.html"
    declared = re.search(r'data-pages="(\d+)"', html.read_text(encoding="utf-8"))
    if not declared:
        fail(f"{html.name} does not declare its page count")
    want = int(declared.group(1))

    with tempfile.TemporaryDirectory() as tmp:
        raw = Path(tmp) / "raw.pdf"
        verdict = render(html, raw)
        if verdict != "none":
            fail(f"{lane}: fit check reports [{verdict}] (sheet numbers overflow or have a broken picture; 'font' means the web font did not load)")
        pages = list(PdfReader(str(raw)).pages)
        if len(pages) != want:
            fail(f"{lane}: printed {len(pages)} pages, expected {want} (a sheet went missing or was added)")

        note = "resume slot left as a placeholder (--no-resume)"
        if with_resume:
            resume = RESUMES / RESUME_FOR[lane]
            if not resume.exists():
                fail(f"{lane}: resume {resume} not found; restore it or pass --no-resume")
            resume_pages = PdfReader(str(resume)).pages
            if len(resume_pages) != 1:
                fail(f"{resume.name} has {len(resume_pages)} pages; the book has room for one")
            pages[1] = resume_pages[0]
            note = f"page 2 is {resume.name}"

        for i, page in enumerate(pages, 1):
            size = (round(float(page.mediabox.width)), round(float(page.mediabox.height)))
            if size != LETTER:
                fail(f"{lane}: page {i} is {size} points, expected {LETTER}")

        writer = PdfWriter()
        for page in pages:
            writer.add_page(page)
        writer.add_metadata({"/Title": f"TJ Jammalamadaka, {lane} project book", "/Author": "Tarang (TJ) Jammalamadaka"})
        OUT.mkdir(parents=True, exist_ok=True)
        with open(target, "wb") as fh:
            writer.write(fh)
    print(f"PASS {lane}: {want} pages, US Letter, fits, {note} -> {target.relative_to(ROOT)}")


if __name__ == "__main__":
    args = sys.argv[1:]
    with_resume = "--no-resume" not in args
    built = sorted(p.stem for p in (ROOT / "book").glob("*.html"))
    if not built:
        fail("no book/*.html; run node scripts/build-book.mjs")
    lanes = [a for a in args if a != "--no-resume"] or built
    for lane in lanes:
        if lane not in built:
            fail(f"no book/{lane}.html; built books are {built}")
        if lane not in RESUME_FOR:
            fail(f"lane {lane} has no resume mapped in RESUME_FOR")
    for lane in lanes:
        build(lane, with_resume)

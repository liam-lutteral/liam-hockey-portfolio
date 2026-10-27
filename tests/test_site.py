"""Pruebas básicas del portfolio web, sin dependencias externas."""
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"


class PortfolioTest(unittest.TestCase):
    def test_files_required(self):
        for path in ("index.html", "styles.css", "script.js"):
            self.assertTrue((SITE / path).is_file(), path)

    def test_images_resolve(self):
        html = (SITE / "index.html").read_text(encoding="utf-8")
        files = re.findall(r"""(?:src|href|content)=["'](assets/[^"']+)["']""", html)
        self.assertGreaterEqual(len(files), 8)
        for relative_path in files:
            self.assertTrue((SITE / relative_path).is_file(), relative_path)

    def test_sections(self):
        html = (SITE / "index.html").read_text(encoding="utf-8")
        for target in ("inicio", "historia", "hielo", "rollers", "dualidad"):
            self.assertIn(f'id="{target}"', html)

    def test_ticker_follows_scroll(self):
        script = (SITE / "script.js").read_text(encoding="utf-8")
        self.assertIn("scrollY*0.79", script)
        self.assertIn("tickerTrack.style.transform", script)
        self.assertIn("prefers-reduced-motion", script)


if __name__ == "__main__":
    unittest.main()

from pathlib import Path

base = Path(__file__).resolve().parent
parts = sorted((base / "portfolio_parts").glob("part-*.bin"))
if len(parts) != 7:
    raise SystemExit(f"Se esperaban 7 partes, se encontraron {len(parts)}")
target = base / "Portfolio_Liam_Lutteral_Actualizado.pptx"
with target.open("wb") as out:
    for part in parts:
        out.write(part.read_bytes())
print(f"Presentación reconstruida: {target} ({target.stat().st_size:,} bytes)")

from __future__ import annotations

import csv
import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / "data" / "processed" / "cruzamento_sitios_municipios.csv"
OUTPUT = ROOT / "dashboard" / "data" / "sitios_ms.json"
FIELDS = (
    "nome",
    "codigo_nacional",
    "classificacao",
    "tipo_bem",
    "data_cadastro",
    "NM_MUN",
    "SIGLA_UF",
    "Longitude",
    "Latitude",
    "id_bem",
)


def main() -> None:
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    records = []
    with SOURCE.open("r", encoding="utf-8-sig", newline="") as source:
        for row in csv.DictReader(source):
            if row.get("SIGLA_UF") != "MS":
                continue
            record = {field: row.get(field, "") for field in FIELDS}
            for coordinate in ("Longitude", "Latitude"):
                try:
                    record[coordinate] = round(float(record[coordinate]), 6)
                except (TypeError, ValueError):
                    record[coordinate] = None
            record["classificacao"] = record["classificacao"] or "Sem classificação"
            records.append(record)

    records.sort(key=lambda record: (record["NM_MUN"], record["nome"]))
    OUTPUT.write_text(json.dumps(records, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"{len(records)} registros do MS gravados em {OUTPUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()

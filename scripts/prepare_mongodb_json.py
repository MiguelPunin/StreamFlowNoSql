import json
from copy import deepcopy
from datetime import datetime, timezone
from pathlib import Path
import re


BASE_DIR = Path(__file__).resolve().parent.parent
MONGODB_DIR = BASE_DIR / "mongodb"
READY_DIR = MONGODB_DIR / "ready"

DATE_ONLY_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
DATE_TIME_RE = re.compile(r"^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$")


def extended_json_date(value: str):
    if value == "GETDATE()":
        dt = datetime.now(timezone.utc).replace(microsecond=0)
    elif DATE_ONLY_RE.match(value):
        dt = datetime.strptime(value, "%Y-%m-%d").replace(tzinfo=timezone.utc)
    elif DATE_TIME_RE.match(value):
        dt = datetime.strptime(value, "%Y-%m-%d %H:%M").replace(tzinfo=timezone.utc)
    else:
        return value

    return {"$date": dt.isoformat().replace("+00:00", "Z")}


def normalize_value(key, value):
    if isinstance(value, dict):
        return {nested_key: normalize_value(nested_key, nested_value) for nested_key, nested_value in value.items()}

    if isinstance(value, list):
        return [normalize_value(None, item) for item in value]

    if isinstance(value, str) and key and "fecha" in key.lower():
        return extended_json_date(value)

    if key == "contrasena":
        return str(value)

    if key == "titulo" and not isinstance(value, str):
        return str(value)

    return value


def prepare_file(source_name: str):
    source_path = MONGODB_DIR / source_name
    target_path = READY_DIR / source_name
    raw_data = json.loads(source_path.read_text(encoding="utf-8"))
    prepared_data = normalize_value(None, deepcopy(raw_data))
    target_path.write_text(
        json.dumps(prepared_data, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    return target_path


def main():
    READY_DIR.mkdir(exist_ok=True)
    prepared_files = [
        prepare_file("usuarios.json"),
        prepare_file("artistas.json"),
        prepare_file("playlists.json"),
        prepare_file("reproducciones.json"),
        prepare_file("notificaciones.json"),
    ]

    print("Archivos listos para importar en MongoDB Compass:")
    for prepared_file in prepared_files:
        print(f"- {prepared_file}")


if __name__ == "__main__":
    main()

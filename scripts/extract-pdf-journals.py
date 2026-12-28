import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
source = Path(r"E:\论文\Haoda-main\期刊目录.pdf")
output = ROOT / "src" / "data" / "pdf-journals.json"
output.parent.mkdir(parents=True, exist_ok=True)

text = subprocess.check_output(["pdftotext", "-layout", str(source), "-"]).decode("utf-8", errors="ignore")
text = text.replace("\f", "\n")
lines = [re.sub(r"\s+", " ", line).strip() for line in text.splitlines()]
lines = [line for line in lines if line]

records = []
section = None
tier = None
for line in lines:
    if line.startswith("一、中文期刊目录"):
        section = "中文"
        continue
    if line.startswith("二、英文期刊目录"):
        section = "英文"
        continue
    if line.startswith("第一类"):
        tier = "A1"
        continue
    if line.startswith("第二类"):
        tier = "A2"
        continue
    if line.startswith("第三类"):
        tier = "A3"
        continue
    if line.startswith("Top Tier"):
        tier = "Top Tier"
        continue
    if line.startswith("First Tier"):
        tier = "A1"
        continue
    if line.startswith("Second Tier"):
        tier = "A2"
        continue
    if line.startswith("Third Tier"):
        tier = "A3"
        continue
    if line.startswith("注：") or line.startswith("注:") or line.startswith("附件"):
        continue
    if section == "中文":
        match = re.fullmatch(r"《(.+?)》", line)
        if match:
            records.append({"name": match.group(1), "language": "中文", "directoryTier": tier, "source": "湖南大学经济与贸易学院学术刊物目录"})
    elif section == "英文" and tier and not line.startswith("（"):
        if not re.match(r"^(Top|First|Second|Third) Tier", line):
            records.append({"name": line, "language": "英文", "directoryTier": tier, "source": "湖南大学经济与贸易学院学术刊物目录"})

seen = set()
deduped = []
for record in records:
    key = (record["name"].lower(), record["language"])
    if key not in seen:
        deduped.append(record)
        seen.add(key)

output.write_text(json.dumps(deduped, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"wrote {len(deduped)} records to {output}")

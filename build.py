"""用官方 theme_cli.py 打包，并从同一份 ZIP 生成订阅条目。"""
import hashlib
import json
from pathlib import Path
import subprocess
import sys
import tempfile

root = Path(__file__).resolve().parent
theme = root / "themes" / "ride-map.navigation"
manifest = json.loads((theme / "manifest.json").read_text(encoding="utf-8"))
base_url = "https://raw.githubusercontent.com/1101445525/zeewho-ride-map/main"
version = manifest["version"]
package = root / "dist" / f"ride-map-{version}.zip"
cli = Path(sys.argv[1]).resolve()
subprocess.run([sys.executable, str(cli), "check", str(theme)], check=True)
package.parent.mkdir(exist_ok=True)
with tempfile.TemporaryDirectory() as scratch:
    candidate = Path(scratch) / package.name
    subprocess.run([sys.executable, str(cli), "pack", str(theme), "-o", str(candidate)], check=True)
    # ZIP 时间戳可随构建环境变化，已发布版本按解压后的实际文件判断。
    if package.exists():
        from zipfile import ZipFile
        with ZipFile(candidate) as new, ZipFile(package) as old:
            if set(new.namelist()) != set(old.namelist()) or any(
                new.read(name) != old.read(name) for name in new.namelist()
            ):
                raise SystemExit("此版本已打包。修改内容后请先递增补丁版本。")
    else:
        package.write_bytes(candidate.read_bytes())

data = package.read_bytes()
entry = {key: manifest[key] for key in ("id", "name", "version", "author", "description", "shortTag")}
entry.update(downloadUrl=f"{base_url}/dist/{package.name}", sizeBytes=len(data),
             sha256=hashlib.sha256(data).hexdigest(),
             previewUrl=f"{base_url}/themes/{theme.name}/preview.png")
feed = {"schemaVersion": 1, "name": "Ride Map 骑行地图", "themes": [entry]}
(root / "feed.json").write_text(json.dumps(feed, ensure_ascii=False, indent=2) + "\n",
                               encoding="utf-8", newline="\n")

#!/usr/bin/env python3
"""Validate and package LYVORA offline folder, single HTML and ZIP release."""
from __future__ import annotations
import json, re, shutil, subprocess, sys, tempfile, zipfile
from datetime import date
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]

def run(cmd:list[str])->None:
    subprocess.run(cmd,cwd=ROOT,check=True)

def changelog(limit:int=5)->list:
    out=[]
    for line in (ROOT/"CHANGELOG.md").read_text(encoding="utf-8").splitlines():
        m=re.match(r"## \[(\d+\.\d+\.\d+)\](?: - (\S+))?",line)
        if m: out.append({"version":m[1],"date":m[2] or "","items":[]})
        elif line.startswith("## "): out.append({"version":"","items":[]})
        elif line.startswith("- ") and out: out[-1]["items"].append(line[2:].replace("`","").strip())
    return [e for e in out if e["version"]][:limit]

def main()->int:
    registry=json.loads((ROOT/"registry.json").read_text(encoding="utf-8"))
    version=registry["version"]
    # registry.json owns version numbers; refresh the generated metadata automatically.
    version_file={"app":"LYVORA","version":version,"dataVersion":registry.get("dataVersion","1.0.0"),
                  "releaseDate":date.today().isoformat(),"storageKey":"lyvora2",
                  "notes":"Generated from registry.json by tools/build_release.py.",
                  "changelog":changelog()}
    (ROOT/"version.json").write_text(json.dumps(version_file,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    # manifest.json là bản sao của registry.json cho boot.js cũ (1.29.x) còn trong cache trình duyệt.
    shutil.copy2(ROOT/"registry.json",ROOT/"manifest.json")
    print("[1/6] Validate project and JSON...")
    run([sys.executable,str(ROOT/"tools/validate_project.py")])
    print("[2/6] Build single HTML...")
    run([sys.executable,str(ROOT/"tools/build_single.py")])
    print("[3/6] Build offline folder...")
    dist=ROOT/"dist"; offline=dist/"offline"
    if offline.exists(): shutil.rmtree(offline)
    offline.mkdir(parents=True)
    for name in ("index.html","registry.json","version.json","serve.bat","serve.sh"):
        if (ROOT/name).exists(): shutil.copy2(ROOT/name,offline/name)
    # Tạm thời: bản sao tên cũ cho boot.js cũ còn trong cache. Xóa manifest.json ở gốc là hết được chép.
    if (ROOT/"manifest.json").exists(): shutil.copy2(ROOT/"manifest.json",offline/"manifest.json")
    for name in ("assets","css","data","games","js"):
        if (ROOT/name).exists(): shutil.copytree(ROOT/name,offline/name,ignore=shutil.ignore_patterns("__pycache__"))
    shutil.copy2(ROOT/"dist/lyvora_single.html",offline/"lyvora_single.html")
    # Trang trailer: https://.../LYVORA/trailer/ (nguồn ở docs/trailer, video ở docs/media)
    video=ROOT/"docs/media/lyvora-trailer.mp4"
    if (ROOT/"docs/trailer").exists() and video.exists():
        shutil.copytree(ROOT/"docs/trailer",offline/"trailer"); shutil.copy2(video,offline/"trailer/lyvora-trailer.mp4")
    print("[4/6] Verify offline bundle paths...")
    listed=json.loads((ROOT/registry["games"]).read_text(encoding="utf-8"))["games"] if registry.get("games") else []
    game_files=[registry["games"]]*bool(listed)+[g[k] for g in listed for k in ("cover","thumbnail","gamePath","live") if g.get(k)]+[s["src"] for g in listed for s in g.get("screenshots",[])]
    for rel in game_files+["index.html","registry.json","version.json"]+[x for x in registry["css"]+registry["scripts"]]+[p for level in registry["levels"].values() for p in level.values()]:
        if not (offline/rel).is_file(): raise RuntimeError(f"Offline bundle missing: {rel}")
    print("[5/6] Package ZIP release...")
    releases=ROOT/"releases"; releases.mkdir(exist_ok=True)
    zip_path=releases/f"LYVORA_v{version}.zip"
    with tempfile.TemporaryDirectory(prefix="lyvora_release_") as td:
        bundle=Path(td)/"LYVORA"
        shutil.copytree(ROOT,bundle,ignore=shutil.ignore_patterns(".git","__pycache__","releases","dist","node_modules","out","*.pyc"))
        shutil.copytree(offline,bundle/"dist/offline")
        (bundle/"dist").mkdir(exist_ok=True)
        shutil.copy2(ROOT/"dist/lyvora_single.html",bundle/"dist/lyvora_single.html")
        with zipfile.ZipFile(zip_path,"w",zipfile.ZIP_DEFLATED,compresslevel=9) as z:
            for p in sorted(bundle.rglob("*")):
                if p.is_file(): z.write(p,p.relative_to(Path(td)))
    print("[6/6] Release summary...")
    summary={"app":"LYVORA","version":version,"dataVersion":registry["dataVersion"],"zip":str(zip_path.relative_to(ROOT)),"singleHtml":"dist/lyvora_single.html","offlineFolder":"dist/offline","files":sum(1 for p in offline.rglob('*') if p.is_file())}
    (dist/"release-summary.json").write_text(json.dumps(summary,ensure_ascii=False,indent=2),encoding="utf-8")
    print(json.dumps(summary,ensure_ascii=False,indent=2))
    return 0
if __name__=="__main__":
    try: raise SystemExit(main())
    except subprocess.CalledProcessError as e: print(f"BUILD FAILED: command exited {e.returncode}",file=sys.stderr); raise SystemExit(e.returncode)

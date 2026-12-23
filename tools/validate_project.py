#!/usr/bin/env python3
"""Validate LYVORA registry, offline paths and learning JSON without modifying source data."""
from __future__ import annotations
import json, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ERRORS: list[str] = []
WARNINGS: list[str] = []

def fail(msg: str) -> None: ERRORS.append(msg)
def load_json(rel: str):
    p = ROOT / rel
    if not p.is_file():
        fail(f"Thiếu file: {rel}")
        return None
    try:
        return json.loads(p.read_text(encoding="utf-8"))
    except Exception as exc:
        fail(f"JSON lỗi {rel}: {exc}")
        return None

MIN_PER_KIND=6
def check_reading(level,data,valid_units,used):
    if not isinstance(data,list): fail(f"Level {level}: reading phải là mảng."); return
    ids=set(); per={u:0 for u in valid_units}; prompts=set(used)
    for p in data:
        name=f"Level {level} bài đọc {p.get('id')!r}" if isinstance(p,dict) else f"Level {level}: bài đọc sai định dạng"
        if not isinstance(p,dict): fail(name); continue
        if not p.get("id") or p["id"] in ids: fail(name+": id thiếu hoặc trùng.")
        ids.add(p.get("id"))
        if p.get("unit") not in valid_units: fail(name+": Unit không tồn tại."); continue
        per[p["unit"]]+=1
        text=p.get("text")
        if not p.get("title") or not p.get("titleVi") or not isinstance(text,list) or not text or any(not isinstance(t,str) or not t.strip() for t in text): fail(name+": thiếu tiêu đề hoặc nội dung."); continue
        if p.get("level") not in (1,2,3): fail(name+": level phải là 1, 2 hoặc 3.")
        qs=p.get("questions",[])
        if not 5<=len(qs)<=8: fail(name+f": có {len(qs)} câu hỏi, cần 5–8.")
        for q in qs:
            o=q.get("options",[]);a=q.get("answer")
            if q.get("kind") not in ("main","info","tf","word","fill","infer"): fail(name+f": kind lạ {q.get('kind')!r}.")
            if len(o)<2 or len(set(o))!=len(o) or not isinstance(a,int) or not 0<=a<len(o): fail(name+": đáp án sai: "+str(q.get("q"))); continue
            if q["kind"]=="tf" and o!=["True","False"]: fail(name+": câu True/False phải có options [True, False].")
            if not q.get("explain") or not q.get("vi"): fail(name+": thiếu giải thích hoặc nghĩa câu hỏi: "+q["q"])
            if not any(q.get("evidence") and q["evidence"] in t for t in text): fail(name+": bằng chứng không có nguyên văn trong bài: "+q["q"])
            key=f"{p['unit']}|{q['q']}|{o[a]}"
            if key in prompts: fail(name+": trùng mã câu hỏi: "+key)
            prompts.add(key)
    for u,n in per.items():
        if n<2: WARNINGS.append(f"Level {level} Unit {u}: mới có {n} bài đọc, nên có 2.")
        if n<1: fail(f"Level {level} Unit {u}: chưa có bài đọc.")

def check_games():
    if not isinstance(registry,dict) or not registry.get("games"): return
    data=load_json(registry["games"]); seen=set()
    for g in (data or {}).get("games",[]):
        slug=g.get("slug","")
        if not _re.fullmatch(r"[a-z0-9-]+",slug) or slug in seen: fail(f"Game slug sai hoặc trùng: {slug!r}")
        seen.add(slug)
        for k in ("id","name","description","cover","thumbnail","category","version","status","releaseDate"):
            if not g.get(k): fail(f"Game {slug}: thiếu {k}.")
        if g.get("status") not in ("available","beta","coming-soon","maintenance","sealed"): fail(f"Game {slug}: status lạ {g.get('status')!r}.")
        if g.get("status") in ("available","beta") and not g.get("gamePath"): fail(f"Game {slug}: thiếu gamePath.")
        for rel in [g.get("cover"),g.get("thumbnail"),g.get("gamePath"),g.get("live")]+[s.get("src") for s in g.get("screenshots",[])]:
            if rel and not (ROOT/rel).is_file(): fail(f"Game {slug}: không có file {rel}")

import re as _re
registry = load_json("registry.json")
version = load_json("version.json")
import re as _re
if isinstance(registry, dict) and not _re.fullmatch(r"\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?", str(registry.get("version",""))):
    fail("registry.version không đúng Semantic Versioning.")
# manifest.json (tên cũ) được giữ tạm cho boot.js cũ còn trong cache; báo nếu nội dung lệch.
if (ROOT / "manifest.json").is_file() and load_json("manifest.json") != registry:
    WARNINGS.append("manifest.json cũ khác registry.json; chỉ registry.json được dùng.")
if isinstance(registry, dict):
    if not isinstance(registry.get("version"), str): fail("registry.version phải là chuỗi.")
    if not isinstance(registry.get("levels"), dict) or not registry["levels"]: fail("registry.levels rỗng hoặc sai kiểu.")
    for group in ("css", "scripts"):
        items = registry.get(group)
        if not isinstance(items, list) or not items: fail(f"registry.{group} phải là danh sách không rỗng.")
        elif len(items) != len(set(items)): fail(f"registry.{group} có đường dẫn trùng.")
        else:
            for rel in items:
                if not isinstance(rel, str) or not (ROOT / rel).is_file(): fail(f"Đường dẫn {group} không tồn tại: {rel}")
    # Ensure the startup order and the dependencies relied upon by the current code remain intact.
    scripts = registry.get("scripts", [])
    required_order = ["js/core/vocab-service.js", "js/app/data-init.js", "js/core/config.js", "js/core/store.js", "js/core/state.js", "js/app/main.js"]
    positions = {s:i for i,s in enumerate(scripts)}
    for item in required_order:
        if item not in positions: fail(f"Thiếu script bắt buộc: {item}")
    if all(x in positions for x in required_order) and [positions[x] for x in required_order] != sorted(positions[x] for x in required_order):
        fail("Thứ tự nạp các script nền tảng không hợp lệ.")
    for level, files in registry.get("levels", {}).items():
        if not isinstance(files, dict):
            fail(f"Level {level}: khai báo dữ liệu không hợp lệ."); continue
        loaded = {key:load_json(path) for key,path in files.items() if isinstance(path,str)}
        if set(files)-{"reading"} != {"units","questions","vocab","grammar"}:
            fail(f"Level {level}: cần đủ units/questions/vocab/grammar (reading là tùy chọn).")
        units = loaded.get("units")
        questions = loaded.get("questions")
        vocab = loaded.get("vocab")
        grammar = loaded.get("grammar")
        unit_count = len(units.get("names", [])) if isinstance(units,dict) else 0
        valid_units = set(range(1, unit_count+1))
        if not unit_count: fail(f"Level {level}: units.names không có dữ liệu.")
        if isinstance(units,dict) and len(units.get("hues",[])) != unit_count:
            fail(f"Level {level}: units.hues không khớp số Unit.")
        if isinstance(questions,list):
            stable_ids=[]
            for i,q in enumerate(questions,1):
                if not isinstance(q,list) or len(q)<6:
                    fail(f"Level {level}: câu hỏi #{i} thiếu trường bắt buộc."); continue
                unit, kind, prompt, options, answer = q[:5]
                if unit not in valid_units: fail(f"Level {level}: câu hỏi #{i} tham chiếu Unit không tồn tại: {unit!r}")
                if not isinstance(prompt,str) or not prompt.strip(): fail(f"Level {level}: câu hỏi #{i} thiếu nội dung.")
                if not isinstance(options,list) or len(options)<2 or any(not isinstance(x,str) or not x.strip() for x in options):
                    fail(f"Level {level}: câu hỏi #{i} thiếu đáp án hoặc có đáp án rỗng.")
                if not isinstance(answer,int) or isinstance(answer,bool) or not isinstance(options,list) or answer<0 or answer>=len(options):
                    fail(f"Level {level}: câu hỏi #{i} có chỉ số đáp án đúng không hợp lệ.")
                else:
                    # This is the exact identity recipe used by question-builder.js. Never rewrite it.
                    stable_ids.append(f"{unit}|{prompt}|{options[answer]}")
            if len(stable_ids)!=len(set(stable_ids)):
                fail(f"Level {level}: trùng ID câu hỏi ổn định (unit|prompt|answer), có nguy cơ nhập nhằng tiến độ.")
        else: fail(f"Level {level}: questions phải là mảng.")
        if isinstance(vocab,dict):
            items=vocab.get("items")
            if not isinstance(items,list): fail(f"Level {level}: vocab.items phải là mảng.")
            else:
                for i,item in enumerate(items,1):
                    if not isinstance(item,list) or len(item)<3:
                        fail(f"Level {level}: từ vựng #{i} thiếu trường."); continue
                    if item[0] not in valid_units: fail(f"Level {level}: từ vựng #{i} tham chiếu Unit không tồn tại: {item[0]!r}")
                    if not isinstance(item[1],str) or not item[1].strip() or not isinstance(item[2],str) or not item[2].strip():
                        fail(f"Level {level}: từ vựng #{i} thiếu từ tiếng Anh hoặc nghĩa.")
            if not isinstance(vocab.get("sections"),list): fail(f"Level {level}: vocab.sections không hợp lệ.")
        else: fail(f"Level {level}: vocab phải là object.")
        if not isinstance(grammar,list): fail(f"Level {level}: grammar phải là mảng.")
        elif len(grammar)!=unit_count: WARNINGS.append(f"Level {level}: grammar có {len(grammar)} phần, units có {unit_count} Unit; cần xác nhận đây là chủ ý.")

        # Tiêu chuẩn: mỗi dạng bài trong mỗi Unit có tối thiểu 6 câu. Dạng d và r sinh từ các từ gốc (cờ thứ 6 trong vocab.json).
        if isinstance(questions,list) and isinstance(vocab,dict) and unit_count:
            for unit in sorted(valid_units):
                roots=len({str(p[1]).lower() for p in vocab.get("items",[]) if isinstance(p,list) and len(p)>5 and p[5] and p[0]==unit})
                counts={k:sum(1 for q in questions if q[0]==unit and q[1]==k) for k in "gvet"}
                counts.update(d=roots,r=roots)
                for kind,n in counts.items():
                    if n<MIN_PER_KIND: fail(f"Level {level} Unit {unit}: dạng '{kind}' chỉ có {n} câu, cần ít nhất {MIN_PER_KIND}.")
        if "reading" in files: check_reading(level,loaded.get("reading"),valid_units,set(stable_ids) if isinstance(questions,list) else set())

check_games()

# Verify no remote dependency in runtime HTML/CSS/JS.
for ext in ("*.html", "*.css", "*.js"):
    for p in ROOT.rglob(ext):
        if any(part in {"dist","releases"} for part in p.relative_to(ROOT).parts): continue
        text=p.read_text(encoding="utf-8",errors="ignore")
        import re
        for url in re.findall(r"https?://[^\s\"')]+", text):
            if "w3.org" not in url: WARNINGS.append(f"Có URL ngoài Internet trong {p.relative_to(ROOT)}: {url[:100]}")

if isinstance(version,dict) and isinstance(registry,dict):
    if version.get("version") != registry.get("version"): fail("version.json và registry.json không đồng bộ version.")
    if version.get("dataVersion") != registry.get("dataVersion"): fail("version.json và registry.json không đồng bộ dataVersion.")

print(f"LYVORA validation | errors={len(ERRORS)} warnings={len(WARNINGS)}")
for x in ERRORS: print("ERROR:",x)
for x in WARNINGS: print("WARN :",x)
if ERRORS: sys.exit(1)
print("PASS: registry, file paths and JSON data are valid.")

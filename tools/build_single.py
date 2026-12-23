#!/usr/bin/env python3
"""Build LYVORA into one self-contained HTML file; all resources are embedded."""
from __future__ import annotations
import base64, json, mimetypes, re, subprocess, sys, tempfile
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
DIST=ROOT/"dist"

def read(rel:str)->str: return (ROOT/rel).read_text(encoding="utf-8")
def data_uri(rel:str)->str:
    path=ROOT/rel
    mime=mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    return f"data:{mime};base64,"+base64.b64encode(path.read_bytes()).decode("ascii")
def safe_script(value:str)->str: return re.sub(r"</script",r"<\\/script",value,flags=re.I)

def script_json(value)->str: return json.dumps(value,ensure_ascii=False).replace("<","\\u003c").replace("\u2028","\\u2028").replace("\u2029","\\u2029")

def inline_page(html:str,base:Path)->str:
    """Nhúng CSS, JS, ảnh, âm thanh của một game HTML thông thường (dùng khi game không có build.py riêng)."""
    def local(rel:str)->Path:
        path=(base/rel.split("?")[0].split("#")[0]).resolve()
        if not path.is_file(): raise RuntimeError(f"Game thiếu file: {rel} (trong {base})")
        return path
    def uri(path:Path)->str:
        return f"data:{mimetypes.guess_type(path.name)[0] or 'application/octet-stream'};base64,"+base64.b64encode(path.read_bytes()).decode("ascii")
    skip=r"(?!https?:|data:|#|//)"
    def css(m):
        path=local(m[1]);text=path.read_text(encoding="utf-8")
        text=re.sub(r"url\(\s*['\"]?"+skip+r"([^)'\"]+)['\"]?\s*\)",lambda u:f"url({uri((path.parent/u[1].split('?')[0]).resolve())})",text)
        return "<style>\n"+text+"\n</style>"
    html=re.sub(r'<link\b[^>]*rel="stylesheet"[^>]*href="'+skip+r'([^"]+)"[^>]*>',css,html)
    html=re.sub(r'<script\b([^>]*)\ssrc="'+skip+r'([^"]+)"([^>]*)></script>',lambda m:f"<script{m[1]}{m[3]}>\n"+safe_script(local(m[2]).read_text(encoding="utf-8"))+"\n</script>",html)
    return re.sub(r'(<(?:img|audio|video|source|link)\b[^>]*\s(?:src|href)=")'+skip+r'([^"]+)"',lambda m:m[1]+uri(local(m[2]))+'"',html)

def games(registry:dict)->list:
    """Danh sách game cho bản một file: ảnh thành data URI, game nhúng vào trường html."""
    if not registry.get("games"): return []
    out=[]
    for game in json.loads(read(registry["games"]))["games"]:
        game=dict(game)
        for key in ("cover","thumbnail"):
            if game.get(key): game[key]=data_uri(game[key])
        # Ảnh chụp chỉ có ở bản web để file không quá nặng.
        game["screenshots"]=[]
        if game.get("gamePath") and game.get("status") in ("available","beta"):
            page=ROOT/game["gamePath"]; own=page.parent/"build.py"
            if own.is_file():   # game tự biết cách gộp thành một file: python build.py <đường dẫn ra>
                with tempfile.TemporaryDirectory(prefix="lyvora_game_") as td:
                    target=Path(td)/"game.html"
                    subprocess.run([sys.executable,str(own),str(target)],cwd=page.parent,check=True,stdout=subprocess.DEVNULL)
                    game["html"]=target.read_text(encoding="utf-8")
            else: game["html"]=inline_page(page.read_text(encoding="utf-8"),page.parent)
        if game.get("live"):   # bìa động: nhúng trọn trang
            page=ROOT/game.pop("live"); game["liveHtml"]=inline_page(page.read_text(encoding="utf-8"),page.parent)
        out.append(game)
    return out

def build()->Path:
    registry=json.loads(read("registry.json"))
    html=read("index.html")
    css="\n".join(read(p) for p in registry["css"])
    css=css.replace("url(../../assets/logo.png)",f"url({data_uri('assets/logo.png')})")
    css=re.sub(r"url\(\.\./\.\./assets/fonts/([^)]+\.woff2)\)",lambda m:f"url({data_uri('assets/fonts/'+m.group(1))})",css)
    # Any future CSS assets should be listed explicitly in the registry and embedded here.
    html=html.replace('href="assets/favicon.png"',f'href="{data_uri("assets/favicon.png")}"')
    html=html.replace("</head>","<style>\n"+css+"\n</style>\n</head>",1)
    level_data={}
    for level,files in registry["levels"].items():
        level_data[level]={key:json.loads(read(path)) for key,path in files.items()}
    payload="window.__APP_VERSION="+json.dumps(registry["version"])+";window.__LI="+safe_script(json.dumps(registry.get("levelInfo",{}),ensure_ascii=False))+";window.__LD="+safe_script(json.dumps(level_data,ensure_ascii=False,separators=(",",":")))+";window.__GAMES="+script_json(games(registry))+";\n"
    code="\n;\n".join(read(p) for p in registry["scripts"])
    inline="<script>\n"+safe_script(payload+code)+"\n</script>"
    html=html.replace('<script src="js/app/boot.js"></script>',inline)
    if 'src="js/app/boot.js"' in html: raise RuntimeError("Không thay được bootstrap script trong index.html")
    DIST.mkdir(parents=True,exist_ok=True)
    out=DIST/"lyvora_single.html"
    out.write_text(html,encoding="utf-8")
    print(f"Built {out} ({out.stat().st_size:,} bytes)")
    return out

if __name__=="__main__": build()

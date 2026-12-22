#!/usr/bin/env python3
"""Build LYVORA into one self-contained HTML file; all resources are embedded."""
from __future__ import annotations
import base64, json, mimetypes, re
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
DIST=ROOT/"dist"

def read(rel:str)->str: return (ROOT/rel).read_text(encoding="utf-8")
def data_uri(rel:str)->str:
    path=ROOT/rel
    mime=mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    return f"data:{mime};base64,"+base64.b64encode(path.read_bytes()).decode("ascii")
def safe_script(value:str)->str: return re.sub(r"</script",r"<\\/script",value,flags=re.I)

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
    payload="window.__APP_VERSION="+json.dumps(registry["version"])+";window.__LI="+safe_script(json.dumps(registry.get("levelInfo",{}),ensure_ascii=False))+";window.__LD="+safe_script(json.dumps(level_data,ensure_ascii=False,separators=(",",":")))+";\n"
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

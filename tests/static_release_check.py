#!/usr/bin/env python3
"""Static checks for generated offline and single-file release artifacts."""
from pathlib import Path
from html.parser import HTMLParser
import json, re, sys, shutil, subprocess, tempfile
ROOT=Path(__file__).resolve().parents[1]
class Scan(HTMLParser):
    def __init__(self): super().__init__(); self.styles=0; self.scripts=0; self.external=[]; self.script_src=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='style': self.styles+=1
        if tag=='script':
            self.scripts+=1
            if a.get('src'): self.script_src.append(a['src'])
        for k in ('href','src'):
            v=a.get(k,'')
            if v.startswith(('http://','https://')): self.external.append(v)
errors=[]
single=ROOT/'dist/lyvora_single.html'
if not single.is_file(): errors.append('dist/lyvora_single.html missing')
else:
    html=single.read_text(encoding='utf8'); p=Scan(); p.feed(html)
    if p.styles<1: errors.append('single HTML has no embedded stylesheet')
    if p.scripts<1: errors.append('single HTML has no inline application script')
    if p.script_src: errors.append('single HTML references external JS: '+str(p.script_src))
    if p.external: errors.append('single HTML references external URLs: '+str(p.external))
    if 'window.__LD=' not in html: errors.append('single HTML learning data not embedded')
    if shutil.which('node'):
        scripts=re.findall(r'<script(?:\s[^>]*)?>([\s\S]*?)</script>',html,re.I)
        if not scripts: errors.append('No inline script block found for syntax check')
        else:
            with tempfile.NamedTemporaryFile('w',suffix='.js',encoding='utf8',delete=False) as tmp:
                tmp.write('\n'.join(scripts)); temp_path=tmp.name
            result=subprocess.run(['node','--check',temp_path],capture_output=True,text=True)
            Path(temp_path).unlink(missing_ok=True)
            if result.returncode: errors.append('Generated single HTML JavaScript syntax error: '+result.stderr.strip())
offline=ROOT/'dist/offline'
if not (offline/'index.html').is_file(): errors.append('offline index missing')
if not (offline/'registry.json').is_file(): errors.append('offline registry missing')
if (offline/'registry.json').is_file():
    m=json.loads((offline/'registry.json').read_text(encoding='utf8'))
    for rel in m['css']+m['scripts']+[x for level in m['levels'].values() for x in level.values()]:
        if not (offline/rel).is_file(): errors.append('offline missing '+rel)
if errors:
    print('\n'.join('FAIL: '+x for x in errors)); sys.exit(1)
print('PASS: single HTML is self-contained; offline bundle contains all registry resources.')

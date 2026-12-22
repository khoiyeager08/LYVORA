#!/usr/bin/env python3
"""Regression checks for unchanged data and critical learning/storage logic."""
from pathlib import Path
import hashlib,json,subprocess,sys,shutil
ROOT=Path(__file__).resolve().parents[1]
baseline=json.loads((ROOT/'tests/baseline_integrity.json').read_text(encoding='utf8'))
errors=[]
for rel,expected in baseline.items():
 p=ROOT/rel
 # Protected sources were relocated; find their canonical new locations.
 aliases={
  'js/ui/achievements.js':'js/profile/achievements.js',
  'js/views/flashcard.js':'js/features/flashcard/flashcard.js',
  'js/quiz/engine.js':'js/features/practice/engine.js',
 }
 p=ROOT/aliases.get(rel,rel)
 if not p.is_file(): errors.append(f'Missing protected file: {p.relative_to(ROOT)}'); continue
 actual=hashlib.sha256(p.read_bytes()).hexdigest()
 if actual!=expected: errors.append(f'Protected source changed: {rel}')
# Check storage identity and no accidental XP/Leitner code replacement.
store=(ROOT/'js/core/store.js').read_text(encoding='utf8')
if 'KEY:"lyvora1"' not in store: errors.append('localStorage key changed')
# Validate every registry entry and JSON schema.
validation=subprocess.run([sys.executable,str(ROOT/'tools/validate_project.py')],cwd=ROOT,check=False)
if validation.returncode: errors.append('Project validation failed; see validator output above.')
static=subprocess.run([sys.executable,str(ROOT/'tests/static_release_check.py')],cwd=ROOT,check=False)
if static.returncode: errors.append('Static release artifact checks failed.')
if shutil.which('node'):
 registry=json.loads((ROOT/'registry.json').read_text(encoding='utf8'))
 scripts=registry['scripts']+['js/app/boot.js']
 for rel in scripts:
  p=ROOT/rel
  result=subprocess.run(['node','--check',str(p)],capture_output=True,text=True)
  if result.returncode: errors.append(f'JS syntax error {rel}: {result.stderr.strip()}')
else:
 print('WARN: Node.js not installed; skipped node --check.')
if errors:
 print('\n'.join('FAIL: '+x for x in errors)); sys.exit(1)
print(f'PASS: {len(baseline)} protected data/logic files match the original archive.')

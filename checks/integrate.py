# python3 integrate.py slug1 slug2 ...  -> adds meta items, imports, defs, decorated entries from entries/<slug>.md
import json, re, sys
E='/mnt/project-files/components-20/entries/'
meta=json.load(open('src/registry/meta.json'))
idx=open('src/registry/index.tsx').read()
for slug in sys.argv[1:]:
    md=open(E+slug+'.md').read()
    item=json.loads(re.search(r'```json\n(.*?)\n```',md,re.S).group(1))
    if not any(i['slug']==slug for i in meta['items']):
        mt=open('src/registry/meta.json').read()
        line=next(l for l in mt.split('\n') if '"slug": "command-palette"' in l)
        new='    '+json.dumps(item,ensure_ascii=False).replace('{"','{ "').replace('"}','" }').replace('", "','", "')+','
        mt=mt.replace(line,line+'\n'+new,1); open('src/registry/meta.json','w').write(mt)
        meta=json.load(open('src/registry/meta.json'))
    d=re.search(r'```tsx\n(.*?)\n```',md,re.S).group(1).rstrip()
    File=item['file']
    imp=f"import {File} from './components/{File}.jsx';"
    if imp not in idx:
        anchor="import CommandPalette from './components/CommandPalette.jsx';"
        assert anchor in idx; idx=idx.replace(anchor, anchor+'\n'+imp,1)
    if f"'{slug}':" not in idx:
        m=re.search(r"\n(\s*)'command-palette':",idx); assert m
        idx=idx[:m.start()]+'\n'+d+idx[m.start():]
    if 'Decorated set: **yes**' in md or re.search(r'decorated[^\n]*\byes\b',md,re.I):
        m=re.search(r'(decorated\s*=\s*new Set\(\[)',idx); assert m, 'decorated set'
        if f'"{slug}"' not in idx[m.end():m.end()+4000] and f"'{slug}'" not in idx[m.end():m.end()+4000]:
            idx=idx[:m.end()]+f'"{slug}",'+idx[m.end():]
open('src/registry/index.tsx','w').write(idx)
print('ok')

"""Checks every question: code solutions pass, starters fail, line numbers and gaps are valid."""
import ast, asyncio, sys
from bank3 import ITEMS
bad=[]; n=0
async def run(code,tests):
    g={}
    exec(code,g)
    c=compile(tests,'t','exec',flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
    r=eval(c,g)
    if r is not None and hasattr(r,'__await__'): await r
for i in ITEMS:
    name=i['t']+': '+i['q'][:50]
    if i['k']=='mcq':
        if len(i['o'])!=4 or len(set(i['o']))!=4: bad.append(name+' options')
    if i['k']=='code':
        n+=1
        try: asyncio.run(run(i['sol'],i['tests']))
        except BaseException as e: bad.append(f'{name} SOLUTION {e!r}')
        try:
            asyncio.run(run(i['start']+'pass',i['tests'])); bad.append(name+' starter passes')
        except BaseException: pass
    if i['k']=='bug' and not all(1<=x<=len(i['code'].split('\n')) for x in i['lines']): bad.append(name+' lines')
    if i['k']=='gap' and '___' not in i['code']: bad.append(name+' no gap')
m=[i for i in ITEMS if i['k']=='mcq']
long=sum(len(i['o'][0])>max(map(len,i['o'][1:])) for i in m)
print('items',len(ITEMS),'code run',n,'correct-is-longest',long,'of',len(m)); print('\n'.join(bad) or 'ALL OK')
for i in ITEMS:
    if i['k']=='bug':
        L=i['code'].split('\n'); print(i['t'],i['q'][:34],'->',[L[x-1].strip()[:60] for x in i['lines']])
sys.exit(bool(bad))

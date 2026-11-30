import json,os,sys
from bank3 import ITEMS
from sources import SOURCES
here=os.path.dirname(os.path.abspath(__file__))
for i in ITEMS:
    for k in [k for k in i if i[k]=='']: del i[k]
open(here+'/../bank.js','w').write('window.BANK='+json.dumps(dict(items=ITEMS,sources=SOURCES),ensure_ascii=False)+';\n')
print(len(ITEMS),'questions')

import json
d = json.load(open('figma-exports/05-prototype/data/EN-Home.json', encoding='utf-8'))
kinds = {}
for n in d['nodes']:
    t = n.get('t')
    kinds[t] = kinds.get(t,0)+1
print(kinds)
# sample a text node
for n in d['nodes']:
    if n.get('t') == 'TEXT':
        print({k:v for k,v in n.items() if k in ('n','c','x','y','s','w','h')})
        break

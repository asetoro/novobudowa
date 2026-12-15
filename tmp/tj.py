import json, re, glob
p = 'figma-exports/05-prototype/data/EN-Home.json'
d = json.load(open(p, encoding='utf-8'))
texts = []
def walk(n):
    if isinstance(n, dict):
        if n.get('type') == 'TEXT' and n.get('characters'):
            texts.append(n['characters'])
        for v in n.values(): walk(v)
    elif isinstance(n, list):
        for v in n: walk(v)
walk(d)
for t in texts:
    if len(t) > 90:
        print('---', t[:400].replace('\n',' | '))

import json
d = json.load(open('figma-exports/05-prototype/data/EN-Home.json', encoding='utf-8'))
for n in d['nodes']:
    if n.get('t') == 'TEXT' and len(n.get('c','') or '') > 60:
        print('---', n.get('c')[:300].replace('\n',' | '))

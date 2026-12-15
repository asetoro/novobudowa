p='src/app/ista.css'
s=open(p,encoding='utf-8').read()
old = """  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.85);
}"""
new = """  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(10, 10, 10, 0.55);
}"""
count = s.count(old)
if count == 0:
    print('NOT FOUND')
else:
    s = s.replace(old, new, 1)
    open(p,'w',encoding='utf-8').write(s)
    print('ok replaced', count)

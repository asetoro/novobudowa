p='src/app/ista.css'
s=open(p,encoding='utf-8').read()
old = """  html[dir="rtl"] .hero__links {
    position: absolute;
    right: var(--pad-x);
    bottom: 0;
    gap: 12px;
  }"""
new = """  html[dir="rtl"] .hero__links {
    position: absolute;
    left: var(--pad-x);
    right: auto;
    bottom: 0;
    gap: 12px;
  }"""
if old not in s:
    print('NOT FOUND')
else:
    open(p,'w',encoding='utf-8').write(s.replace(old,new)); print('ok')

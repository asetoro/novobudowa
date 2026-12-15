p='src/app/ista.css'
s=open(p,encoding='utf-8').read()
old = """  html[lang="fa"] .ft__tagline {
    max-width: none;
    white-space: nowrap;
  }"""
new = """  html[lang="fa"] .ft__tagline {
    max-width: none;
    /* the FA copy contains hard line breaks; normal collapses them into spaces */
    white-space: normal;
  }"""
if old not in s:
    print('NOT FOUND')
else:
    open(p,'w',encoding='utf-8').write(s.replace(old,new)); print('ok')

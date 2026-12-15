import re
s=open('src/data/ista/fa.ts',encoding='utf-8').read()
i=s.find('testimonials:')
seg=s[i:i+3500]
print(seg[:1500])

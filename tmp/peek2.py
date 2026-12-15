s=open('src/data/ista/en.ts',encoding='utf-8').read()
i=s.find('testimonials:')
print(s[i:i+900])

p='src/components/ScrollAnimations.tsx'
s=open(p,encoding='utf-8').read()

start = s.find('      if (testimonialPin && cards.length) {\n        mm.add("(min-width: 980px)", () => {')
end = s.find('      /* ----------------------------------------------------------\n         Footer')
if start < 0 or end < 0:
    print('markers', start, end); raise SystemExit

new = '''      // The testimonials carousel is state driven (arrows / dots), so no
      // scroll pinning is needed here.

'''
s = s[:start] + new + s[end:]
open(p,'w',encoding='utf-8').write(s)
print('ok tsx')

p='src/app/motion.css'
s=open(p,encoding='utf-8').read()
start = s.find('@media (max-width: 979px) {\n  .testimonials__stack {')
end = s.find('/* ------------------------------ Footer */')
if start < 0 or end < 0:
    print('markers', start, end); raise SystemExit

new = '''.testimonials-pin {
  height: auto;
}

.testimonials-pin .testimonials__viewport {
  position: relative;
  top: auto;
}

.testimonials__stack {
  position: relative;
  min-height: 480px;
}

.testimonial {
  position: absolute;
  inset: 0;
  opacity: 0;
  visibility: hidden;
  transform: translateY(26px);
  transition:
    opacity 0.5s var(--ease),
    transform 0.6s var(--ease),
    visibility 0.5s;
}

.testimonial.is-active {
  position: relative;
  inset: auto;
  z-index: 2;
  opacity: 1;
  visibility: visible;
  transform: none;
}

@media (min-width: 980px) {
  .testimonials__stack {
    min-height: 540px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .testimonial {
    transform: none !important;
  }

  .testimonial:not(.is-active) {
    display: none;
  }
}

'''
s = s[:start] + new + s[end:]
open(p,'w',encoding='utf-8').write(s)
print('ok css')

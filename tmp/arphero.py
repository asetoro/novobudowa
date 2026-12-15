p='src/app/ista.css'
s=open(p,encoding='utf-8').read()
old = """.ap-hero {
  padding-top: var(--header-h);
}

.ap-hero__media {
  position: relative;
  height: clamp(240px, 26.5vw, 382px);
  margin: 0 var(--pad-x);
  overflow: hidden;
  border-radius: 2px;
}

.ap-hero__image {
  object-fit: cover;
}

.ap-hero__inner {
  position: relative;
  margin: -1px var(--pad-x) 0;
  padding: 0 0 14px;
}

.ap-hero__inner .eyebrow {
  position: absolute;
  top: -360px;
  inset-inline-start: 18px;
  color: var(--dark-fg);
}

.ap-hero__word {
  position: relative;
  margin-top: -110px;
  margin-inline-start: 18px;
  font-size: clamp(72px, 10.4vw, 150px);
  font-weight: 500;
  line-height: 0.86;
  letter-spacing: -0.05em;
  color: var(--dark-fg);
  pointer-events: none;
}

.ap-hero__caption {
  margin-top: 10px;
  margin-inline-start: 18px;
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--dark-muted);
}
"""
new = """.ap-hero {
  --ap-band: clamp(240px, 26.5vw, 382px);
  padding-top: var(--header-h);
}

.ap-hero__media {
  position: relative;
  height: var(--ap-band);
  margin: 0 var(--pad-x);
  overflow: hidden;
  border-radius: 2px;
}

.ap-hero__image {
  object-fit: cover;
}

/* Text lives inside the band so it can never spill out of the frame. */
.ap-hero__inner {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: clamp(14px, 2vw, 26px) 18px clamp(16px, 2vw, 26px);
}

.ap-hero__inner .eyebrow {
  position: absolute;
  top: clamp(16px, 2.6vw, 42px);
  inset-inline-start: 18px;
  color: var(--dark-fg);
}

.ap-hero__word {
  margin: 0;
  font-size: clamp(64px, 10.4vw, 150px);
  font-weight: 500;
  line-height: 0.86;
  letter-spacing: -0.05em;
  color: var(--dark-fg);
  pointer-events: none;
}

.ap-hero__caption {
  margin-top: clamp(8px, 1.2vw, 14px);
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.85);
}
"""
if old not in s:
    print('NOT FOUND hero')
else:
    s = s.replace(old, new); print('ok hero')

old2 = """html[lang="fa"] .ap-hero__word {
  font-size: clamp(60px, 8.6vw, 123px);
  margin-top: -96px;
}"""
new2 = """html[lang="fa"] .ap-hero__word {
  font-size: clamp(60px, 8.6vw, 123px);
  line-height: 1;
}"""
if old2 not in s:
    print('NOT FOUND fa word')
else:
    s = s.replace(old2, new2); print('ok fa word')

open(p,'w',encoding='utf-8').write(s)

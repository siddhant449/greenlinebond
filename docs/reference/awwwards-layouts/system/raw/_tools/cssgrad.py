import re,sys
t=open(sys.argv[1],errors='ignore').read()
pat=re.compile(r'([^{}]{1,300})\{([^{}]*(?:gradient|blur\(|mix-blend|feTurbulence|noise|grain|mask-image)[^{}]*)\}',re.I)
seen=set(); n=0
for m in pat.finditer(t):
    sel=m.group(1).strip()[-140:]; body=m.group(2).strip()
    decl=[d.strip() for d in body.split(';') if re.search(r'gradient|blur|blend|mask|opacity|background|filter|inset|width|height|position|animation|transform',d,re.I)]
    key=';'.join(decl)
    if key in seen: continue
    seen.add(key); n+=1
    print('>>',sel); print('   ',';\n    '.join(decl)[:1500])
    if n>=int(sys.argv[2] if len(sys.argv)>2 else 40): break

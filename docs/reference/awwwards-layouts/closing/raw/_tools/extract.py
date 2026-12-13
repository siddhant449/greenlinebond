# extract.py measure.json out.json idx[,idx...]  [extra-json-string]
import json,sys
d=json.load(open(sys.argv[1])); idx=[int(i) for i in sys.argv[3].split(',')]
extra=json.loads(sys.argv[4]) if len(sys.argv)>4 else {}
o={'source':d['url'],'viewport':d['viewport'],'pageHeight':d['pageHeight'],'note':'Computed styles read with playwright-core at the viewport above; rect = document coordinates in CSS px.','blocks':[d['detail'][i] for i in idx]}
o.update(extra)
json.dump(o,open(sys.argv[2],'w'),indent=1)
print(sys.argv[2], [ (b['tag'],b['cls'][:30]) for b in o['blocks']])

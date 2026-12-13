import json,sys
f=sys.argv[1]; d=json.load(open(f)); m=d.get('measure') or {}
print('ERR',d.get('error')) if d.get('error') else None
print('docH',m.get('docH'),'body',m.get('bodyBg'),'html',m.get('htmlBg'),'class',(m.get('htmlClass') or '')[:80])
lim=int(sys.argv[2]) if len(sys.argv)>2 else 12
def short(x,keys):
    return {k:x.get(k) for k in keys if x.get(k) not in (None,'','0px','rgba(0, 0, 0, 0)')}
print('== TOP (first screen, visible boxes)')
for t in (d.get('top') or [])[:lim*3]:
    if t['w']>=60: print(' ',short(t,['tag','x','y','w','h','insetR','radius','bg','bgImage','shadow','border','backdrop','pos','text','font','color']))
print('== RHYTHM')
for r in m.get('rhythm',[]):
    print(' ',short(r,['tag','y','h','insetL','insetR','radius','bg','bgImage','text']), '| inner:', short(r['inner'],['y','h','insetL','insetR','radius','bg','bgImage']) if r.get('inner') else '')
print('== PANELS')
seen=set()
for p in m.get('panels',[]):
    k=(p['radius'],p['bg'],p.get('bgImage','')[:60],p['insetL'])
    if k in seen: continue
    seen.add(k); print(' ',short(p,['tag','y','w','h','insetL','insetR','radius','bg','bgImage','shadow','border','padding','text']))
print('== CARDS')
seen=set()
for p in m.get('cards',[]):
    k=(p['radius'],p['bg'],p.get('shadow'),p.get('border'))
    if k in seen: continue
    seen.add(k); print(' ',short(p,['tag','y','w','h','radius','bg','bgImage','shadow','border','backdrop','padding','text']))
print('== GRADIENTS')
seen=set()
for p in m.get('gradients',[]):
    k=p.get('bgImage')
    if k in seen: continue
    seen.add(k); print(' ',short(p,['tag','cls','y','w','h','radius','bgImage','text']))
print('== GLOWS')
seen=set()
for p in m.get('glows',[]):
    k=(p.get('bgImage'),p.get('filter'))
    if k in seen: continue
    seen.add(k); print(' ',{k2:v for k2,v in p.items() if v not in (None,'','none','rgba(0, 0, 0, 0)','1')})
print('== PILLS')
seen=set()
for p in m.get('pills',[]):
    k=(p['bg'],p.get('border'),p['h'])
    if k in seen: continue
    seen.add(k); print(' ',short(p,['text','w','h','radius','bg','bgImage','border','shadow','font','color','padding']))
print('== TYPE')
for t in m.get('type',[])[:30]:
    print(' ',t['sel'],t['size'],t['weight'],t['family'],'lh',t['lh'],'ls',t['ls'],t['color'],t['style'],'|',t['text'][:50])
print('== CANVAS',m.get('canvases'))

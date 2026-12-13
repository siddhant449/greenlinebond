import json,subprocess,re,urllib.parse,sys,os
w=json.load(open(sys.argv[1])); keys=sys.argv[3].split(',') ; outdir=sys.argv[2]
def get(u,t=20):
    return subprocess.run(['curl','-sL','-m',str(t),'-A','Mozilla/5.0',u],capture_output=True,text=True,errors='ignore').stdout
res={}
for k in keys:
    u=w[k]['url'] if k in w else None
    if not u: continue
    h=get(u)
    assets=re.findall(r'(?:href|src)="([^"]+\.(?:css|js)[^"]*)"',h)[:25]
    css=h; js=''
    for a in assets:
        au=urllib.parse.urljoin(u,a)
        body=get(au,15)
        if '.css' in a: css+=body
        else: js+=body
    open(os.path.join(outdir,k+'.css.txt'),'w').write(css)
    open(os.path.join(outdir,k+'.js.txt'),'w').write(js)
    allt=css+js
    r=dict(
      dark=len(re.findall(r'prefers-color-scheme:\s*dark',allt)),
      themeattr=len(re.findall(r'data-theme|theme-toggle|ThemeToggle|setTheme|\.dark ',allt)),
      radial=len(re.findall(r'radial-gradient',allt)), linear=len(re.findall(r'linear-gradient',allt)), conic=len(re.findall(r'conic-gradient',allt)),
      noise=len(re.findall(r'feTurbulence|noise|grain',allt,re.I)), blur=len(re.findall(r'blur\(',allt)),
      shader=len(re.findall(r'gl_FragColor|fragColor|precision (?:highp|mediump) float',allt)), size=len(allt))
    res[k]=r; print(k.ljust(30),r, flush=True)
json.dump(res,open(os.path.join(outdir,'scan.json'),'w'),indent=1)

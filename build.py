import os,re,sys,json,base64
d=os.path.dirname(os.path.abspath(__file__)); src=os.path.join(d,'src')
r=lambda f: open(os.path.join(src,f),encoding='utf-8').read()
FILES=['sc_shared.js','data.js','elements.js','world.js','maps.js','fx.js','core.js','play.js','ui.js','engine.js','widgets.js','collect.js','enc.js','act1.js','act2.js','act3.js','finale.js','crew.js','quests.js','party.js','aifriend.js','main.js']
# every module is required, in this order; a missing one, or a .js file nobody registered, stops the build
missing=[f for f in FILES if not os.path.exists(os.path.join(src,f))]
unlisted=sorted(f for f in os.listdir(src) if f.endswith('.js') and f not in FILES)
if missing or unlisted:
    if missing: sys.stderr.write('build failed: missing source module(s): '+', '.join(missing)+'\n')
    if unlisted: sys.stderr.write('build failed: source module(s) not in FILES: '+', '.join(unlisted)+'\n')
    sys.exit(1)
import subprocess,datetime
# build id: date + the source commit (with "+" when the working tree has uncommitted changes)
try:
    rev=subprocess.run(['git','rev-parse','--short','HEAD'],cwd=d,capture_output=True,text=True).stdout.strip()
    dirty=subprocess.run(['git','status','--porcelain','--','src','build.py'],cwd=d,capture_output=True,text=True).stdout.strip()
except Exception: rev,dirty='nogit',''
BUILD_ID=os.environ.get('AU_BUILD_ID') or (datetime.date.today().isoformat()+'-'+(rev or 'nogit')+('+' if dirty else ''))
js="const BUILD_ID = %s;\n" % json.dumps(BUILD_ID) + '\n'.join(r(f) for f in FILES)
# the game's three typefaces are inlined from src/fonts (SIL Open Font License, see src/fonts/OFL-*.txt), so the page
# asks no outside server for anything and the fonts work offline. Each entry: family, weight (or range), file.
FONTS=[('Baloo 2','400 800','baloo2-variable.woff2'),('Atkinson Hyperlegible','400','atkinson-hyperlegible-400.woff2'),
       ('Atkinson Hyperlegible','700','atkinson-hyperlegible-700.woff2'),('Space Mono','700','space-mono-700.woff2')]
def face(fam,wt,fn):
    data=base64.b64encode(open(os.path.join(src,'fonts',fn),'rb').read()).decode('ascii')
    return "@font-face{font-family:'%s';font-style:normal;font-weight:%s;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2')}" % (fam,wt,data)
css='\n'.join(face(*f) for f in FONTS)+'\n'+r('style.css')
html=r('shell.html').replace('/*CSS*/',css).replace('/*JS*/',js.replace('</script','<\\/script'))
out=os.path.join(d,'atom-underground-site'); os.makedirs(out,exist_ok=True)
open(os.path.join(out,'index.html'),'w',encoding='utf-8',newline='\n').write(html)  # LF on Windows too, so builds match byte for byte
import shutil
for f in sorted(os.listdir(os.path.join(src,'static'))): shutil.copy2(os.path.join(src,'static',f), os.path.join(out,f))
print('built',len(html),'bytes, build',BUILD_ID)

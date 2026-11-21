import os,re,sys
d=os.path.dirname(os.path.abspath(__file__)); src=os.path.join(d,'src')
r=lambda f: open(os.path.join(src,f),encoding='utf-8').read()
FILES=['sc_shared.js','data.js','elements.js','world.js','maps.js','fx.js','core.js','play.js','ui.js','engine.js','widgets.js','collect.js','enc.js','act1.js','act2.js','act3.js','finale.js','crew.js','quests.js','party.js','main.js']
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
js="const BUILD_ID = '%s';\n" % BUILD_ID + '\n'.join(r(f) for f in FILES)
html=r('shell.html').replace('/*CSS*/',r('style.css')).replace('/*JS*/',js.replace('</script','<\\/script'))
out=os.path.join(d,'atom-underground-site'); os.makedirs(out,exist_ok=True)
open(os.path.join(out,'index.html'),'w',encoding='utf-8',newline='\n').write(html)  # LF on Windows too, so builds match byte for byte
import shutil
for f in sorted(os.listdir(os.path.join(src,'static'))): shutil.copy2(os.path.join(src,'static',f), os.path.join(out,f))
print('built',len(html),'bytes, build',BUILD_ID)

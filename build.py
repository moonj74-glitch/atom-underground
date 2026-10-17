import os,re
d=os.path.dirname(os.path.abspath(__file__)); src=os.path.join(d,'src')
r=lambda f: open(os.path.join(src,f),encoding='utf-8').read()
FILES=['sc_shared.js','data.js','elements.js','world.js','maps.js','core.js','play.js','ui.js','engine.js','widgets.js','collect.js','enc.js','act1.js','act2.js','act3.js','finale.js','main.js']
js='\n'.join(r(f) for f in FILES if os.path.exists(os.path.join(src,f)))
html=r('shell.html').replace('/*CSS*/',r('style.css')).replace('/*JS*/',js.replace('</script','<\\/script'))
out=os.path.join(d,'atom-underground-site'); os.makedirs(out,exist_ok=True)
open(os.path.join(out,'index.html'),'w',encoding='utf-8').write(html)
import shutil
for f in sorted(os.listdir(os.path.join(src,'static'))): shutil.copy2(os.path.join(src,'static',f), os.path.join(out,f))
print('built',len(html))

import os,re
d=os.path.dirname(os.path.abspath(__file__)); src=os.path.join(d,'src')
r=lambda f: open(os.path.join(src,f),encoding='utf-8').read()
js='\n'.join(r(f) for f in ['sc_shared.js','data.js','world.js','core.js','play.js','ui.js','enc.js','main.js'])
html=r('shell.html').replace('/*CSS*/',r('style.css')).replace('/*JS*/',js.replace('</script','<\\/script'))
out=os.path.join(d,'atom-underground-site'); os.makedirs(out,exist_ok=True)
open(os.path.join(out,'index.html'),'w',encoding='utf-8').write(html)
import shutil
for f in sorted(os.listdir(os.path.join(src,'static'))): shutil.copy2(os.path.join(src,'static',f), os.path.join(out,f))
print('built',len(html))

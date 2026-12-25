# compare text and shape counts per page: page code vs finished pptx
import json,subprocess,sys,re,html
from pptx import Presentation
lid,src,pptx,kit=sys.argv[1:5]
js='''const fs=require('fs'),p=require('path');const [k,d]=process.argv.slice(1);const h=fs.readFileSync(k,'utf8')+'\\n'+fs.readFileSync(d+'/prelude.js','utf8')+'\\n';const out=[];
for(const f of fs.readdirSync(d).filter(f=>/^p\\d+\\.js$/.test(f)).sort()){const o=[];new Function('create','update',h+'{'+fs.readFileSync(d+'/'+f,'utf8')+'\\n}')((t,x)=>{o.push([t,x]);return 1},()=>{});out.push(o)}console.log(JSON.stringify(out))'''
pages=json.loads(subprocess.run(['node','-e',js,kit,src],capture_output=True,text=True,check=True).stdout)
norm=lambda t:re.sub(r'\s+','',t)
prs=Presentation(pptx);bad=0
def walk(sh):
    for s in sh:
        if s.shape_type==6: yield from walk(s.shapes)
        else: yield s
for n,(pg,sl) in enumerate(zip(pages,prs.slides),1):
    want=sorted(norm(html.unescape(re.sub('<[^>]+>','',x.get('text') or x.get('htmlContent')))) for t,x in pg if t=='richtext')
    got=sorted(norm(s.text_frame.text) for s in walk(sl.shapes) if s.has_text_frame and s.text_frame.text.strip())
    a=[w for w in want if w not in got];b=[g for g in got if g not in want]
    if a or b: bad+=1;print(n,'missing',a[:4],'extra',b[:4])
print('pages',len(pages),len(prs.slides),'mismatched',bad)

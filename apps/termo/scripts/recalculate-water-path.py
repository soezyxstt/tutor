"""Recompute the IF97 water-cycle paths and independently integrate p dv.
Requires CoolProp==8.1.0. Writes water-path-audit.json beside this script for
comparison with src/content/mock-water-curves.json; it does not change lessons.
"""
import math,json
from pathlib import Path
import CoolProp.CoolProp as C
root=Path(__file__).resolve().parents[1]/'src/content'
c=json.loads((root/'mock-values.json').read_text())['up1q3']
def w(key,*args):return C.PropsSI(key,*args,'IF97::Water')
def lin(a,b,n=31):return [a+(b-a)*i/(n-1) for i in range(n)]
def bisect(f,a,b):
 fa=f(a)
 for _ in range(70):
  m=(a+b)/2;fm=f(m)
  if fa*fm<=0:b=m
  else:a=m;fa=fm
 return (a+b)/2
v1=1/c['states'][0]['D'];v3=1/c['states'][2]['D'];T1=c['states'][0]['T'];T2=c['states'][1]['T'];T3=c['states'][2]['T'];p4=c['states'][3]['P']*1000
s12=[[v1,bisect(lambda p:1/w('D','P',p,'T',T)-v1,399000,801000),T] for T in lin(T1,T2)]
s23=[[1/w('D','P',8e5,'T',T),8e5,T] for T in lin(T2,T3)[:-1]]+[[v3,8e5,T3]]
s34=[[v3,w('P','T',T,'Q',0),T] for T in lin(T3,T1)]
vg4=1/c['sat150'][1]['D'];s41=[]
for v in lin(v3,v1):
 p=p4 if v<=vg4 else bisect(lambda p:1/w('D','P',p,'T',T1)-v,399000,p4*(1-1e-5))
 s41.append([v,p,T1])
segments=[s12,s23,s34,s41]
out={}
for key in ['pv','tv']:
 paths=[{'points':[[v,p/1000 if key=='pv' else T] for v,p,T in seg],'label':f'{i+1} → {(i+1)%4+1}'} for i,seg in enumerate(segments)]
 for q in [0,1]:
  dome=[]
  for T in lin(412,646,61):
   v=1/w('D','T',T,'Q',q);p=w('P','T',T,'Q',q)
   if v<.5 and (key!='pv' or p<9e5):dome.append([v,p/1000 if key=='pv' else T])
  if len(dome)>1:paths.append({'points':dome,'dashed':True})
 out[key]=paths
# Independent area check: trapezoidal path integration should match the analytic work.
work=sum(sum((b[0]-a[0])*(a[1]+b[1])/2000 for a,b in zip(seg,seg[1:])) for seg in segments)
print('Boundary-work area kJ/kg:',work,'balance kJ/kg:',c['netWork'],'residual',work-c['netWork'])
assert abs(work-c['netWork'])<.1
(Path(__file__).with_name('water-path-audit.json')).write_text(json.dumps(out,separators=(',',':'))+'\n')

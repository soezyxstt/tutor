"""Recompute supplemental mock property data. Requires CoolProp==8.1.0 and scipy.
Run from any directory. This authoring audit writes mock-numerical-audit.json beside
this script; compare with src/content/mock-values.json before changing course data.
Primary models: IF97 water, HEOS R134a, and the cited NIST Shomate coefficients.
The variable-cp practice gas is defined in the mock, not an official air table.
"""
import json, math
from pathlib import Path
from CoolProp.CoolProp import PropsSI
from scipy.optimize import brentq

out={}
P=lambda name,a,x,b,y,f='IF97::Water': PropsSI(name,a,x,b,y,f)
def water(a,x,b,y):
    return {v:P(v,a,x,b,y)/(1000 if v in ['H','U','S','P'] else 1) for v in ['P','T','H','U','S','D']}
def r134a(a,x,b,y):
    return {v:P(v,a,x,b,y,'R134a')/(1000 if v in ['H','U','S','P'] else 1) for v in ['P','T','H','U','S','D']}
f,g,e=r134a('P',1.2e6,'Q',0),r134a('P',1.2e6,'Q',1),r134a('P',.15e6,'T',293.15)
x=(e['H']-f['H'])/(g['H']-f['H'])
out['up1q1']={'f':f,'g':g,'exit':e,'quality':x,'liquidMassRate':2.4*(1-x)}
out['up1q2']={'m1':800*.8/(.287*350),'m2':4000*.8/(.287*440),'finalPressure':4000*310/440}
s1=water('P',.4e6,'T',423.15);v1=1/s1['D']
s2=water('P',.8e6,'T',brentq(lambda T:1/P('D','P',.8e6,'T',T)-v1,500,1000))
s3=water('P',.8e6,'Q',1);v3=1/s3['D']
vf=1/P('D','T',423.15,'Q',0);vg=1/P('D','T',423.15,'Q',1)
s4=water('T',423.15,'Q',(v3-vf)/(vg-vf))
q12=s2['U']-s1['U'];q23=s3['H']-s2['H'];q34=s4['U']-s3['U'];q41=423.15*(s1['S']-s4['S'])
out['up1q3']={'states':[s1,s2,s3,s4],'q':[q12,q23,q34,q41],'netWork':q12+q23+q34+q41,'cop':(q12+q41)/-(q12+q23+q34+q41),
 'sat150':[water('T',423.15,'Q',0),water('T',423.15,'Q',1)]}
s1=water('P',2.5e6,'T',673.15);s2a=water('P',1e5,'Q',.88);s2b=water('P',1e5,'Q',1);s2s=water('P',1e5,'S',s1['S']*1000)
out['up2q1']={'s1':s1,'a':s2a,'b':s2b,'ideal':s2s,'wa':s1['H']-s2a['H'],'wb':s1['H']-s2b['H'],
 'etaA':(s1['H']-s2a['H'])/(s1['H']-s2s['H']),'etaB':(s1['H']-s2b['H'])/(s1['H']-s2s['H'])}
# Defined variable-specific-heat practice gas, not a fit to a lecture table.
R=.287
H=lambda T:.960*T+.000075*T*T
U=lambda T:H(T)-R*T
S0=lambda T:.960*math.log(T)+.00015*T
ds=lambda a,b,pr:S0(b)-S0(a)-R*math.log(pr)
T2=540;T1=310
w=H(T2)-H(T1)+(130**2-40**2)/2000
gen=ds(T1,T2,6)
out['up2q2']={'dh':H(T2)-H(T1),'ds':gen,'w':w,'ed':300*gen,'eta':1-300*gen/w}
out['up2q3']={'copHP':12/2.5,'copHPmax':295/(295-275),'wmin':12/(295/(295-275)),'copR':12/2.5-1,'copRmax':275/(295-275)}
r=16;cut=2;T1=300
T2=brentq(lambda T:(.960-R)*math.log(T/T1)+.00015*(T-T1)-R*math.log(r),300,1600)
T3=T2*cut
T4=brentq(lambda T:(.960-R)*math.log(T/T3)+.00015*(T-T3)+R*math.log(r/cut),300,T3)
qin=H(T3)-H(T2);qout=U(T4)-U(T1);w=qin-qout;m=100*.0032/(R*T1)
out['up3q1']={'T':[T1,T2,T3,T4],'p':[100,100*r*T2/T1,100*r*T2/T1,100*T4/T1],'v':[.0032,.0032/r,.0032/r*cut,.0032],
 'qin':qin,'qout':qout,'w':w,'m':m,'cycleWork':m*w,'power':m*w*2400/120,'eta':w/qin}
T1=300;T3=1300;rp=8
T2=brentq(lambda T:ds(T1,T,rp),300,1000)
T4s=brentq(lambda T:ds(T3,T,1/rp),300,1300)
wt=.88*(H(T3)-H(T4s));T4=brentq(lambda T:H(T)-H(T3)+wt,300,1300)
wc=H(T2)-H(T1);qin=H(T3)-H(T2)
out['up3q2']={'T':[T1,T2,T3,T4],'T4s':T4s,'wt':wt,'wc':wc,'qin':qin,'w':wt-wc,'eta':(wt-wc)/qin,'bwr':wc/wt,
 's':[0,0,ds(T1,T3,rp),ds(T1,T4,1)]}
s1=water('P',8e6,'T',713.15);s2=water('P',.8e6,'S',s1['S']*1000)
s3=water('P',.8e6,'T',673.15);s4=water('P',1e4,'S',s3['S']*1000)
s5=water('P',1e4,'Q',0);s6=water('P',8e6,'S',s5['S']*1000);wp=s6['H']-s5['H'];h6=s6['H']
out['up3q3']={'states':[s1,s2,s3,s4,s5,s6],'wp':wp,'h6':h6,'qin':s1['H']-h6+s3['H']-s2['H'],
 'w':s1['H']-s2['H']+s3['H']-s4['H']-wp}
s1=r134a('T',263.15,'Q',1);s2=r134a('P',1e6,'T',328.15);s2s=r134a('P',1e6,'S',s1['S']*1000);s3=r134a('P',1e6,'Q',0)
out['up3q4']={'s1':s1,'s2':s2,'s2s':s2s,'s3':s3,'w':.12*(s2['H']-s1['H']),'q':.12*(s1['H']-s3['H']),
 'cop':(s1['H']-s3['H'])/(s2['H']-s1['H']),'eta':(s2s['H']-s1['H'])/(s2['H']-s1['H'])}
psat=lambda C:P('P','T',C+273.15,'Q',0)/1000
omega=lambda C,rh:.622*rh*psat(C)/(101.325-rh*psat(C))
ha=lambda C,w:1.006*C+w*(2501+1.86*C)
va=lambda C,w:.287055*(C+273.15)*(1+1.6078*w)/101.325
wa=.004;wb=omega(32,.55);ma=80/va(12,wa);mb=50/va(32,wb)
w=(ma*wa+mb*wb)/(ma+mb);h=(ma*ha(12,wa)+mb*ha(32,wb))/(ma+mb);T=(h-2501*w)/(1.006+1.86*w)
out['up4q1']={'psat32':psat(32),'w1':wa,'w2':wb,'m1':ma,'m2':mb,'h1':ha(12,wa),'h2':ha(32,wb),'w3':w,'h3':h,'T3':T,'rh3':(101.325*w/(.622+w))/psat(T)}
w1=omega(34,.6);w2=omega(14,1);dw=w1-w2;hf=4.186*14
out['up4q2']={'psat34':psat(34),'psat14':psat(14),'w1':w1,'w2':w2,'condensate':dw,'h1':ha(34,w1),'h2':ha(14,w2),'hf':hf,'qout':ha(34,w1)-ha(14,w2)-dw*hf}
# NIST Shomate coefficients: enthalpy in kJ/mol, t=T/1000.
co={
'CO2':[(1200,[24.99735,55.18696,-33.69137,7.948387,-.136638,-403.6075,-393.5224]),(6000,[58.16639,2.720074,-.492289,.038844,-6.447293,-425.9186,-393.5224])],
'H2O':[(1700,[30.09200,6.832514,6.793435,-2.534480,.082139,-250.8810,-241.8264]),(6000,[41.96426,8.622053,-1.499780,.098119,-11.15764,-272.1797,-241.8264])],
'N2':[(500,[28.98641,1.853978,-9.647459,16.63537,.000117,-8.671914,0]),(2000,[19.50583,19.88705,-8.598535,1.369784,.527601,-4.935202,0]),(6000,[35.51872,1.128728,-.196103,.014662,-4.553760,-18.97091,0])],
'O2':[(700,[31.32234,-20.23531,57.86644,-36.50624,-.007374,-8.903471,0]),(2000,[30.03235,8.772972,-3.988133,.788313,-.741599,-11.32468,0]),(6000,[20.91111,10.72071,-2.020498,.146449,9.245722,5.337651,0])]
}
def sensible(g,T):
 a,b,c,d,e,f,h=next(v for top,v in co[g] if T<=top);t=T/1000
 return (a*t+b*t*t/2+c*t**3/3+d*t**4/4-e/t+f-h)*1000
hf={'CH4':-74873.1,'C2H6':-84680.,'CO2':-393522.4,'H2O':-241826.4,'O2':0,'N2':0}
vals={g:sensible(g,850) for g in co}
hp=hf['CO2']+vals['CO2']+2*(hf['H2O']+vals['H2O'])+3*vals['O2']+18.8*vals['N2']
available=hf['CH4']-hp
out['up4q3']={'dh850':vals,'hf':hf,'hp':hp,'available':available,'work':available/1.08,'heatLoss':available*.08/1.08}
inletAirTemperature=350
inletAirSpeciesSensible={g:sensible(g,inletAirTemperature) for g in ['O2','N2']}
inletAirSensible=3.5*inletAirSpeciesSensible['O2']+13.16*inletAirSpeciesSensible['N2']
target=hf['C2H6']+inletAirSensible-2*hf['CO2']-3*hf['H2O']
prod=lambda T:2*sensible('CO2',T)+3*sensible('H2O',T)+13.16*sensible('N2',T)
Tf=brentq(lambda T:prod(T)-target,2000,3000)
out['up4q4']={'inletAirTemperature':inletAirTemperature,'inletAirSpeciesSensible':inletAirSpeciesSensible,'inletAirSensible':inletAirSensible,'target':target,'T':Tf,'TR':Tf*1.8,'table':{str(T):{g:sensible(g,T) for g in ['CO2','H2O','N2']} for T in [2200,2300,2400,2500]}}
out['tables']={'sat100kPa':[water('P',1e5,'Q',0),water('P',1e5,'Q',1)],'sat800kPa':[water('P',8e5,'Q',0),water('P',8e5,'Q',1)],'sat10kPa':[water('P',1e4,'Q',0),water('P',1e4,'Q',1)]}
out['psychChart']={str(rh):[[T,1000*omega(T,rh)] for T in range(0,41)] for rh in [.2,.4,.6,.8,1]}
states=out['up3q3']['states']; curves=[]
for i,j in [(0,1),(1,2),(2,3),(3,4),(4,5),(5,0)]:
 a,b=states[i],states[j]
 if i in [0,2,4]:
  arr=[water('P',(a['P']+(b['P']-a['P'])*k/30)*1000,'S',a['S']*1000) for k in range(31)]
 else:
  arr=[water('P',a['P']*1000,'H',(a['H']+(b['H']-a['H'])*k/30)*1000) for k in range(31)]
 curves.append([[v['S'],v['T']] for v in arr])
out['rankineCurves']=curves
path=Path(__file__).with_name('mock-numerical-audit.json');path.write_text(json.dumps(out,indent=2))
print(json.dumps(out,indent=2))

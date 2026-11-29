import type { FormulaSource, MockEssayQuestion, ProblemItem, SimulationSpec } from '@tutor/core';
export type Pair=[string,string];
export type MockSeed={
 term:1|2|3|4;number:number;module:number;points:number;title:Pair;known:Pair;inputs:Pair;tasks:Pair[];
 table?:string;assumptions:Pair[];steps:Array<{title:Pair;body:Pair;sources:FormulaSource[]}>;answer:Pair;
 sources:FormulaSource[];kind:string;data?:SimulationSpec['data'];plots?:SimulationSpec[];
};
export const f=(v:number,n=3)=>v.toFixed(n);
export const airModel=String.raw`Untuk mock ini, gas ideal latihan mengikuti $R=0.287\,\mathrm{kJ/(kg\,K)}$ dan $c_p(T)=0.960+1.50\times10^{-4}T$ dalam kJ/(kg K), dengan T dalam kelvin. Jadi $c_v=c_p-R$. Gunakan model ini sepanjang proses; ini bukan tabel udara resmi.

$$\Delta h=0.960(T_b-T_a)+7.50\times10^{-5}(T_b^2-T_a^2)$$
$$\Delta s^\circ=0.960\ln(T_b/T_a)+1.50\times10^{-4}(T_b-T_a)$$
$$\Delta s=\Delta s^\circ-R\ln(p_b/p_a).$$`;
export const airModelEn=String.raw`For this mock, the practice ideal gas follows $R=0.287\,\mathrm{kJ/(kg\,K)}$ and $c_p(T)=0.960+1.50\times10^{-4}T$ in kJ/(kg K), with T in kelvin. Thus $c_v=c_p-R$. Use this model throughout; it is not an official air table.

$$\Delta h=0.960(T_b-T_a)+7.50\times10^{-5}(T_b^2-T_a^2)$$
$$\Delta s^\circ=0.960\ln(T_b/T_a)+1.50\times10^{-4}(T_b-T_a)$$
$$\Delta s=\Delta s^\circ-R\ln(p_b/p_a).$$`;
export function mockProblem(s:MockSeed,en=false):ProblemItem{
 const n=en?1:0,id='termo-mock-up'+s.term+'-q'+s.number;
 const tasks=s.tasks.map((v,i)=>'('+String.fromCharCode(97+i)+') '+v[n]).join('\n\n');
 return {id,kind:'problem',slug:id,title:s.title[n],source:'Mock-up UP-'+s.term+' · '+s.number,analysisFormat:'thermal-fluid',
 tags:['m'+String(s.module).padStart(2,'0'),'mock'],difficulty:s.term>=3?'lanjut':'menengah',estimatedMinutes:Math.round(([0,100,105,120,180][s.term])/([0,3,3,4,4][s.term])),
 known:s.known[n],statement:s.inputs[n]+(s.table?'\n\n'+s.table:'')+'\n\n'+tasks,
 given:[s.inputs[n],...(s.table?[s.table]:[])],asked:tasks,assumptions:s.assumptions.map(a=>a[n]),
 sourceNotes:[en?'Original practice problem with new data. The linked exam sets its topic, structure, and reasoning demand; it is not an official exam or answer key.':'Soal latihan baru dengan data tersendiri. Ujian rujukan menentukan topik, bentuk, dan tuntutan nalar; soal ini bukan naskah atau kunci resmi.',
 en?'Use the property values supplied in this mock. Supplemental property calculations state their model and source.':'Gunakan nilai sifat yang tersedia dalam mock ini. Hitungan sifat tambahan menyebut model dan sumbernya.'],
 simulation:{id:id+'-system',type:'thermo-schematic',title:en?'System boundary':'Batas sistem',caption:en?'Schematic, not to scale; follow the state labels in the analysis.':'Skema tanpa skala; ikuti nomor keadaan pada analisis.',playback:false,params:[],data:{kind:s.kind,...s.data}},
 ...(s.plots?{simulations:s.plots}:{}),
 steps:s.steps.map((v,i)=>({id:id+'-s'+i,title:v.title[n],content:v.body[n],formulaSources:v.sources.map(r=>({...r,...(en?{note:'Model or source data for this step; algebra and numerical results are derived for the practice problem.'}:{})})),
 ...(i===0?{rationale:{whyThisMethod:en?'Choosing the boundary and balance first keeps property lookup, signs, and units consistent.':'Memilih batas dan neraca sejak awal menjaga sifat, tanda, serta satuan tetap konsisten.',commonPitfall:s.assumptions[0][n]}}:{})})),
 finalAnswer:s.answer[n],takeaway:en?'Check the model before comparing numerical results. A different table may change rounding, but it must not change conservation or feasibility.':'Periksa model sebelum membandingkan angka. Tabel berbeda bisa mengubah pembulatan, tetapi tidak boleh mengubah neraca atau kemungkinan proses.'};
}
export function mockQuestion(s:MockSeed,en=false):MockEssayQuestion{
 const p=mockProblem(s,en),n=en?1:0,N=s.steps.length;
 const weights=Array.from({length:N},(_,i)=>Math.floor(100/N)+(i<100%N?1:0));
 return {id:p.id+'-question',kind:'essay',title:p.title,prompt:p.statement,points:s.points,topic:s.title[n],difficulty:p.difficulty,solutionId:p.id,sources:s.sources,
 rubric:s.steps.map((v,i)=>({id:'criterion-'+i,label:v.title[n],weight:weights[i],fullCredit:v.body[n],
 commonPartialError:en?'The numerical result alone does not earn full credit; show the model, relation, and units.':'Angka akhir saja belum mendapat nilai penuh; tulis model, hubungan, dan satuannya.'}))};
}
export function plot(id:string,plotKind:string,xLabel:string,yLabel:string,points:number[],labels:string[],paths:Array<{points:number[][];label?:string;dashed?:boolean}>,title:string,caption:string):SimulationSpec{
 return{id,type:'thermo-state-plot',title,caption,playback:false,params:[],data:{plot:plotKind,xLabel,yLabel,points,stateLabels:JSON.stringify(labels),paths:JSON.stringify(paths)}};
}

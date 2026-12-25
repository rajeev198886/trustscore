// Shared scoring engine (browser + Node). Illustrative and unvalidated.
(function(g){
const W={skills:40,similar:30,portfolio:20,feedback:10};
function score(c,b){
 const req=b.skills, n=req.length;
 const proven=req.filter(s=>c.projects.some(p=>p.skills.includes(s)));
 const self=req.filter(s=>!proven.includes(s)&&c.claimed.includes(s));
 const similar=c.projects.filter(p=>p.type===b.type&&p.skills.some(s=>req.includes(s)));
 const fb=c.feedback.filter(f=>req.includes(f.skill));
 const parts={
  skills:n?W.skills*(proven.length+self.length*.5)/n:0,
  similar:W.similar*Math.min(similar.length/Math.max(b.target,1),1),
  portfolio:n?W.portfolio*proven.length/n:0,
  feedback:W.feedback*Math.min(fb.length/2,1)};
 return {parts,proven,self,similar,fb,missing:req.filter(s=>!proven.includes(s)&&!self.includes(s)),
  total:Math.round(Object.values(parts).reduce((a,x)=>a+x,0)),coverage:n?Math.round(100*proven.length/n):0};
}
const rank=(list,b,by)=>list.map(c=>({c,s:score(c,b)})).sort((x,y)=>{
 const k=r=>by==='rating'?r.c.rating:by==='coverage'?r.s.coverage:r.s.total;
 return k(y)-k(x)||x.c.name.localeCompare(y.c.name)});
const P=(title,type,skills)=>({title,type,skills:skills.split(',')});
const C=(id,name,rating,reviews,claimed,projects,feedback=[])=>({id,name,role:'React developer',rating,reviews,claimed:claimed.split(','),projects,feedback:feedback.map(([skill,text])=>({skill,text}))});
const R='React',J='JavaScript',A='REST APIs';
const candidates=[
 C(1,'Aarav Mehta',4.9,212,'React,JavaScript',[P('Brand marketing site','marketing','React,JavaScript'),P('Event microsite','marketing','JavaScript')],[[R,'Quick and polished landing pages.']]),
 C(2,'Nisha Rao',4.6,31,'React,JavaScript,REST APIs',[P('Retail sales dashboard','dashboard','React,JavaScript,REST APIs'),P('Inventory console','dashboard','React,REST APIs')],[[A,'Handled a messy orders API well.'],[R,'Clear component structure.']]),
 C(3,'Kabir Sen',4.8,97,'React,JavaScript,REST APIs',[P('Support analytics view','dashboard','React,JavaScript')],[[J,'Reliable weekly delivery.']]),
 C(4,'Meera Iyer',5,3,'React,JavaScript,REST APIs',[P('Student shop dashboard','dashboard','React,JavaScript')]),
 C(5,'Dev Patnaik',4.7,64,'JavaScript,REST APIs',[P('Payments API service','backend','JavaScript,REST APIs')],[[A,'Well documented endpoints.']]),
 C(6,'Sara Thomas',4.5,48,'React,JavaScript',[P('Fitness booking app','mobile','React'),P('Order tracking dashboard','dashboard','JavaScript,REST APIs')],[[J,'Fixed bugs quickly.']])];
const brief={title:'React e-commerce dashboard',type:'dashboard',skills:[R,J,A],target:2,min:1000,max:2000,weeks:4};
const api={W,score,rank,candidates,brief};
if(typeof module!=='undefined')module.exports=api;else g.TS=api;
})(this);

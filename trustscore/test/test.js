const test=require('node:test'),assert=require('assert'),T=require('../public/score.js'),server=require('../server.js');
test('scores stay in bounds; zero skills and missing evidence',()=>{for(const c of T.candidates){const s=T.score(c,T.brief).total;assert(s>=0&&s<=100)}
 assert.equal(T.score({claimed:[],projects:[],feedback:[]},T.brief).total,0);assert(T.score(T.candidates[0],{...T.brief,skills:[]}).total===0)});
test('match order differs from rating order; brief changes scores; ties by name',()=>{assert.equal(T.rank(T.candidates,T.brief)[0].c.id,2);assert.notEqual(T.rank(T.candidates,T.brief,'rating')[0].c.id,2);
 assert.notEqual(T.score(T.candidates[1],{...T.brief,skills:['Go']}).total,T.score(T.candidates[1],T.brief).total);
 const c=T.candidates[0];assert.equal(T.rank([{...c,name:'B'},{...c,name:'A'}],T.brief)[0].c.name,'A')});
test('API serves matches and rejects writes',async()=>{await new Promise(r=>server.listen(0,r));const u='http://localhost:'+server.address().port;
 assert.equal((await(await fetch(u+'/api/matches')).json()).length,6);assert.equal((await fetch(u+'/api/candidates',{method:'POST'})).status,405);server.close()});

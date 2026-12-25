// Read-only server: there are no write endpoints, so visitors cannot change shared data.
const http=require('http'),fs=require('fs'),path=require('path'),TS=require('./public/score.js');
const root=path.join(__dirname,'public'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css'};
const server=http.createServer((q,r)=>{
 const send=(code,body,type='application/json')=>{r.writeHead(code,{'Content-Type':type+'; charset=utf-8','X-Content-Type-Options':'nosniff'});r.end(body)};
 if(q.method!=='GET')return send(405,'{"error":"Public demo is read-only"}');
 const p=q.url.split('?')[0];
 if(p==='/api/candidates')return send(200,JSON.stringify(TS.candidates));
 if(p==='/api/matches')return send(200,JSON.stringify(TS.rank(TS.candidates,TS.brief)));
 const file=path.join(root,p==='/'?'index.html':p);
 if(!file.startsWith(root+path.sep))return send(404,'{"error":"Not found"}');
 fs.readFile(file,(e,d)=>e?send(404,'{"error":"Not found"}'):send(200,d,types[path.extname(file)]||'text/plain'));
});
if(require.main===module)server.listen(process.env.PORT||3000,()=>console.log('http://localhost:'+(process.env.PORT||3000)));
module.exports=server;

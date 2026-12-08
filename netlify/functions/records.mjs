import {getUser,verifyRequestOrigin} from '@netlify/identity';
const destination='https://qip-opex-diagnostic.netlify.app/.netlify/functions/discipline-records';
export const createHandler=({user=getUser,verifyOrigin=verifyRequestOrigin,forward=fetch}={})=>async request=>{
 if(new URL(request.url).hostname!=='qip-opex-to-disciplined-execution.netlify.app')return new Response('Cloud saves are available on the production application only.',{status:403});
 const account=await user();if(!account?.id)return new Response('Please sign in',{status:401,headers:{'Cache-Control':'no-store'}});
 if(!['GET','POST'].includes(request.method))return new Response('Method not allowed',{status:405});
 if(request.method==='POST'){try{verifyOrigin(request);}catch{return new Response('Forbidden',{status:403});}}
 const token=(request.headers.get('cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('nf_jwt='))?.slice(7);
 if(!token)return new Response('Please sign in again',{status:401});
 const url=new URL(request.url),target=new URL(destination);
 for(const name of ['id','page'])if(url.searchParams.has(name))target.searchParams.set(name,url.searchParams.get(name));
 let body;if(request.method==='POST'){body=await request.text();if(body.length>100000)return new Response('Too large',{status:413});}
 try{
  const result=await forward(target,{method:request.method,headers:{Authorization:'Bearer '+decodeURIComponent(token),'Content-Type':'application/json'},body,redirect:'error',signal:AbortSignal.timeout(20000)});
  return new Response(await result.text(),{status:result.status,headers:{'Content-Type':result.headers.get('Content-Type')||'text/plain','Cache-Control':'private, no-store'}});
 }catch{return Response.json({error:'Saved assessments are temporarily unavailable.'},{status:503,headers:{'Cache-Control':'no-store'}});}
};
export default createHandler();

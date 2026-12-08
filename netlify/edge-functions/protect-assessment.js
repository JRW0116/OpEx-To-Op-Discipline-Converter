import {getUser} from '@netlify/identity';
export default async (request,context)=>{
 const path=new URL(request.url).pathname;
 if(path==='/'||path==='/index.html'||path==='/auth.js'||path==='/styles.css'||path.startsWith('/assets/')||path.startsWith('/.netlify/'))return context.next();
 const user=await getUser();
 if(!user)return path==='/assessment.html'?Response.redirect(new URL('/',request.url),302):new Response('Sign in to use the diagnostic.',{status:401,headers:{'Cache-Control':'no-store'}});
 const response=await context.next();const headers=new Headers(response.headers);headers.set('Cache-Control','private, no-store');return new Response(response.body,{status:response.status,headers});
};
export const config={path:'/*',onError:'fail'};

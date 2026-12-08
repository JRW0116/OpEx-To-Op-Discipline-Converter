import {build} from 'esbuild';
import {cp,mkdir} from 'node:fs/promises';
await build({entryPoints:['src/auth.js'],outfile:'public/auth.js',bundle:true,format:'esm',platform:'browser',minify:true,external:['/app.js']});
await mkdir('docs',{recursive:true});await cp('public','docs',{recursive:true});

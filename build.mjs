import {mkdirSync,rmSync,copyFileSync,readdirSync,lstatSync} from 'node:fs';
import {join,extname} from 'node:path';
const out='dist';rmSync(out,{recursive:true,force:true});mkdirSync(out);
const roots=['index.html','404.html','robots.txt','sitemap.xml','site.webmanifest','sw.js','_headers','_routes.json'];
const dirs=['about','admin','assets','awards','contact','dream-nest','enquiry','gallery','policy','privacy','projects','services'];
const allowed=new Set(['.html','.css','.js','.png','.webp','.jpg','.jpeg','.svg','.ico','.woff','.woff2','.avif','.mp4']);
function copy(src,dest){const stat=lstatSync(src);if(stat.isSymbolicLink())throw Error('Unexpected symbolic link: '+src);if(stat.isDirectory()){mkdirSync(dest,{recursive:true});for(const entry of readdirSync(src)){if(entry.startsWith('.'))continue;copy(join(src,entry),join(dest,entry));}}else if(allowed.has(extname(src).toLowerCase()))copyFileSync(src,dest);}
for(const f of roots)copyFileSync(f,join(out,f));
for(const d of dirs)copy(d,join(out,d));
console.log('MARKER public output ready in dist; database scripts, deployment notes and backend source excluded.');

#!/usr/bin/env node
// Only fetch a fixed pair of public scripts. No job content is read or transmitted.
import {readFileSync,writeFileSync,mkdirSync,existsSync,lstatSync} from 'node:fs';
import {parseArgs} from 'node:util';
import {createHash} from 'node:crypto';
import path from 'node:path';
const sha=data=>createHash('sha256').update(data).digest('hex');
const manifest=JSON.parse(readFileSync(new URL('../tools.json',import.meta.url),'utf8'));
const {values}=parseArgs({options:{out:{type:'string',default:'.map-tools'},from:{type:'string'}}});
const files=['work-order.mjs','work-order-model.mjs'];
const repos=['map-data-import','map-white-model'];
const folder=path.resolve(values.out);
mkdirSync(folder,{recursive:true});
if(!lstatSync(folder).isDirectory())throw Error('Use an ordinary tool directory');
const prepared=[];
for(const [i,file] of files.entries()){
  const entry=manifest.tools[i];
  if(entry.file!==file||entry.url!=='https://github.com/wanghezhenwanghezhen/'+repos[i]+'/releases/download/v1.2.0/'+file)
    throw Error('Unexpected release URL or tool');
  const dest=path.join(folder,file);
  let bytes;
  if(existsSync(dest)){
    if(!lstatSync(dest).isFile())throw Error('Expected regular file');
    bytes=readFileSync(dest);
  }else if(values.from)bytes=readFileSync(path.resolve(values.from,file));
  else{
    const result=await fetch(entry.url,{signal:AbortSignal.timeout(45000)});
    if(!result.ok||new URL(result.url).protocol!=='https:')throw Error('Cannot fetch '+file+' ('+result.status+')');
    bytes=Buffer.from(await result.arrayBuffer());
  }
  if(sha(bytes)!==entry.sha256)throw Error('Checksum mismatch: '+file);
  if(!existsSync(dest))writeFileSync(dest,bytes,{flag:'wx'});
  if(sha(readFileSync(dest))!==entry.sha256)throw Error('Readback mismatch');
  prepared.push({file,sha256:entry.sha256});
}
console.log(JSON.stringify({prepared}));

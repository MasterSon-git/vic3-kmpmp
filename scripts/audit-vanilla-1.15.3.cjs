const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const repo = path.resolve(process.argv[2] || 'work/vic3-kmpmp');
const vanilla = path.resolve(process.argv[3] || 'C:/Program Files (x86)/Steam/steamapps/common/Victoria 3/game');
const output = path.resolve(process.argv[4] || 'work');
const modes = new Set(['INJECT','REPLACE','REPLACE_OR_CREATE','INJECT_OR_CREATE','TRY_INJECT','TRY_REPLACE','TRY_REPLACE_OR_CREATE','TRY_INJECT_OR_CREATE']);
const scriptExt = new Set(['.txt','.fxh','.settings']);

function walk(root) {
  if (!fs.existsSync(root)) return [];
  const out=[];
  for (const ent of fs.readdirSync(root,{withFileTypes:true})) {
    const p=path.join(root,ent.name);
    if(ent.isDirectory()) out.push(...walk(p)); else if(ent.isFile()) out.push(p);
  }
  return out;
}
function rel(root,p){return path.relative(root,p).split(path.sep).join('/');}
function lineAt(s,i){let n=1;for(let j=0;j<i;j++)if(s.charCodeAt(j)===10)n++;return n;}
function skipSpaceComments(s,i){
  while(i<s.length){
    if(/\s/.test(s[i])){i++;continue;}
    if(s[i]==='#'){while(i<s.length&&s[i]!=='\n')i++;continue;}
    break;
  }
  return i;
}
function matchingBrace(s,open){
  let d=0,q=false,esc=false,comment=false;
  for(let i=open;i<s.length;i++){
    const c=s[i];
    if(comment){if(c==='\n')comment=false;continue;}
    if(q){if(esc){esc=false;continue;}if(c==='\\'){esc=true;continue;}if(c==='"')q=false;continue;}
    if(c==='#'){comment=true;continue;}
    if(c==='"'){q=true;continue;}
    if(c==='{')d++;else if(c==='}'&&--d===0)return i;
  }
  return -1;
}
function parseTopBlocks(s){
  const out=[];let i=0;
  while(i<s.length){
    i=skipSpaceComments(s,i);if(i>=s.length)break;
    const start=i;
    while(i<s.length&&!/[\s={}#"<>?+!]/.test(s[i]))i++;
    if(i===start){i++;continue;}
    const rawKey=s.slice(start,i);
    let j=skipSpaceComments(s,i);
    let op='=';
    if(s.startsWith('?=',j)||s.startsWith('+=',j)||s.startsWith('-=',j)){op=s.slice(j,j+2);j+=2;}
    else if(s[j]==='=')j++;
    else {i=j;while(i<s.length&&s[i]!=='\n')i++;continue;}
    j=skipSpaceComments(s,j);
    if(s[j]==='{'){
      const end=matchingBrace(s,j);
      if(end<0){i=j+1;continue;}
      const colon=rawKey.indexOf(':');
      const directive=colon>0&&modes.has(rawKey.slice(0,colon))?rawKey.slice(0,colon):null;
      const id=directive?rawKey.slice(colon+1):rawKey;
      out.push({rawKey,id,directive,op,body:s.slice(j+1,end),raw:s.slice(start,end+1),line:lineAt(s,start)});
      i=end+1;
    }else{
      i=j;let q=false,esc=false;
      while(i<s.length){const c=s[i];if(q){if(esc)esc=false;else if(c==='\\')esc=true;else if(c==='"')q=false;}else{if(c==='"')q=true;else if(c==='\n'||c==='#')break;}i++;}
    }
  }
  return out;
}
function stripComments(s){
  let out='',q=false,esc=false,comment=false;
  for(let i=0;i<s.length;i++){
    const c=s[i];
    if(comment){if(c==='\n'){comment=false;out+='\n';}continue;}
    if(q){out+=c;if(esc)esc=false;else if(c==='\\')esc=true;else if(c==='"')q=false;continue;}
    if(c==='#'){comment=true;continue;}
    if(c==='"'){q=true;out+=c;continue;}
    out+=c;
  }
  return out;
}
function tokens(s){
  const clean=stripComments(s);const out=[];let i=0;
  while(i<clean.length){
    if(/\s/.test(clean[i])){i++;continue;}
    if(clean[i]==='"'){
      let j=i+1,esc=false;for(;j<clean.length;j++){if(esc){esc=false;continue;}if(clean[j]==='\\'){esc=true;continue;}if(clean[j]==='"'){j++;break;}}
      out.push(clean.slice(i,j));i=j;continue;
    }
    const two=clean.slice(i,i+2);
    if(['>=','<=','!=','?=','+=','-='].includes(two)){out.push(two);i+=2;continue;}
    if('{}=><!+-,'.includes(clean[i])){out.push(clean[i++]);continue;}
    let j=i+1;while(j<clean.length&&!/\s/.test(clean[j])&&!('{}=><!+-,"#'.includes(clean[j])))j++;
    out.push(clean.slice(i,j));i=j;
  }
  return out;
}
function parseLoc(s){
  const out=[];const re=/^\s*([A-Za-z0-9_][A-Za-z0-9_.-]*):\d+\s*("(?:\\.|[^"\\])*"|[^\r\n#]+)/gm;let m;
  while((m=re.exec(s)))out.push({id:m[1],raw:m[0],body:m[2].trim(),line:lineAt(s,m.index),op:'loc',directive:null});
  return out;
}
function parseDefineLeaves(s){
  const out=[];
  for(const group of parseTopBlocks(s)){
    const body=stripComments(group.body);
    const re=/^\s*([A-Za-z0-9_]+)\s*=\s*([^\r\n]+?)\s*$/gm;let m;
    while((m=re.exec(body)))out.push({id:`${group.id}.${m[1]}`,directive:null,op:'=',body:m[2].trim(),line:group.line+lineAt(group.body,m.index)});
  }
  return out;
}
function parseColorLeaves(s){
  const out=[];
  for(const group of parseTopBlocks(s).filter(d=>d.id==='colors')){
    const re=/^\s*([A-Za-z0-9_.-]+)\s*=\s*(rgb|hsv)\s*(\{)/gm;let m;
    while((m=re.exec(group.body))){
      const open=m.index+m[0].lastIndexOf('{');const end=matchingBrace(group.body,open);if(end<0)continue;
      out.push({id:m[1],directive:null,op:'=',body:`${m[2]} ${group.body.slice(open+1,end)}`,line:group.line+lineAt(group.body,m.index)});
      re.lastIndex=end+1;
    }
  }
  return out;
}
function parseDefinitions(content,relpath,kind){
  if(kind==='localization')return parseLoc(content);
  if(relpath.startsWith('common/defines/'))return parseDefineLeaves(content);
  if(relpath.startsWith('common/named_colors/'))return parseColorLeaves(content);
  if(relpath.startsWith('common/history/')||relpath.startsWith('gfx/'))return [];
  return parseTopBlocks(content).filter(b=>b.id!=='namespace');
}
function dbScope(relpath){
  const parts=relpath.split('/');
  if(parts[0]==='localization')return parts.slice(0,2).join('/');
  if(parts[0]==='src')parts.shift();
  if(parts[0]==='common'){
    if(parts[1]==='history')return parts.slice(0,3).join('/');
    return parts.slice(0,2).join('/');
  }
  if(parts[0]==='map_data')return parts.slice(0,2).join('/');
  if(parts[0]==='events')return 'events';
  return parts[0];
}
function sourceKind(relpath){
  const ex=path.extname(relpath).toLowerCase();
  if(ex==='.yml')return 'localization';
  if(scriptExt.has(ex))return 'script';
  return 'file_only';
}
function parseFile(file,root){
  const r=rel(root,file);const kind=sourceKind(r);
  if(kind==='file_only')return {path:r,kind,content:null,defs:[]};
  const content=fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'');
  const defs=parseDefinitions(content,r,kind);
  return {path:r,kind,content,defs};
}
function hashFile(p){return crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');}
function classifyPath(p){
  if(!fs.existsSync(p))return 'new_path';
  return hashFile(p);
}
const modFiles=walk(path.join(repo,'src'));
const gameFiles=walk(vanilla);
const gamePathSet=new Set(gameFiles.map(p=>rel(vanilla,p)));
const parsedMod=modFiles.map(p=>parseFile(p,path.join(repo,'src')));
const modScript=parsedMod.filter(f=>f.kind==='script');
const modLoc=parsedMod.filter(f=>f.kind==='localization');
const gameParsed=new Map();
const gameIndex=new Map();
for(const p of gameFiles){
  const r=rel(vanilla,p);const ex=path.extname(p).toLowerCase();
  if(!scriptExt.has(ex)&&ex!=='.yml')continue;
  const kind=ex==='.yml'?'localization':'script';
  const contents=fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'');
  const defs=parseDefinitions(contents,r,kind);
  const parsed={path:r,kind,defs};gameParsed.set(r,parsed);
  for(const d of defs){
    const key=`${dbScope(r)}\u001f${d.id}`;
    if(!gameIndex.has(key))gameIndex.set(key,[]);
    gameIndex.get(key).push({...d,path:r});
  }
}
for(const arr of gameIndex.values())arr.sort((a,b)=>a.path.localeCompare(b.path)||a.line-b.line);
const records=[];
const fileRecords=[];
for(const p of modFiles){
  const r=rel(path.join(repo,'src'),p);const modAbs=p;const gameAbs=path.join(vanilla,...r.split('/'));
  const samePath=gamePathSet.has(r);const modHash=hashFile(modAbs);const vanillaHash=samePath?hashFile(gameAbs):null;
  const status=!samePath?'added':modHash===vanillaHash?'identical':'modified';
  fileRecords.push({path:r,extension:path.extname(p).toLowerCase(),kind:sourceKind(r),bytes:fs.statSync(p).size,sha256:modHash,samePath,vanillaBytes:samePath?fs.statSync(gameAbs).size:null,vanillaSha256:vanillaHash,status});
}
const usedSamePath=new Map();
for(const f of parsedMod){
  const gamePath=f.path;
  const pathExists=gamePathSet.has(gamePath);
  const pathKind=f.kind;
  for(const d of f.defs){
    const key=`${dbScope(f.path)}\u001f${d.id}`;
    const matches=gameIndex.get(key)||[];
    const sameFileMatches=matches.filter(m=>m.path===gamePath);
    const occurrenceKey=`${gamePath}\u001f${d.id}`;
    const occurrence=(usedSamePath.get(occurrenceKey)||0);
    usedSamePath.set(occurrenceKey,occurrence+1);
    const selected=sameFileMatches[occurrence]||(sameFileMatches.length===0&&matches.length===1?matches[0]:null);
    let status;
    let baseEqual=null;
    if(!selected&&matches.length>1)status='ambiguous_baseline_definition';
    else if(!selected)status=d.directive&&d.directive.startsWith('TRY_')?'optional_missing':'new_definition';
    else{
      const lhs=pathKind==='localization'?tokens(d.body):tokens(d.body);
      const rhs=pathKind==='localization'?tokens(selected.body):tokens(selected.body);
      baseEqual=JSON.stringify(lhs)===JSON.stringify(rhs);
      status=baseEqual?'identical_definition':'changed_existing_definition';
    }
    records.push({type:'definition',kind:pathKind,path:f.path,line:d.line,id:d.id,directive:d.directive||'implicit',op:d.op,samePath:pathExists,vanillaMatches:selected?(sameFileMatches.length||matches.length):matches.length,baseline:selected?.path||null,baselineLine:selected?.line||null,status,baseEqual});
  }
}
const summaries={};
for(const row of records){
  const key=`${row.kind}:${row.status}:${row.directive}`;
  summaries[key]=(summaries[key]||0)+1;
}
const byDb={};for(const row of records.filter(r=>r.type==='definition')){
  const p=row.path.split('/');const db=p.slice(0,2).join('/');
  if(!byDb[db])byDb[db]={definitions:0,changed_existing_definition:0,new_definition:0,optional_missing:0,identical_definition:0};
  byDb[db].definitions++;byDb[db][row.status]=(byDb[db][row.status]||0)+1;
}
const paths={added:0,modified:0,identical:0};for(const f of fileRecords)paths[f.status]++;
fs.mkdirSync(output,{recursive:true});
fs.writeFileSync(path.join(output,'definition-summary.json'),JSON.stringify({paths,summaries,byDb,definitionCounts:Object.fromEntries(Object.entries(records.reduce((o,r)=>(o[r.status]=(o[r.status]||0)+1,o),{})))},null,2));
fs.writeFileSync(path.join(output,'definition-inventory.tsv'),[
  'kind\tsource_path\tsource_line\tdefinition_id\tdirective\toperator\tsame_path\tvanilla_matches\tbaseline_path\tbaseline_line\tstatus\ttoken_equal',
  ...records.map(r=>[r.kind||'-',r.path,r.line||'-',r.id||'-',r.directive||'implicit',r.op||'-',r.samePath??'-',r.vanillaMatches??'-',r.baseline||'-',r.baselineLine??'-',r.status,r.baseEqual??'-'].join('\t'))
].join('\n'));
fs.writeFileSync(path.join(output,'source-file-inventory.tsv'),[
  'path\textension\tkind\tbytes\tsha256\tsame_path\tvanilla_bytes\tvanilla_sha256\tstatus',
  ...fileRecords.map(r=>[r.path,r.extension||'-',r.kind,r.bytes,r.sha256,r.samePath,r.vanillaBytes??'-',r.vanillaSha256||'-',r.status].join('\t'))
].join('\n'));
console.log(JSON.stringify({modFiles:modFiles.length,gameScriptFiles:gameParsed.size,definitions:records.length,paths,summaries,byDb},null,2));

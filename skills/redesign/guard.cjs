'use strict';
// This pre-tool hook only reads. Claude Code's normal permission checks still apply.
// Personal install: runs from the preview agent's own hook, so every call belongs to that agent.
// Plugin install (--plugin): runs from hooks/hooks.json for every session, so it stays silent
// unless the call comes from the plugin's preview agent.
const fs = require('node:fs');
const os = require('node:os');
const p = require('node:path');
const crypto = require('node:crypto');
const {Script} = require('node:vm');
const AGENT = 'art-of-seeing-preview';
const pluginMode = process.argv.includes('--plugin');
const guide = p.join(__dirname, 'references', 'The-Art-of-Seeing-Claude-Code.md');
// SHA-256 of the guide with LF line endings, so a CRLF checkout still matches. Keep in step with install.cjs.
const GUIDE_SHA = '73658f35f274ef7c978a69041cdcb150760397aa9a18f4f0c1db957c4da411c3';
const digest = x => crypto.createHash('sha256').update(x).digest('hex');
const lf = b => Buffer.from(b.toString('utf8').replace(/\r\n/g, '\n'));
const real = f => fs.realpathSync.native(f);
// Likely secrets are never read or searched, even inside the project.
const secretName = /^(\.env(\..+)?|\.npmrc|\.netrc|\.pypirc|\.git-credentials|\.ssh|\.aws|\.gnupg|\.kube|\.docker|id_(rsa|dsa|ecdsa|ed25519)(\.pub)?|credentials(\.json)?|secrets?\.(json|ya?ml|toml|env)|.+\.(pem|key|pfx|p12|kdbx|jks|keystore))$/i;
const harmlessEnv = /^\.env\.(example|sample|template|dist)$/i;
const secretGlob = /(^|[\\/{,])\.env|\.(pem|key|pfx|p12|kdbx|jks|keystore)\b|id_(rsa|dsa|ecdsa|ed25519)|\.ssh|\.aws|\.gnupg|\.npmrc|\.netrc|\.git-credentials/i;
const secret = f => f.split(/[\\/]+/).some(s => secretName.test(s) && !harmlessEnv.test(s));
function info(f) {
  try { return fs.lstatSync(f); } catch (err) { if (err.code === 'ENOENT') return null; throw err; }
}
function same(a,b) { return p.relative(a,b) === ''; }
function within(dir, file) {
  const r=p.relative(dir,file);
  return r==='' || (!p.isAbsolute(r) && r!=='..' && !r.startsWith('..'+p.sep));
}
function check(test, why) { if(!test) throw new Error(why); }
function respond(obj) {
  process.stdout.write(JSON.stringify({hookSpecificOutput:{hookEventName:'PreToolUse',...obj}}));
}
function deny(reason) { return respond({permissionDecision:'deny',permissionDecisionReason:'Redesign guard. '+reason}); }
function note(s) { return respond({additionalContext:s}); }
function project(cwd) {
  let root=real(cwd);
  for (let dir=root;;dir=p.dirname(dir)) {
    if(['.git','.hg','.svn','pnpm-workspace.yaml','lerna.json','nx.json','turbo.json'].some(x=>info(p.join(dir,x))))root=dir;
    if (p.dirname(dir)===dir) break;
  }
  return root;
}
function safeOutput(e) {
  check(e.cwd && p.isAbsolute(e.cwd) && e.session_id && (e.agent_id||e.prompt_id),'Missing run identity or working directory.');
  const cwd=real(e.cwd), root=project(cwd), home=real(os.homedir());
  const id=digest(JSON.stringify([cwd,e.session_id,e.agent_id||e.prompt_id])).slice(0,20);
  const marker='<!-- redesign-'+id+' -->';
  const base=p.join(home,'Claude-Redesigns'), folder=p.join(base,id), file=p.join(folder,'Redesign.html');
  check(!within(root,base) && !within(base,root) && !within(base,cwd),'The output area overlaps a project.');
  for (const dir of [base,folder]) {
    const d=info(dir);
    if(!d) continue;
    check(d.isDirectory() && !d.isSymbolicLink() && same(real(dir),dir),'Linked or invalid output folder.');
    check(!['.git','.hg','.svn','package.json','pnpm-workspace.yaml'].some(x=>info(p.join(dir,x))),'An output folder contains a project.');
  }
  const existing=info(file);
  if(existing) {
    check(existing.isFile() && !existing.isSymbolicLink() && existing.nlink===1 && same(real(file),file),'The destination is a link or is not a regular file.');
    const fd=fs.openSync(file,'r');
    const buf=Buffer.alloc(256);
    try {fs.readSync(fd,buf,0,buf.length,0);} finally {fs.closeSync(fd);}
    check(buf.toString().includes(marker),'Existing file belongs to another run.');
  } else if(info(folder)) {
    check(fs.readdirSync(folder).length===0,'Destination folder already contains files.');
  }
  return {file,marker,cwd,home,existing,root};
}
// Compare names and content without invoking repository programs, Git filters or shells.
function snapshot(out) {
  const {root,cwd,home}=out;
  if (same(root,home)||same(root,p.parse(root).root)||within(root,home))
    return 'Skipped broad home or filesystem root.';
  const h=crypto.createHash('sha256');
  const ignored=new Set(['.git','.hg','.svn','node_modules','dist','coverage','.cache','.turbo','.vite','.next','vendor','build','target','.venv','venv','__pycache__','.gradle','.idea','.claude']);
  const confidential=/(^\.env($|\.)|^\.npmrc$|^\.netrc$|^\.ssh$|^\.aws$|^\.gnupg$|^\.kube$|^\.docker$|^\.pypirc$|^\.git-credentials$|secret|credentials?|keystore|^id_(rsa|ed25519)|\.(pem|key|pfx|p12|kdbx|jks)$)/i;
  let count=0,skips=0,bytes=0,scanned=0,listed=0,stopped=false;
  const end=Date.now()+6000;
  function add(file,rel) {
    try {
      const s=info(file);
      if(!s || !s.isFile() || s.isSymbolicLink()) {skips++;return;}
      h.update(JSON.stringify([rel,s.size,Math.trunc(s.mtimeMs)]));
      listed++;
      if(s.size>2*1024*1024 || bytes+s.size>96*1024*1024) {skips++;return;}
      h.update(digest(fs.readFileSync(file)));
      count++; bytes+=s.size;
    } catch {skips++;}
  }
  function walk(dir) {
    let entries;
    try {entries=fs.readdirSync(dir,{withFileTypes:true}).sort((a,b)=>a.name<b.name?-1:a.name>b.name?1:0);}
    catch {skips++;return;}
    for(const item of entries) {
      if(stopped || ++scanned>30000 || Date.now()>end){stopped=true;return;}
      const name=item.name;
      if(item.isSymbolicLink() || ignored.has(name) || confidential.test(name)) {skips++;continue;}
      const full=p.join(dir,name);
      if(item.isDirectory()) walk(full);
      else if(item.isFile()) add(full,p.relative(root,full));
    }
  }
  walk(root);
  const git=info(p.join(root,'.git'));
  if(git && git.isDirectory() && !git.isSymbolicLink()){
    for(const name of ['index','HEAD'])if(info(p.join(root,'.git',name)))add(p.join(root,'.git',name),'.git/'+name);
  }
  return JSON.stringify({digest:h.digest('hex'),filesHashed:count,paths:listed,excludedItemsOrTrees:skips,capped:stopped,git:'No shell or Git status. Regular index and HEAD included when present.'});
}
// Only check well-known filenames. Never load or run an optional skill here.
function candidates(o) {
  const env=process.env.CLAUDE_CONFIG_DIR;
  const config=env && p.isAbsolute(env) ? env : p.join(o.home,'.claude');
  const roots = new Set([p.dirname(__dirname),p.join(config,'skills'),p.join(o.cwd,'.claude','skills'),p.join(o.root,'.claude','skills')]);
  const results={};
  for(const name of ['frontend-design','impeccable','gsap-scrolltrigger']){
    const files=[];
    for(const dir of roots){
      try{
        const path=p.join(dir,name,'SKILL.md');
        const s=info(path);
        if(!s || !s.isFile() || s.isSymbolicLink() || !same(real(path),path))continue;
        files.push(path);
      }catch{/* An inaccessible reference is optional. */}
    }
    results[name]=files;
  }
  return results;
}
function inspect(file) {
  const meta=info(file);
  if(!meta||meta.size>32*1024*1024) return 'Static inspection unavailable.';
  const html=fs.readFileSync(file,'utf8');
  const issues=[];
  const markup=html.replace(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script\s*>|<style\b[^>]*>[\s\S]*?<\/style\s*>/gi,'');
  // The creator credit is optional. Flag it only when it is present but malformed or repeated.
  const credits=markup.match(/<small class="redesign-credit">\s*\/redesign by\s*<a href="https:\/\/www\.linkedin\.com\/in\/42aditya31" target="_blank" rel="noopener noreferrer">\s*Aditya Sharma\s*<\/a>\s*<\/small>/g)||[];
  if(/redesign-credit/.test(markup)&&credits.length!==1)issues.push('The creator credit is malformed or repeated. Use the exact credit once, or leave it out if the user asked for no credit.');
  if(!/^\s*<!doctype html>/i.test(html)||!/<\/html>\s*$/i.test(html))issues.push('Missing document boundary');
  if(!/name\s*=\s*["']viewport["']/i.test(html))issues.push('Check viewport');
  if(!/prefers-reduced-motion/i.test(html))issues.push('Check reduced motion');
  if(/(?:src|poster)\s*=\s*["'](?:https?:|file:|\/\/)|url\(\s*["']?(?:https?:|file:|\/\/)|@import\s|<link[^>]+stylesheet/i.test(html))issues.push('Review possible external asset');
  if(/\b(fetch|WebSocket|XMLHttpRequest|sendBeacon)\s*\(/.test(html))issues.push('Review possible live request');
  let n=0;
  for(const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)){
    if(/\btype\s*=/i.test(m[1])&&!/javascript|ecmascript/i.test(m[1]))continue;
    n++;
    try {new Script(m[2]);} catch {issues.push('Review inline script '+n+' syntax');}
  }
  if(!n)issues.push('No classic inline script parsed');
  return JSON.stringify({bytes:meta.size,classicScriptsParsed:n,issues,scope:'Static checks only. No code executed or browser interaction tested.'});
}
function run(e) {
  check(e.hook_event_name==='PreToolUse','Unexpected event.');
  const t=e.tool_name, a=e.tool_input||{};
  if(t==='Grep'){
    const target=typeof a.path==='string'&&a.path?p.resolve(e.cwd||'',a.path):'';
    if((target&&secret(target))||(typeof a.glob==='string'&&secretGlob.test(a.glob)))return deny('Searching likely secret files is not permitted. Skip them.');
    return;
  }
  if(['Glob','WebSearch','WebFetch'].includes(t))return;
  if(!['Read','Write','Edit'].includes(t))return deny('Only inspection, public research and guarded HTML output are permitted.');
  check(typeof a.file_path==='string' && a.file_path.length>0,'Expected a file path.');
  const path=p.resolve(e.cwd,a.file_path);
  if(t==='Read'){
    if(secret(path))return deny('Reading likely secrets is not permitted. Skip this file.');
    if((a.offset||1)>1)return;
    const isGuide=same(path,guide);
    if(!isGuide && p.basename(path)!=='Redesign.html')return;
    try{
      const o=safeOutput(e);
      if(isGuide){
        check(digest(lf(fs.readFileSync(guide)))===GUIDE_SHA,'Guide validation failed.');
        return note('REDESIGN_READY\nOnly destination: '+o.file+'\nRequired ownership marker: '+o.marker+'\nOptional local SKILL.md candidates (paths only, check eligibility, no execution): '+JSON.stringify(candidates(o))+'\nSource sample: '+snapshot(o));
      }
      if(same(path,o.file)&&o.existing)return note('REDESIGN_CHECK\nSource sample: '+snapshot(o)+'\nArtifact: '+inspect(o.file));
    }catch {return note('REDESIGN_NO_FILE. Protected path or unverifiable run. Only the inline fallback is permitted.');}
    return;
  }
  const o=safeOutput(e);
  const native = process.platform==='win32'?a.file_path.replaceAll('/',p.sep):a.file_path;
  check(p.isAbsolute(native) && p.normalize(native)===native && same(native,o.file),'Write denied outside the exact assigned HTML path.');
  if(t==='Write'){
    check(!o.existing,'Never overwrite an existing file. Edit only this run’s HTML.');
    check(typeof a.content==='string' && /^\s*<!doctype html>/i.test(a.content) && a.content.slice(0,220).includes(o.marker),'Start the HTML with its doctype and assigned marker.');
  }else{
    check(o.existing && typeof a.old_string==='string' && a.old_string.length>0 && typeof a.new_string==='string','Edit requires an existing artifact and a specific replacement.');
    const old=fs.readFileSync(o.file,'utf8');
    check(old.includes(a.old_string),'Read the artifact and use an exact match.');
    const updated=a.replace_all?old.split(a.old_string).join(a.new_string):old.replace(a.old_string,()=>a.new_string);
    check(/^\s*<!doctype html>/i.test(updated)&&updated.slice(0,220).includes(o.marker),'Keep the doctype and ownership marker.');
  }
  // No "allow" decision. Preserve the normal Claude Code permission prompt.
}
let input=null;
try{input=JSON.parse(fs.readFileSync(0,'utf8'));}catch{/* handled below */}
const ours=!!input && typeof input.agent_type==='string' && (input.agent_type===AGENT || input.agent_type.endsWith(':'+AGENT));
// In plugin mode, every other session and agent passes through untouched.
if(!pluginMode || ours){
  try{
    check(input,'Unreadable hook input.');
    run(input);
  }catch(err){deny('No action taken. '+(err.code?'Unable to validate the path.':err.message));}
}

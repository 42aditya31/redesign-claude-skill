#!/usr/bin/env node
'use strict';
// Run with `npx github:42aditya31/redesign-claude-skill`, or `node install.cjs` from a downloaded copy.
// The installer itself makes no network requests and has no dependencies. It writes only two personal Claude Code entries.
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const crypto=require('node:crypto');
const join=path.join;
let VERSION='';
try{VERSION=require('./package.json').version;}catch{/* Shown without a version. */}
// SHA-256 of the bundled guide with LF line endings. Keep in step with GUIDE_SHA in skills/redesign/guard.cjs.
const GUIDE_SHA='ea6982f7becd4d6d737397b3805bcfa5319db8b598085b4d439ff58964440fb0';
// The repository's SKILL.md names the plugin's agent. A personal install uses the bare agent name.
const PLUGIN_AGENT='agent: redesign:art-of-seeing-preview', PERSONAL_AGENT='agent: art-of-seeing-preview';
// SHA-256 of installed files from every release, so an unmodified install can be upgraded.
// Before each release, add this release's hashes (test/smoke.cjs prints any that are missing).
const KNOWN={
  'SKILL.md':[
    '338ae09f4dc38e41d38037aa329fb2423ef88090ec91120756252ebe391aae5a', // v1.0
    '0807fd8fae71b028e739ec5adf4d65395fbeb367cd0736022841b2c03ff623bd', // v1.1.0
    '45a845fd5bfe09bb7d15f903bc15bb7032b8486fa7116f9c2b8da53a5193790c', // v1.2.0
    'bb8d7ae62229820ffb3e4ff4617e86f3a6fb0bf372e9946d4716370ce85deb32'  // v1.2.1
  ],
  'guard.cjs':[
    '50cb859db72ed572ede82d3e395fb8260266167921ee080dee0fedc2c7cabd63', // v1.0
    '0ea263b5f1d0067d7905b9e5e6921bc0971697ba6b8c5583ef41a63801c2ef5b', // v1.1.0
    '94576104cc0ab8dcb425faa55cae5446b00f15d7dc51067a8ee67d0794067575', // v1.2.0
    '229a672cfad10b6cc641ee03268b17ed3caa3d6b33196b938c51858c9509e1e5'  // v1.2.1
  ],
  'references/The-Art-of-Seeing-Claude-Code.md':[
    '5c700c83314257a926564474694e269ae8a26fa609bf9254d8f21d09ff976859', // v1.0 and v1.1.0 (LF)
    '73658f35f274ef7c978a69041cdcb150760397aa9a18f4f0c1db957c4da411c3', // v1.2.0
    'ea6982f7becd4d6d737397b3805bcfa5319db8b598085b4d439ff58964440fb0'  // v1.2.1
  ]
};
// SHA-256 of agent.template.md from every release. The installed agent is compared with its two paths blanked
// out, so an agent from an earlier release, or one pointing at an older Node, can still be upgraded.
const KNOWN_TEMPLATES=[
  '96c593e2c16457e2f36dbc693de7f6af6522e585958f98d0e538d3fd0dbac844', // v1.1.0 and v1.2.0
  '87c360ea886eb09796125172cb54150c1c18a2784824d95c808919d072418a15'  // v1.2.1
];
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const lf=b=>Buffer.from(b.toString('utf8').replace(/\r\n/g,'\n'));
const unrender=b=>Buffer.from(lf(b).toString('utf8')
  .replace(/^(\s*command: ).*$/m,(m,a)=>a+'__NODE__')
  .replace(/^(\s*args: \[).*(\])$/m,(m,a,c)=>a+'__GUARD__'+c));
function stat(f){try{return fs.lstatSync(f);}catch(e){if(e.code!=='ENOENT')throw e;return null;}}
function ensure(ok,why){if(!ok)throw Error(why);}
function directory(f){
  const s=stat(f);
  if(s)ensure(s.isDirectory()&&!s.isSymbolicLink(),'Expected a real directory at '+f);
}
// Only replace verified, unmodified files from an earlier release.
function upgrade(data,known){
  const updates=[];
  for(const [f,desired] of data){
    const info=stat(f);
    ensure(info?.isFile() && !info.isSymbolicLink() && info.nlink===1,'Existing installation differs. No files changed. Check '+f);
    const original=fs.readFileSync(f);
    if(lf(original).equals(desired))continue;
    const {hashes,view}=known.get(f)||{hashes:[],view:b=>b};
    ensure(hashes.includes(sha(view(original)))||hashes.includes(sha(view(lf(original)))),'Existing installation differs. No files changed. Check '+f);
    updates.push({f,original,desired});
  }
  if(!updates.length)return false;
  const changed=[];
  try{
    for(const entry of updates){
      const {f,original,desired}=entry;
      ensure(stat(f)?.isFile() && stat(f).nlink===1 && fs.readFileSync(f).equals(original),'File changed during upgrade. Stopped.');
      const tmp=f+'.'+crypto.randomBytes(10).toString('hex')+'.tmp';
      fs.writeFileSync(tmp,desired,{flag:'wx',mode:0o600});
      try{fs.renameSync(tmp,f);}catch(err){fs.unlinkSync(tmp);throw err;}
      changed.push(entry);
      ensure(fs.readFileSync(f).equals(desired),'Could not verify '+f);
    }
  }catch(err){
    for(const {f,original,desired} of changed.reverse()){
      if(stat(f)?.isFile() && stat(f).nlink===1 && fs.readFileSync(f).equals(desired))fs.writeFileSync(f,original);
    }
    throw err;
  }
  return true;
}
function install(){
  console.log('/redesign'+(VERSION?' v'+VERSION:'')+' by Aditya Sharma\nhttps://www.linkedin.com/in/42aditya31');
  ensure(Number(process.versions.node.split('.')[0])>=18,'Use Node.js 18 or newer.');
  const h=fs.realpathSync.native(os.homedir());
  const base=process.env.CLAUDE_CONFIG_DIR?path.resolve(process.env.CLAUDE_CONFIG_DIR):join(h,'.claude');
  ensure(!process.env.CLAUDE_CONFIG_DIR || path.isAbsolute(process.env.CLAUDE_CONFIG_DIR),'CLAUDE_CONFIG_DIR must be absolute.');
  const skills=join(base,'skills'), agents=join(base,'agents'), dst=join(skills,'redesign');
  const ag=join(agents,'art-of-seeing-preview.md');
  for(let p=base;;p=path.dirname(p)){
    directory(p);
    ensure(!['.git','.hg','.svn'].some(n=>stat(join(p,n))),'Personal settings are inside a repository. No installation into project files.');
    if(path.dirname(p)===p)break;
  }
  for(const dir of [skills,agents,dst,join(dst,'references')])directory(dir);
  for(const f of [join(base,'commands','redesign.md'),join(base,'commands','redesign','SKILL.md')])
    ensure(!stat(f),'A personal /redesign command already exists at '+f+'. No files changed.');
  const data=new Map(), known=new Map();
  for(const rel of Object.keys(KNOWN)){
    const src=join(__dirname,'skills','redesign',rel);
    ensure(stat(src)?.isFile()&&!stat(src).isSymbolicLink(),'Missing package file. Run npx github:42aditya31/redesign-claude-skill, or download the whole repository.');
    let buf=lf(fs.readFileSync(src));
    if(rel==='SKILL.md'){
      const text=buf.toString('utf8');
      ensure(text.split(PLUGIN_AGENT).length===2,'Unexpected SKILL.md. Use the original files.');
      buf=Buffer.from(text.replace(PLUGIN_AGENT,()=>PERSONAL_AGENT));
    }
    data.set(join(dst,rel),buf);
    known.set(join(dst,rel),{hashes:KNOWN[rel],view:b=>b});
  }
  ensure(sha(data.get(join(dst,'references','The-Art-of-Seeing-Claude-Code.md')))===GUIDE_SHA,'Guide content differs. Use the original files.');
  const tpl=lf(fs.readFileSync(join(__dirname,'agent.template.md'))).toString('utf8');
  const config=tpl.replace('__NODE__',()=>JSON.stringify(process.execPath)).replace('__GUARD__',()=>JSON.stringify(join(dst,'guard.cjs')));
  data.set(ag,Buffer.from(config));
  known.set(ag,{hashes:KNOWN_TEMPLATES,view:unrender});
  if(stat(dst)||stat(ag)){
    const upgraded=upgrade(data,known);
    console.log((upgraded?'Updated'+(VERSION?' to v'+VERSION:'')+'.':'Already installed.')+' Open a fresh Claude Code session and type /redesign.');
    return;
  }
  const created=[],files=[];
  try{
    for(const dir of [base,skills,agents,dst,join(dst,'references')]){
      if(!stat(dir)){
        fs.mkdirSync(dir,{mode:0o700});created.push(dir);
      }
      directory(dir);
    }
    for(const [f,buf] of data){
      fs.writeFileSync(f,buf,{flag:'wx',mode:0o600});files.push(f);
      ensure(fs.readFileSync(f).equals(buf),'Could not verify '+f);
    }
  }catch(err){
    for(const f of files.reverse()){try{if(fs.readFileSync(f).equals(data.get(f)))fs.unlinkSync(f);}catch{}}
    for(const dir of created.reverse()){try{fs.rmdirSync(dir);}catch{}}
    throw err;
  }
  console.log('Installed personal /redesign.\nSkill: '+dst+'\nPreview agent: '+ag+'\nOpen a fresh Claude Code session in your project and type /redesign.\nOnly approve the new Redesign.html under '+join(h,'Claude-Redesigns')+'.');
}
if(require.main===module){
  try{install();}catch(e){console.error('Setup stopped. '+e.message);process.exitCode=1;}
}
module.exports={GUIDE_SHA,KNOWN,KNOWN_TEMPLATES};

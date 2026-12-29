#!/usr/bin/env node
'use strict';
// Run with `npx github:42aditya31/redesign-claude-skill` or `node install.cjs` from the extracted folder.
// The installer itself makes no network requests and has no dependencies. It writes only two personal Claude Code entries.
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const crypto=require('node:crypto');
const join=path.join;
function stat(f){try{return fs.lstatSync(f);}catch(e){if(e.code!=='ENOENT')throw e;return null;}}
function ensure(ok,why){if(!ok)throw Error(why);}
function directory(f){
  const s=stat(f);
  if(s)ensure(s.isDirectory()&&!s.isSymbolicLink(),'Expected a real directory at '+f);
}
// Only replace verified, unmodified files from an earlier release.
// When you change SKILL.md or guard.cjs, add the hashes of the release being replaced to these lists.
function upgrade(data,dst){
  const previous=new Map([
    [join(dst,'SKILL.md'),[
      '338ae09f4dc38e41d38037aa329fb2423ef88090ec91120756252ebe391aae5a', // v1.0
      '0807fd8fae71b028e739ec5adf4d65395fbeb367cd0736022841b2c03ff623bd'  // v1.1.0
    ]],
    [join(dst,'guard.cjs'),[
      '50cb859db72ed572ede82d3e395fb8260266167921ee080dee0fedc2c7cabd63', // v1.0
      '0ea263b5f1d0067d7905b9e5e6921bc0971697ba6b8c5583ef41a63801c2ef5b'  // v1.1.0
    ]]
  ]);
  const updates=[];
  for(const [f,desired] of data){
    const info=stat(f);
    ensure(info?.isFile() && !info.isSymbolicLink() && info.nlink===1,'Existing installation differs. No files changed. Check '+f);
    const original=fs.readFileSync(f);
    if(original.equals(desired))continue;
    const hash=crypto.createHash('sha256').update(original).digest('hex');
    ensure((previous.get(f)||[]).includes(hash),'Existing installation differs. No files changed. Check '+f);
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
  console.log('/redesign v1.1.0 by Aditya Sharma\nhttps://www.linkedin.com/in/42aditya31');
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
  const data=new Map();
  for(const rel of ['SKILL.md','guard.cjs','references/The-Art-of-Seeing-Claude-Code.md']){
    const src=join(__dirname,'redesign',rel);
    ensure(stat(src)?.isFile()&&!stat(src).isSymbolicLink(),'Missing package file. Run npx github:42aditya31/redesign-claude-skill or extract the entire ZIP first.');
    data.set(join(dst,rel),fs.readFileSync(src));
  }
  ensure(crypto.createHash('sha256').update(data.get(join(dst,'references','The-Art-of-Seeing-Claude-Code.md'))).digest('hex')==='c3cb4c9bdeae61595dbff1734fea73c8a4301e8da03eab3c5abf7c6edd1b51c7','Guide content differs. Use the original extracted files.');
  const tpl=fs.readFileSync(join(__dirname,'agent.template.md'),'utf8');
  const config=tpl.replace('__NODE__',()=>JSON.stringify(process.execPath)).replace('__GUARD__',()=>JSON.stringify(join(dst,'guard.cjs')));
  data.set(ag,Buffer.from(config));
  if(stat(dst)||stat(ag)){
    const upgraded=upgrade(data,dst);
    console.log((upgraded?'Updated to v1.1.0.':'Already installed.')+' Open a fresh Claude Code session and type /redesign.');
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
try{install();}catch(e){console.error('Setup stopped. '+e.message);process.exitCode=1;}

import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
const read=(file,regex)=>{const s=readFileSync(file,'utf8');const match=s.match(regex);if(!match)throw Error('Invalid data format: '+file);return JSON.parse(match[1])};
export function entries(){
 const all=[...read('src/archive-data.ts',/export const posts = (\[[\s\S]*\]);\s*$/).map(p=>({...p,source:'blog'})),...read('src/ishiq-data.ts',/export const ishiqPosts = (\[[\s\S]*\]);\s*$/)];
 const unique=new Set();
 return all.map(p=>{const key=p.source+'-'+p.id, url=new URL(p.url);if(unique.has(key)||!Number.isInteger(p.id)||!p.title?.trim()||url.protocol!=='https:'||url.hostname!==(p.source==='blog'?'hasanildirim.blogfa.com':'ishiq.net'))throw Error('Invalid or duplicate archive entry: '+key);unique.add(key);return {...p,key}});
}
export function ishiqTexts(){const full={};for(const name of readdirSync('src/ishiq-texts').filter(n=>n.endsWith('.json')).sort()){const part=JSON.parse(readFileSync('src/ishiq-texts/'+name,'utf8'));for(const [id,value] of Object.entries(part)){if(Object.hasOwn(full,id))throw Error('Duplicate Ishiq text: '+id);full[id]=value;}}return full;}
export function texts(){return {...ishiqTexts(),...read('src/authorized-texts.ts',/export const authorizedTexts: Record<string, string> = (\{[\s\S]*\});\s*$/)}}
export function validate(data=entries(),full=texts()){
 const ids=new Set(data.map(p=>p.key));for(const [id,value] of Object.entries(full))if(!ids.has(id)||typeof value!=='string'||!value.trim())throw Error('Invalid authorized text: '+id);
 return {entries:data.length,authorized:Object.keys(full).length};
}
export function saveTexts(full){const base=ishiqTexts();full=Object.fromEntries(Object.entries(full).filter(([id,text])=>base[id]!==text));writeFileSync('src/authorized-texts.ts','/** Verified, authorized, locally supplied full texts; source attribution is rendered separately. */\nexport const authorizedTexts: Record<string, string> = '+JSON.stringify(full,null,2)+';\n')}

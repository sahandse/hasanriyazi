/// <reference types="vite/client" />
import {ishiqTextIndex} from './ishiq-text-index';
const modules=import.meta.glob<Record<string,string>>('./ishiq-texts/*.json',{import:'default'});
const cache:Record<string,string>={};
let personal:Promise<unknown>|undefined;
const loaded=new Map<string,Promise<unknown>>();
function loadPersonal(){return personal??=(import('./authorized-texts').then(m=>Object.assign(cache,m.authorizedTexts)))}
function loadPart(path:string){
 if(!loaded.has(path)){const fn=modules['./ishiq-texts/'+path];if(!fn)throw Error('Missing archive part: '+path);loaded.set(path,fn().then(m=>Object.assign(cache,m)))}
 return loaded.get(path)!;
}
export async function loadJournalTexts(id?:string){
 if(!id){await Promise.all([loadPersonal(),...Object.values(ishiqTextIndex).filter((v,i,a)=>a.indexOf(v)===i).map(loadPart)]);}
 else if(ishiqTextIndex[id]){await loadPart(ishiqTextIndex[id]);await loadPersonal();}
 else await loadPersonal();
 return cache;
}

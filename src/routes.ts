export type SiteLanguage='fa'|'az'|'en';
export function pathParts(path:string){
 const clean=path.replace(/index\.html$/,'').replace(/\/?$/,'/');
 const match=clean.match(/^(.*?)\/(?:(az|en)\/)?blog(?:\/((?:blog|ishiq)-\d+))?\/$/);
 if(match)return {base:(match[1]||'')+'/',language:(match[2]||'fa') as SiteLanguage,journal:true,post:match[3]||''};
 const locale=clean.match(/^(.*?)\/(az|en)\/$/);
 return {base:locale?(locale[1]||'')+'/':clean,language:(locale?.[2]||'fa') as SiteLanguage,journal:false,post:''};
}
export function sitePath(base:string,lang:SiteLanguage,journal=false,post=''){
 return base+(lang==='fa'?'':lang+'/')+(journal?'blog/'+(post?post+'/':''):'');
}

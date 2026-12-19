import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const root='https://sahandse.github.io/hasanriyazi/';
const base=readFileSync('dist/index.html','utf8');
const locales=[
 ['fa','rtl','fa_IR','حسن ریاضی (ایلدیریم) | یادمان زندگی و آثار','زندگی‌نامه، آثار، مصاحبه‌ها، آرشیو وبلاگ توت آغاجی و یادبود حسن ریاضی.'],
 ['az','ltr','az_AZ','Həsən Riyazi (İldırım) | Xatirə','Həsən Riyazinin həyatı, əsərləri, müsahibələri və Tut ağacı bloqunun arxivi.'],
 ['en','ltr','en_US','Hassan Riyazi (Ildirim) | Life and Literary Legacy','Biography, books, interviews, poetry, the Tut Aghaji personal blog archive and memorial.']
];
for(const [lang,dir,locale,title,description] of locales){
 const path=lang==='fa'?'':lang+'/';const url=root+path;
 let html=base.replace(/<html lang="[^"]*" dir="[^"]*">/, `<html lang="${lang}" dir="${dir}">`).replace(/<title>.*?<\/title>/,`<title>${title}</title>`).replace(/(<meta name="description" content=")[^"]*/, '$1'+description).replace(/(<meta property="og:title" content=")[^"]*/,'$1'+title).replace(/(<meta property="og:description" content=")[^"]*/,'$1'+description).replace(/(<meta property="og:locale" content=")[^"]*/,'$1'+locale).replace(/(<meta property="og:url" content=")[^"]*/,'$1'+url).replace(/(<link rel="canonical" href=")[^"]*/,'$1'+url);
 html=html.replace('<div id="app"></div>',`<div id="app"></div><noscript><main><h1>${title}</h1><p>${description}</p><a href="https://hasanildirim.blogfa.com/">Tut Aghaji · Blog</a><p>${locales.map(([l,,,t])=>`<a href="${root}${l==='fa'?'':l+'/'}">${t}</a>`).join(' · ')}</p></main></noscript>`);
 if(path){mkdirSync('dist/'+path,{recursive:true});html=html.replaceAll('./assets/','../assets/');}
 writeFileSync('dist/'+path+'index.html',html);
 const blogPath=path+'blog/';mkdirSync('dist/'+blogPath,{recursive:true});
 const blogTitle=lang==='fa'?'وبلاگ ادبی ایلدیریم | آرشیو توت آغاجی و ایشیق':lang==='az'?'İldırımın ədəbi bloqu | Tut ağacı və İşıq':'Ildirim’s Literary Journal | Tut Aghaji and Ishiq';
 let journal=html.replace(/<title>.*?<\/title>/, '<title>'+blogTitle+'</title>').replace(/(<meta property="og:title" content=")[^"]*/, '$1'+blogTitle).replace(/(<link rel="canonical" href=")[^"]*/, '$1'+root+blogPath).replace(/(<meta property="og:url" content=")[^"]*/, '$1'+root+blogPath).replace(/(hreflang="[^"]+" href="https:\/\/sahandse.github.io\/hasanriyazi\/(?:az\/|en\/)?)"/g,'$1blog/"').replace(/(href|src)="(\.\.\/|\.\/)assets\//g,'$1="'+(lang==='fa'?'../':'../../')+'assets/');
 writeFileSync('dist/'+blogPath+'index.html',journal);

}
const sitemapEntries=locales.flatMap(([l])=>['','blog/'].map(path=>'<url><loc>'+root+(l==='fa'?'':l+'/')+path+'</loc>'+locales.map(([a])=>'<xhtml:link rel="alternate" hreflang="'+a+'" href="'+root+(a==='fa'?'':a+'/')+path+'"/>').join('')+'</url>'));
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'+sitemapEntries.join('')+'</urlset>');
writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+root+'sitemap.xml\n');

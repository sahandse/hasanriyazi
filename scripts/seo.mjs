import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {entries,texts,validate} from './content.mjs';
const data=entries(),full=texts();validate(data,full);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const root='https://sahandse.github.io/hasanriyazi/';
const base=readFileSync('dist/index.html','utf8');
const defaultImage='https://upload.wikimedia.org/wikipedia/commons/c/c6/%D8%AD%D8%B3%D9%86_%D8%B1%DB%8C%D8%A7%D8%B6%DB%8C_%28%D8%A7%DB%8C%D9%84%D8%AF%DB%8C%D8%B1%DB%8C%D9%85%29.jpg';
const gallery=JSON.parse(readFileSync('src/gallery-data.ts','utf8').match(/export const webPhotos: GalleryPhoto\[\] = (\[[\s\S]*\]);\s*$/)[1].replace(/,\s*\]$/,']'));
const shareImages=[defaultImage,...gallery.filter(p=>p.group==='portrait').map(p=>p.src)];
const order=[...data.filter(p=>p.source==='ishiq'),...data.filter(p=>p.source==='blog')];
const photoIndices=new Map(order.map((p,i)=>[p.key,i]));
const shareMeta=(img,type='website')=>`<meta property="og:image" content="${esc(img)}"><meta property="og:image:alt" content="Hassan Riyazi (Ildirim)"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${esc(img)}">`;

const locales=[
 ['fa','rtl','fa_IR','حسن ریاضی (ایلدیریم) | یادمان زندگی و آثار','زندگی‌نامه، آثار، مصاحبه‌ها، آرشیو وبلاگ توت آغاجی و یادبود حسن ریاضی.'],
 ['az','ltr','az_AZ','Həsən Riyazi (İldırım) | Xatirə','Həsən Riyazinin həyatı, əsərləri, müsahibələri və Tut ağacı bloqunun arxivi.'],
 ['en','ltr','en_US','Hassan Riyazi (Ildirim) | Life and Literary Legacy','Biography, books, interviews, poetry, the Tut Aghaji personal blog archive and memorial.']
];
for(const [lang,dir,locale,title,description] of locales){
 const path=lang==='fa'?'':lang+'/';const url=root+path;
 let html=base.replace(/<html lang="[^"]*" dir="[^"]*">/, `<html lang="${lang}" dir="${dir}">`).replace(/<title>.*?<\/title>/,`<title>${title}</title>`).replace(/(<meta name="description" content=")[^"]*/, '$1'+description).replace(/(<meta property="og:title" content=")[^"]*/,'$1'+title).replace(/(<meta property="og:description" content=")[^"]*/,'$1'+description).replace(/(<meta property="og:locale" content=")[^"]*/,'$1'+locale).replace(/(<meta property="og:url" content=")[^"]*/,'$1'+url).replace(/(<link rel="canonical" href=")[^"]*/,'$1'+url);
 html=html.replace('</head>',shareMeta(defaultImage)+'</head>');
 html=html.replace('<div id="app"></div>',`<div id="app"></div><noscript><main><h1>${title}</h1><p>${description}</p><a href="https://hasanildirim.blogfa.com/">Tut Aghaji · Blog</a><p>${locales.map(([l,,,t])=>`<a href="${root}${l==='fa'?'':l+'/'}">${t}</a>`).join(' · ')}</p></main></noscript>`);
 if(path){mkdirSync('dist/'+path,{recursive:true});html=html.replaceAll('./assets/','../assets/');}
 writeFileSync('dist/'+path+'index.html',html);
 const blogPath=path+'blog/';mkdirSync('dist/'+blogPath,{recursive:true});
 const blogTitle=lang==='fa'?'وبلاگ ادبی ایلدیریم | آرشیو توت آغاجی و ایشیق':lang==='az'?'İldırımın ədəbi bloqu | Tut ağacı və İşıq':'Ildirim’s Literary Journal | Tut Aghaji and Ishiq';
 let journal=html.replace(/<title>.*?<\/title>/, '<title>'+blogTitle+'</title>').replace(/(<meta property="og:title" content=")[^"]*/, '$1'+blogTitle).replace(/(<link rel="canonical" href=")[^"]*/, '$1'+root+blogPath).replace(/(<meta property="og:url" content=")[^"]*/, '$1'+root+blogPath).replace(/(hreflang="[^"]+" href="https:\/\/sahandse.github.io\/hasanriyazi\/(?:az\/|en\/)?)"/g,'$1blog/"').replace(/(href|src)="(\.\.\/|\.\/)assets\//g,'$1="'+(lang==='fa'?'../':'../../')+'assets/');
 writeFileSync('dist/'+blogPath+'index.html',journal);
 for(const post of data){
  const entryPath=blogPath+post.key+'/', url=root+entryPath, articleTitle=esc(post.title)+' | '+blogTitle;
  const source=post.source==='blog'?'Tut Aghaji':'Ishiq';
  const desc=esc(post.title+' — '+source+' — '+blogTitle);
  const localText=full[post.key];
  let page=journal.replace(/<title>.*?<\/title>/,'<title>'+articleTitle+'</title>').replace(/(<meta property="og:title" content=")[^"]*/,'$1'+articleTitle).replace(/(<meta property="og:description" content=")[^"]*/,'$1'+desc).replace(/(<meta name="description" content=")[^"]*/,'$1'+desc).replace(/(<link rel="canonical" href=")[^"]*/,'$1'+url).replace(/(<meta property="og:url" content=")[^"]*/,'$1'+url).replace(/(hreflang="[^"]+" href="https:\/\/sahandse.github.io\/hasanriyazi\/(?:az\/|en\/)?blog\/)"/g,'$1'+post.key+'/"').replace(/(href|src)="((?:\.\.\/)+)assets\//g,'$1="../$2assets/');
  const image=shareImages[(photoIndices.get(post.key)??0)%shareImages.length];
  page=page.replace(shareMeta(defaultImage),shareMeta(image)).replace('<meta property="og:type" content="website">','<meta property="og:type" content="article">');
  // Index full authorized articles only. Archive previews retain shareable metadata but avoid thin-content indexing.
  if(!localText)page=page.replace('</head>','<meta name="robots" content="noindex,follow"></head>');
  page=page.replace(/<noscript>[\s\S]*?<\/noscript>/,`<noscript><main><h1>${esc(post.title)}</h1>${localText?`<p style="white-space:pre-wrap" dir="rtl">${esc(localText)}</p>`:''}<a href="${esc(post.url)}">${source} — ${lang==='fa'?'منبع اصلی':lang==='az'?'Orijinal mənbə':'Original source'}</a></main></noscript>`);
  mkdirSync('dist/'+entryPath,{recursive:true});writeFileSync('dist/'+entryPath+'index.html',page);
 }

}
const sitemapEntries=locales.flatMap(([l])=>['','blog/',...data.filter(p=>full[p.key]).map(p=>'blog/'+p.key+'/')].map(path=>'<url><loc>'+root+(l==='fa'?'':l+'/')+path+'</loc>'+locales.map(([a])=>'<xhtml:link rel="alternate" hreflang="'+a+'" href="'+root+(a==='fa'?'':a+'/')+path+'"/>').join('')+'</url>'));
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'+sitemapEntries.join('')+'</urlset>');
writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+root+'sitemap.xml\n');

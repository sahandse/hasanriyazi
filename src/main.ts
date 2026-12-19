import './style.css';
import {initJournal,journalRoute,journalURL} from './journal';
import {archiveMarkup,initArchive,bookURL,initBookPage,subtitleMarkup,l} from './archive';
import {language, languages, languageURL, matchesTitle, applyLocaleMetadata, tr, localize} from './locale';
applyLocaleMetadata();
import { portrait, sources, timeline, books, stores, videos, gallery } from './data';
const app = document.querySelector<HTMLDivElement>('#app')!;
const ext = 'target="_blank" rel="noopener noreferrer"';
const arrow = '<span aria-hidden="true">↗</span>';
const nav = [['life','زندگی‌نامه'],['works','آثار'],['interviews','مصاحبه‌ها'],['gallery','آلبوم'],['archive',l('وبلاگ','Bloq','Blog')],['guestbook',l('یادبود','Xatirə','Guestbook')]];
app.innerHTML = `
<header class="header"><div class="shell nav"><a class="brand" href="#home"><span class="mark">ا</span><span>یادمان ایلدیریم<small>حسن ریاضی</small></span></a><nav id="nav" aria-label="منوی اصلی">${nav.map(([id,label])=>`<a href="${id==='archive'?journalURL():'#'+id}">${label}</a>`).join('')}</nav><div class="actions"><details class="language-menu"><summary class="language" aria-label="زبان سایت"><span>${language.toUpperCase()}</span><span class="lang-chevron" aria-hidden="true">⌄</span></summary><div class="language-options" aria-label="زبان سایت">${languages.map(l=>`<a href="${languageURL(l.id)}" lang="${l.id}" dir="${l.id==="fa"?"rtl":"ltr"}" ${l.id===language?'aria-current="true"':""}>${l.label}${l.id===language?'<span aria-hidden="true">✓</span>':""}</a>`).join("")}</div></details><button id="theme" class="icon" aria-label="تغییر حالت نمایش">☾</button><button id="menu" class="icon mobile" aria-label="باز کردن منو" aria-expanded="false">☰</button></div></div></header>
<main id="main">
<section class="hero shell" id="home"><div class="hero-copy"><div class="eyebrow"><span></span> یادمان زندگی و آثار</div><h1>حسن ریاضی<em>ایلدیریم</em></h1><p class="az" lang="az" dir="ltr">Həsən Riyazi · İldırım</p><p class="dates">بهمن ۱۳۳۷ <i></i> مرداد ۱۴۰۰</p><p class="lead">شاعر، نویسنده، مترجم و روزنامه‌نگار آذربایجانی؛ زندگی‌ای در پیوند با زبان، ادبیات و فرهنگ.</p><div class="hero-buttons"><a class="primary" href="#life">روایت زندگی <span>←</span></a><a class="secondary" href="#works">مرور آثار</a></div></div><figure class="portrait"><div class="image-frame"><img id="portrait" src="${portrait.src}" alt="تصویر واقعی حسن ریاضی (ایلدیریم)" fetchpriority="high"><div class="image-caption">حسن ریاضی (ایلدیریم)<span>۲۰۱۴</span></div></div><figcaption><a href="${portrait.source}" ${ext}>${portrait.credit}</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" ${ext}>مجوز تصویر</a></figcaption></figure></section>
<section class="section shell life-section" id="life"><div class="section-heading life-heading"><div><span class="kicker">زندگی‌نامه</span><h2>از جمال‌آباد تا جهان کلمات</h2></div><a class="source-button" href="${sources[0].url}" ${ext}>منبع زندگی‌نامه ${arrow}</a></div><ol class="timeline linear-timeline">${timeline.map(t=>`<li><div class="year">${t.year}</div><div class="timeline-content"><h3>${t.title}</h3><p>${t.text}</p></div></li>`).join('')}</ol></section>
<section class="works-section" id="works"><div class="shell section"><div class="section-heading"><span class="kicker">کتابخانه آثار</span><h2>کلمات، به یادگار</h2></div><div class="filter-row"><div class="filters" role="group" aria-label="دسته‌بندی آثار">${['همه','شعر','زبان‌شناسی','پژوهش'].map((f,i)=>`<button data-filter="${f}" aria-pressed="${i===0}">${f}</button>`).join('')}</div><label class="search"><span>جست‌وجو</span><input id="book-search" placeholder="نام کتاب" type="search"></label></div><div id="book-grid" class="book-grid"></div><div class="stores"><div><h3>فروشگاه‌های کتاب</h3><p>برای مشاهدهٔ نسخه‌ها و قیمت روز، به فروشگاه مراجعه کنید.</p></div><div class="store-links">${stores.map(s=>`<a href="${s.url}" ${ext}>${s.name} ${arrow}</a>`).join('')}</div></div></div></section>
<section class="section shell" id="interviews"><div class="section-heading"><span class="kicker">مصاحبه‌ها</span><h2>از زبان خودش</h2></div><div class="video-grid">${videos.map(v=>`<article class="video-card"><div class="inline-video"><iframe title="${v.title}" src="https://www.aparat.com/video/video/embed/videohash/${v.id}/vt/frame" loading="lazy" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><div class="video-info"><div><h3>${v.title}</h3><div class="video-meta"><span>${v.date}</span><b>·</b><span>${v.duration}</span></div></div><a class="source-button" href="${v.url}" ${ext} aria-label="مشاهده در آپارات">آپارات ${arrow}</a></div>${subtitleMarkup(v.id)}</article>`).join('')}</div></section>
<section class="gallery-section" id="gallery"><div class="shell section"><div class="section-heading"><span class="kicker">آلبوم خاطرات</span><h2>در قاب خاطره</h2></div><div class="gallery-intro"><p>تصاویر سالگرد درگذشت از گزارش تصویری ایشیق.</p><a class="text-link" href="${sources[1].url}" ${ext}>مشاهدهٔ گزارش و همه تصاویر ${arrow}</a></div><div class="gallery-grid"><figure><button class="photo-button" data-photo="${portrait.src}" data-caption="حسن ریاضی، عکس روشن نوروزی"><img src="${portrait.fallback}" alt="حسن ریاضی" loading="lazy"></button><figcaption>پرترهٔ حسن ریاضی · <a href="${portrait.source}" ${ext}>روشن نوروزی</a> · CC BY-SA 4.0</figcaption></figure>${gallery.map(g=>`<figure><button class="photo-button" data-photo="${g.src}" data-caption="${g.caption}"><img src="${g.src}" alt="${g.caption}" loading="lazy" decoding="async"></button><figcaption>${g.caption} · <a href="${g.source}" ${ext}>${g.credit}</a></figcaption></figure>`).join('')}${gallery.length?'':`<div class="archive-note"><h3>یادبود و مراسم تشییع</h3><p>تصاویر سالگرد درگذشت در گزارش تصویری ایشیق قابل مشاهده است. تصاویر مراسم تشییع پس از دریافت به آلبوم افزوده می‌شوند.</p><a class="text-link" href="${sources[1].url}" ${ext}>مشاهدهٔ گزارش و تصاویر سالگرد ${arrow}</a></div>`}</div></div></section>
${archiveMarkup()}
<section class="section shell" id="sources"><div class="section-heading"><span class="kicker">مستندات</span><h2>بیشتر بخوانید</h2></div><div class="resource-list">${sources.map(s=>`<a href="${s.url}" ${ext}><span><small>${s.type}</small><strong>${s.title}</strong></span>${arrow}</a>`).join('')}</div></section>
<section class="tribute"><div class="shell"><div class="tribute-mark">ایلدیریم</div><h2>یادش گرامی</h2><p>برای حفظ و شناساندن میراث ادبی حسن ریاضی.</p><button class="primary" id="share">اشتراک‌گذاری یادمان <span>↗</span></button><p id="share-status" role="status"></p></div></section></main>
<footer><div class="shell"><a href="#home">یادمان حسن ریاضی (ایلدیریم)</a><span>آرشیو مستقل فرهنگی</span><a href="#home">بازگشت به بالا ↑</a></div></footer>
<dialog id="media-dialog"><button class="close" aria-label="بستن">×</button><div id="media-content"></div></dialog>`;
let selected = 'همه';
function drawBooks(){
 const q=(document.querySelector<HTMLInputElement>('#book-search')?.value||'').trim().replace(/ي/g,'ی').replace(/ك/g,'ک');
 const result=books.filter(b=>(selected==='همه'||selected===b.type)&&matchesTitle(b.title,q));
 document.querySelector('#book-grid')!.innerHTML=result.length?result.map(b=>`<article class="book"><div class="book-art" style="--book-color:${b.color}">${b.cover?`<img src="${b.cover}" alt="جلد ${b.title}" loading="lazy">`:`<div class="book-title-art"><span>عنوان اثر</span><strong>${b.title}</strong><small>ایلدیریم</small></div>`}</div><div class="book-info"><small>${b.type}</small><h3>${b.title}</h3><p>${b.publisher}</p><a class="book-details-link" href="${bookURL(books.indexOf(b))}">${l("جزئیات کتاب","Kitab haqqında","Book details")} ←</a>${b.url?`<div class="book-buy"><a class="buy-primary" href="${b.url}" ${ext}>خرید از طاقچه ${arrow}</a><div class="buy-secondary">${b.ketabrah?`<a href="${b.ketabrah}" ${ext}>خرید از کتابراه ${arrow}</a>`: ""}${b.fidibo?`<a href="${b.fidibo}" ${ext}>خرید از فیدیبو ${arrow}</a>`: ""}</div></div>`:'<span class="book-unavailable">لینک خرید تأیید نشده</span>'}</div></article>`).join(''):'<p class="empty">کتابی با این عبارت پیدا نشد.</p>';
 localize(document.querySelector('#book-grid')!);
}
drawBooks();
document.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{selected=btn.dataset.filter!;document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));drawBooks()}));
document.querySelector('#book-search')?.addEventListener('input',drawBooks);
const img=document.querySelector<HTMLImageElement>('#portrait')!;img.addEventListener('error',()=>{if(img.src!==new URL(portrait.fallback).href)img.src=portrait.fallback;else img.alt=tr('تصویر در ویکی‌مدیا قابل مشاهده است.')});
const dialog=document.querySelector<HTMLDialogElement>('#media-dialog')!;
const content=document.querySelector('#media-content')!;
const photos=Array.from(document.querySelectorAll<HTMLButtonElement>('[data-photo]'));
let photoIndex=-1;
function showPhoto(index:number){
 photoIndex=(index+photos.length)%photos.length;const btn=photos[photoIndex];
 content.innerHTML=`<img class="lightbox-photo" src="${btn.dataset.photo}" alt="${btn.dataset.caption}"><p>${btn.dataset.caption}</p><div class="photo-controls"><button id="previous-photo" aria-label="تصویر قبلی">←</button><span>${photoIndex+1} / ${photos.length}</span><button id="next-photo" aria-label="تصویر بعدی">→</button></div>`;
 localize(content);
 content.querySelector('#previous-photo')?.addEventListener('click',()=>showPhoto(photoIndex-1));content.querySelector('#next-photo')?.addEventListener('click',()=>showPhoto(photoIndex+1));
 if(!dialog.open)dialog.showModal();
}
photos.forEach((btn,i)=>btn.addEventListener('click',()=>showPhoto(i)));
dialog.addEventListener('keydown',e=>{if(photoIndex<0)return;if(e.key==='ArrowRight')showPhoto(photoIndex+1);if(e.key==='ArrowLeft')showPhoto(photoIndex-1)});

dialog.querySelector('.close')?.addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>{photoIndex=-1;content.replaceChildren()});
const theme=document.querySelector<HTMLButtonElement>('#theme')!;
function setTheme(dark:boolean){document.documentElement.dataset.theme=dark?'dark':'light';theme.textContent=dark?'☀':'☾';theme.setAttribute('aria-pressed',String(dark));document.querySelector('meta[name=theme-color]')?.setAttribute('content',dark?'#181c19':'#f6f1e7');try{localStorage.setItem('memorial-theme',dark?'dark':'light')}catch{}}
let dark=false;try{dark=localStorage.getItem('memorial-theme')==='dark'}catch{}setTheme(dark);theme.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme!=='dark'));
const menu=document.querySelector<HTMLButtonElement>('#menu')!;const navbar=document.querySelector('#nav')!;menu.addEventListener('click',()=>{const open=navbar.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});navbar.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{navbar.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
document.querySelector('#share')?.addEventListener('click',async()=>{const status=document.querySelector('#share-status')!;try{const url=window.location.href.split('#')[0];if(navigator.share){await navigator.share({title:document.title,url})}else{await navigator.clipboard.writeText(url);status.textContent=tr('پیوند یادمان کپی شد.')}}catch(e){if(!(e instanceof DOMException&&e.name==='AbortError'))status.textContent=tr('برای اشتراک، نشانی صفحه را از مرورگر کپی کنید.')}});

localize(document.body);
initArchive();
if(journalRoute)initJournal();else {initBookPage();initJournal();}
const langMenu=document.querySelector<HTMLDetailsElement>('.language-menu')!;
document.addEventListener('click',e=>{if(e.target instanceof Node&&!langMenu.contains(e.target))langMenu.open=false});
langMenu.addEventListener('keydown',e=>{if(e.key==='Escape'){langMenu.open=false;langMenu.querySelector('summary')?.focus()}});


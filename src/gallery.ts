import {portrait} from './data';
import {language} from './locale';
import {webPhotos,type AlbumId,type GalleryPhoto} from './gallery-data';
const l=(fa:string,az:string,en:string)=>language==='fa'?fa:language==='az'?az:en;
const esc=(v:string)=>v.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const ext='target="_blank" rel="noopener noreferrer"';
const albums:Record<AlbumId,{title:string;description:string;report?:string}>={
 portrait:{title:l('تصاویر حسن ریاضی','Həsən Riyazinin fotoları','Portraits of Hassan Riyazi'),description:l('پرتره‌ها و تصاویر منتشرشده در منابع مختلف.','Müxtəlif mənbələrdə yayımlanan portretlər.','Portraits published by different sources.')},
 seventh:{title:l('مراسم هفتم · ۱۴۰۰','Yeddinci gün · 2021','Seventh-day memorial · 2021'),description:l('گزارش تصویری مراسم هفتم در منزل و آرامگاه.','Evdə və məzar başında yeddinci gün anım mərasimi.','Seventh-day memorial at the family home and graveside.'),report:'https://ishiq.net/?p=29272'},
 anniversary:{title:l('نخستین سالگرد · ۱۴۰۱','Birinci ildönümü · 2022','First anniversary · 2022'),description:l('گزارش تصویری نخستین سالگرد درگذشت، مرداد ۱۴۰۱.','2022-ci ilin avqustunda birinci ildönümü mərasimi.','First death-anniversary gathering, August 2022.'),report:'https://ishiq.net/?p=31085'},
 birthday:{title:l('یادبود زادروز · بهمن ۱۴۰۱','Doğum günü anımı · 2023','Birthday commemoration · 2023'),description:l('گزارش تصویری یادبود زادروز در آرامگاه.','Məzar başında doğum günü anımı.','Birthday commemoration at the graveside, February 2023.'),report:'https://ishiq.net/?p=32542'}
};
const publishers:Record<string,string>={commons:'Wikimedia Commons',ishiq:l('سایت ایشیق','İşıq','Ishiq'),azenglish:'Az English News',anadolu:l('خبرگزاری آناتولی','Anadolu Agentliyi','Anadolu Agency'),kar:l('نشریه کار','Kar','Kar Online')};
const photos:GalleryPhoto[]=[{group:'portrait',src:portrait.src,thumb:portrait.fallback,source:portrait.source,publisher:'commons'},...webPhotos];
type Filter='all'|AlbumId;
const filters:Filter[]=['all','portrait','seventh','anniversary','birthday'];
const number=(n:number)=>n.toLocaleString(language==='fa'?'fa-IR':language==='az'?'az-AZ':'en-US');
const title=(p:GalleryPhoto)=>p.poster?l('پوستر مراسم','Mərasim afişası','Memorial poster'):albums[p.group].title;
const credit=(p:GalleryPhoto)=>p.publisher==='commons'?l('روشن نوروزی · ویکی‌مدیا','Rövşən Novruzi · Wikimedia','Roshan Norouzi · Wikimedia'):publishers[p.publisher];
function attribution(p:GalleryPhoto){return `<span>${l('منبع تصویر','Foto mənbəyi','Image source')}: <a href="${esc(p.source)}" ${ext}>${esc(credit(p))} ↗</a></span>${p.publisher==='commons'?'<span> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" '+ext+'>CC BY-SA 4.0</a></span>':''}`;}
function caption(p:GalleryPhoto){return `<strong>${esc(title(p))}</strong><div>${attribution(p)}</div>`;}
export function galleryMarkup(){return `<section class="gallery-section" id="gallery"><div class="shell section"><div class="section-heading"><span class="kicker">${l('آلبوم خاطرات','Xatirə albomu','Photo archive')}</span><h2>${l('در قاب خاطره','Xatirə kadrları','In remembrance')}</h2><p>${number(photos.length)} ${l('تصویر و پوستر از منابع مستند؛ همراه با پیوند منبع هر تصویر.','sənədləşdirilmiş foto və afişa, hər birinin mənbə keçidi ilə.','documented photos and posters, with a source link for every item.')}</p></div><div class="gallery-tabs" role="group" aria-label="${l('انتخاب آلبوم','Albomu seç','Choose album')}">${filters.map((id,i)=>`<button data-album="${id}" aria-pressed="${i===0}"><span>${id==='all'?l('همه تصاویر','Bütün fotolar','All images'):albums[id].title}</span><small>${number(id==='all'?photos.length:photos.filter(p=>p.group===id).length)}</small></button>`).join('')}</div><div class="gallery-intro" id="gallery-info"></div><div class="gallery-grid" id="gallery-grid"></div><div class="gallery-pagination"><button id="gallery-prev" class="secondary">${l('صفحه قبل','Əvvəlki səhifə','Previous')}</button><span id="gallery-count" role="status" aria-live="polite"></span><button id="gallery-next" class="secondary">${l('صفحه بعد','Növbəti səhifə','Next')}</button></div><p class="gallery-disclaimer">${l('تصاویر مراسم هفتم، سالگرد و یادبود زادروز با تصاویر تشییع یکی نیستند. تصاویر خارجی از میزبان اصلی بارگذاری می‌شوند.','Yeddinci gün, ildönümü və doğum günü anım fotoları dəfn mərasiminə aid deyil. Xarici fotolar öz mənbəyindən yüklənir.','These memorial events are distinct from the funeral itself. External images are loaded from their original hosts.')}</p></div></section>`;}
export function initGallery(){
 const grid=document.querySelector<HTMLDivElement>('#gallery-grid')!;
 const info=document.querySelector<HTMLDivElement>('#gallery-info')!;
 const dialog=document.querySelector<HTMLDialogElement>('#media-dialog')!;
 const content=document.querySelector<HTMLDivElement>('#media-content')!;
 const prev=document.querySelector<HTMLButtonElement>('#gallery-prev')!;
 const next=document.querySelector<HTMLButtonElement>('#gallery-next')!;
 const count=document.querySelector<HTMLSpanElement>('#gallery-count')!;
 const tabs=[...document.querySelectorAll<HTMLButtonElement>('[data-album]')];
 const pageSize=9;let active:Filter='all',page=0,index=-1;
 const selected=()=>active==='all'?photos:photos.filter(p=>p.group===active);
 function handleImage(img:HTMLImageElement,p:GalleryPhoto,initial:string){
  let fallback=false;
  img.addEventListener('error',()=>{if(!fallback&&p.thumb!==p.src){fallback=true;img.src=initial===p.src?p.thumb:p.src;}else{img.hidden=true;img.parentElement?.classList.add('gallery-unavailable');const message=document.createElement('span');message.className='gallery-image-message';message.textContent=l('تصویر در منبع اصلی قابل بررسی است.','Fotoya əsas mənbədə baxın.','See the image at its original source.');img.parentElement?.append(message);}});
 }
 function draw(){
  const list=selected();const start=page*pageSize;
  info.innerHTML=active==='all'?`<p>${l('برای مرور رویدادهای مختلف، یک آلبوم انتخاب کنید.','Fərqli tədbirlərə baxmaq üçün albomu seçin.','Choose an album to explore each event.')}</p>`:`<p>${albums[active].description}</p>${albums[active].report?`<a class="text-link" href="${albums[active].report}" ${ext}>${l('گزارش اصلی در ایشیق','İşıqda orijinal xəbər','Original Ishiq report')} ↗</a>`:''}`;
  grid.innerHTML=list.slice(start,start+pageSize).map((p,i)=>`<figure><button class="photo-button" data-photo-index="${start+i}" aria-label="${esc(title(p))} · ${l('بزرگ‌نمایی','Böyüt','Enlarge')}"><img src="${esc(p.src)}" alt="${esc(title(p))}" loading="lazy" decoding="async" referrerpolicy="no-referrer"><span class="gallery-zoom" aria-hidden="true">⤢</span></button><figcaption>${caption(p)}</figcaption></figure>`).join('');
  grid.querySelectorAll<HTMLButtonElement>('[data-photo-index]').forEach(btn=>{const i=Number(btn.dataset.photoIndex);handleImage(btn.querySelector('img')!,list[i],list[i].src);btn.addEventListener('click',()=>show(i));});
  count.textContent=`${number(start+1)}–${number(Math.min(start+pageSize,list.length))} / ${number(list.length)}`;
  prev.disabled=page===0;next.disabled=start+pageSize>=list.length;
 }
 function show(i:number){
  const list=selected();index=(i+list.length)%list.length;const p=list[index];
  content.innerHTML=`<div class="lightbox-image"><img class="lightbox-photo" src="${esc(p.src)}" alt="${esc(title(p))}" referrerpolicy="no-referrer"></div><div class="lightbox-caption">${caption(p)}</div><div class="photo-controls"><button id="previous-photo" aria-label="${l('تصویر قبلی','Əvvəlki foto','Previous photo')}">${language==='fa'?'→':'←'}</button><span>${number(index+1)} / ${number(list.length)}</span><button id="next-photo" aria-label="${l('تصویر بعدی','Növbəti foto','Next photo')}">${language==='fa'?'←':'→'}</button></div>`;
  handleImage(content.querySelector('img')!,p,p.src);
  content.querySelector('#previous-photo')?.addEventListener('click',()=>show(index-1));
  content.querySelector('#next-photo')?.addEventListener('click',()=>show(index+1));
  if(!dialog.open)dialog.showModal();
 }
 tabs.forEach(btn=>btn.addEventListener('click',()=>{active=btn.dataset.album as Filter;page=0;tabs.forEach(t=>t.setAttribute('aria-pressed',String(t===btn)));draw();}));
 prev.addEventListener('click',()=>{if(page>0){page--;draw();grid.scrollIntoView({block:'start'});}});
 next.addEventListener('click',()=>{if((page+1)*pageSize<selected().length){page++;draw();grid.scrollIntoView({block:'start'});}});
 dialog.addEventListener('keydown',e=>{if(index<0)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(index+((e.key==='ArrowRight')===(language!=='fa')?1:-1));}});
 dialog.querySelector('.close')?.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
 dialog.addEventListener('close',()=>{index=-1;content.replaceChildren();});
 draw();
}

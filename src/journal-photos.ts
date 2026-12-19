import {portrait} from './data';
import {webPhotos} from './gallery-data';
import {language} from './locale';
const l=(fa:string,az:string,en:string)=>({fa,az,en})[language];
const e=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]!);
const photos=[
 {src:portrait.src,source:portrait.source,credit:l('روشن نوروزی · ویکی‌مدیا','Rövşən Novruzi · Wikimedia','Roshan Norouzi · Wikimedia'),license:true},
 ...webPhotos.filter(p=>p.group==='portrait').map(p=>({src:p.src,source:p.source,credit:p.publisher==='anadolu'?l('خبرگزاری آناتولی','Anadolu Agentliyi','Anadolu Agency'):p.publisher==='kar'?l('نشریه کار','Kar','Kar Online'):'Az English News',license:false}))
];
export function journalPhoto(id:number,large=false,url='',variant=id){
 const photo=photos[((variant%photos.length)+photos.length)%photos.length];
 const alt=l('تصویر حسن ریاضی (ایلدیریم)','Həsən Riyazinin portreti','Portrait of Hassan Riyazi');
 const img=`<img src="${e(photo.src)}" alt="${alt}" loading="${large?'eager':'lazy'}" decoding="async" referrerpolicy="no-referrer">`;
 return `<figure class="journal-photo ${large?'journal-photo-large':''}" data-photo-id="${id}">${url?`<a class="journal-photo-link" href="${e(url)}" tabindex="-1" aria-hidden="true">${img}</a>`:img}<figcaption>${l('منبع عکس','Foto mənbəyi','Photo source')}: <a href="${e(photo.source)}" target="_blank" rel="noopener noreferrer">${e(photo.credit)} ↗</a>${photo.license?' · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>':''}</figcaption></figure>`;
}
export function bindJournalPhotos(root:ParentNode){
 root.querySelectorAll<HTMLElement>('.journal-photo').forEach(figure=>{
 const img=figure.querySelector('img')!;
 function missing(){if(img.dataset.fallback)return;img.dataset.fallback='true';img.src=portrait.src;const caption=figure.querySelector('figcaption')!;caption.innerHTML=`${l('منبع عکس','Foto mənbəyi','Photo source')}: <a href="${e(portrait.source)}" target="_blank" rel="noopener noreferrer">${e(photos[0].credit)} ↗</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>`;}
 img.addEventListener('error',missing);if(img.complete&&!img.naturalWidth)missing();
 });
}

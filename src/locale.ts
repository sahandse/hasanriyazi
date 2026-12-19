import { english } from './english';
import {pathParts,sitePath} from './routes';
export type Language = 'fa' | 'az' | 'en';
const requested = new URLSearchParams(location.search).get('lang') || pathParts(location.pathname).language;
export const language: Language = requested==='az'||requested==='en'?requested:'fa';
export const isAz=language==='az';
export const isEn=language==='en';
const azeri: Record<string,string> = {
'منبع زندگی‌نامه':'Bioqrafiyanın mənbəyi',
'مشاهده در آپارات':'Aparatda izləyin',
'۵۲ دقیقه':'52 dəq',
'۲۵ دقیقه':'25 dəq',
'خرید از طاقچه':'Taaghche-dən al',
'خرید از کتابراه':'Ketabrah-dan al',
'خرید از فیدیبو':'Fidibo-dan al',
'لینک خرید تأیید نشده':'Alış keçidi təsdiqlənməyib',
'حسن ریاضی، که بعدها با تخلص ایلدیریم شناخته شد، در بهمن‌ماه ۱۳۳۷ در روستای جمال‌آبادِ شهرستان سراب چشم به جهان گشود.':'Sonralar İldırım təxəllüsü ilə tanınan Həsən Riyazi 1959-cu ilin yanvar–fevral aylarında Sərab rayonunun Camalabad kəndində doğuldu.',
'سال‌های تحصیل ابتدایی را در هریس و مهربان و دبیرستان را در تبریز گذراند. پس از آن در رشتهٔ پزشکی به تحصیل ادامه داد.':'İbtidai məktəbi Heris və Mehribanda, orta məktəbi Təbrizdə bitirdi. Sonra tibb təhsili aldı.',
'فعالیت‌های ادبی و فرهنگی خود را به‌طور جدی در حوزهٔ زبان ترکی آذربایجانی آغاز کرد. در کنار سرودن شعر، به نگارش مقالات، نقد و ترجمهٔ ادبی پرداخت.':'Azərbaycan türkcəsi sahəsində ədəbi və mədəni fəaliyyətə ciddi şəkildə başladı; şeirlə yanaşı məqalə, tənqid və ədəbi tərcümə ilə məşğul oldu.',
'از نویسندگان نشریهٔ یولداش بود و در شکل‌گیری انجمن‌های ادبی آذربایجانی تهران مشارکت داشت.':'Yoldaş nəşrinin müəlliflərindən idi və Tehranda Azərbaycan ədəbi dərnəklərinin yaradılmasında iştirak etdi.',
'سردبیری فصلنامهٔ دوزبانهٔ آذری را بر عهده گرفت و دبیر انجمن ادبی فرهنگی حبیب ساهر بود. در این سال‌ها فعالیت ادبی، فرهنگی و ترجمه را دنبال کرد.':'İkidilli Azəri dərgisinin baş redaktoru və Həbib Sahir ədəbi-mədəni dərnəyinin katibi oldu. Bu illərdə ədəbi, mədəni və tərcümə fəaliyyətini davam etdirdi.',
'در مرداد ۱۴۰۰ در تهران درگذشت. کتاب‌ها، اشعار و فعالیت‌های فرهنگی او بخشی از میراث ادبی آذربایجان به یادگار مانده‌اند.':'2021-ci ilin avqustunda Tehranda vəfat etdi. Kitabları, şeirləri və mədəni fəaliyyəti Azərbaycan ədəbi irsinin bir hissəsi kimi qaldı.',

'رفتن به محتوا':'Məzmuna keç',
'یادمان ایلدیریم':'İldırımın xatirəsi',
'حسن ریاضی':'Həsən Riyazi',
'ایلدیریم':'İldırım',
'منوی اصلی':'Əsas menyu',
'زندگی‌نامه':'Həyatı',
'آثار':'Əsərləri',
'مصاحبه‌ها':'Müsahibələr',
'آلبوم':'Fotoalbom',
'منابع':'Mənbələr',
'تغییر حالت نمایش':'Görünüşü dəyiş',
'باز کردن منو':'Menyunu aç',
'یادمان زندگی و آثار':'Həyatı və yaradıcılığının xatirəsi',
'بهمن ۱۳۳۷':'Yanvar–fevral 1959',
'مرداد ۱۴۰۰':'Avqust 2021',
'شاعر، نویسنده، مترجم و روزنامه‌نگار آذربایجانی؛ زندگی‌ای در پیوند با زبان، ادبیات و فرهنگ.':'Azərbaycanlı şair, yazıçı, tərcüməçi və jurnalist; dilə, ədəbiyyata və mədəniyyətə bağlı bir ömür.',
'روایت زندگی':'Həyat yolu',
'مرور آثار':'Əsərlərə bax',
'حسن ریاضی (ایلدیریم)':'Həsən Riyazi (İldırım)',
'تصویر واقعی حسن ریاضی (ایلدیریم)':'Həsən Riyazinin (İldırım) portreti',
'روشن نوروزی · ۹ سپتامبر ۲۰۱۴ · CC BY-SA 4.0 · تغییر اندازه':'Rövşən Novruzi · 9 sentyabr 2014 · CC BY-SA 4.0 · ölçüsü dəyişdirilib',
'مجوز تصویر':'Foto lisenziyası',
'جمال‌آباد سراب':'Sərabın Camalabad kəndi',
'ادبیات آذربایجان':'Azərbaycan ədəbiyyatı',
'فصلنامه آذری':'Azəri dərgisi',
'انجمن حبیب ساهر':'Həbib Sahir dərnəyi',
'از جمال‌آباد تا جهان کلمات':'Camalabaddan söz dünyasına',
'حسن ریاضی، با نام ادبی ایلدیریم، در بهمن ۱۳۳۷ در جمال‌آباد سراب متولد شد. پس از سال‌های مدرسه در هریس، مهربان و تبریز، به تحصیل پزشکی پرداخت.':'İldırım təxəllüsü ilə tanınan Həsən Riyazi 1959-cu ilin yanvar–fevral aylarında Sərabın Camalabad kəndində doğuldu. Heris, Mehriban və Təbrizdə məktəb təhsilindən sonra tibb təhsili aldı.',
'از سال ۱۳۵۴، فعالیت‌های فرهنگی و ادبی او جدی‌تر شد. در کنار سرودن شعر، به ترجمه و نقد ادبی پرداخت و در شکل‌گیری انجمن‌های فرهنگی آذربایجانی تهران مشارکت داشت. در سال‌های پایانی زندگی، مسئولیت سردبیری فصلنامه آذری و دبیری انجمن حبیب ساهر را بر عهده داشت.':'1975-ci ildən ədəbi və mədəni fəaliyyətini genişləndirdi. Şeir yazmaqla yanaşı tərcümə və ədəbi tənqidlə məşğul oldu, Tehranda azərbaycanlıların mədəni dərnəklərinin yaranmasında iştirak etdi. Ömrünün son illərində Azəri dərgisinin baş redaktoru və Həbib Sahir dərnəyinin katibi idi.',
'او در مرداد ۱۴۰۰ در تهران درگذشت. کتاب‌ها و نوشته‌هایش بخشی از میراث ادبی او را برای نسل‌های بعد حفظ می‌کنند.':'2021-ci ilin avqustunda Tehranda vəfat etdi. Kitabları və yazıları onun ədəbi irsini gələcək nəsillərə çatdırır.',
'مطالعهٔ منبع زندگی‌نامه':'Bioqrafiyanın mənbəyi',
'۱۳۳۷':'1959',
'آغاز زندگی':'Həyatının başlanğıcı',
'تولد در بهمن‌ماه در روستای جمال‌آباد، شهرستان سراب.':'1959-cu ilin yanvar–fevral aylarında Sərab rayonunun Camalabad kəndində doğuldu.',
'دوران تحصیل':'Təhsil illəri',
'از هریس تا تبریز':'Herisdən Təbrizə',
'دوران مدرسه در هریس، مهربان و تبریز؛ ادامهٔ تحصیل در رشتهٔ پزشکی.':'Heris, Mehriban və Təbrizdə məktəb; daha sonra tibb təhsili.',
'۱۳۵۴':'1975–1976',
'آغاز فعالیت ادبی':'Ədəbi fəaliyyətin başlanğıcı',
'پیگیری جدی شعر، نگارش و فرهنگ ترکی آذربایجانی.':'Azərbaycan türkcəsində şeir, yazı və mədəniyyətlə ciddi məşğul olmağa başladı.',
'پس از انقلاب':'İnqilabdan sonra',
'نشریه یولداش':'Yoldaş nəşri',
'همکاری در نگارش نشریه و مشارکت در انجمن‌های ادبی آذربایجانی تهران.':'Nəşrlə əməkdaşlıq və Tehrandakı Azərbaycan ədəbi dərnəklərində iştirak.',
'۱۳۸۲':'2003–2004',
'همه':'Hamısı',
'سردبیری نشریهٔ دوزبانه آذری و فعالیت در انجمن فرهنگی ادبی حبیب ساهر.':'İkidilli Azəri dərgisinin baş redaktorluğu və Həbib Sahir ədəbi-mədəni dərnəyində fəaliyyət.',
'۱۴۰۰':'2021',
'وداع':'Vida',
'درگذشت در مردادماه، در تهران؛ به یادگار ماندن آثار ادبی و فرهنگی.':'Avqust ayında Tehranda vəfat etdi; ədəbi və mədəni əsərləri yadigar qaldı.',
'کتابخانه آثار':'Əsərlər kitabxanası',
'کلمات، به یادگار':'Yadigar qalan sözlər',
'آثار منتشرشده و عنوان‌های ثبت‌شده در منابع.':'Nəşr edilmiş əsərlər və mənbələrdə qeyd olunan kitablar.',
'دسته‌بندی آثار':'Əsərlərin kateqoriyaları',
'شعر':'Şeir',
'زبان‌شناسی':'Dilçilik',
'پژوهش':'Tədqiqat',
'جست‌وجو':'Axtarış',
'نام کتاب':'Kitabın adı',
'یاغیش یوخوسو':'Yağış yuxusu',
'گوزلریمدن آسیلدیم':'Gözlərimdən asıldım',
'ایل لر، ایزلر':'İllər, izlər',
'اولدوزلار، باخیش لار':'Ulduzlar, baxışlar',
'آنا دیلی':'Ana dili',
'شناختنامه ناظم حکمت':'Nazim Hikməti tanıma',
'موغام':'Muğam',
'آیین نگارش و دستور زبان ترکی آذربایجانی':'Azərbaycan türkcəsinin yazı və qrammatika qaydaları',
'مجموعهٔ سه‌جلدی؛ در منابع سال ۱۴۰۰ به عنوان اثر در دست چاپ معرفی شده است.':'Üçcildlik əsər; 2021-ci il mənbələrində çapa hazırlanan əsər kimi göstərilib.',
'عنوان اثر':'Əsərin adı',
'اطلاعات کتاب‌شناختی':'Biblioqrafik məlumat',
'طاقچه':'Taaghche',
'کتابراه':'Ketabrah',
'فیدیبو':'Fidibo',
'فروشگاه‌های کتاب':'Kitab mağazaları',
'برای مشاهدهٔ نسخه‌ها و قیمت روز، به فروشگاه مراجعه کنید.':'Nəşrlər və cari qiymətlər üçün mağazalara baxın.',
'کتابی با این عبارت پیدا نشد.':'Bu sorğuya uyğun kitab tapılmadı.',
'آرشیو تصویری':'Video arxivi',
'از زبان خودش':'Öz dilindən',
'دو فیلم مصاحبه؛ تماشای مستقیم با پخش‌کنندهٔ آپارات.':'İki müsahibə videosu; Aparat vasitəsilə izləyin.',
'قوجامان تبریز – حسن ریاضی (ترکی)، بخش اول':'Qocaman Təbriz – Həsən Riyazi, I hissə (türkcə)',
'قوجامان تبریز – حسن ریاضی (ترکی)، بخش دوم':'Qocaman Təbriz – Həsən Riyazi, II hissə (türkcə)',
'۵۲ دقیقه · تماشا':'52 dəq · İzlə',
'۲۵ دقیقه · تماشا':'25 dəq · İzlə',
'۲۰ آذر ۱۳۹۷':'11 dekabr 2018',
'۱۰ دی ۱۳۹۷':'31 dekabr 2018',
'آپارات':'Aparat',
'آلبوم خاطرات':'Xatirə albomu',
'در قاب خاطره':'Xatirə kadrları',
'حسن ریاضی، عکس روشن نوروزی':'Həsən Riyazi, foto: Rövşən Novruzi',
'پرترهٔ حسن ریاضی ·':'Həsən Riyazinin portreti ·',
'روشن نوروزی':'Rövşən Novruzi',
'سالگرد درگذشت · مرداد ۱۴۰۱':'Vəfatının ildönümü · Avqust 2022',
'تصاویر مراسم سالگرد':'İldönümü mərasimindən fotolar',
'سایت ایشیق':'İşıq saytı',
'تصاویر سالگرد درگذشت از گزارش تصویری ایشیق.':'İşıq saytının ildönümü reportajından fotolar.',
'مشاهدهٔ گزارش و همه تصاویر':'Reportaja və bütün fotolara bax',
'تصاویر تشییع پس از دریافت عکس‌های واقعی افزوده می‌شوند.':'Dəfn mərasiminin fotoları təqdim edildikdən sonra əlavə olunacaq.',
'مستندات':'Mənbələr',
'بیشتر بخوانید':'Ətraflı oxuyun',
'زندگی‌نامه در ویکی‌پدیا':'Vikipediyada bioqrafiya',
'یادداشت ایشیق درباره ایلدیریم':'İşıqda İldırım haqqında yazı',
'یادبود':'Xatirə',
'گزارش درگذشت در ایسنا':'ISNA-nın vəfat xəbəri',
'خبر':'Xəbər',
'گزارش خبرگزاری آناتولی':'Anadolu Agentliyinin xəbəri',
'حسن ایلدیریم؛ شاعر و نویسنده':'Həsən İldırım — şair və yazıçı',
'یادش گرامی':'Xatirəsi əziz olsun',
'برای حفظ و شناساندن میراث ادبی حسن ریاضی.':'Həsən Riyazinin ədəbi irsini qorumaq və tanıtmaq üçün.',
'اشتراک‌گذاری یادمان':'Xatirə saytını paylaş',
'یادمان حسن ریاضی (ایلدیریم)':'Həsən Riyazi (İldırım) xatirəsi',
'آرشیو مستقل فرهنگی':'Müstəqil mədəni arxiv',
'بازگشت به بالا ↑':'Yuxarı qayıt ↑',
'بستن':'Bağla',
'تصویر قبلی':'Əvvəlki foto',
'تصویر بعدی':'Növbəti foto',
'اگر ویدیو پخش نشد، در آپارات تماشا کنید ↗':'Video açılmasa, Aparatda izləyin ↗',
'پیوند یادمان کپی شد.':'Saytın keçidi kopyalandı.',
'برای اشتراک، نشانی صفحه را از مرورگر کپی کنید.':'Paylaşmaq üçün səhifənin ünvanını brauzerdən kopyalayın.',
'تصویر در ویکی‌مدیا قابل مشاهده است.':'Foto Wikimedia-da mövcuddur.',
'زبان سایت':'Saytın dili',
'۲۰۱۴':'2014',
'ا':'İ'
};
const dictionary=language==='en'?english:azeri;
export function tr(value: string) { return language==='fa'?value:(dictionary[value] ?? value); }
function replaceText(value:string){ const trimmed=value.trim(); const translated=dictionary[trimmed]; if(translated)return value.replace(trimmed,translated); if(trimmed.endsWith(' ·')){const caption=dictionary[trimmed.slice(0,-2).trim()];if(caption)return value.replace(trimmed,caption+' ·')} if(trimmed.startsWith('پخش '))return (isEn?'Play: ':'İzlə: ')+tr(trimmed.slice(4)); if(trimmed.startsWith('جلد '))return isEn?'Cover of '+tr(trimmed.slice(4)):tr(trimmed.slice(4))+' üz qabığı';return value; }
export function localize(root:Node=document.body){
 if(language==='fa')return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);while(walker.nextNode()){const n=walker.currentNode;n.nodeValue=replaceText(n.nodeValue??'')}
 if(root instanceof Element){for(const e of [root,...Array.from(root.querySelectorAll('[aria-label],[alt],[placeholder],[title]'))])for(const attr of ['aria-label','alt','placeholder','title']){const v=e.getAttribute(attr);if(v)e.setAttribute(attr,replaceText(v))}}
}
export const languages: {id: Language; label:string; short:string}[] = [{id:'fa',label:'فارسی',short:'FA'},{id:'az',label:'Azərbaycanca',short:'AZ'},{id:'en',label:'English',short:'EN'}];
export function languageURL(target:Language){const url=new URL(location.href);url.searchParams.delete('lang');const p=pathParts(url.pathname);const post=p.post||url.searchParams.get('post')||'';const valid=/^(blog|ishiq)-\d+$/.test(post);url.pathname=sitePath(p.base,target,p.journal,valid?post:'');if(p.journal&&valid)url.searchParams.delete('post');return url.href}
const normalize=(value:string)=>value.toLowerCase().normalize('NFKD').replace(/\p{Mark}/gu,'').replace(/ı/g,'i').replace(/ə/g,'e').replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[،,‌\s-]+/g,'');
export function matchesTitle(title:string,query:string){const needle=normalize(query);return [title,azeri[title],english[title]].filter((value):value is string=>typeof value==='string').some(value=>normalize(value).includes(needle))}
export const metadata={
 fa:{title:'حسن ریاضی (ایلدیریم) | یادمان زندگی و آثار',description:'یادمان حسن ریاضی، ایلدیریم؛ شاعر، نویسنده، مترجم و روزنامه‌نگار آذربایجانی. زندگی‌نامه، آثار، مصاحبه‌ها و خاطرات.',og:'fa_IR'},
 az:{title:'Həsən Riyazi (İldırım) | Xatirə',description:'Azərbaycanlı şair, yazıçı, tərcüməçi və jurnalist Həsən Riyazinin (İldırım) həyatı, əsərləri, müsahibələri və xatirələri.',og:'az_AZ'},
 en:{title:'Hassan Riyazi (Ildirim) | Life and Literary Legacy',description:'A memorial to Azerbaijani poet, writer, translator and journalist Hassan Riyazi (Ildirim). Explore his biography, works, interviews and photographs.',og:'en_US'}
};
export function applyLocaleMetadata(){const m=metadata[language];document.documentElement.lang=language;document.documentElement.dir=language==='fa'?'rtl':'ltr';document.title=m.title;
 document.querySelector('meta[name=description]')?.setAttribute('content',m.description);
 document.querySelector('meta[property="og:title"]')?.setAttribute('content',m.title);
 document.querySelector('meta[property="og:description"]')?.setAttribute('content',m.description);
 document.querySelector('meta[property="og:locale"]')?.setAttribute('content',m.og);
 const url=new URL(languageURL(language));url.hash='';document.querySelector('link[rel=canonical]')?.setAttribute('href',url.href);
 document.querySelector('meta[property="og:url"]')?.setAttribute('content',url.href);
}

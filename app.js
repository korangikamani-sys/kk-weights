/* Korangi Kamani Weights — app logic */
{
const CFG = window.KK_CONFIG || {};
/* iPhone Safari par navigator.locks atak jata tha (login press ke baad ruk jata) — seedha chalao */
const kkLock = async (name, timeout, fn) => await fn();
const sb = window.KK_MOCK || supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY, {auth:{lock:kkLock, persistSession:true, autoRefreshToken:true, detectSessionInUrl:false}});
const kkTimeout = (p, ms, msg) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error(msg)), ms))]);
const DOMAIN = CFG.EMAIL_DOMAIN || 'korangikamani.app';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = (n, d = 1) => isFinite(n) ? (+n).toLocaleString('en-US', {maximumFractionDigits: d}) : '–';
const st = {get(k, d){try{const v = localStorage.getItem('kk3_' + k); return v == null ? d : JSON.parse(v)}catch(e){return d}},
            set(k, v){try{localStorage.setItem('kk3_' + k, JSON.stringify(v))}catch(e){}}};
const wait = ms => new Promise(r => setTimeout(r, ms));
const toEmail = u => u.trim().toLowerCase().replace(/[^a-z0-9._-]/g, '') + '@' + DOMAIN;

const T = {
en:{tag:'Weight list & calculator',hi:'Salam, {n}',sub:'Search any product — see the weight of 1 kamani.',t1:'Weights',t2:'Patti',t3:'Flat Bar',t4:'Admin',q:'Search: hino 90x14, trailer 18L, fvr…',all:'All',more:'Show more',found:'{n} products',one:'1 kamani',none:'No product found',qty:'How many kamani?',total:'Total weight',w:'Width (mm)',th:'Thickness (mm)',len:'Length (inch)',pcs:'Pieces',addrow:'+ Add another length',pnote:'Straight length weight (eye / bend not included).',pres:'Patti weight',each:'1 patti',leaves:'Total patti',lenft:'Length (feet)',bars:'No. of bars',fres:'Flat bar weight',kgft:'kg / foot',kgbar:'1 bar',foot:'© Korangi Kamani · Gaziani Engineering',user:'Username',pass:'Password',fullname:'Your name',login:'Login',lgt:'Welcome back',lgs:'Staff login — Korangi Kamani',setup:'First time? Create admin account',back:'Back to login',sett:'Create admin account',sets:'Only the first account becomes admin.',create:'Create account',bad:'Wrong username or password',off:'Your account is not active yet. Ask admin.',skip:'Skip',plist:'Print list',addp:'Add to print list',addedp:'Added to print list',pt:'Weight list',pempty:'Print list is empty. Tap + on any product to add it.',print:'Print / Save PDF',clr:'Clear list',closep:'Close',col_p:'Product',col_c:'Company',col_w:'1 kamani (kg)',col_q:'Qty',col_t:'Total (kg)',grand:'Grand total',prep:'Prepared by',date:'Date',items:'items',rstaff:'Staff login',radmin:'Admin login',t5:'KK TV',notadmin:'This account is not an admin. Use Staff login.',alg:'Admin login — Korangi Kamani',gateh:'Admin area',gatep:'Enter your admin password to continue.',open:'Open',wrongpw:'Wrong password',tvnone:'No videos yet. Admin can add Facebook videos in the Admin tab.',fbp:'Latest from our Facebook page',t6:'Running',t7:'Loose Maal',p3:'3 months',p6:'6 months',p12:'1 year',pall:'All time',made:'kamani made',dafa:'times',last:'last',rq:'Search running items…',lq:'Search: hino 90x18 60, trailer spacer…',onep:'1 patti',pcs2:'pcs made',lnote:'1 patti weight = average from production records.',calc:'By formula',sim:'Show {n} similar too',exact:'Exact match',rnone:'Nothing made in this period',lsizes:'{n} sizes · {m} patti types',vt:'Ask by voice',vh:'Tap the mic and say e.g. “Hino 90 by 14, 18 leaf ka weight” or “Mazda 70 by 8, 14 leaf, 10 kamani”',vl:'Listening…',vtype:'…or type your question',vask:'Ask',vno:'Could not find this product. Say the size and leaves, e.g. “90 by 14, 18 leaf”.',vnosr:'Voice is not supported in this browser — type your question below (Chrome works best).',valt:'Did you mean',vbasis:'From the last {n} production runs',vmic:'Mic permission needed — allow the microphone and try again.'},
hi:{tag:'Weight list aur calculator',hi:'Salam, {n}',sub:'Koi bhi product search karein — 1 kamani ka weight dekhein.',t1:'Weight',t2:'Patti',t3:'Flat Bar',t4:'Admin',q:'Search: hino 90x14, trailer 18L, fvr…',all:'Sab',more:'Aur dikhao',found:'{n} products',one:'1 kamani',none:'Koi product nahi mila',qty:'Kitni kamani?',total:'Kul weight',w:'Chorai (mm)',th:'Motai (mm)',len:'Lambai (inch)',pcs:'Pieces',addrow:'+ Aur lambai add karo',pnote:'Seedhi lambai ka weight (aankh / mor shamil nahi).',pres:'Patti weight',each:'1 patti',leaves:'Kul patti',lenft:'Lambai (feet)',bars:'Kitne bar',fres:'Flat bar weight',kgft:'kg fi foot',kgbar:'1 bar',foot:'© Korangi Kamani · Gaziani Engineering',user:'Username',pass:'Password',fullname:'Aap ka naam',login:'Login',lgt:'Khush aamdeed',lgs:'Staff login — Korangi Kamani',setup:'Pehli dafa? Admin account banayein',back:'Login pe wapas',sett:'Admin account banayein',sets:'Sirf pehla account admin banta hai.',create:'Account banao',bad:'Username ya password ghalat hai',off:'Aap ka account abhi active nahi. Admin se baat karein.',skip:'Skip',plist:'Print list',addp:'Print list mein daalo',addedp:'Print list mein add ho gaya',pt:'Weight list',pempty:'Print list khaali hai. Kisi bhi product pe + dabayein.',print:'Print / PDF save',clr:'List saaf karo',closep:'Band karo',col_p:'Product',col_c:'Company',col_w:'1 kamani (kg)',col_q:'Tadaad',col_t:'Kul (kg)',grand:'Kul jama',prep:'Banane wala',date:'Tareekh',items:'items',rstaff:'Staff login',radmin:'Admin login',t5:'KK TV',notadmin:'Ye admin account nahi hai. Staff login use karein.',alg:'Admin login — Korangi Kamani',gateh:'Admin area',gatep:'Aage jane ke liye apna admin password daalein.',open:'Kholo',wrongpw:'Password ghalat hai',tvnone:'Abhi koi video nahi. Admin tab se Facebook videos add karein.',fbp:'Hamara Facebook page',t6:'Running',t7:'Loose Maal',p3:'3 mahine',p6:'6 mahine',p12:'1 saal',pall:'Sab time',made:'kamani banin',dafa:'dafa',last:'akhri',rq:'Running items search karein…',lq:'Search: hino 90x18 60, trailer spacer…',onep:'1 patti',pcs2:'pcs bane',lnote:'1 patti ka weight = production records ki average.',calc:'Formula se',sim:'Milte julte {n} bhi dikhao',exact:'Bilkul yehi',rnone:'Is muddat mein kuch nahi bana',lsizes:'{n} sizes · {m} patti',vt:'Bol kar poochein',vh:'Mic dabayein aur bolein, jaise “Hino 90 by 14, 18 leaf ka weight” ya “Mazda 70 by 8, 14 leaf, 10 kamani”',vl:'Sun raha hoon…',vtype:'…ya likh kar poochein',vask:'Poocho',vno:'Ye product nahi mila. Size aur patti bolein, jaise “90 by 14, 18 leaf”.',vnosr:'Is browser mein voice nahi chalti — neeche likh kar poochein (Chrome best hai).',valt:'Shayad ye?',vbasis:'Pichli {n} production ki average',vmic:'Mic ki ijazat dein aur dobara try karein.'},
ur:{tag:'وزن کی فہرست اور کیلکولیٹر',hi:'السلام علیکم، {n}',sub:'کوئی بھی پروڈکٹ تلاش کریں — ایک کمانی کا وزن دیکھیں',t1:'وزن',t2:'پٹی',t3:'فلیٹ بار',t4:'ایڈمن',q:'Search: hino 90x14, trailer 18L',all:'سب',more:'مزید دکھائیں',found:'{n} پروڈکٹس',one:'1 کمانی',none:'کوئی پروڈکٹ نہیں ملی',qty:'کتنی کمانیاں؟',total:'کل وزن',w:'چوڑائی (mm)',th:'موٹائی (mm)',len:'لمبائی (انچ)',pcs:'پیس',addrow:'+ مزید لمبائی',pnote:'سیدھی لمبائی کا وزن (آنکھ اور موڑ شامل نہیں)',pres:'پٹی کا وزن',each:'1 پٹی',leaves:'کل پٹیاں',lenft:'لمبائی (فٹ)',bars:'کتنے بار',fres:'فلیٹ بار کا وزن',kgft:'کلو فی فٹ',kgbar:'1 بار',foot:'© کورنگی کمانی · غازیانی انجینئرنگ',user:'یوزر نیم',pass:'پاس ورڈ',fullname:'آپ کا نام',login:'لاگ اِن',lgt:'خوش آمدید',lgs:'اسٹاف لاگ اِن — کورنگی کمانی',setup:'پہلی بار؟ ایڈمن اکاؤنٹ بنائیں',back:'لاگ اِن پر واپس',sett:'ایڈمن اکاؤنٹ بنائیں',sets:'صرف پہلا اکاؤنٹ ایڈمن بنتا ہے',create:'اکاؤنٹ بنائیں',bad:'یوزر نیم یا پاس ورڈ غلط ہے',off:'آپ کا اکاؤنٹ ابھی فعال نہیں۔ ایڈمن سے رابطہ کریں',skip:'Skip',plist:'پرنٹ لسٹ',addp:'پرنٹ لسٹ میں ڈالیں',addedp:'پرنٹ لسٹ میں شامل',pt:'وزن کی فہرست',pempty:'پرنٹ لسٹ خالی ہے',print:'پرنٹ / پی ڈی ایف',clr:'لسٹ صاف کریں',closep:'بند کریں',col_p:'پروڈکٹ',col_c:'کمپنی',col_w:'1 کمانی (کلو)',col_q:'تعداد',col_t:'کل (کلو)',grand:'کل میزان',prep:'تیار کردہ',date:'تاریخ',items:'آئٹمز',rstaff:'اسٹاف لاگ اِن',radmin:'ایڈمن لاگ اِن',t5:'KK TV',notadmin:'یہ ایڈمن اکاؤنٹ نہیں۔ اسٹاف لاگ اِن استعمال کریں',alg:'ایڈمن لاگ اِن — کورنگی کمانی',gateh:'ایڈمن ایریا',gatep:'آگے جانے کے لیے ایڈمن پاس ورڈ ڈالیں',open:'کھولیں',wrongpw:'پاس ورڈ غلط ہے',tvnone:'ابھی کوئی ویڈیو نہیں',fbp:'ہمارا فیس بک پیج',t6:'رننگ آئٹمز',t7:'لوز مال',p3:'3 ماہ',p6:'6 ماہ',p12:'1 سال',pall:'تمام',made:'کمانیاں بنیں',dafa:'دفعہ',last:'آخری',rq:'رننگ آئٹمز تلاش کریں',lq:'Search: hino 90x18 60, trailer spacer…',onep:'1 پٹی',pcs2:'پیس بنے',lnote:'ایک پٹی کا وزن = پروڈکشن ریکارڈ کی اوسط',calc:'فارمولے سے',sim:'ملتے جلتے {n} بھی دکھائیں',exact:'بالکل یہی',rnone:'اس مدت میں کچھ نہیں بنا',lsizes:'{n} سائز · {m} پٹیاں',vt:'بول کر پوچھیں',vh:'مائک دبائیں اور بولیں، جیسے “ہینو 90 بائی 14، 18 لیف کا وزن”',vl:'سن رہا ہوں…',vtype:'…یا لکھ کر پوچھیں',vask:'پوچھیں',vno:'یہ پروڈکٹ نہیں ملی۔ سائز اور پٹیاں بتائیں',vnosr:'اس براؤزر میں آواز نہیں چلتی — نیچے لکھ کر پوچھیں',valt:'شاید یہ؟',vbasis:'پچھلی {n} پروڈکشن کی اوسط',vmic:'مائک کی اجازت دیں اور دوبارہ کوشش کریں'}};
let L = st.get('lang', 'hi');
const t = k => T[L][k] ?? T.en[k] ?? k;

/* ---------- v5 (Figma redesign): icons, extra words, drawer, stock screens ---------- */
Object.assign(T.en, {scn:'Supply Chain', t6:'Running Items', t1l:'Weight list', t7b:'Loose', sg_w:'Weights', sg_c:'Calculator', sg_s:'Stock', sg_m:'More', s1:'Factory Stock', s2:'Mega Outlet Stock', s3:'Lee Market Outlet', soonb:'Soon', locked:'Locked', wip:'Work in progress', wipd:'Live stock for {x} — every kamani and patti — will show up here soon.', f1:'Live stock count', f1s:'Count for every product', f2:'Low stock alert', f2s:'Know before it runs out', f3:'Daily auto update', f3s:'From the production report', back:'Back to weight list', logout:'Logout', more2:'More', prods:'products', upd:'Updated', radm:'Admin', rstf:'Staff'});
Object.assign(T.hi, {scn:'Supply Chain', t6:'Running Items', t1l:'Weight list', t7b:'Loose', sg_w:'Weights', sg_c:'Calculator', sg_s:'Stock', sg_m:'Aur', s1:'Factory Stock', s2:'Mega Outlet Stock', s3:'Lee Market Outlet', soonb:'Jald', locked:'Lock', wip:'Kaam jaari hai', wipd:'{x} ka live stock — har kamani aur patti ka hisaab — jald yahin dikhega. Thora intezaar karein.', f1:'Live stock count', f1s:'Har product ki ginti', f2:'Kam stock alert', f2s:'Khatam hone se pehle khabar', f3:'Roz auto update', f3s:'Production report se', back:'Weight list pe wapas', logout:'Logout', more2:'More', prods:'products', upd:'Update', radm:'Admin', rstf:'Staff'});
Object.assign(T.ur, {scn:'سپلائی چین', t1l:'وزن کی فہرست', t7b:'لوز', sg_w:'وزن', sg_c:'کیلکولیٹر', sg_s:'اسٹاک', sg_m:'مزید', s1:'فیکٹری اسٹاک', s2:'میگا آؤٹ لیٹ اسٹاک', s3:'لی مارکیٹ آؤٹ لیٹ', soonb:'جلد', locked:'لاک', wip:'کام جاری ہے', wipd:'{x} کا لائیو اسٹاک — ہر کمانی اور پٹی کا حساب — جلد یہاں نظر آئے گا۔', f1:'لائیو اسٹاک', f1s:'ہر پروڈکٹ کی گنتی', f2:'کم اسٹاک الرٹ', f2s:'ختم ہونے سے پہلے خبر', f3:'روزانہ اپڈیٹ', f3s:'پروڈکشن رپورٹ سے', back:'وزن کی فہرست پر واپس', logout:'لاگ آؤٹ', more2:'مزید', prods:'پروڈکٹس', upd:'اپڈیٹ', radm:'ایڈمن', rstf:'اسٹاف'});
const ICO = {phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>', video:'<rect x="2.5" y="6.5" width="13" height="11" rx="2.5"/><path d="m15.5 10.5 6-3.5v10l-6-3.5"/>', home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>', mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>', menu:'<path d="M4 6h16M4 12h16M4 18h16"/>', weight:'<circle cx="12" cy="5" r="2.5"/><path d="M6.5 8h11l2.5 12H4z"/>', flame:'<path d="M12 3c1 3 4 5 4 9a4 4 0 0 1-8 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 0-8z"/>', layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>', lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>', ruler:'<rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 8v3M11 8v4M15 8v3M19 8v2"/>', tv:'<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M10 9.5v4l3.5-2z"/>', shield:'<path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/>', factory:'<path d="M3 21V10l5 3V10l5 3V6l8 4v11z"/><path d="M7 17h2M12 17h2M17 17h2"/>', store:'<path d="M4 9 5.5 4h13L20 9"/><path d="M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0"/><path d="M5 11v10h14V11M10 21v-5h4v5"/>', building:'<path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/><path d="M16 9h2a2 2 0 0 1 2 2v10M3 21h18M8 7h4M8 11h4M8 15h4"/>', printer:'<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>', logout:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>', moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>', sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', x:'<path d="M6 6l12 12M18 6 6 18"/>', grid:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>', gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>', box:'<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>', chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', alert:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>', refresh:'<path d="M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"/>', arrowLeft:'<path d="M19 12H5M11 18l-6-6 6-6"/>', chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/>', send:'<path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4z"/>', eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>'};
const ic = (k, n = 20) => `<svg class="ic" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k] || ''}</svg>`;
$$('i[data-ic]').forEach(e => e.outerHTML = ic(e.dataset.ic));
const isDark = () => {const r = document.documentElement; return r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches};
function themeIcon(){$('#theme').innerHTML = ic(isDark() ? 'sun' : 'moon')}
themeIcon(); $('#theme').addEventListener('click', themeIcon);
function drawer(on){$('#drawer').classList.toggle('on', on); $('#dov').classList.toggle('on', on); document.body.classList.toggle('lock', on)}
$('#menuBtn').onclick = $('#avBtn').onclick = $('#bMore').onclick = () => drawer(true);
$('#drX').onclick = $('#dov').onclick = () => drawer(false);
$('#drPrint').onclick = () => {drawer(false); openPL()};
$('#logout').addEventListener('click', () => drawer(false));
addEventListener('keydown', e => {if (e.key === 'Escape') drawer(false)});
document.addEventListener('click', e => {const g = e.target.closest('[data-go]'); if (g) view(g.dataset.go)});
function drIdent(){
  const n = me ? (me.full_name || me.username || '') : '';
  $('#drName').textContent = n; $('#drAv').textContent = $('#avL').textContent = (n.trim()[0] || 'K').toUpperCase();
  $('#drRole').textContent = me ? t(me.role === 'admin' ? 'radm' : 'rstf') : '';
}
function hstats(){
  {const n = $('#hmGrid [data-go="w"]'); if (n){const t = fmt(P.length || 0, 0); n.querySelector('.hm-n').textContent = t; n.querySelector('small').textContent = t + ' products'}}
  if (window.KK_hpst) KK_hpst();
  const el = $('#hstats'); if (!el) return;
  const last = P.reduce((m, p) => p.last_made && p.last_made > m ? p.last_made : m, '');
  el.innerHTML = P.length ? `<span>${ic('box', 14)}<b>${fmt(P.length, 0)}</b> ${esc(t('prods'))}</span>${last ? `<span>${ic('refresh', 14)}${esc(t('upd'))} ${esc(dt(last))}</span>` : ''}` : '';
}
const STK = [['s1', 'factory'], ['s2', 'store'], ['s3', 'building']];
let loaded = false, LS = [], lLoaded = false, rPer = st.get('rper', 'made_6m'), RG = '', LG = '', rLim = 60, lLim = 30, showSim = false, P = [], G = '', lim = 48, cur = null, me = null, settings = {social:{}, splash:{seconds:5, logo:''}}, loginRole = 'staff', adminUnlock = 0, tvI = 0, tvT = null, tvPaused = false;

function toast(m){const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('on'), 2200)}
const th = st.get('theme', null); if (th) document.documentElement.dataset.theme = th;
$('#theme').onclick = () => {const r = document.documentElement, d = r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; r.dataset.theme = d ? 'light' : 'dark'; st.set('theme', r.dataset.theme)};
$$('#lang button').forEach(b => b.onclick = () => {L = b.dataset.l; st.set('lang', L); lang()});

function lang(){
  document.documentElement.lang = L === 'ur' ? 'ur' : 'en'; document.body.dir = L === 'ur' ? 'rtl' : 'ltr'; document.body.classList.toggle('ur', L === 'ur');
  $$('#lang button').forEach(b => b.classList.toggle('on', b.dataset.l === L));
  $$('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  $('#q').placeholder = t('q'); $('#foot').textContent = t('foot');
  $('#hello').textContent = me ? t('hi').replace('{n}', me.full_name || me.username) : ''; drIdent(); stockViews(); appText();
  loginText(); $('#rq').placeholder = t('rq'); $('#lq').placeholder = t('lq'); chips(); list(); rlist(); llist(); drawRows(); patta(); flat(); if (cur) openSheet(cur);
}
async function view(v){if (hiddenV(v)) v = 'w'; if (v === 'a' && !(me && me.role === 'admin')) v = 'w';
  if (v === 'a' && Date.now() - adminUnlock > 20 * 60 * 1000 && !(await adminGate())) return;
  if (v === 'o' && !(await oemOpen())) return;
  if (v !== 'v') tvStop();
  st.set('view', v); $('#app').dataset.view = v; $$('.view').forEach(s => s.classList.toggle('on', s.id === 'v-' + v)); $$('[data-v]').forEach(b => b.classList.toggle('on', b.dataset.v === v)); $('#bMore').classList.toggle('on', !['h', 'w', 'r', 'l'].includes(v)); if (v === 'h' && window.KK_home) KK_home(); tind(); bnind(); drawer(false); if (scrollY > 120) scrollTo({top:0, behavior:'smooth'});
  if (v === 'a') admin(); if (v === 'v') tv(); if (v === 'r') rlist(); if (v === 'l') loadLoose(); if (v === 'o') oemList(); if (v === 'c') chatOpen(); if (SCV[v]) stockOpen(v); if (v === 'sc') scOpen()}
function tind(){const b = $('#tabs button.on'), i = $('#tind'); if (!i) return; if (!b){i.style.opacity = 0; return} i.style.width = b.offsetWidth + 'px'; i.style.transform = `translateX(${b.offsetLeft - 5}px)`; i.style.opacity = 1;
  const w = $('#tabs'); if (w.scrollWidth > w.clientWidth) w.scrollTo({left:b.offsetLeft - (w.clientWidth - b.offsetWidth) / 2, behavior:'smooth'})}
addEventListener('resize', () => tind());
$$('button[data-v]').forEach(b => b.onclick = () => view(b.dataset.v));

/* ---------- logo + splash + ad ---------- */
function setLogo(url){
  if (!url) return;   // admin can replace the built-in logo with an uploaded one
  $('#spMark').innerHTML = `<img src="${esc(url)}" alt="Korangi Kamani" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain">`;
  $$('.lgo').forEach(l => l.innerHTML = `<img class="custom" src="${esc(url)}" alt="Korangi Kamani">`);
}
setLogo(st.get('logo', ''));
async function showAd(){
  /* v52: ad ki list phone mein yaad, aur ad sirf tab dikhao jab 2 second mein load ho jaye — slow data par app ad ki wajah se na ruke */
  const getAds = sb.from('ads').select('*').eq('active', true).order('sort').then(r => {const d = (r.data || []).filter(x => !/^\[old\]/i.test(x.title || '')); if (!r.error) st.set('ads', d); return d});
  const c = st.get('ads', null), ads = c || await Promise.race([getAds, wait(2500).then(() => [])]).catch(() => []);
  if (c) getAds.catch(() => {});
  if (!ads.length) return;
  const cn = navigator.connection || {}, slow = cn.saveData || /(^|-)(2g|3g)$/.test(cn.effectiveType || '');
  let i = st.get('adi', 0) % ads.length; st.set('adi', i + 1);
  const a = ads[i], sec = Math.max(2, +(settings.splash.seconds || 5)), box = $('#ad');
  if (a.kind === 'video' && slow) return;
  const ready = await Promise.race([new Promise(res => {if (a.kind === 'video'){const v = document.createElement('video'); v.muted = true; v.preload = 'auto'; v.oncanplay = () => res(true); v.onerror = () => res(false); v.src = a.url} else {const im = new Image(); im.onload = () => res(true); im.onerror = () => res(false); im.src = a.url}}), wait(2000).then(() => false)]);
  if (!ready) return;
  box.innerHTML = (a.kind === 'video'
    ? `<video src="${esc(a.url)}" autoplay muted playsinline></video>`
    : `<img src="${esc(a.url)}" alt="">`) + `<button class="skip">${esc(t('skip'))}</button><span class="tag">AD</span>`;
  box.classList.remove('hide');
  await new Promise(res => {
    let done = false; const end = () => {if (!done){done = true; res()}};
    box.querySelector('.skip').onclick = end;
    const v = box.querySelector('video'); if (v){v.onended = end; v.onerror = end; setTimeout(end, Math.max(sec, 15) * 1000)} else setTimeout(end, sec * 1000);
  });
  box.classList.add('hide'); box.innerHTML = '';
}
function hideSplash(){$('#splash').classList.add('out'); setTimeout(() => $('#splash').classList.add('hide'), 500)}

/* ---------- auth ---------- */
function loginText(){
  $$('#lgRole button').forEach(b => b.classList.toggle('on', b.dataset.r === loginRole));
  $('#lgTitle').textContent = t('lgt'); $('#lgSub').textContent = t(loginRole === 'admin' ? 'alg' : 'lgs');
  $('#lgBtn').textContent = t('login');
  const pv = !(loginRole === 'admin' && st.get('pdev', '')); ['#lgPat', '#lgOr'].forEach(x => {const e = $(x); if (e) e.classList.toggle('hide', pv)});
}
$$('#lgRole button').forEach(b => b.onclick = () => {loginRole = b.dataset.r; $('#lgErr').textContent = ''; loginText(); if (loginRole === 'admin' && st.get('pdev', '')) patLogin()});
/* v54: admin pattern se login — sirf us phone/PC par jahan ek dafa password se admin login ho chuka ho */
async function patRegister(){
  try {if (!me || me.role !== 'admin' || isGuest() || st.get('pdev', '')) return; if (!(await patStatus(true))) return;
    const r = await sb.rpc('admin_device_register', {dev:devName()}); if (r.data) st.set('pdev', r.data)} catch (e){}
}
function patLogin(){
  const dk = st.get('pdev', ''); if (!dk) return;
  patUI({title:'Pattern se admin login', sub:'Apna admin pattern draw karein — password ki zaroorat nahi', links:[['x', '🔑 Password se login']],
    async onDraw(p, u){
      u.msg('Check ho raha hai…'); let r;
      try {const x = await sb.functions.invoke('kk-pattern-login', {body:{device_key:dk, pattern:p}}); r = x.data || {err:(x.error && x.error.message) || 'Server jawab nahi de raha'}} catch (e){r = {err:'Internet nahi mil raha'}}
      if (r.ok){
        const v = await sb.auth.verifyOtp({token_hash:r.token_hash, type:'magiclink'});
        if (v.error){u.state('bad', 'Login nahi hua — dobara try karein'); return}
        u.state('ok', '✓ Sahi'); adminUnlock = Date.now();
        setTimeout(async () => {u.close(); try {await enter(true, true)} catch (e){$('#lgErr').textContent = e.message}}, 300); return;
      }
      if (r.err){if (/register/i.test(r.err)){st.set('pdev', ''); loginText()} u.state('bad', r.err); return}
      if (r.locked_until){u.state('bad', `5 dafa ghalat — ${patLeft(r.locked_until)} baad dobara try karein`); return}
      u.state('bad', `Ghalat pattern — ${r.left} koshish baqi`);
    },
    onLink(id, u){u.close(); setTimeout(() => $('#lgPass').focus(), 50)}});
}
if ($('#lgPat')) $('#lgPat').onclick = patLogin;
if ($('#lgEye')) $('#lgEye').onclick = () => {const i = $('#lgPass'), on = i.type === 'password'; i.type = on ? 'text' : 'password'; $('#lgEye').classList.toggle('on', on)};
$('#lgForm').onsubmit = async e => {
  e.preventDefault(); $('#lgErr').textContent = ''; $('#lgBtn').disabled = true;
  const email = toEmail($('#lgUser').value), password = $('#lgPass').value;
  try {
    $('#lgBtn').textContent = '…'; const r = await kkTimeout(sb.auth.signInWithPassword({email, password}), 20000, 'Server jawab nahi de raha — internet check karke dobara dabayein'); if (r.error) throw new Error(/fetch|network/i.test(r.error.message || '') ? 'Internet nahi mil raha — dobara try karein' : t('bad'));
    if (loginRole === 'admin'){
      const pr = await sb.from('profiles').select('role,active').eq('id', r.data.session.user.id).single();
      if (!pr.data || pr.data.role !== 'admin'){await sb.auth.signOut(); throw new Error(t('notadmin'))}
      /* v51: admin login par pattern lock (pehle set ho chuka ho to) */
      if (await patStatus(true)){const okP = await patCheck('login'); if (!okP){await sb.auth.signOut(); throw new Error('Pattern nahi laga — admin login band kar diya')}}
      adminUnlock = Date.now();
    }
    $('#lgPass').value = '';
    await enter(true, loginRole === 'admin');
    if (loginRole === 'admin' && !PAT_SET) setTimeout(() => patOffer(true), 900);
  } catch (err){$('#lgErr').textContent = err.message || String(err)}
  $('#lgBtn').disabled = false; try {loginText()} catch (x){$('#lgBtn').textContent = 'Login'}
};
$('#logout').onclick = async () => {st.set('me', null); await guestLog('Logout').catch(() => {}); st.set('gname', ''); document.body.classList.remove('guest'); try {if (scRT){sb.removeChannel(scRT); scRT = null} scLoaded = 0} catch (e){} await sb.auth.signOut(); me = null; $('#fab').classList.add('hide'); $('#vfab').classList.add('hide'); $('#ntc').classList.add('hide'); P = []; chConv = null; CI = {}; adminUnlock = 0; oemUnlock = 0; OEM = []; tvStop(); loginText(); $('#lgErr').textContent = ''; $('#app').classList.add('hide'); $('#login').classList.remove('hide')};

/* admin area asks for the password again (valid 20 minutes) */
function gate(gh, gp){
  return new Promise(res => {
    $('#sheet').innerHTML = `<form class="gate" id="gtF"><div class="lock"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></div><h2 class="tx">${esc(gh || t('gateh'))}</h2><p class="tx">${esc(gp || t('gatep'))}</p>
      <label class="tx">${esc(t('pass'))}</label><input id="gtP" type="password" autocomplete="current-password" required><div class="err bad tx" id="gtE" style="min-height:24px;margin:8px 0"></div>
      <div style="display:flex;gap:10px"><button type="button" class="btn ghost" id="gtC" style="flex:1">✕</button><button class="btn" style="flex:2">${esc(t('open'))}</button></div></form>`;
    $('#ov').classList.add('on'); setTimeout(() => $('#gtP').focus(), 50);
    const done = ok => {$('#ov').classList.remove('on'); res(ok)};
    $('#gtC').onclick = () => done(false);
    $('#gtF').onsubmit = async e => {
      e.preventDefault();
      const r = await sb.auth.signInWithPassword({email:toEmail(me.username), password:$('#gtP').value});
      if (r.error){$('#gtE').textContent = t('wrongpw'); return}
      adminUnlock = Date.now(); done(true);
    };
  });
}

/* v52 SLOW DATA FIX: pichli dafa ka profile + settings phone mein rakho, app foran kholo, internet wala check peeche chalta rahe */
/* v53 OFFLINE: internet na ho to login token refresh fail hota hai — us ko "logout" na samjho, phone ki copy se app kholo */
const OFF = 'offline';
const isNet = e => !navigator.onLine || /fetch|network|load failed|timeout|retryable|offline/i.test(((e && (e.name + ' ' + e.message)) || '') + '') || (e && e.status === 0);
async function enter(withAd, goAdmin, boot){
  const cMe = st.get('me', null), cSet = st.get('settings', null);
  const sessP = (navigator.onLine === false ? Promise.resolve({data:{session:null}, error:{message:'offline'}}) : sb.auth.getSession())
    .then(r => r.data.session || (r.error && isNet(r.error) ? OFF : null), e => isNet(e) ? OFF : null);
  let session, quick = false;
  if (cMe && cSet && !goAdmin){
    session = await Promise.race([sessP, wait(2500).then(() => undefined)]);
    if (session === undefined) quick = !!boot;               // internet slow: pichli copy se khol do
    else if (session === OFF){quick = true; session = undefined}   // internet nahi: pichli copy se khol do
    else if (session && session.user.id === cMe.id) quick = true;
    if (session === undefined && !quick) session = await kkTimeout(sessP, 15000, 'Server se connect nahi hua — internet check karein');
  } else session = await kkTimeout(sessP, 15000, 'Server se connect nahi hua — internet check karein');
  if (session === OFF){hideSplash(); $('#login').classList.remove('hide'); $('#lgErr').textContent = 'Internet nahi hai — pehli dafa login ke liye internet zaroori hai. Ek dafa login ke baad app offline bhi chalegi.'; return}
  if (!quick && !session){hideSplash(); $('#login').classList.remove('hide'); return}
  const fresh = (async () => {
    const s = session || await sessP; if (s === OFF) throw new Error(OFF); if (!s) return {gone:true};
    const [p, r] = await Promise.all([sb.from('profiles').select('*').eq('id', s.user.id).single(), sb.from('settings').select('*')]);
    if (!p.data && p.error && isNet(p.error)) throw new Error(OFF);
    if (p.data) st.set('me', p.data); if (r.data && r.data.length) st.set('settings', r.data);
    return {p, r};
  })();
  let pr, sres;
  if (quick){
    pr = {data:{...cMe}}; sres = {data:cSet};
    fresh.then(f => {   // peeche se check: account band ho gaya ho to bahar nikalo, settings naye hon to laga do
      if (f.gone || (f.p.data && !f.p.data.active)){st.set('me', null); $('#logout').onclick().then(() => {$('#lgErr').textContent = f.gone ? '' : t('off')}); return}
      if (f.r.data){for (const x of f.r.data) settings[x.k] = x.v; try {applyApp(); social(); notice(true)} catch (e){}}
      if (f.p.data && me && f.p.data.role !== me.role){me.role = f.p.data.role; $$('.adm-only').forEach(e => e.classList.toggle('hide', me.role !== 'admin'))}
    }).catch(() => {});
  } else {const f = await kkTimeout(fresh, 20000, 'Internet slow hai — dobara try karein'); if (f.gone){hideSplash(); $('#login').classList.remove('hide'); return} pr = f.p; sres = f.r}
  if (!pr.data || !pr.data.active){const g = pr.data && pr.data.username === CFG.GUEST_USER; await sb.auth.signOut(); hideSplash(); $('#login').classList.remove('hide'); $('#lgErr').textContent = g ? GUEST_OFF : t('off'); return}
  me = pr.data; if (isGuest()){const gn = st.get('gname', ''); if (!gn){await sb.auth.signOut(); me = null; hideSplash(); $('#login').classList.remove('hide'); return} me.full_name = gn + ' (Guest)'} document.body.classList.toggle('guest', isGuest()); ping(true);
  for (const r of sres.data || []) settings[r.k] = r.v;
  applyApp();
  if (settings.splash.logo){st.set('logo', settings.splash.logo); setLogo(settings.splash.logo)}
  hideSplash(); $('#login').classList.add('hide');
  if (withAd) await showAd();
  $('#app').classList.remove('hide');
  $$('.adm-only').forEach(e => e.classList.toggle('hide', me.role !== 'admin')); $('#vfab').classList.remove('hide');
  savePL(); social(); notice(true); lang(); const v0 = goAdmin ? 'a' : st.get('view', 'w'), ph = matchMedia('(max-width: 760px)').matches; view('h'); if (goAdmin) view('a'); if (!hiddenV('sc')) setTimeout(() => scLoad(true).catch(() => {}), 4000); setTimeout(() => tourStart(false), 2500); setTimeout(() => micPrompt(false).catch(() => {}), 4000); {const qv = new URLSearchParams(location.search).get('view'); if (qv && !goAdmin){history.replaceState(null, '', location.pathname); view(qv)}}
  load(); if (!isGuest()) setTimeout(chatLoad, 1500);
  if (me.role === 'admin') setTimeout(patRegister, 3000);
}

/* ---------- products ---------- */
const key = s => s.toUpperCase().replace(/[^A-Z0-9+]/g, '');
const TOK = s => window.KKParse ? KKParse.tokens(s) : (String(s).toUpperCase().match(/[A-Z]+|\d+/g) || []);
/* search: every typed word/number must match a whole word of the product (last one may be half typed) */
const SECS = s => (String(s).toUpperCase().replace(/[×*]/g, 'X').match(/\d+(?:\.\d+)?\s*X\s*\d+(?:\.\d+)?/g) || []).map(x => x.replace(/\s+/g, '').replace(/\b0+(\d)/g, '$1'));
function qparse(v){const raw = String(v || ''); const tk = TOK(raw); if (!tk.length) return null; return {tk, set:new Set(tk), pref:!/\s$/.test(raw), sec:SECS(raw)}}
function prep(p, text, nameText){p.T = TOK(text); p.TS = new Set(p.T); p.N = [...new Set(TOK(nameText))]; p.S = SECS(text); return p}
function hit(p, q){if (!q) return true; const n = q.tk.length - 1; return q.sec.every(x => p.S.some(y => y === x || y.startsWith(x))) && q.tk.every((k, i) => p.TS.has(k) || (i === n && q.pref && p.T.some(x => x.startsWith(k))))}
const extra = (p, q) => q ? p.N.filter(x => !q.set.has(x)).length : 0;
function rank(r, q, by){if (!q) return r; return r.map(p => [p, extra(p, q)]).sort((a, b) => a[1] - b[1] || (b[0][by] || 0) - (a[0][by] || 0)).map(x => x[0])}
async function fetchAll(q){let out = [], from = 0; for (;;){const r = await q().range(from, from + 999); if (r.error) throw r.error; out = out.concat(r.data); if (r.data.length < 1000) break; from += 1000} return out}
async function load(){
  const cache = st.get('products', null);
  if (cache && !P.length){P = cache.map((r, i) => prep({...r, i}, r.name + ' ' + r.grp, r.name)); chips(); list(); rlist()}
  try {
    const d = await fetchAll(() => sb.from('products').select('key,name,grp,weight,made,fixed,last_made,runs,runs_6m,made_3m,made_6m,made_12m,basis,basis_recent').order('made', {ascending:false}));
    loaded = true; st.set('products', d); st.set('pt', Date.now()); if (!lLoaded && !st.get('loose', null)) setTimeout(() => fetchAll(() => sb.from('loose_items').select('key,base,patti,ord,grp,weight,pcs,pcs_6m,runs,last_made').order('pcs', {ascending:false})).then(x => st.set('loose', x)).catch(() => {}), 3000); P = d.map((r, i) => prep({...r, weight:+r.weight, made:+r.made, made_3m:+r.made_3m, made_6m:+r.made_6m, made_12m:+r.made_12m, i}, r.name + ' ' + r.grp, r.name)); chips(); list(); rlist();
  } catch (e){offBar(); if (!P.length) $('#list').innerHTML = `<div class="empty">${navigator.onLine === false ? 'Internet nahi hai — ek dafa internet par app kholein, phir weights offline bhi milenge.' : 'Data load nahi hua — internet check karein.'}</div>`}
}
function chips(){
  hstats();
  const c = {}; P.forEach(p => c[p.grp] = (c[p.grp] || 0) + 1);
  const gs = Object.keys(c).sort((a, b) => a === 'OTHER' ? 1 : b === 'OTHER' ? -1 : c[b] - c[a]);
  $('#chips').innerHTML = [['', t('all'), P.length], ...gs.map(g => [g, g, c[g]])].map(([v, l, n]) => `<button class="chip${v === G ? ' on' : ''}" data-g="${esc(v)}">${esc(l)}<small>${n}</small></button>`).join('');
}
$('#chips').onclick = e => {const c = e.target.closest('.chip'); if (!c) return; G = c.dataset.g; lim = 48; chips(); list(); c.scrollIntoView({inline:'nearest', block:'nearest'})};
function list(){
  if (!P.length){$('#list').innerHTML = loaded ? `<div class="empty">Abhi data nahi — Admin tab mein production reports upload karein.</div>` : skel(6); $('#meta').textContent = ''; $('#more').style.display = 'none'; return}
  const q = qparse($('#q').value);
  let r = rank(P.filter(p => (!G || p.grp === G) && hit(p, q)), q, 'made'), sim = 0;
  if (q && q.tk.length > 1 && !showSim){const ex = r.filter(p => !extra(p, q)); if (ex.length){sim = r.length - ex.length; r = ex}}
  $('#meta').innerHTML = esc(t('found').replace('{n}', r.length.toLocaleString('en-US'))) + (sim ? ` <span class="xm">✓ ${esc(t('exact'))}</span> <button class="simb" id="simb">${esc(t('sim').replace('{n}', sim))}</button>` : '');
  if (sim) $('#simb').onclick = () => {showSim = true; list()};
  $('#list').innerHTML = r.length ? r.slice(0, lim).map((p, n) => `<div class="pc${q && !extra(p, q) ? ' ex' : ''}" role="button" tabindex="0" data-i="${p.i}" style="--d:${Math.min(n, 24) * 28}ms"><div><div class="g">${esc(p.grp)}</div><div class="nm">${esc(p.name)}</div></div><div class="w"><span class="tx">${esc(t('one'))}</span><b>${fmt(p.weight)}<small> kg</small></b></div><button class="addp${inPL(p.key) ? ' on' : ''}" data-add="${p.i}" aria-label="${esc(t('addp'))}" title="${esc(t('addp'))}">${inPL(p.key) ? '✓' : '+'}</button></div>`).join('') : `<div class="empty tx">${esc(t('none'))}</div>`;
  $('#more').style.display = r.length > lim ? '' : 'none';
}
const skel = n => Array.from({length:n}, () => '<div class="sk"><i></i><i></i><i></i></div>').join('');
let qt; $('#q').oninput = () => {clearTimeout(qt); qt = setTimeout(() => {lim = 48; showSim = false; list()}, 120)};
$('#more').onclick = () => {lim += 96; list()};
$('#list').onclick = e => {const a = e.target.closest('[data-add]'); if (a){e.stopPropagation(); const p = P[+a.dataset.add]; addPL(p, 1); a.classList.add('on','pop'); a.textContent = '✓'; return} const b = e.target.closest('.pc'); if (b) openSheet(P[+b.dataset.i])};
$('#list').onkeydown = e => {if (e.key === 'Enter' && e.target.classList.contains('pc')) openSheet(P[+e.target.dataset.i])};
function openSheet(p){
  cur = p; const q = st.get('qty', 1);
  $('#sheet').innerHTML = `<div class="sh-h"><div><div class="g">${esc(p.grp)}</div><h2>${esc(p.name)}</h2></div><button class="ib" id="cl" aria-label="Close">✕</button></div>
  <div class="big"><div class="tx">${esc(t(p.u || 'one'))}</div><div class="v">${fmt(p.weight, p.u ? 2 : 1)}<small> kg</small></div>${p.calc ? `<div class="calc tx">${esc(t('calc'))}: ${fmt(p.calc, 2)} kg</div>` : ''}${!p.u && p.basis && !p.fixed ? `<div class="calc tx">${esc(t('vbasis').replace('{n}', p.basis))}${p.last_made ? ' · ' + esc(t('last')) + ' ' + dt(p.last_made) : ''}</div>` : ''}</div>
  <label class="tx">${esc(t('qty'))}</label><div class="step"><button id="mn" aria-label="minus">−</button><input id="sq" type="number" inputmode="numeric" min="1" value="${q}"><button id="pl" aria-label="plus">+</button></div>
  <div class="tot"><span class="tx">${esc(t('total'))}</span><b id="stot"></b></div>
  <button class="btn full tx" id="sadd" style="margin-top:16px">${esc(t('addp'))}</button>${app().report === false ? '' : `<button class="link-rp tx" id="srp">${ic('alert', 15)}<span>${esc(t('rpwrong'))}</span></button>`}`;
  if ($('#srp')) $('#srp').onclick = () => reportOpen(p.name);
  $('#sadd').onclick = () => {addPL(p, Math.max(1, +$('#sq').value || 1)); close(); list(); rlist(); llist()};
  const u = () => {const n = Math.max(0, +$('#sq').value || 0); st.set('qty', n || 1); $('#stot').textContent = fmt(n * p.weight) + ' kg'}; u();
  $('#sq').oninput = u; $('#mn').onclick = () => {$('#sq').value = Math.max(1, (+$('#sq').value || 1) - 1); u()}; $('#pl').onclick = () => {$('#sq').value = (+$('#sq').value || 0) + 1; u()};
  $('#cl').onclick = close; $('#ov').classList.add('on'); countUp($('#sheet .big .v'), p.weight);
}
function close(){cur = null; if (typeof vstop === 'function') vstop(); $('#sheet').classList.remove('vs'); $('#ov').classList.remove('on')}
$('#ov').onclick = e => {if (e.target.id === 'ov') close()};
addEventListener('keydown', e => {if (e.key === 'Escape') close()});


/* ---------- running items ---------- */
const dt = d => d ? new Date(d + 'T00:00').toLocaleDateString('en-GB', {day:'numeric', month:'short', year:'2-digit'}) : '';
function rlist(){
  if (!$('#rlist')) return;
  $$('#rPer button').forEach(b => b.classList.toggle('on', b.dataset.p === rPer));
  if (!P.length){$('#rlist').innerHTML = skel(4); return}
  const by = rPer === 'all' ? 'made' : rPer, q = qparse($('#rq').value);
  const base = P.filter(p => (p[by] || 0) > 0).sort((a, b) => b[by] - a[by]);
  const c = {}; base.forEach(p => c[p.grp] = (c[p.grp] || 0) + 1);
  const gs = Object.keys(c).sort((a, b) => a === 'OTHER' ? 1 : b === 'OTHER' ? -1 : c[b] - c[a]);
  if (RG && !c[RG]) RG = '';
  $('#rchips').innerHTML = [['', t('all'), base.length], ...gs.map(g => [g, g, c[g]])].map(([v, l, n]) => `<button class="chip${v === RG ? ' on' : ''}" data-g="${esc(v)}">${esc(l)}<small>${n}</small></button>`).join('');
  const r = base.map((p, n) => [p, n + 1]).filter(([p]) => (!RG || p.grp === RG) && hit(p, q));
  const top = base.length ? base[0][by] : 1;
  $('#rmeta').textContent = t('found').replace('{n}', r.length.toLocaleString('en-US'));
  $('#rlist').innerHTML = r.length ? r.slice(0, rLim).map(([p, n], j) => `<div class="rr${n <= 3 ? ' t' + n : ''}" role="button" tabindex="0" data-i="${p.i}" style="--d:${Math.min(j, 20) * 25}ms">
    <div class="rk">${n}</div>
    <div class="rm"><div class="g">${esc(p.grp)}</div><div class="nm">${esc(p.name)}</div>
      <div class="bar"><i style="--w:${Math.max(3, Math.round(p[by] / top * 100))}%"></i></div>
      <div class="rs"><b>${fmt(p[by], 0)}</b> ${esc(t('made'))}${by === 'made_6m' && p.runs_6m ? ` · ${p.runs_6m} ${esc(t('dafa'))}` : by === 'made' && p.runs ? ` · ${p.runs} ${esc(t('dafa'))}` : ''}${p.last_made ? ` · ${esc(t('last'))} ${dt(p.last_made)}` : ''}</div></div>
    <div class="rw"><b>${fmt(p.weight)}<small> kg</small></b><span class="tx">${esc(t('one'))}</span></div>
    <button class="addp${inPL(p.key) ? ' on' : ''}" data-add="${p.i}" aria-label="${esc(t('addp'))}">${inPL(p.key) ? '✓' : '+'}</button></div>`).join('') : `<div class="empty tx">${esc(t(q ? 'none' : 'rnone'))}</div>`;
  $('#rmore').style.display = r.length > rLim ? '' : 'none';
}
$('#rPer').onclick = e => {const b = e.target.closest('button'); if (!b) return; rPer = b.dataset.p; st.set('rper', rPer); rLim = 60; rlist()};
$('#rchips').onclick = e => {const c = e.target.closest('.chip'); if (!c) return; RG = c.dataset.g; rLim = 60; rlist()};
let rqt; $('#rq').oninput = () => {clearTimeout(rqt); rqt = setTimeout(() => {rLim = 60; rlist()}, 120)};
$('#rmore').onclick = () => {rLim += 100; rlist()};
$('#rlist').onclick = e => {const a = e.target.closest('[data-add]'); if (a){const p = P[+a.dataset.add]; addPL(p, 1); a.classList.add('on', 'pop'); a.textContent = '✓'; return} const b = e.target.closest('.rr'); if (b) openSheet(P[+b.dataset.i])};
$('#rlist').onkeydown = e => {if (e.key === 'Enter' && e.target.classList.contains('rr')) openSheet(P[+e.target.dataset.i])};

/* ---------- loose maal (single patti) ---------- */
const SEC = /\((\d+(?:\.\d+)?)X(\d+(?:\.\d+)?)/;
function lprep(d){
  LS = d.map((r, i) => {const m = (r.base || '').match(SEC), inch = /^\d/.test(r.patti) ? parseFloat(r.patti) : 0;
    const p = {key:'L:' + r.key, bk:r.key.split('|')[0], base:r.base, patti:r.patti, ord:+r.ord, grp:r.grp, weight:+r.weight, pcs:+r.pcs, pcs_6m:+r.pcs_6m, runs:+r.runs, last_made:r.last_made, i, u:'onep',
      sec:m ? m[1] + '×' + m[2] : '', calc:m && inch ? kg(+m[1], +m[2], inch * 25.4) : 0};
    p.name = r.base + ' · ' + (inch ? 'Patti ' : '') + r.patti;
    return prep(p, r.base + ' ' + r.patti + ' ' + r.grp + (r.patti === 'SPACER' ? ' SP' : ''), r.base + ' ' + r.patti)});
}
async function loadLoose(){
  if (!LS.length){const c = st.get('loose', null); if (c){lprep(c); llist()} else llist()}
  if (lLoaded) return;
  try {const d = await fetchAll(() => sb.from('loose_items').select('key,base,patti,ord,grp,weight,pcs,pcs_6m,runs,last_made').order('pcs', {ascending:false}));
    lLoaded = true; st.set('loose', d); lprep(d); llist()} catch (e){if (!LS.length) $('#lgrid').innerHTML = `<div class="empty">Data load nahi hua — internet check karein.</div>`}
}
function llist(){
  if (!$('#lgrid')) return;
  if (!LS.length){$('#lgrid').innerHTML = lLoaded ? `<div class="empty tx">${esc(t('none'))}</div>` : skel(4); $('#lmeta').textContent = ''; return}
  const q = qparse($('#lq').value), c = {}, gm = new Map();
  LS.forEach(p => {if (!gm.has(p.bk)) gm.set(p.bk, {bk:p.bk, base:p.base, grp:p.grp, sec:p.sec, rows:[], pcs:0}); const g = gm.get(p.bk); g.rows.push(p); g.pcs += p.pcs});
  const all = [...gm.values()]; all.forEach(g => c[g.grp] = (c[g.grp] || 0) + 1);
  const gs = Object.keys(c).sort((a, b) => a === 'OTHER' ? 1 : b === 'OTHER' ? -1 : c[b] - c[a]);
  if (LG && !c[LG]) LG = '';
  $('#lchips').innerHTML = [['', t('all'), all.length], ...gs.map(g => [g, g, c[g]])].map(([v, l, n]) => `<button class="chip${v === LG ? ' on' : ''}" data-g="${esc(v)}">${esc(l)}<small>${n}</small></button>`).join('');
  let groups = all.filter(g => !LG || g.grp === LG).map(g => ({...g, rows:g.rows.filter(p => hit(p, q)).sort((a, b) => a.ord - b.ord)})).filter(g => g.rows.length);
  if (q) groups = groups.map(g => [g, Math.min(...g.rows.map(p => extra(p, q)))]).sort((a, b) => a[1] - b[1] || b[0].pcs - a[0].pcs).map(x => x[0]);
  else groups.sort((a, b) => b.pcs - a.pcs);
  $('#lmeta').textContent = t('lsizes').replace('{n}', groups.length).replace('{m}', groups.reduce((s, g) => s + g.rows.length, 0));
  $('#lgrid').innerHTML = groups.length ? groups.slice(0, lLim).map((g, j) => `<div class="lc" style="--d:${Math.min(j, 16) * 30}ms"><div class="lh"><div><div class="g">${esc(g.grp)}</div><div class="nm">${esc(g.base)}</div></div>${g.sec ? `<span class="sec">${esc(g.sec)}</span>` : ''}</div>
    <div class="lrows">${g.rows.map(p => `<div class="lrw" role="button" tabindex="0" data-l="${p.i}"><span class="pl">${esc(p.patti)}</span><span class="pm">${fmt(p.pcs, 0)} ${esc(t('pcs2'))}</span><b>${fmt(p.weight, 2)}<small> kg</small></b><button class="addp sm${inPL(p.key) ? ' on' : ''}" data-la="${p.i}" aria-label="${esc(t('addp'))}">${inPL(p.key) ? '✓' : '+'}</button></div>`).join('')}</div></div>`).join('') : `<div class="empty tx">${esc(t('none'))}</div>`;
  $('#lmore').style.display = groups.length > lLim ? '' : 'none';
}
$('#lchips').onclick = e => {const c = e.target.closest('.chip'); if (!c) return; LG = c.dataset.g; lLim = 30; llist()};
let lqt; $('#lq').oninput = () => {clearTimeout(lqt); lqt = setTimeout(() => {lLim = 30; llist()}, 120)};
$('#lmore').onclick = () => {lLim += 40; llist()};
$('#lgrid').onclick = e => {const a = e.target.closest('[data-la]'); if (a){addPL(LS[+a.dataset.la], 1); a.classList.add('on', 'pop'); a.textContent = '✓'; return} const b = e.target.closest('[data-l]'); if (b) openSheet(LS[+b.dataset.l])};
$('#lgrid').onkeydown = e => {if (e.key === 'Enter' && e.target.dataset.l) openSheet(LS[+e.target.dataset.l])};


/* ---------- voice assistant: ask a weight by speaking ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const NW = {ek:1,one:1,two:2,teen:3,three:3,char:4,chaar:4,four:4,panch:5,paanch:5,five:5,chhe:6,chay:6,six:6,saat:7,seven:7,aath:8,eight:8,nau:9,nine:9,das:10,ten:10,gyarah:11,eleven:11,barah:12,baarah:12,twelve:12,terah:13,thirteen:13,chaudah:14,chodah:14,fourteen:14,pandrah:15,fifteen:15,solah:16,sixteen:16,satrah:17,seventeen:17,atharah:18,athara:18,eighteen:18,unnees:19,nineteen:19,bees:20,twenty:20,pachas:50,pachaas:50,saath:60,sattar:70,assi:80,nabbe:90,navve:90,sau:100,
  'ایک':1,'دو':2,'تین':3,'چار':4,'پانچ':5,'چھ':6,'سات':7,'آٹھ':8,'نو':9,'دس':10,'گیارہ':11,'بارہ':12,'تیرہ':13,'چودہ':14,'پندرہ':15,'سولہ':16,'سترہ':17,'اٹھارہ':18,'انیس':19,'بیس':20,'پچاس':50,'ساٹھ':60,'ستر':70,'اسی':80,'نوے':90,'سو':100};
const UW = [[/ہینو/g,'hino'],[/مزدا|مازدا/g,'mazda'],[/ٹریلر|ٹرالر/g,'trailer'],[/ایسوزو|اسوزو/g,'isuzu'],[/نسان|نِسان/g,'nissan'],[/کینٹر|کینٹار/g,'canter'],[/فرنٹ|اگلی|اگلا|آگے/g,' front '],[/ریئر|ریر|پچھلی|پچھلا|پیچھے/g,' rear '],[/ہیلپر/g,' helper '],
  [/بائی|بائے|ضرب|ایکس/g,' by '],[/لیف|پتی|پٹی|پتیاں|پٹیاں/g,' leaf '],[/کمانیاں|کمانی/g,' kamani '],[/انچ/g,' inch '],[/اسپیسر|سپیسر/g,' spacer '],[/(^|\s)(کا|کی|کے|کو|وزن|وزّن|کیا|ہے|ہیں|بتاؤ|بتائیں|بتا|دو|کتنا|کتنی|کتنے|بھائی|ذرا|اور)(?=\s|$)/g,' ']];
function vnorm(txt){
  let s = ' ' + String(txt).toLowerCase().replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)) + ' ';
  for (const [a, b] of UW) s = s.replace(a, b);
  s = s.replace(/[\p{L}]+/gu, w => NW[w] != null ? ' ' + NW[w] + ' ' : w);
  let qty = 0; const m = s.match(/(\d+)\s*(?:kamani\w*|kamaan\w*|pieces?|pcs|adad|nag|set|sets)\b/); if (m){qty = +m[1]; s = s.replace(m[0], ' ')}
  s = s.replace(/(\d+(?:\.\d+)?)\s*(?:into|in to|by|bye|bai|buy|x|cross|multiply|times|×|\*)\s*(\d+(?:\.\d+)?)/g, ' $1x$2 ');
  const loose = /\b(inch|inches|spacer|loose|khula|khuli|single patt?i)\b|"/.test(s);
  s = s.replace(/(\d+)\s*(?:leaf|leaves|lief|leef|leave|lea|patti|patte|pattay|pate|patta|l)\b/g, ' $1L ');
  s = s.replace(/(\d+)\s*(?:inch(?:es)?|")/g, '$1 ');
  s = s.replace(/\b(front|aage|agla|agli|samne|frontal)\b/g, ' F ').replace(/\b(rear|back|pichla|pichli|peeche|piche|real)\b/g, ' R ').replace(/\bhelper\b/g, ' H ');
  s = s.replace(/\b(weight|wait|wazan|wazn|vazan|kya|kia|hai|he|hain|batao|bataiye|bataen|batayein|bata|do|de|ka|ki|ke|ko|kitna|kitni|kitne|what|is|the|of|tell|me|please|plz|for|a|an|mein|main|bhai|yaar|sir|jee|ji|total|kamani|ok|okay|hello|loose|khula|khuli|single|and|aur)\b/g, ' ');
  return {q:s.replace(/\s+/g, ' ').trim(), qty, loose};
}
function vfind(text){
  const v = vnorm(text), q = qparse(v.q); if (!q) return {v, best:null, alts:[]};
  const pool = v.loose ? LS : P, n = q.tk.length;
  const sc = pool.map(p => {if (q.sec.length && !q.sec.every(x => p.S.includes(x))) return null; const m = q.tk.filter(k => p.TS.has(k)).length; if (m < Math.min(2, n) ) return null; return [p, m * 10 - extra(p, q) + Math.log10(1 + (p.made || p.pcs || 0))]}).filter(Boolean).sort((a, b) => b[1] - a[1]);
  return {v, best:sc[0] ? sc[0][0] : null, alts:sc.slice(1, 4).map(x => x[0])};
}
const sayName = n => String(n).replace(/^F\b/, 'Front').replace(/^R\b/, 'Rear').replace(/^H\b/, 'Helper').replace(/\((\d+(?:\.\d+)?)X(\d+(?:\.\d+)?)\)/g, '$1 by $2,').replace(/(\d+)L\b/g, '$1 leaf').replace(/(\d+)"/g, '$1 inch').replace(/[()·]/g, ' ').replace(/\s+/g, ' ');
function speak(p, qty){
  if (!window.speechSynthesis) return; speechSynthesis.cancel();
  const vs = speechSynthesis.getVoices(), pick = re => vs.find(v => re.test(v.lang));
  const w = fmt(p.weight, p.u ? 2 : 1), tot = qty ? fmt(p.weight * qty, 1) : '', unit = p.u ? 'patti' : 'kamani';
  let voice = pick(/^ur/i), txt;
  if (voice) txt = `${sayName(p.name)}۔ ایک ${p.u ? 'پٹی' : 'کمانی'} کا وزن ${w} کلو ہے۔` + (qty ? ` ${qty} ${p.u ? 'پٹیوں' : 'کمانیوں'} کا کل وزن ${tot} کلو۔` : '');
  else if ((voice = pick(/^hi/i))) txt = `${sayName(p.name)}. एक ${p.u ? 'पट्टी' : 'कमानी'} का वज़न ${w} किलो है.` + (qty ? ` ${qty} ${p.u ? 'पट्टियों' : 'कमानियों'} का कुल वज़न ${tot} किलो.` : '');
  else {voice = pick(/^en-(IN|PK)/i) || pick(/^en/i); txt = `${sayName(p.name)}. Ek ${unit} ka wazan ${w} kilo hai.` + (qty ? ` ${qty} ${unit} ka total ${tot} kilo.` : '')}
  const u = new SpeechSynthesisUtterance(txt); if (voice){u.voice = voice; u.lang = voice.lang} u.rate = .95; speechSynthesis.speak(u);
}
if (window.speechSynthesis) speechSynthesis.getVoices();
let rec = null, vLang = st.get('vlang', 'en-IN');
var vopen = function(){
  close(); cur = null;
  $('#sheet').innerHTML = `<div class="sh-h"><div><div class="g tx">AI</div><h2 class="tx">KK AI ✦ ${esc(t('vt'))}</h2></div><button class="ib" id="vcl" aria-label="Close">✕</button></div>
  <div class="vbox"><button class="vmic" id="vgo" aria-label="${esc(t('vt'))}"><span class="ring"></span><span class="ring r2"></span><svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button>
    <div class="vseg"><button data-vl="en-IN" class="${vLang === 'en-IN' ? 'on' : ''}">Roman / English</button><button data-vl="ur-PK" class="${vLang === 'ur-PK' ? 'on' : ''}">اردو</button></div>
    <p class="vtx tx" id="vtx">${esc(t('vh'))}</p><div id="vans"></div></div>
  <form class="vform" id="vform"><input id="vin" placeholder="${esc(t('vtype'))}" autocomplete="off"><button class="btn tx">${esc(t('vask'))}</button></form>`;
  $('#ov').classList.add('on'); $('#sheet').classList.add('vs');
  $('#vcl').onclick = () => {vstop(); close()};
  $('#vgo').onclick = () => SR ? (rec ? vstop() : vlisten()) : vrecord();
  $$('.vseg button').forEach(b => b.onclick = () => {vLang = b.dataset.vl; st.set('vlang', vLang); $$('.vseg button').forEach(x => x.classList.toggle('on', x === b))});
  $('#vform').onsubmit = e => {e.preventDefault(); const v = $('#vin').value.trim(); if (v) vanswer(v)};
  if (!P.length) load(); if (!LS.length) loadLoose();
  if (SR) vlisten();
}
function vstop(){if (mrec && mrec.state === 'recording'){try {mrec.stop()} catch (e){}} if (rec){try {rec.stop()} catch (e){} rec = null} const m = $('#vgo'); if (m) m.classList.remove('on')}
function vlisten(){
  if (!SR) return; vstop(); if (window.speechSynthesis) speechSynthesis.cancel();
  rec = new SR(); rec.lang = vLang; rec.interimResults = true; rec.maxAlternatives = 3;
  $('#vgo').classList.add('on'); $('#vtx').textContent = t('vl'); $('#vans').innerHTML = '';
  let final = '';
  rec.onresult = e => {let s = ''; for (const r of e.results){s += r[0].transcript; if (r.isFinal) final = s} $('#vtx').textContent = '“' + s + '”'};
  rec.onerror = e => {$('#vtx').textContent = e.error === 'not-allowed' ? t('vmic') : t('vh'); vstop()};
  rec.onend = () => {const got = final || ($('#vtx').textContent.startsWith('“') ? $('#vtx').textContent.slice(1, -1) : ''); rec = null; const m = $('#vgo'); if (m) m.classList.remove('on'); if (got) vanswer(got)};
  try {rec.start()} catch (e){vstop()}
}
function vanswerLocal(text){
  $('#vtx').textContent = '“' + text + '”';
  const {v, best, alts} = vfind(text);
  if (!best){$('#vans').innerHTML = `<div class="vno tx">${esc(t('vno'))}</div>`; return}
  const card = (p, big) => `<div class="vcard${big ? ' vtop' : ''}" data-vk="${esc(p.key)}"><div class="g">${esc(p.grp)}${p.sec && p.u ? ' · ' + esc(p.sec) : ''}</div><div class="nm">${esc(p.name)}</div>
    <div class="vw"><span class="tx">${esc(t(p.u || 'one'))}</span><b>${fmt(p.weight, p.u ? 2 : 1)}<small> kg</small></b></div>
    ${big && v.qty ? `<div class="vw tot"><span class="tx">${v.qty} ${esc(t(p.u ? 'onep' : 'one')).replace(/^1 /, '')} · ${esc(t('total'))}</span><b>${fmt(p.weight * v.qty, 1)}<small> kg</small></b></div>` : ''}</div>`;
  $('#vans').innerHTML = card(best, true) + (alts.length ? `<div class="valt tx">${esc(t('valt'))}</div>` + alts.map(p => card(p)).join('') : '');
  const vb = $('#vans .vcard.vtop .vw b'); if (vb) countUp(vb, best.weight);
  $$('#vans .vcard').forEach(c => c.onclick = () => {const p = P.find(x => x.key === c.dataset.vk) || LS.find(x => x.key === c.dataset.vk); if (p){$('#sheet').classList.remove('vs'); if (v.qty) st.set('qty', v.qty); openSheet(p)}});
  speak(best, v.qty);
}
$('#vfab').onclick = vopen; $('#qmic').onclick = vopen;
let AIH = [];
async function aiAsk(payload, shown){
  if (window.speechSynthesis) speechSynthesis.cancel();
  $('#vtx').textContent = shown ? '“' + shown + '”' : '…';
  $('#vans').innerHTML = `<div class="ai-think"><i></i><i></i><i></i><span class="tx">KK AI soch raha hai…</span></div>`;
  try {
    if (!sb.functions) throw new Error('offline');
    const {data, error} = await sb.functions.invoke('kk-ai', {body:{...payload, lang:L, history:AIH}});
    if (error || !data || data.error) throw new Error((data && data.error) || (error && error.message) || 'AI error');
    const q = data.transcript || shown || '';
    $('#vtx').textContent = '“' + q + '”';
    AIH.push({role:'user', text:q}, {role:'ai', text:data.answer}); AIH = AIH.slice(-6);
    const card = p => `<div class="vcard" data-vk="${esc(p.key)}"><div class="g">${esc(p.grp || '')}</div><div class="nm">${esc(p.name)}</div><div class="vw"><span class="tx">${esc(t(p.kind === 'l' ? 'onep' : 'one'))}</span><b>${fmt(p.weight, p.kind === 'l' ? 2 : 1)}<small> kg</small></b></div>${p.qty ? `<div class="vw tot"><span class="tx">${p.qty} × · ${esc(t('total'))}</span><b>${fmt(p.weight * p.qty, 1)}<small> kg</small></b></div>` : ''}</div>`;
    $('#vans').innerHTML = `<div class="ai-ans tx"><b>✦ KK AI</b>${esc(data.answer).replace(/\n/g, '<br>')}</div>` + (data.items || []).map(card).join('');
    $$('#vans .vcard').forEach(c => c.onclick = () => {const k = c.dataset.vk.replace(/^L:/, ''); const p = P.find(x => x.key === k) || LS.find(x => x.key === k); if (p){$('#sheet').classList.remove('vs'); const it = (data.items || []).find(x => x.key === c.dataset.vk); if (it && it.qty) st.set('qty', it.qty); openSheet(p)}});
    if (window.speechSynthesis && data.answer){const u = new SpeechSynthesisUtterance(data.answer.replace(/[✦•*]/g, '').slice(0, 300)); const vs = speechSynthesis.getVoices(); const v = vs.find(x => /ur|hi/i.test(x.lang)) || vs.find(x => /en-IN/i.test(x.lang)); if (v){u.voice = v; u.lang = v.lang} u.rate = 1; speechSynthesis.speak(u)}
  } catch (e){
    if (shown) vanswerLocal(shown); else $('#vans').innerHTML = `<div class="vno tx">AI se jawab nahi aya — dobara try karein (${esc(e.message)})</div>`;
  }
}
function vanswer(text){aiAsk({q:text}, text)}
// audio recording fallback (iPhone / no speech recognition): record -> 16kHz WAV -> Gemini
let mrec = null;
async function vrecord(){
  if (mrec){mrec.stop(); return}
  let stream; try {stream = await navigator.mediaDevices.getUserMedia({audio:true})} catch (e){$('#vtx').textContent = t('vmic'); return}
  const chunks = []; mrec = new MediaRecorder(stream); mrec.ondataavailable = e => e.data.size && chunks.push(e.data);
  $('#vgo').classList.add('on'); $('#vtx').textContent = t('vl') + ' (dobara dabayein = bhejein)';
  const stopT = setTimeout(() => mrec && mrec.state === 'recording' && mrec.stop(), 12000);
  mrec.onstop = async () => {
    clearTimeout(stopT); stream.getTracks().forEach(x => x.stop()); mrec = null; const m = $('#vgo'); if (m) m.classList.remove('on');
    try {
      const buf = await new Blob(chunks).arrayBuffer(), ac = new (window.AudioContext || window.webkitAudioContext)();
      const ab = await new Promise((ok, no) => ac.decodeAudioData(buf, ok, no));
      const sr = 16000, len = Math.floor(ab.duration * sr), off = new OfflineAudioContext(1, len, sr), src = off.createBufferSource(); src.buffer = ab; src.connect(off.destination); src.start();
      const out = (await off.startRendering()).getChannelData(0), dv = new DataView(new ArrayBuffer(44 + out.length * 2));
      const ws = (o, s) => [...s].forEach((c, i) => dv.setUint8(o + i, c.charCodeAt(0)));
      ws(0, 'RIFF'); dv.setUint32(4, 36 + out.length * 2, true); ws(8, 'WAVEfmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, sr, true); dv.setUint32(28, sr * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); ws(36, 'data'); dv.setUint32(40, out.length * 2, true);
      out.forEach((v, i) => dv.setInt16(44 + i * 2, Math.max(-1, Math.min(1, v)) * 32767, true));
      let b = '', u8 = new Uint8Array(dv.buffer); for (let i = 0; i < u8.length; i += 32768) b += String.fromCharCode.apply(null, u8.subarray(i, i + 32768));
      aiAsk({audio:btoa(b), mime:'audio/wav'});
    } catch (e){$('#vtx').textContent = t('vh')}
  };
  mrec.start();
}
window.KK_vrecord = vrecord;
$('#drAI').onclick = () => {if (typeof drawer === 'function') try {drawer(false)} catch (e){} vopen()};
async function chRename(id){
  if (!id) return; const p = pBy(id) || {}, cur0 = NN[id] || p.real || p.name || '';
  const n = prompt('Is contact ka naam apne hisaab se rakhein (khali chhorein = asli naam):', cur0); if (n === null) return;
  const v = n.trim().slice(0, 40);
  if (v && v !== p.real){const r = await sb.from('chat_nicknames').upsert({user_id:meId(), target:id, name:v}, {onConflict:'user_id,target'}); if (r.error){toast(r.error.message); return} NN[id] = v}
  else {await sb.from('chat_nicknames').delete().eq('user_id', meId()).eq('target', id); delete NN[id]}
  CP.forEach(x => {x.name = NN[x.id] || x.real}); chList(); chThread(chConv, chRO); toast('Naam save ho gaya');
}
// web push
const VAPID = 'BINUWZQxryGXZX-qQCQuY-0znM6gllw4XQPuR6ndAIOKUjbuziXKnDG1KzkISYRmHdvP3AYuXMWtWCGdRw0_xNQ';
async function pushOn(ask){
  try {
    if (window.KK_MOCK || !me || !('serviceWorker' in navigator) || !('PushManager' in window) || !window.Notification) return;
    if (Notification.permission === 'denied') return;
    if (Notification.permission !== 'granted'){if (!ask) return; if (await Notification.requestPermission() !== 'granted') return}
    const reg = await navigator.serviceWorker.ready; let s = await reg.pushManager.getSubscription();
    if (!s){const k = atob(VAPID.replace(/-/g, '+').replace(/_/g, '/')); s = await reg.pushManager.subscribe({userVisibleOnly:true, applicationServerKey:Uint8Array.from(k, c => c.charCodeAt(0))})}
    const j = s.toJSON(); await sb.from('push_subs').upsert({endpoint:j.endpoint, user_id:meId(), p256dh:j.keys.p256dh, auth:j.keys.auth, device:navigator.userAgent.slice(0, 120)}, {onConflict:'endpoint'});
    $$('.ntf-on').forEach(b => b.classList.add('hide'));
  } catch (e){}
}
document.addEventListener('click', e => {if (e.target.closest('[data-v="c"],#chatBtn,.ntf-on')) pushOn(true)}, true);
function chatGo(conv){if (!me) return setTimeout(() => chatGo(conv), 800); view('c'); setTimeout(() => chatLoad().then(() => chThread(conv, false)), 300)}
if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => {if (e.data && e.data.chat) chatGo(e.data.chat); if (e.data && e.data.view && me) view(e.data.view)});
{const q = new URLSearchParams(location.search).get('chat'); if (q){history.replaceState(null, '', location.pathname); chatGo(q)}}

/* ---------- v5g: KK Assistant (Kami) ---------- */
const KBOT = `<svg viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="kgH" cx="35%" cy="25%" r="80%"><stop offset="0" stop-color="#ff5a5f"/><stop offset=".55" stop-color="#d4161c"/><stop offset="1" stop-color="#7d0b10"/></radialGradient><linearGradient id="kgV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2128"/><stop offset="1" stop-color="#07080a"/></linearGradient></defs>
<circle class="halo" cx="50" cy="56" r="40" fill="none" stroke="#e0262c" stroke-width="3"/>
<g class="spr"><path d="M22 20 Q50 4 78 20" fill="none" stroke="#2a2e36" stroke-width="5" stroke-linecap="round"/><path d="M27 25 Q50 12 73 25" fill="none" stroke="#e0262c" stroke-width="4" stroke-linecap="round"/><circle cx="22" cy="20" r="4" fill="none" stroke="#2a2e36" stroke-width="3"/><circle cx="78" cy="20" r="4" fill="none" stroke="#2a2e36" stroke-width="3"/><path d="M50 13 V30" stroke="#2a2e36" stroke-width="4" stroke-linecap="round"/></g>
<rect x="14" y="28" width="72" height="62" rx="30" fill="url(#kgH)"/>
<path d="M22 44 Q50 30 78 44" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="3" stroke-linecap="round"/>
<rect x="22" y="42" width="56" height="34" rx="17" fill="url(#kgV)"/>
<g class="eyes"><rect class="eye" x="34" y="52" width="9" height="13" rx="4.5" fill="#7ff3ff"/><rect class="eye" x="57" y="52" width="9" height="13" rx="4.5" fill="#7ff3ff"/></g>
<rect class="mouth" x="45" y="69" width="10" height="2.4" rx="1.2" fill="#7ff3ff" opacity=".85"/>
<circle cx="18" cy="60" r="5" fill="#2a2e36"/><circle cx="82" cy="60" r="5" fill="#2a2e36"/></svg>`;
document.body.insertAdjacentHTML('beforeend', `<button class="kkbot hide" id="kkbot" aria-label="KK Assistant"><span class="tip" id="kktip">Salam! Weight poochein 🎙️</span>${KBOT}</button>
<div class="kp-bg" id="kpbg"></div>
<section class="kp" id="kp" aria-label="KK Assistant"><div class="kp-h"><span class="kav kkbot-mini">${KBOT}</span><div><b>KK Assistant</b><small><i></i>Gemini AI · Korangi Kamani ka data</small></div><button class="kp-x" id="kpx" aria-label="Close">✕</button></div>
<div class="kp-m" id="kpm"></div><div class="kstat" id="kst"></div>
<div class="ksug" id="ksug"></div>
<form class="kp-f" id="kpf"><button type="button" class="kmic" id="kmic" aria-label="Bolein"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button><div class="kwave" id="kwave">${'<i></i>'.repeat(22)}</div><input id="kin" placeholder="Likh kar poochein…" autocomplete="off" enterkeyhint="send"><button class="ksend" aria-label="Send"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form></section>`);
const kb = $('#kkbot'), kp = $('#kp'), kpm = $('#kpm');
const kState = s => {[kb, ...$$('.kkbot-mini')].forEach(x => {x.classList.remove('listen', 'think', 'talk'); if (s) x.classList.add(s)})};
const kSUG = ['mazda ki front kamani 10 patte 70 8 ka wazan', 'hino FL pichli 90 by 18 ka weight', 'NPR 71 rear ke 4 piece ka total', 'trailer 18 leaf kitne ki hai'];
$('#ksug').innerHTML = kSUG.map(s => `<button type="button">${esc(s)}</button>`).join('');
$('#ksug').onclick = e => {const b = e.target.closest('button'); if (b) kAsk({q:b.textContent}, b.textContent)};
const kAdd = (h, cls) => {kpm.insertAdjacentHTML('beforeend', h); kpm.scrollTo({top:kpm.scrollHeight, behavior:'smooth'})};
function kOpen(listen){
  document.body.classList.add('kp-on'); kp.classList.add('on'); $('#kpbg').classList.add('on'); $('#kkbot').classList.remove('say');
  if (!kpm.children.length) kAdd(`<div class="kb a"><b class="kn">KK ASSISTANT</b>Salam ${esc(((me && (me.full_name || me.username)) || '').split(' ')[0])}! 👋 Main KK ka assistant hoon. Mic dabayein aur bolein — jaise <i>“mazda front 10 patte 70 by 8 ka wazan”</i> — ya neeche likh dein.</div>`);
  if (!P.length) load(); if (!LS.length) loadLoose();
  if (listen){getMic().catch(() => {}); setTimeout(kRec, 250)}   // v49: mic ki request isi tap mein (iPhone)
}
function kClose(){kStop(true); kStopAll(); kState(''); document.body.classList.remove('kp-on'); kp.classList.remove('on'); $('#kpbg').classList.remove('on')}
$('#kpx').onclick = kClose; $('#kpbg').onclick = kClose;
// draggable: drag anywhere with a finger / mouse, tap to open; snaps to nearest side and remembers the spot
(() => {
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const place = (x, y, side) => {
    const w = kb.offsetWidth || 62, h = kb.offsetHeight || 62;
    x = clamp(x, 8, innerWidth - w - 8); y = clamp(y, 64, innerHeight - h - 8);
    kb.style.left = x + 'px'; kb.style.top = y + 'px'; kb.style.right = 'auto'; kb.style.bottom = 'auto';
    kb.classList.toggle('left', side === 'l' || (side == null && x + w / 2 < innerWidth / 2));
  };
  const saved = st.get('kbpos', null);
  const restore = () => {const s = st.get('kbpos', null); if (s) place(s.l ? 8 : innerWidth - (kb.offsetWidth || 62) - 8, s.y * innerHeight, s.l ? 'l' : 'r')};
  if (saved) requestAnimationFrame(restore);
  addEventListener('resize', restore);
  let sx, sy, ox, oy, drag = false, down = false;
  kb.addEventListener('pointerdown', e => {down = true; drag = false; sx = e.clientX; sy = e.clientY; const r = kb.getBoundingClientRect(); ox = sx - r.left; oy = sy - r.top; kb.setPointerCapture(e.pointerId)});
  kb.addEventListener('pointermove', e => {
    if (!down) return;
    if (!drag && Math.hypot(e.clientX - sx, e.clientY - sy) > 8){drag = true; kb.classList.add('drag'); kb.classList.remove('say')}
    if (drag){e.preventDefault(); place(e.clientX - ox, e.clientY - oy)}
  });
  const end = e => {
    if (!down) return; down = false; kb.classList.remove('drag');
    if (!drag){kOpen(false); return}
    const r = kb.getBoundingClientRect(), l = r.left + r.width / 2 < innerWidth / 2;
    kb.classList.add('snap'); place(l ? 8 : innerWidth - r.width - 8, r.top, l ? 'l' : 'r'); setTimeout(() => kb.classList.remove('snap'), 350);
    st.set('kbpos', {l, y:r.top / innerHeight}); if (navigator.vibrate) navigator.vibrate(8);
  };
  kb.addEventListener('pointerup', end); kb.addEventListener('pointercancel', () => {down = false; kb.classList.remove('drag')});
})();
$('#kpf').onsubmit = e => {e.preventDefault(); const v = $('#kin').value.trim(); if (!v) return; $('#kin').value = ''; kAsk({q:v}, v)};
addEventListener('keydown', e => {if (e.key === 'Escape' && kp.classList.contains('on')) kClose()});
let kBusy = false;
async function kAsk(payload, shown){
  if (kBusy) return; kBusy = true; kStopAll();
  if (shown) kAdd(`<div class="kb u">${esc(shown)}</div>`);
  const ph = document.createElement('div'); ph.className = 'kb a'; ph.innerHTML = '<div class="kdots"><i></i><i></i><i></i></div>'; kpm.appendChild(ph); kpm.scrollTo({top:kpm.scrollHeight, behavior:'smooth'});
  kState('think'); $('#kst').textContent = shown ? 'Data dekh raha hoon…' : 'Awaz samajh raha hoon…';
  try {
    if (!sb.functions) throw new Error('offline');
    const {data, error} = await sb.functions.invoke('kk-ai', {body:{...payload, lang:L, history:AIH}});
    if (error || !data || data.error) throw new Error((data && data.error) || (error && error.message) || 'AI error');
    if (!shown && data.transcript) ph.insertAdjacentHTML('beforebegin', `<div class="kb u">🎙️ ${esc(data.transcript)}</div>`);
    AIH.push({role:'user', text:data.transcript || shown || ''}, {role:'ai', text:data.answer}); AIH = AIH.slice(-6);
    trk('ai', data.transcript || shown || '', (data.items || []).slice(0, 3).map(p => p.name + ' = ' + fmt(p.weight, 1) + ' kg').join(' · ') || String(data.answer || '').slice(0, 140));
    ph.innerHTML = `<b class="kn">KK ASSISTANT <button type="button" class="ksay" aria-label="Suno">🔊</button></b>${esc(data.answer).replace(/\n/g, '<br>')}`; ph.querySelector('.ksay').onclick = e => {e.stopPropagation(); const m = kMute; kMute = false; kSpeak(data.speak || data.answer); kMute = m};
    (data.items || []).forEach(p => kAdd(`<div class="kcard" data-vk="${esc(p.key)}" data-q="${p.qty || 0}"><div class="kc1"><small>${esc(p.grp || '')}</small><div>${esc(p.name)}</div></div><div class="kc2"><b>${fmt(p.weight, p.kind === 'l' ? 2 : 1)}</b> kg${p.qty ? `<small>${p.qty} × = ${fmt(p.weight * p.qty, 1)} kg</small>` : ''}</div></div>`));
    kpm.scrollTo({top:kpm.scrollHeight, behavior:'smooth'}); $('#kst').textContent = '';
    kSpeak(data.speak || data.answer);
  } catch (e){
    ph.innerHTML = `<b class="kn">KK ASSISTANT</b>Maaf kijiye, abhi jawab nahi aa saka — dobara try karein. <small style="opacity:.6">(${esc(e.message)})</small>`; kState(''); $('#kst').textContent = '';
  }
  kBusy = false;
}
kpm.onclick = e => {const c = e.target.closest('.kcard'); if (!c) return; const k = c.dataset.vk.replace(/^L:/, ''), p = P.find(x => x.key === k) || LS.find(x => x.key === k); if (p){if (+c.dataset.q) st.set('qty', +c.dataset.q); kClose(); openSheet(p)}};
/* AI ka jawab awaaz mein — voices load ka intezar, chhote tukron mein bolna (Android lambi line kaat deta hai), tap se unlock */
let kVoices = [], kMute = st.get('kmute', false);
const kLoadV = () => new Promise(ok => {if (!window.speechSynthesis) return ok([]); let v = speechSynthesis.getVoices(); if (v.length) return ok(kVoices = v); const t = setTimeout(() => ok(kVoices = speechSynthesis.getVoices()), 1200); speechSynthesis.addEventListener('voiceschanged', () => {clearTimeout(t); ok(kVoices = speechSynthesis.getVoices())}, {once:true})});
kLoadV();
function kUnlock(){try {if (!window.speechSynthesis || kUnlock.done) return; const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); kUnlock.done = true} catch (e){}}
['pointerdown', 'keydown'].forEach(ev => addEventListener(ev, kUnlock, {once:true, capture:true}));
/* Asli insaan jaisi awaaz (Gemini TTS) — STREAM: pehla tukda aate hi bolna shuru (Web Audio, tap se unlock) */
let kAC = null, kSrcs = [], kPlayId = 0, kTTSoff = 0; const kTTSc = new Map();
const kSess = t => {try {if (navigator.audioSession && navigator.audioSession.type !== t) navigator.audioSession.type = t} catch (e){}};
/* mic stream ek dafa lo, baar baar nahi (iPhone har getUserMedia par dobara poochta hai) */
let kMic = null, kMicT = null;
/* v49 iPhone fix: getUserMedia hamesha tap ke andar foran chalao (setTimeout ke baad iPhone app mein ijazat ka popup nahi aata),
   ek hi waqt mein do request na jayein (do popup), aur "muted" (call / Siri ke baad) mic dobara lo warna khamoshi record hoti hai */
let kMicP = null;
function getMic(){
  clearTimeout(kMicT);
  if (kMic && kMic.getAudioTracks().some(t => t.readyState === 'live' && t.enabled && !t.muted)) return Promise.resolve(kMic);
  if (kMicP) return kMicP;
  if (kMic){try {kMic.getTracks().forEach(t => t.stop())} catch (e){} kMic = null}
  const md = navigator.mediaDevices;
  if (!md || !md.getUserMedia){const e = new Error('Is browser mein mic nahi chalta'); e.name = 'NoMediaDevices'; return Promise.reject(e)}
  kSess('play-and-record');
  kMicP = md.getUserMedia({audio:{echoCancellation:true, noiseSuppression:true, autoGainControl:true}})
    .then(s => {kMic = s; try {st.set('micok', Date.now()); st.set('micdeny', 0)} catch (e){} s.getAudioTracks().forEach(t => t.addEventListener('ended', () => {if (kMic === s) kMic = null}));  return s})
    .catch(e => {if (e && /NotAllowed|Security/.test(e.name)) try {st.set('micdeny', Date.now())} catch (x){} kSess('auto'); throw e})
    .finally(() => {kMicP = null});
  return kMicP;
}
/* mic error ka saaf matlab (sirf "ijazat" nahi — busy / nahi mila / in-app browser bhi) */
function micErrMsg(e){
  const n = (e && e.name) || '';
  if (n === 'NoMediaDevices') return isIOS ? 'Is browser mein mic nahi chalta — app ko Safari mein kholein (ya Home Screen wali app se).' : 'Is browser mein mic nahi chalta — Chrome mein kholein.';
  if (/NotFound|Overconstrained/.test(n)) return 'Is device mein mic nahi mila.';
  if (/NotReadable|Abort|TrackStart/.test(n)) return 'Mic kisi aur app (call / WhatsApp / camera) mein busy hai — wo band karke dobara dabayein.';
  return 'Mic ki ijazat nahi mili — "Allow" karein (tareeqa neeche hai).';
}
function relMic(ms){clearTimeout(kMicT); kMicT = setTimeout(() => {if (kR || (typeof VN !== 'undefined' && VN)) return; try {kMic && kMic.getTracks().forEach(t => t.stop())} catch (e){} kMic = null; kSess('auto')}, ms == null ? 120000 : ms)}
document.addEventListener('visibilitychange', () => {if (document.hidden) relMic(0)});
function kACtx(){try {if (!kAC){const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; kAC = new C()} if (kAC.state !== 'running') kAC.resume().catch(() => {}); return kAC} catch (e){return null}}
['pointerdown', 'touchend', 'keydown'].forEach(ev => addEventListener(ev, () => {const c = kACtx(); if (c && !kACtx.unl){try {const s = c.createBufferSource(); s.buffer = c.createBuffer(1, 1, 22050); s.connect(c.destination); s.start(0); kACtx.unl = true} catch (e){}}}, {capture:true, passive:true}));
function kStopAll(){kPlayId++; kSrcs.forEach(s => {try {s.onended = null; s.stop()} catch (e){}}); kSrcs = []; if (window.speechSynthesis) speechSynthesis.cancel()}
function kPcm(c, b64, rate){const bin = atob(b64), n = bin.length >> 1, ab = c.createBuffer(1, Math.max(1, n), rate || 24000), ch = ab.getChannelData(0); for (let i = 0; i < n; i++){let v = bin.charCodeAt(2 * i) | (bin.charCodeAt(2 * i + 1) << 8); if (v >= 32768) v -= 65536; ch[i] = v / 32768} return ab}
function kSched(c, ab, t){const s = c.createBufferSource(); s.buffer = ab; s.connect(c.destination); const at = Math.max(t, c.currentTime + .03); s.start(at); kSrcs.push(s); return at + ab.duration}
function kEnd(id){const l = kSrcs[kSrcs.length - 1]; if (l) l.onended = () => {if (id === kPlayId) kState('')}}
async function kSpeak(txt){
  kState(''); if (!txt || kMute) return; if (!kSpeak.retry) kStopAll(); const id = ++kPlayId;
  const clean = txt.replace(/<[^>]+>/g, ' ').replace(/[✦•*#_`>]/g, '').replace(/\(([0-9]+)\s*[xX×]\s*([0-9]+)\)/g, '$1 by $2').replace(/([0-9]+)\s*[xX×]\s*([0-9]+)/g, '$1 by $2').replace(/\s+/g, ' ').trim().slice(0, 420);
  const c = kACtx(), ks = $('#kst'), WAIT = 'Awaaz aa rahi hai…';
  const co = Date.now() <= kTTSoff;
  if (c && !window.KK_MOCK_NOAUDIO){
    try {
      const hit = kTTSc.get(clean);
      if (hit){let t = c.currentTime + .05; kState('talk'); hit.forEach(b => t = kSched(c, b, t)); kEnd(id); return}
      if (!co){kState('think'); if (ks && !ks.textContent) ks.textContent = WAIT}
      let tok = CFG.SUPABASE_ANON_KEY; try {const g = await sb.auth.getSession(); if (g.data && g.data.session) tok = g.data.session.access_token} catch (e){}
      const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), co ? 4000 : 20000);
      const r = await fetch(CFG.SUPABASE_URL + '/functions/v1/kk-tts', {method:'POST', headers:{'Content-Type':'application/json', apikey:CFG.SUPABASE_ANON_KEY, Authorization:'Bearer ' + tok}, body:JSON.stringify({text:clean, lang:L, stream:true, cacheOnly:co}), signal:ctl.signal});
      if (!r.ok || !r.body) throw new Error('tts ' + r.status);
      const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '', t = 0, bufs = [], err = '';
      for (;;){
        const {value, done} = await rd.read(); if (done) break;
        if (id !== kPlayId){try {ctl.abort()} catch (e){} return}
        buf += dec.decode(value, {stream:true}); let i;
        while ((i = buf.indexOf('\n')) >= 0){
          const line = buf.slice(0, i); buf = buf.slice(i + 1); if (!line.trim()) continue;
          let o; try {o = JSON.parse(line)} catch (e){continue}
          if (o.pcm){const ab = kPcm(c, o.pcm, o.rate); bufs.push(ab); if (bufs.length === 1){if (!kR) kSess(kMic ? 'play-and-record' : 'playback'); if (c.state !== 'running') await c.resume().catch(() => {}); t = c.currentTime + .06; kState('talk'); if (ks && ks.textContent === WAIT) ks.textContent = ''} t = kSched(c, ab, t)}
          else if (o.error) err = o.error;
        }
      }
      clearTimeout(to);
      if (!bufs.length) throw new Error(err || 'no audio');
      kTTSc.set(clean, bufs); if (kTTSc.size > 15) kTTSc.delete(kTTSc.keys().next().value);
      kEnd(id); if (c.state !== 'running') toast('🔊 dabayein — awaaz sunne ke liye');
      return;
    } catch (e){
      if (ks && ks.textContent === WAIT) ks.textContent = '';
      if (id !== kPlayId) return;
      if (co){/* cache me nahi — phone awaaz */}
      else if (/quota|exceeded|429|limit/i.test(String(e.message))){kTTSoff = Date.now() + 20 * 60 * 1000}
      else if (!kSpeak.retry){kSpeak.retry = 1; setTimeout(() => {kSpeak(txt).finally(() => {kSpeak.retry = 0})}, 400); return}
    }
  }
  kSpeakPhone(clean);   // Gemini na mile (limit) to phone ki mardana awaaz
}
function kSpeakPhone(clean){
  kState(''); if (!window.speechSynthesis) return; speechSynthesis.cancel();
  const vs = kVoices.length ? kVoices : speechSynthesis.getVoices(), urdu = /[\u0600-\u06FF]/.test(clean);
  const MALE = /male|rishi|aaron|daniel|arthur|fred|gordon|ravi|hemant|madhur|salman|asad|uzair|google.*(हिन्दी|hindi)/i, FEM = /female|samantha|veena|lekha|kanya|karen|moira|tessa|zira|heera|neerja|swara|uzma|gul/i;
  const pick = re => {const c = vs.filter(x => re.test(x.lang)); return c.find(x => MALE.test(x.name) && !FEM.test(x.name)) || c.find(x => !FEM.test(x.name)) || c[0]};
  const v = urdu ? (pick(/^ur/i) || pick(/^hi/i)) : (L === 'en' ? (pick(/en-(IN|PK)/i) || pick(/^en/i)) : (pick(/^hi-IN/i) || pick(/^ur/i) || pick(/^en/i)));
  const parts = (clean.replace(/\bkg\b/gi, 'kilo').match(/[^.!?۔\n]+[.!?۔]*/g) || [clean]).reduce((a, s) => {s = s.trim(); if (!s) return a; if (a.length && (a[a.length - 1] + ' ' + s).length < 160) a[a.length - 1] += ' ' + s; else a.push(s); return a}, []);
  parts.forEach((s, i) => {const u = new SpeechSynthesisUtterance(s); if (v){u.voice = v; u.lang = v.lang} else u.lang = urdu ? 'ur-PK' : (L === 'en' ? 'en-US' : 'hi-IN'); u.rate = .98; u.pitch = .85; if (i === 0) u.onstart = () => kState('talk'); if (i === parts.length - 1) u.onend = () => kState(''); u.onerror = () => kState(''); speechSynthesis.speak(u)});
  clearInterval(kSpeakPhone.t); kSpeakPhone.t = setInterval(() => {if (!speechSynthesis.speaking){clearInterval(kSpeakPhone.t); return} if (speechSynthesis.paused) speechSynthesis.resume()}, 4000);
}
// recorder with auto-stop on silence -> 16 kHz WAV -> Gemini (understands Urdu/Roman/English mix)
let kR = null;
function kStop(cancel){if (!kR) return; kR.cancel = !!cancel; try {kR.rec.state === 'recording' && kR.rec.stop()} catch (e){}}
async function kRec(){
  if (kR){kStop(false); return} if (kBusy) return;
  kStopAll();
  kSess('play-and-record'); let stream; try {stream = await getMic()}
  catch (e){$('#kst').textContent = micErrMsg(e) + ' Ya likh kar poochein.'; if (!/NotFound|NotReadable|Abort/.test((e && e.name) || '')) micPrompt(true); return}
  if (!window.MediaRecorder){$('#kst').textContent = 'Is browser mein recording nahi chalti — likh kar poochein.'; relMic(0); return}
  /* iPhone: tap ke baad naya AudioContext "suspended" rehta tha -> level 0 -> "kuch sunai nahi diya" aur awaaz AI tak jati hi nahi thi.
     Ab pehle se unlock shuda context use hota hai; phir bhi level na mile to khud-band ke bajaye "dabakar bhejo" mode. */
  let ac = kACtx(), own = false; if (!ac){ac = new (window.AudioContext || window.webkitAudioContext)(); own = true}
  try {if (ac.state !== 'running') ac.resume().catch(() => {})} catch (e){}
  const an = ac.createAnalyser(); an.fftSize = 1024; const msrc = ac.createMediaStreamSource(stream); msrc.connect(an);
  const buf = new Float32Array(an.fftSize), bars = $$('#kwave i'), chunks = [];
  let mt = (isIOS || /^((?!chrome|android).)*safari/i.test(navigator.userAgent) ? ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', ''] : ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', '']).find(x => !x || (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(x)));
  let rec; try {rec = new MediaRecorder(stream, mt ? {mimeType:mt} : undefined)} catch (e){rec = new MediaRecorder(stream)} kR = {rec, cancel:false};
  rec.ondataavailable = e => e.data.size && chunks.push(e.data);
  kp.classList.add('rec'); $('#kmic').classList.add('on'); kState('listen'); $('#kst').textContent = 'Sun raha hoon… bolein (khamosh hote hi bhej doon ga)';
  const t0 = Date.now(); let spoke = false, lastV = Date.now(), noise = 0.01, raf, peak = 0, manual = false;
  const tick = () => {
    if (!kR) return;
    an.getFloatTimeDomainData(buf); let s = 0; for (const x of buf){s += x * x; if (x > peak || -x > peak) peak = Math.abs(x)} const rms = Math.sqrt(s / buf.length);
    if (!manual && peak === 0 && Date.now() - t0 > 1500){manual = true; spoke = true; $('#kst').textContent = '🎙️ Recording chal rahi hai — bolein, phir mic dobara dabayein (bhej doon ga)'}
    if (Date.now() - t0 < 400) noise = Math.max(noise, rms);
    const lv = Math.min(1, rms * 9); $('#kmic').style.setProperty('--lv', lv);
    bars.forEach((b, i) => b.style.setProperty('--h', Math.min(1, lv * (0.45 + Math.abs(Math.sin(Date.now() / 140 + i * 1.3)) * .9))));
    if (rms > Math.max(0.025, noise * 2.2)){spoke = true; lastV = Date.now()}
    const el = Date.now() - t0;
    if (manual ? el > 15000 : ((spoke && Date.now() - lastV > 1400 && el > 1200) || el > 15000 || (!spoke && el > 7000))){if (!spoke) kR.cancel = true; kStop(kR.cancel); return}
    raf = requestAnimationFrame(tick);
  };
  rec.onstop = async () => {
    cancelAnimationFrame(raf); relMic(); const cancel = kR && kR.cancel; kR = null;
    kp.classList.remove('rec'); $('#kmic').classList.remove('on'); kState(''); $('#kst').textContent = '';
    try {msrc.disconnect()} catch (e){} if (own) try {await ac.close()} catch (e){}
    if (cancel || !chunks.length){if (!spoke) $('#kst').textContent = 'Kuch sunai nahi diya — mic dabakar dobara bolein.'; return}
    try {
      const raw = await new Blob(chunks).arrayBuffer(), dc = new (window.AudioContext || window.webkitAudioContext)();
      const ab = await new Promise((ok, no) => dc.decodeAudioData(raw, ok, no)); try {dc.close()} catch (e){}
      const sr = 16000, len = Math.max(1, Math.floor(ab.duration * sr)), off = new OfflineAudioContext(1, len, sr), src = off.createBufferSource(); src.buffer = ab; src.connect(off.destination); src.start();
      const out = (await off.startRendering()).getChannelData(0); let pk = 0; for (const v of out) pk = Math.max(pk, Math.abs(v)); const g = pk > 0.01 ? Math.min(4, 0.9 / pk) : 1;
      const dv = new DataView(new ArrayBuffer(44 + out.length * 2)), ws = (o, s) => [...s].forEach((c, i) => dv.setUint8(o + i, c.charCodeAt(0)));
      ws(0, 'RIFF'); dv.setUint32(4, 36 + out.length * 2, true); ws(8, 'WAVEfmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, sr, true); dv.setUint32(28, sr * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); ws(36, 'data'); dv.setUint32(40, out.length * 2, true);
      out.forEach((v, i) => dv.setInt16(44 + i * 2, Math.max(-1, Math.min(1, v * g)) * 32767, true));
      let b = ''; const u8 = new Uint8Array(dv.buffer); for (let i = 0; i < u8.length; i += 32768) b += String.fromCharCode.apply(null, u8.subarray(i, i + 32768));
      kAsk({audio:btoa(b), mime:'audio/wav'});
    } catch (e){$('#kst').textContent = 'Awaz process nahi hui — dobara try karein.'}
  };
  rec.start(250); tick();
}
$('#kmic').onclick = () => {kUnlock.done = false; kUnlock(); kRec()};
// every old entry point now opens Kami
vopen = function(){kOpen(true)};
$('#qmic').onclick = () => kOpen(true); $('#vfab').onclick = () => kOpen(true);
$('#drAI').onclick = () => {try {drawer(false)} catch (e){} kOpen(false)};
if ($('#drTour')) $('#drTour').onclick = () => {drawer(false); view('h'); setTimeout(() => tourStart(true), 400)};
setInterval(() => {if (me && !kp.classList.contains('on')) kb.classList.remove('hide')}, 1000);
setTimeout(function hi(){if (!me) return setTimeout(hi, 2000); if (sessionStorage.getItem('kkhi')) return; try {sessionStorage.setItem('kkhi', 1)} catch (e){} kb.classList.add('say'); setTimeout(() => kb.classList.remove('say'), 4500)}, 3500);

// phone: block pinch / double-tap zoom so the page never zooms while scrolling
['gesturestart', 'gesturechange', 'gestureend'].forEach(ev => document.addEventListener(ev, e => e.preventDefault(), {passive:false}));
document.addEventListener('touchmove', e => {if (e.touches.length > 1) e.preventDefault()}, {passive:false});
let lastTap = 0; document.addEventListener('touchend', e => {const n = Date.now(); if (n - lastTap < 300 && !e.target.closest('input,textarea,button,a,.pc,.chip')) e.preventDefault(); lastTap = n}, {passive:false});

/* ---------- v5i: chat groups ---------- */
{const top = $('#chItems').previousElementSibling; if (top) top.insertAdjacentHTML('beforeend', `<button class="btn sm ch-newg" id="chNewG" type="button">＋ Group</button>`)}
$('#chNewG').onclick = () => grpForm(null);
function grpForm(G){
  const mine = !G || G.created_by === meId() || me.role === 'admin', inG = new Set(G ? G.members : []);
  close(); cur = null;
  $('#sheet').innerHTML = `<div class="sh-h"><div><div class="g tx">Chat</div><h2 class="tx">${G ? 'Group settings' : 'Naya group banayein'}</h2></div><button class="ib" id="gfx" aria-label="Close">✕</button></div>
  <div class="gform">${mine ? `<label class="tx">Group ka naam</label><input id="gfName" maxlength="60" value="${esc(G ? G.name : '')}" placeholder="Jaise: Shop wale, Factory team">
  <label class="tx" style="margin-top:14px;display:block">Members chunein</label><div class="gpick">${CP.map(p => `<label class="gp"><input type="checkbox" value="${esc(p.id)}"${inG.has(p.id) ? ' checked' : ''}>${avatar(p.name, 0, isOn(p.last_seen))}<span>${esc(p.name)}</span><small>${p.role === 'admin' ? 'Admin' : 'Staff'}</small></label>`).join('')}</div>
  <button class="btn full" id="gfSave" style="margin-top:14px">${G ? 'Save karein' : 'Group banayein'}</button>` : `<p class="tx">Members: ${esc((G.members || []).map(pName).join(', '))}</p>`}
  ${G ? `<button class="btn full ghost" id="gfLeave" style="margin-top:10px">Group chhorein</button>` : ''}<p class="gmsg tx" id="gfMsg"></p></div>`;
  $('#ov').classList.add('on');
  $('#gfx').onclick = close;
  if ($('#gfSave')) $('#gfSave').onclick = async () => {
    const name = $('#gfName').value.trim(), sel = $$('.gpick input:checked').map(x => x.value);
    if (!name){$('#gfMsg').textContent = 'Naam likhein'; return} if (!G && !sel.length){$('#gfMsg').textContent = 'Kam se kam 1 member chunein'; return}
    $('#gfMsg').textContent = 'Save ho raha hai…';
    let r, conv;
    if (!G){r = await sb.rpc('chat_group_create', {gname:name, members:sel}); conv = r.data && 'g:' + r.data}
    else {const add = sel.filter(x => !inG.has(x)), rem = [...inG].filter(x => x !== meId() && !sel.includes(x)); r = await sb.rpc('chat_group_edit', {gid:G.id, gname:name, add_members:add, remove_members:rem}); conv = 'g:' + G.id}
    if (r.error){$('#gfMsg').textContent = r.error.message; return}
    close(); toast(G ? 'Group update ho gaya' : 'Group ban gaya'); await chatLoad(); chList(); if (conv) chThread(conv, false);
  };
  if ($('#gfLeave')) $('#gfLeave').onclick = async () => {if (!confirm('Ye group chhor dein?')) return; const r = await sb.rpc('chat_group_leave', {gid:G.id}); if (r.error){toast(r.error.message); return} close(); chConv = null; await chatLoad(); chEmpty(); chList()};
}

/* ---------- v5i: wide PC side rails (chats + KK reels) ---------- */
document.body.insertAdjacentHTML('beforeend', `<aside class="rail rl hide" id="railL"><div class="rcard"><div class="rh"><b>💬 Chats</b><button class="rbtn" id="rNewG">＋ Group</button></div><div class="rchats" id="rChats"></div><button class="rall" id="rAll">Sab chats kholein →</button></div>
<div class="rcard rask"><div class="rh"><b>✦ KK Assistant</b></div><p>Kuch bhi poochein — weight, total, size…</p><form id="rAskF"><input id="rAsk" placeholder="mazda front 70x8 10 patte…" autocomplete="off"><button aria-label="Ask">→</button></form></div></aside>
<aside class="rail rr2 hide" id="railR"><div class="rcard rreel"><div class="rh"><b>▶ KK Reels</b><span><button class="rbtn" id="rPrev" aria-label="Previous">‹</button><button class="rbtn" id="rNext" aria-label="Next">›</button></span></div><div class="rvid" id="rVid"></div><div class="rvt" id="rVt"></div></div>
<div class="rcard rloop"><div class="rstage" id="rStage">${Array.from({length:14}, (_, i) => `<img src="prod/k${i + 1}.webp" alt="Korangi Kamani leaf spring" loading="lazy" decoding="async">`).join('')}<i class="rglow"></i></div><div class="rdots" id="rDots">${'<b></b>'.repeat(14)}</div><div class="rfact" id="rFact"></div></div></aside>`);
const RFACTS = ['SUP 9 spring steel — OEM standard', 'Cut → Bhatti → Camber → Oil quench → Heat treatment', 'Har kamani ka hardness test', 'Truck · Trailer · Bus — sab ki kamani', 'Pakistan bhar mein dealer network', 'Subah 8 se raat 8 · Sunday chhutti'];
let rfI = 0, rvI = 0, rvT = null;
let rpI = 0;
function rProd(){
  const ims = $$('#rStage img'), dots = $$('#rDots b'); if (!ims.length) return;
  ims.forEach((im, i) => {im.classList.toggle('on', i === rpI); im.classList.toggle('out', i === (rpI - 1 + ims.length) % ims.length)});
  dots.forEach((b, i) => b.classList.toggle('on', i === rpI));
  rpI = (rpI + 1) % ims.length;
}
function rFact(){const el = $('#rFact'); if (!el) return; el.classList.remove('in'); setTimeout(() => {el.textContent = RFACTS[rfI++ % RFACTS.length]; el.classList.add('in')}, 250)}
function rReel(i){
  const L = tvList(), box = $('#rVid'); if (!box) return;
  if (!L.length){box.innerHTML = `<div class="rnov">KK TV mein abhi videos nahi — Admin → KK TV se Facebook reels add karein.</div>`; $('#rVt').textContent = ''; return}
  rvI = (i + L.length) % L.length; const v = L[rvI];
  box.innerHTML = `<iframe title="${esc(v.title || 'Reel')}" src="${esc(fbEmbed(v.url))}" allow="autoplay; encrypted-media; picture-in-picture" scrolling="no" loading="lazy"></iframe>`;
  $('#rVt').textContent = v.title || 'Reel ' + (rvI + 1);
  clearTimeout(rvT); rvT = setTimeout(() => rReel(rvI + 1), Math.max(15, +((settings.fbvideos || {}).seconds) || 45) * 1000);
}
function rChats(){
  const box = $('#rChats'); if (!box || !window.KK_chRows) return;
  const rows = KK_chRows().sort((x, y) => (new Date(y.last.last_at || 0) - new Date(x.last.last_at || 0))).slice(0, 7);
  box.innerHTML = rows.map(x => `<button class="rci" data-cv="${esc(x.conv)}">${avatar(x.name, x.grp, x.p && isOn(x.p.last_seen))}<span><b>${esc(x.name)}</b><small>${esc((x.last.last_body || (x.grp ? 'Group' : 'Message bhejein')).slice(0, 40))}</small></span>${x.last.unread ? `<i>${x.last.unread}</i>` : ''}</button>`).join('');
}
const wide = () => matchMedia('(min-width: 1280px)').matches;
let railOn = false;
function rails(){
  const on = !!(me && wide() && !$('#app').classList.contains('hide'));
  $('#railL').classList.toggle('hide', !on); $('#railR').classList.toggle('hide', !on);
  if (on && !railOn){rReel(rvI); rFact(); rChats(); rProd()} if (!on){clearTimeout(rvT); if ($('#rVid')) $('#rVid').innerHTML = ''}
  railOn = on;
}
addEventListener('resize', rails); setInterval(() => {rails(); if (railOn) rChats()}, 3000); setInterval(() => {if (railOn){rFact(); rProd()}}, 3800);
$('#rChats').onclick = e => {const b = e.target.closest('.rci'); if (!b) return; view('c'); setTimeout(() => chThread(b.dataset.cv, false), 250)};
$('#rAll').onclick = () => view('c');
$('#rNewG').onclick = () => grpForm(null);
$('#rPrev').onclick = () => rReel(rvI - 1); $('#rNext').onclick = () => rReel(rvI + 1);
$('#rAskF').onsubmit = e => {e.preventDefault(); const v = $('#rAsk').value.trim(); if (!v) return; $('#rAsk').value = ''; kOpen(false); setTimeout(() => kAsk({q:v}, v), 300)};


/* ---------- v6b: phone Home ---------- */
const HMT = [
  ['w', 'weight', 'Weight list', () => fmt(P.length || 0, 0) + ' products', 'big'],
  ['r', 'flame', 'Running Items', () => 'Sab se zyada banne wali', 'c1'],
  ['l', 'layers', 'Loose Maal', () => 'Patti ke weights', 'c2'],
  ['p', 'calc', 'Patti calculator', () => 'Size se weight', 'c3'],
  ['f', 'ruler', 'Flat Bar', () => 'Bar ka weight', 'c4'],
  ['c', 'chat', 'Chat', () => {const n = Object.values(CI || {}).reduce((s, x) => s + (x.unread || 0), 0); return n ? n + ' naye message' : 'Staff se baat'}, 'c5'],
  ['v', 'tv', 'KK TV', () => 'Videos aur reels', 'c6'],
  ['o', 'lock', 'OEM', () => 'Lock hai', 'c7'],
  ['sc', 'chart', 'Supply Chain', () => {const n = (SCO || []).filter(o => !['received', 'cancelled'].includes(o.status)).length; return n ? n + ' chalte orders' : 'Orders aur stock'}, 'c8'],
  ['a', 'gear', 'Settings', () => 'Admin · sab settings', 'c9']];
$('#v-w').insertAdjacentHTML('beforebegin', `<section class="view hm" id="v-h">
  <header class="hm-top an"><small id="hmDate"></small><h1 id="hmHi">Assalam o Alaikum</h1></header>
  <button class="hm-search an" id="hmSearch" type="button"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><span>Kamani search karein…</span><i id="hmMic"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></i></button>
  <button class="hm-ai an" id="hmAI" type="button"><span class="hm-bot">${KBOT}</span><span class="hm-ait"><b>KK Assistant</b><small>Bolein: “mazda front 70 by 8 ka wazan”</small></span><span class="hm-go">→</span><i class="hm-orb"></i></button>
  <div class="hm-sec an">Sab kuch ek jagah</div>
  <div class="hm-grid" id="hmGrid"></div>
  <div class="hm-sec an">Hamari kamaniyan</div>
  <div class="hm-strip an" id="hmStrip">${Array.from({length:14}, (_, i) => `<figure><img src="prod/k${i + 1}.webp" alt="Korangi Kamani" loading="lazy" decoding="async"></figure>`).join('')}</div>
  <p class="hm-foot an">Korangi Kamani · SUP 9 steel · Pakistan bhar mein</p>
</section>`);

/* ---------- iPhone: mic ki ijazat ek dafa app ke andar se ---------- */
const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
async function micState(){try {const p = await navigator.permissions.query({name:'microphone'}); return p.state} catch (e){return 'unknown'}}
async function micAsk(silent){
  try {await getMic(); relMic(); st.set('micok', Date.now()); if (!silent) toast('🎙️ Mic on ho gaya ✓'); return true}
  catch (e){if (!silent) toast(micErrMsg(e)); return false}
}
async function micPrompt(force){
  if (!me || !navigator.mediaDevices) return;
  const stt = await micState(); if ((stt === 'granted' || st.get('micok', 0)) && !force) return;
  if (!force && ($('#tour') || !st.get('tour1', 0))){setTimeout(() => micPrompt(false).catch(() => {}), 8000); return}
  if (!force && (!isIOS || st.get('micask', 0) > Date.now() - 3 * 864e5)) return;
  st.set('micask', Date.now());
  let ov = $('#micOv'); if (!ov){document.body.insertAdjacentHTML('beforeend', '<div class="sc-ov" id="micOv"><div class="sc-sh"></div></div>'); ov = $('#micOv'); ov.onclick = e => {if (e.target === ov) ov.classList.remove('on')}}
  ov.querySelector('.sc-sh').innerHTML = `<div class="sc-grab"></div><div class="sh-h"><div><div class="g">🎙️ KK AI</div><h2>Mic on karein</h2></div><button class="ib" id="micX" aria-label="Band">✕</button></div>
    <p style="margin:4px 0 12px">KK AI se bol kar poochne ke liye mic ki ijazat chahiye. Neeche button dabayein aur <b>"Allow"</b> karein.</p>
    <button class="btn full" id="micGo" style="height:54px;font-size:16px">🎙️ Mic on karo</button>
    ${isIOS ? (matchMedia('(display-mode: standalone)').matches || navigator.standalone ? `<div class="card" style="margin-top:14px;font-size:13.5px;line-height:1.55"><b>📱 Home Screen wali KK app mein:</b><br>
      1. Upar wala button dabayein → popup mein <b>"Allow"</b>.<br>
      2. Popup na aaye / pehle "Don't Allow" daba diya tha: app ko <b>poora band karein</b> (neeche se upar swipe karke app hata dein), dobara kholein aur mic dabayein.<br>
      3. Phir bhi na chale: iPhone <b>Settings → Apps → Safari → Microphone → "Ask"</b> ya <b>"Allow"</b> karein.<br>
      4. <b>Settings → Screen Time → Content &amp; Privacy → Microphone → Allow Changes</b> (agar Screen Time on hai).<br>
      <small style="opacity:.7">iPhone har dafa app kholne par ek baar poochta hai — ye Apple ka qaida hai, app ki ghalti nahi.</small></div>` : `<div class="card" style="margin-top:14px;font-size:13.5px;line-height:1.55"><b>Har dafa na poochhe — hamesha ke liye:</b><br>
      <b>Safari:</b> address bar mein <b>"aA"</b> → <b>Website Settings</b> → <b>Microphone → Allow</b><br>
      <b>Ya:</b> iPhone <b>Settings → Apps → Safari → Microphone → Allow</b><br>
      <b>Chrome:</b> iPhone <b>Settings → Apps → Chrome → Microphone ON</b><br>
      <small style="opacity:.7">WhatsApp / Facebook ke andar link khula ho to wahan mic nahi chalta — Safari mein kholein.</small></div>`) : ''}`;
  ov.classList.add('on');
  $('#micX').onclick = () => ov.classList.remove('on');
  $('#micGo').onclick = async () => {if (await micAsk()) ov.classList.remove('on')};
}

window.KK_home = function(){
  const h = new Date().getHours(), nm = me ? String(me.full_name || me.username || '').split(' ')[0] : '';
  $('#hmDate').textContent = new Date().toLocaleDateString('en-GB', {weekday:'long', day:'numeric', month:'long'});
  $('#hmHi').innerHTML = `${h < 12 ? 'Subah bakhair' : h < 17 ? 'Assalam o Alaikum' : 'Shaam bakhair'}${nm ? ',<br><span>' + esc(nm) + '</span>' : ''}`;
  const tiles = HMT.filter(([v]) => !hiddenV(v) && (v !== 'a' || (me && me.role === 'admin')));
  $('#hmGrid').innerHTML = tiles.map(([v, icn, ttl, sub, cls], i) => `<button class="hm-t ${cls} an" data-go="${v}" style="--i:${i}" type="button"><span class="hm-ic">${ic(icn, cls === 'big' ? 22 : 20)}</span><span class="hm-tt"><b>${esc(ttl)}</b><small>${esc(sub())}</small></span>${cls === 'big' ? `<span class="hm-n">${fmt(P.length || 0, 0)}</span>` : ''}</button>`).join('');
};
$('#hmGrid').onclick = e => {const b = e.target.closest('[data-go]'); if (b){if (navigator.vibrate) navigator.vibrate(6); view(b.dataset.go)}};
$('#hmSearch').onclick = e => {if (e.target.closest('#hmMic')){kOpen(true); return} view('w'); setTimeout(() => {const q = $('#q'); if (q) q.focus()}, 260)};
$('#hmAI').onclick = () => kOpen(true);


/* ---------- v6c: page headers (phone) + PC VVIP home ---------- */
const PGH = {r:['Running Items', 'Sab se zyada banne wali kamaniyan'], l:['Loose Maal', 'Har patti ka alag weight'], p:['Patti calculator', 'Size daalein, weight paayein'], f:['Flat Bar', 'Bar ka weight foot ke hisaab se'], c:['Chat', 'Staff, shops aur groups'], v:['KK TV', 'Hamari videos aur reels'], o:['OEM', 'Customer parts — locked'], a:['Settings', 'Admin · app ki saari settings'], s1:['Factory Stock', 'Jald aa raha hai'], s2:['Mega Outlet Stock', 'Jald aa raha hai'], s3:['Lee Market Outlet', 'Jald aa raha hai']};
Object.entries(PGH).forEach(([v, [t1, t2]]) => {const s = $('#v-' + v); if (s) s.insertAdjacentHTML('afterbegin', `<header class="pg-h"><button class="pg-b" type="button" data-v="h" aria-label="Home">${ic('arrowLeft', 18)}</button><div><h1>${esc(t1)}</h1><p>${esc(t2)}</p></div></header>`)});
$$('.pg-b').forEach(b => b.onclick = () => view('h'));
// PC banner for home
$('#v-h').insertAdjacentHTML('afterbegin', `<div class="hm-pc an"><div class="hp-l"><small id="hpDate"></small><h1 id="hpHi"></h1><p id="hpSub">Korangi Kamani — har kamani ka weight, ek click par.</p>
  <form class="hp-s" id="hpS"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="hpQ" placeholder="Kamani search karein — hino 90x14, trailer 18L…" autocomplete="off"><button type="button" id="hpMic" aria-label="Bol kar">${ic('mic', 18)}</button><button class="hp-go" aria-label="Search">Search</button></form>
  <div class="hp-st" id="hpSt"></div></div>
  <div class="hp-r"><div class="hp-stage" id="hpStage">${Array.from({length:14}, (_, i) => `<img src="prod/k${i + 1}.webp" alt="Korangi Kamani leaf spring" decoding="async">`).join('')}</div><i class="hp-floor"></i><div class="hp-tag" id="hpTag">Korangi Kamani · SUP 9</div></div><i class="hp-orb a"></i><i class="hp-orb b"></i></div>`);
let hpI = 0;
function hpTick(){const ims = $$('#hpStage img'); if (!ims.length || $('#app').dataset.view !== 'h') return; ims.forEach((im, i) => {im.classList.toggle('on', i === hpI); im.classList.toggle('out', i === (hpI - 1 + ims.length) % ims.length)}); hpI = (hpI + 1) % ims.length}
setInterval(hpTick, 3200);
$('#hpS').onsubmit = e => {e.preventDefault(); const v = $('#hpQ').value.trim(); view('w'); setTimeout(() => {const q = $('#q'); if (q){q.value = v; q.dispatchEvent(new Event('input', {bubbles:true})); q.focus()}}, 200)};
$('#hpMic').onclick = () => kOpen(true);
{const _h = window.KK_home; window.KK_home = function(){_h(); const h = new Date().getHours(), nm = me ? String(me.full_name || me.username || '').split(' ')[0] : '';
  $('#hpDate').textContent = new Date().toLocaleDateString('en-GB', {weekday:'long', day:'numeric', month:'long', year:'numeric'});
  $('#hpHi').innerHTML = `${h < 12 ? 'Subah bakhair' : h < 17 ? 'Assalam o Alaikum' : 'Shaam bakhair'}${nm ? ', <span>' + esc(nm) + '</span>' : ''}`;
  KK_hpst(); hpTick()}}
window.KK_hpst = function(){const el = $('#hpSt'); if (!el) return;
  const last = P.reduce((m, p) => p.last_made && p.last_made > m ? p.last_made : m, ''), unread = Object.values(CI || {}).reduce((s, x) => s + (x.unread || 0), 0);
  el.innerHTML = `<span><b>${fmt(P.length || 0, 0)}</b> products</span><span><b>${fmt(new Set(P.map(p => p.grp)).size, 0)}</b> groups</span>${last ? `<span>Update <b>${esc(dt(last))}</b></span>` : ''}<span><b>${unread}</b> naye messages</span>`};
$$('svg').forEach((s, i) => {if (s.querySelector('#kgH')) s.innerHTML = s.innerHTML.replace(/kg([HV])/g, 'kg$1_' + i)});


/* ---------- v7: chat ticks, typing, realtime, calls ---------- */
const TK1 = '<svg viewBox="0 0 18 12" width="15" height="11"><path d="M1.5 6.5l3.2 3.2L11 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const TK2 = '<svg viewBox="0 0 22 12" width="18" height="11"><path d="M1.5 6.5l3.2 3.2L11 3M8.5 9.2l.5.5L15.5 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
async function chMarks(){
  const conv = chConv; if (!conv || chRO || !sb.rpc) return;
  const tks = $$('#chMsgs .tk'); if (!tks.length) return;
  let M = []; try {M = (await sb.rpc('chat_marks', {c:conv})).data || []} catch (e){return}
  if (conv !== chConv) return;
  tks.forEach(el => {const ts = el.dataset.ts, rd = M.filter(m => m.last_read && m.last_read >= ts).length, dv = M.filter(m => (m.last_seen && m.last_seen >= ts) || (m.last_read && m.last_read >= ts)).length;
    const s = M.length && rd >= M.length ? 'seen' : dv ? 'dlv' : 'sent'; if (el.dataset.s !== s){el.dataset.s = s; el.className = 'tk ' + s; el.innerHTML = s === 'sent' ? TK1 : TK2; el.title = s === 'seen' ? 'Parh liya' : s === 'dlv' ? 'Pohanch gaya' : 'Bhej diya'}});
}
{const _p = chPull; chPull = async function(){await _p(); $$('#chMsgs .tk:not([data-s])').forEach(el => {el.innerHTML = TK1; el.dataset.s = 'sent'}); chMarks()}}
let chRT = null, chRTc = null, typLast = 0, typT = null;
const myName = () => me ? (me.full_name || me.username || 'User') : 'User';
function rtSend(ev, extra){try {if (chRT) chRT.send({type:'broadcast', event:ev, payload:{from:meId(), name:myName(), ...(extra || {})}})} catch (e){}}
function chRealtime(conv){
  if (!sb.channel || chRTc === conv) return; try {if (chRT) sb.removeChannel(chRT)} catch (e){}
  chRTc = conv; chRT = sb.channel('kkc:' + conv, {config:{broadcast:{self:false}}})
    .on('broadcast', {event:'typing'}, ({payload}) => {if (payload.from !== meId() && chConv === conv) showTyping(payload.name)})
    .on('broadcast', {event:'msg'}, () => {if (chConv === conv) chPull()})
    .subscribe();
}
function showTyping(name){
  const s = $('#chThread .ch-ht small'); if (!s) return; if (!s.dataset.o) s.dataset.o = s.textContent;
  s.textContent = (chConv === 'all' || chConv.startsWith('g:') ? String(name).split(' ')[0] + ' ' : '') + 'likh raha hai…'; s.classList.add('typing');
  clearTimeout(typT); typT = setTimeout(() => {s.textContent = s.dataset.o; s.classList.remove('typing'); delete s.dataset.o}, 3000);
}
{const _t = chThread; chThread = async function(conv, ro, keep){
  const r = _t(conv, ro, keep);
  if (!ro) chRealtime(conv);
  const inp = $('#chIn'); if (inp && !inp._rt){inp._rt = 1; inp.addEventListener('input', () => {if (Date.now() - typLast > 1500){typLast = Date.now(); rtSend('typing')}}); $('#chForm').addEventListener('submit', () => setTimeout(() => rtSend('msg'), 700))}
  const h = $('#chThread .ch-h'); if (h && !h.querySelector('.ch-call') && !ro && conv !== 'all' && !conv.startsWith('g:')){
    const other = conv.split(':').find(x => x !== meId());
    h.querySelector('.ch-ht').insertAdjacentHTML('afterend', `<button class="ib sm ch-call" data-cv="a" aria-label="Voice call" title="Voice call">${ic('phone', 18)}</button><button class="ib sm ch-call" data-cv="v" aria-label="Video call" title="Video call">${ic('video', 18)}</button>`);
    h.querySelectorAll('.ch-call').forEach(b => b.onclick = () => callStart(other, b.dataset.cv === 'v'));
  }
  return r}}

/* calls: WebRTC, signalling over Supabase Realtime broadcast */
const ICE = {iceServers:[{urls:['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302', 'stun:stun.cloudflare.com:3478']}]};
let myCh = null, CALL = null; const peerCh = {};
function chJoin(name){return new Promise(ok => {const c = sb.channel(name, {config:{broadcast:{self:false, ack:false}}}); c.subscribe(s => {if (s === 'SUBSCRIBED') ok(c)}); setTimeout(() => ok(c), 4000)})}
async function sig(to, p){try {if (!peerCh[to]) peerCh[to] = chJoin('kku:' + to); (await peerCh[to]).send({type:'broadcast', event:'call', payload:{...p, from:meId(), name:myName()}})} catch (e){}}
setInterval(() => {if (me && sb.channel && !myCh){myCh = sb.channel('kku:' + meId(), {config:{broadcast:{self:false}}}).on('broadcast', {event:'call'}, ({payload}) => onSig(payload)).subscribe()}}, 1500);
document.body.insertAdjacentHTML('beforeend', `<div class="call hide" id="callUi"><video id="cRv" autoplay playsinline></video><video id="cLv" autoplay playsinline muted></video>
  <div class="call-c"><div class="call-av" id="cAv"><i></i><i></i><span></span></div><h2 id="cNm"></h2><p id="cSt"></p></div>
  <div class="call-b" id="cBtns"></div></div>`);
let ringT = null, ac2 = null;
function ring(on, inc){clearInterval(ringT); if (!on) return; try {ac2 = ac2 || new (window.AudioContext || window.webkitAudioContext)()} catch (e){return}
  const beep = () => {const o = ac2.createOscillator(), g = ac2.createGain(); o.frequency.value = inc ? 880 : 440; g.gain.setValueAtTime(.0001, ac2.currentTime); g.gain.exponentialRampToValueAtTime(.15, ac2.currentTime + .05); g.gain.exponentialRampToValueAtTime(.0001, ac2.currentTime + (inc ? .5 : 1)); o.connect(g).connect(ac2.destination); o.start(); o.stop(ac2.currentTime + 1.1); if (inc && navigator.vibrate) navigator.vibrate([300, 200, 300])};
  beep(); ringT = setInterval(beep, inc ? 1600 : 3000)}
const CB = {mute:'<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', cam:'<rect x="2.5" y="6.5" width="13" height="11" rx="2.5"/><path d="m15.5 10.5 6-3.5v10l-6-3.5"/>', end:'<path d="M3.6 14.2c5-4.6 11.8-4.6 16.8 0 .6.6.6 1.5 0 2.1l-1.6 1.6c-.5.5-1.3.5-1.8.1l-2-1.5c-.4-.3-.6-.8-.6-1.3v-1.6c-2.2-.8-4.6-.8-6.8 0v1.6c0 .5-.2 1-.6 1.3l-2 1.5c-.5.4-1.3.4-1.8-.1L3.6 16.3c-.6-.6-.6-1.5 0-2.1z"/>', ok:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>'};
const cbtn = (id, k, cls, lbl) => `<button class="cb ${cls}" id="${id}"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${CB[k]}</svg><small>${lbl}</small></button>`;
function callUi(state){
  const c = CALL; if (!c){$('#callUi').classList.add('hide'); document.body.classList.remove('incall'); return}
  $('#callUi').classList.remove('hide'); document.body.classList.add('incall');
  $('#callUi').classList.toggle('vid', !!c.video && state === 'live'); $('#callUi').dataset.st = state;
  $('#cNm').textContent = c.name || 'User'; $('#cAv span').textContent = (String(c.name || '?').trim()[0] || '?').toUpperCase();
  $('#cSt').textContent = {out:(c.video ? 'Video' : 'Voice') + ' call · ring ho rahi hai…', inc:'Aap ko ' + (c.video ? 'video' : 'voice') + ' call aa rahi hai', conn:'Jur raha hai…', live:'00:00'}[state] || state;
  $('#cBtns').innerHTML = state === 'inc' ? cbtn('cDec', 'end', 'red', 'Kaat dein') + cbtn('cAcc', c.video ? 'cam' : 'ok', 'green', 'Uthayein') : cbtn('cMute', 'mute', '', 'Mute') + (c.video ? cbtn('cCam', 'cam', '', 'Camera') : '') + cbtn('cEnd', 'end', 'red', 'Band');
  if ($('#cDec')) $('#cDec').onclick = () => {sig(c.peer, {t:'decline', id:c.id}); callEnd('Call kaat di')};
  if ($('#cAcc')) $('#cAcc').onclick = callAccept;
  if ($('#cEnd')) $('#cEnd').onclick = () => {sig(c.peer, {t:'end', id:c.id}); callEnd('Call khatam')};
  if ($('#cMute')) $('#cMute').onclick = e => {const t = c.stream && c.stream.getAudioTracks()[0]; if (t){t.enabled = !t.enabled; e.currentTarget.classList.toggle('off', !t.enabled)}};
  if ($('#cCam')) $('#cCam').onclick = e => {const t = c.stream && c.stream.getVideoTracks()[0]; if (t){t.enabled = !t.enabled; e.currentTarget.classList.toggle('off', !t.enabled)}};
}
function mkPc(c){
  const pc = new RTCPeerConnection(ICE); c.pc = pc; c.q = [];
  pc.onicecandidate = e => {if (e.candidate) sig(c.peer, {t:'ice', id:c.id, c:e.candidate.toJSON()})};
  pc.ontrack = e => {$('#cRv').srcObject = e.streams[0]};
  pc.onconnectionstatechange = () => {if (pc.connectionState === 'connected') callLive(); if (['failed', 'disconnected'].includes(pc.connectionState) && CALL === c) setTimeout(() => {if (CALL === c && pc.connectionState !== 'connected') callEnd('Connection toot gaya')}, 6000)};
  c.stream.getTracks().forEach(t => pc.addTrack(t, c.stream));
  return pc;
}
async function getMedia(video){return navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true, noiseSuppression:true}, video:video ? {facingMode:'user', width:{ideal:720}} : false})}
async function callStart(peer, video){
  if (CALL) return; if (!window.RTCPeerConnection || !sb.channel){toast('Is browser mein call nahi chal sakti'); return}
  const p = pBy(peer) || {}; CALL = {id:Math.random().toString(36).slice(2), peer, name:pName(peer), video, role:'out'}; callUi('out'); ring(true, false);
  try {CALL.stream = await getMedia(video)} catch (e){callEnd('Mic/camera ki ijazat nahi mili'); return}
  $('#cLv').srcObject = video ? CALL.stream : null;
  const pc = mkPc(CALL), off = await pc.createOffer(); await pc.setLocalDescription(off);
  sig(peer, {t:'offer', id:CALL.id, video, sdp:pc.localDescription.toJSON()});
  try {const r = await sb.from('chat_messages').insert({conv:convFor(peer), body:(video ? '🎥 Video call' : '📞 Voice call')}).select('id').single(); if (r.data && sb.functions) sb.functions.invoke('chat-push', {body:{id:r.data.id}}).catch(() => {})} catch (e){}
  const me0 = CALL; setTimeout(() => {if (CALL === me0 && !me0.live){sig(peer, {t:'end', id:me0.id}); callEnd('Jawab nahi mila')}}, 45000);
}
async function callAccept(){
  const c = CALL; if (!c) return; ring(false); callUi('conn');
  try {c.stream = await getMedia(c.video)} catch (e){sig(c.peer, {t:'decline', id:c.id}); callEnd('Mic/camera ki ijazat nahi mili'); return}
  $('#cLv').srcObject = c.video ? c.stream : null;
  const pc = mkPc(c); await pc.setRemoteDescription(c.offer); for (const x of c.q) try {await pc.addIceCandidate(x)} catch (e){}
  const ans = await pc.createAnswer(); await pc.setLocalDescription(ans); sig(c.peer, {t:'answer', id:c.id, sdp:pc.localDescription.toJSON()});
}
function callLive(){const c = CALL; if (!c || c.live) return; c.live = Date.now(); ring(false); callUi('live'); c.tm = setInterval(() => {const s = Math.floor((Date.now() - c.live) / 1000); $('#cSt').textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0')}, 1000)}
function callEnd(msg){const c = CALL; if (!c) return; CALL = null; ring(false); clearInterval(c.tm); try {c.pc && c.pc.close()} catch (e){} try {c.stream && c.stream.getTracks().forEach(t => t.stop())} catch (e){} $('#cRv').srcObject = null; $('#cLv').srcObject = null; callUi(); if (msg) toast(msg)}
async function onSig(p){
  if (!p || p.from === meId()) return;
  if (p.t === 'offer'){if (CALL){sig(p.from, {t:'busy', id:p.id}); return} CALL = {id:p.id, peer:p.from, name:pName(p.from) !== 'User' ? pName(p.from) : p.name, video:!!p.video, role:'inc', offer:p.sdp, q:[]}; callUi('inc'); ring(true, true); if (document.hidden && window.Notification && Notification.permission === 'granted'){try {new Notification('📞 ' + CALL.name + ' call kar raha hai')} catch (e){}} return}
  const c = CALL; if (!c || p.id !== c.id) return;
  if (p.t === 'answer'){ring(false); callUi('conn'); await c.pc.setRemoteDescription(p.sdp); for (const x of c.q) try {await c.pc.addIceCandidate(x)} catch (e){} c.q = []}
  else if (p.t === 'ice'){if (c.pc && c.pc.remoteDescription) try {await c.pc.addIceCandidate(p.c)} catch (e){} else (c.q = c.q || []).push(p.c)}
  else if (p.t === 'end') callEnd('Call khatam');
  else if (p.t === 'decline') callEnd('Call kaat di gayi');
  else if (p.t === 'busy') callEnd('Wo kisi aur call par hain');
}

setInterval(() => pushOn(false), 60000); setTimeout(() => pushOn(false), 5000);

window.KK_vnorm = vnorm; window.KK_vfind = t => {const r = vfind(t); return {q:r.v.q, qty:r.v.qty, best:r.best && r.best.name, w:r.best && r.best.weight}};

/* ---------- notice (admin announcement: ticker / popup) ---------- */
const nSeen = () => st.get('nseen', {});
const NK = () => (settings.notice && settings.notice.target === 'old') ? 'notice_new' : 'notice';
const curN = () => settings[NK()] || {};
function notice(first){
  const n = curN(), items = (n.items || []).filter(Boolean), bar = $('#ntc');
  const show = n.on && items.length && me, mode = n.mode || 'ticker', stamp = n.updated || '';
  bar.className = 'ntc tone-' + (n.tone || 'red') + (show && mode !== 'popup' && nSeen().bar !== stamp ? '' : ' hide');
  if (show){
    const txt = items.map(x => `<span>${esc(x)}</span>`).join('<i>•</i>');
    $('#ntr').innerHTML = `<div class="ntm">${txt}<i>•</i></div><div class="ntm" aria-hidden="true">${txt}<i>•</i></div>`;
    $('#ntr').style.setProperty('--dur', Math.max(12, items.join(' ').length * 0.22) + 's');
    if (first && mode !== 'ticker' && nSeen().pop !== stamp){
      $('#sheet').innerHTML = `<div class="sh-h"><div><div class="g">KORANGI KAMANI</div><h2>📢 Notice</h2></div><button class="ib" id="ncl" aria-label="Close">✕</button></div>
        <div class="npop tone-${esc(n.tone || 'red')}">${items.map(x => `<p>${esc(x)}</p>`).join('')}</div><button class="btn full" id="nok" style="margin-top:14px">OK</button>`;
      $('#ov').classList.add('on');
      const done = () => {st.set('nseen', {...nSeen(), pop:stamp}); close()};
      $('#ncl').onclick = done; $('#nok').onclick = done;
    }
  }
}
window.KK_notice = () => notice(true);
$('#ntx').onclick = () => {st.set('nseen', {...nSeen(), bar:curN().updated || ''}); $('#ntc').classList.add('hide')};
setInterval(async () => {if (!me) return; const k = NK(); const r = await sb.from('settings').select('*').eq('k', k); const v = r.data && r.data[0] && r.data[0].v; if (v && JSON.stringify(v) !== JSON.stringify(settings[k])){settings[k] = v; notice(true)}}, 5 * 60 * 1000);
function nForm(){
  const n = curN(); $('#nTxt').value = (n.items || []).join('\n'); $('#nMode').value = n.mode || 'ticker'; $('#nTone').value = n.tone || 'red';
  $('#nMsg').innerHTML = n.on ? '<span class="ok">Notice abhi chal raha hai</span>' : 'Abhi koi notice nahi chal raha'; nPrev();
}
function nPrev(){const items = $('#nTxt').value.split('\n').map(x => x.trim()).filter(Boolean); $('#nPrev').className = 'ntc-prev tone-' + $('#nTone').value; $('#nPrev').innerHTML = items.length ? '📢 ' + items.map(esc).join(' • ') : ''}
['#nTxt', '#nTone'].forEach(s => $(s).oninput = nPrev);
$('#nSave').onclick = async () => {
  const items = $('#nTxt').value.split('\n').map(x => x.trim()).filter(Boolean);
  if (!items.length){$('#nMsg').innerHTML = '<span class="bad">Pehle notice likhein</span>'; return}
  try {await saveSetting(NK(), {on:true, items, mode:$('#nMode').value, tone:$('#nTone').value, updated:new Date().toISOString()}); $('#nMsg').innerHTML = '<span class="ok">Notice chal gaya ✓</span>'; notice(false); if ($('#nPush') && $('#nPush').checked) ntfSend({kind:'notice', icon:'📢', title:'Notice', body:items.join(' • ').slice(0, 600)}, true).then(r => {$('#nMsg').innerHTML += ` <span class="ok">· 🔔 panel + ${r && r.sent != null ? r.sent + ' phones' : 'push'}</span>`}).catch(e => {$('#nMsg').innerHTML += ` <span class="bad">· panel: ${esc(e.message)}</span>`})} catch (e){$('#nMsg').innerHTML = `<span class="bad">${esc(e.message)}</span>`}
};
$('#nOff').onclick = async () => {try {await saveSetting(NK(), {...curN(), on:false, updated:new Date().toISOString()}); $('#nMsg').textContent = 'Notice band ho gaya'; notice(false)} catch (e){$('#nMsg').innerHTML = `<span class="bad">${esc(e.message)}</span>`}};

/* ---------- print list ---------- */
let PL = st.get('plist', []);
const inPL = k => PL.some(x => x.key === k);
function savePL(){st.set('plist', PL); $('#fabN').textContent = PL.length; $('#drPN').textContent = PL.length; $('#fab').classList.toggle('hide', !PL.length || !me)}
function addPL(p, q){try {navigator.vibrate && navigator.vibrate(12)} catch (e){}const x = PL.find(x => x.key === p.key); if (x) x.q += q; else PL.push({key:p.key, name:p.name, grp:p.grp, w:p.weight, u:p.u || '', q}); savePL(); toast(t('addedp')); $('#fab').classList.remove('bump'); void $('#fab').offsetWidth; $('#fab').classList.add('bump')}
function countUp(el, to){if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return; const t0 = performance.now(), d = 650, small = el.querySelector('small'); const f = n => {const k = Math.min(1, (n - t0) / d), e = 1 - Math.pow(1 - k, 3); el.firstChild.nodeValue = fmt(to * e); if (k < 1) requestAnimationFrame(f)}; requestAnimationFrame(f)}
$('#fab').onclick = openPL;
function plTotal(){return PL.reduce((s, x) => s + x.w * x.q, 0)}
function openPL(){
  PL.forEach(x => {const p = P.find(p => p.key === x.key) || LS.find(p => p.key === x.key); if (p){x.w = p.weight; x.name = p.name}});
  $('#psheet').innerHTML = `<div class="sh-h"><div><div class="g tx">${esc(t('plist'))}</div><h2 class="tx" style="direction:inherit">${esc(t('pt'))} · ${PL.length} ${esc(t('items'))}</h2></div><button class="ib" id="pcl" aria-label="Close">✕</button></div>
  ${PL.length ? `<div class="scroll"><table class="tbl ptbl"><tr><th>#</th><th class="tx">${esc(t('col_p'))}</th><th class="n tx">${esc(t('col_w'))}</th><th class="n tx">${esc(t('col_q'))}</th><th class="n tx">${esc(t('col_t'))}</th><th></th></tr>${PL.map((x, i) => `<tr><td>${i + 1}</td><td style="direction:ltr;text-align:start"><b style="font-weight:700">${esc(x.name)}</b><div class="note" style="margin:0">${esc(x.grp)}</div></td><td class="n">${fmt(x.w, 2)}<div class="note" style="margin:0">${esc(t(x.u || 'one'))}</div></td><td class="n"><input type="number" min="1" inputmode="numeric" data-q="${i}" value="${x.q}" style="width:76px;height:40px;font-size:15px;text-align:center"></td><td class="n"><b>${fmt(x.w * x.q)}</b></td><td><button class="mini" data-rm="${i}" aria-label="remove">✕</button></td></tr>`).join('')}</table></div>
  <div class="tot"><span class="tx">${esc(t('grand'))}</span><b>${fmt(plTotal())} kg</b></div>
  <div class="pbtns"><button class="btn ghost tx" id="pclr">${esc(t('clr'))}</button><button class="btn tx" id="pprint">${esc(t('print'))}</button></div>` : `<p class="note tx" style="text-align:center;padding:24px 0">${esc(t('pempty'))}</p>`}`;
  $('#pov').classList.add('on'); if (PL.length && isPhone()) pdfReady().catch(() => {});
  $('#pcl').onclick = () => $('#pov').classList.remove('on');
  $$('#psheet [data-q]').forEach(i => i.onchange = () => {PL[+i.dataset.q].q = Math.max(1, +i.value || 1); savePL(); openPL()});
  $$('#psheet [data-rm]').forEach(b => b.onclick = () => {PL.splice(+b.dataset.rm, 1); savePL(); openPL(); list(); rlist(); llist()});
  const c = $('#pclr'); if (c) c.onclick = () => {if (c.dataset.c !== '1'){c.dataset.c = '1'; c.textContent = 'Pakka?'; return} PL = []; savePL(); openPL(); list(); rlist(); llist()};
  const pr = $('#pprint'); if (pr) pr.onclick = printPL;
}
$('#pov').onclick = e => {if (e.target.id === 'pov') $('#pov').classList.remove('on')};
function printPL(){
  const now = new Date(), d = now.toLocaleDateString('en-GB', {day:'2-digit', month:'short', year:'numeric'}) + ' · ' + now.toLocaleTimeString('en-GB', {hour:'2-digit', minute:'2-digit'});
  const qsum = PL.reduce((s, x) => s + x.q, 0);
  $('#printArea').innerHTML = `<div class="pwm"><img src="logo-black.png" alt=""></div>
  <div class="ph"><img src="logo-black.png" alt="Korangi Kamani"><div><h1>Weight List</h1><p>${esc(t('date'))}: ${esc(d)}<br>${esc(t('prep'))}: ${esc(me ? (me.full_name || me.username) : '')}</p></div></div>
  <table class="ptable"><thead><tr><th>#</th><th>Product</th><th>Company</th><th class="n">1 pc (kg)</th><th class="n">Qty</th><th class="n">Total (kg)</th></tr></thead>
  <tbody>${PL.map((x, i) => `<tr><td>${i + 1}</td><td>${esc(x.name)}</td><td>${esc(x.grp)}</td><td class="n">${fmt(x.w, 2)} <small>${x.u ? 'patti' : 'kamani'}</small></td><td class="n">${x.q}</td><td class="n">${fmt(x.w * x.q)}</td></tr>`).join('')}</tbody>
  <tfoot><tr><td colspan="4">Grand total</td><td class="n">${qsum}</td><td class="n">${fmt(plTotal())} kg</td></tr></tfoot></table>
  <div class="pf">Korangi Kamani · Gaziani Engineering · Korangi, Karachi · Weights are average of production records (per kamani / per patti).</div>`;
  if (isPhone()){pdfPL(d, qsum); return}
  setTimeout(() => window.print(), 300);
}
/* Phone: window.print() installed app mein kaam nahi karta — PDF bana ke share / save karo */
const isPhone = () => /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const loadJS = src => new Promise((ok, no) => {if (document.querySelector(`script[src="${src}"]`)) return ok(); const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('PDF tool load nahi hua — internet check karein')); document.head.appendChild(s)});
let pdfLibs = null;
const pdfReady = () => pdfLibs || (pdfLibs = loadJS('jspdf.min.js').then(() => loadJS('jspdf.autotable.min.js')).catch(e => {pdfLibs = null; throw e}));
const imgData = src => fetch(src).then(r => r.blob()).then(b => new Promise(ok => {const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(b)})).catch(() => null);
async function pdfPL(d, qsum){
  const btn = $('#pprint'), lbl = btn ? btn.textContent : '';
  if (btn){btn.disabled = true; btn.textContent = 'PDF ban rahi hai…'}
  try {
    await pdfReady();
    const {jsPDF} = window.jspdf, doc = new jsPDF({unit:'mm', format:'a4'}), W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight();
    const red = [196, 22, 28], clean = s => String(s == null ? '' : s).replace(/\u2026/g, '...').replace(/[^\x20-\x7E]/g, ' ').replace(/\s+/g, ' ').trim();
    const logo = await imgData('logo-black.png');
    if (logo){try {const pr = doc.getImageProperties(logo), h = 16; doc.addImage(logo, 'PNG', 14, 10, h * pr.width / pr.height, h)} catch (e){}}
    doc.setFont('helvetica', 'bold'); doc.setFontSize(18); doc.text('Weight List', W - 14, 17, {align:'right'});
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9); doc.setTextColor(70);
    doc.text('Date: ' + clean(d), W - 14, 22.5, {align:'right'});
    doc.text('Prepared by: ' + clean(me ? (me.full_name || me.username) : ''), W - 14, 27, {align:'right'});
    doc.setDrawColor(...red); doc.setLineWidth(1); doc.line(14, 31, W - 14, 31); doc.setTextColor(17);
    doc.autoTable({
      startY: 35, margin: {left: 14, right: 14, bottom: 16},
      head: [['#', 'Product', 'Company', '1 pc (kg)', 'Qty', 'Total (kg)']],
      body: PL.map((x, i) => [i + 1, clean(x.name), clean(x.grp), fmt(x.w, 2) + (x.u ? ' patti' : ' kamani'), x.q, fmt(x.w * x.q)]),
      foot: [[{content: 'Grand total', colSpan: 4}, qsum, fmt(plTotal()) + ' kg']],
      theme: 'striped', styles: {font: 'helvetica', fontSize: 9, cellPadding: 2},
      headStyles: {fillColor: red, textColor: 255, fontStyle: 'bold'},
      footStyles: {fillColor: [255, 255, 255], textColor: 17, fontStyle: 'bold', fontSize: 10, lineWidth: {top: .6}, lineColor: 17},
      alternateRowStyles: {fillColor: [246, 246, 246]},
      columnStyles: {0: {cellWidth: 9}, 3: {halign: 'right'}, 4: {halign: 'right', cellWidth: 14}, 5: {halign: 'right'}},
      didParseCell: c => {if (c.section !== 'body' && c.column.index >= 3) c.cell.styles.halign = 'right'},
      didDrawPage: () => {doc.setFontSize(8); doc.setTextColor(110); doc.text('Korangi Kamani · Gaziani Engineering · Korangi, Karachi · Weights are average of production records.', W / 2, H - 8, {align: 'center'}); doc.setTextColor(17)}
    });
    const dt = new Date(), name = `KK-Weight-List-${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}.pdf`;
    const blob = doc.output('blob'), file = new File([blob], name, {type: 'application/pdf'});
    let shared = false;
    if (navigator.canShare && navigator.canShare({files: [file]})){
      try {await navigator.share({files: [file], title: 'KK Weight List'}); shared = true}
      catch (e){if (e.name === 'AbortError') shared = true}
    }
    if (!shared){const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); toast('PDF save ho gayi — Downloads mein dekhein')}
  } catch (e){toast(e.message || 'PDF nahi bani')}
  finally {if (btn){btn.disabled = false; btn.textContent = lbl}}
}

/* ---------- patti ---------- */
let rows = st.get('rows', [{l:62, n:1}]);
const kg = (w, h, mm) => w * h * mm * 7.85 / 1e6;
function drawRows(){$('#rows').innerHTML = rows.map((r, i) => `<div class="lr"><div>${i ? '' : `<label class="tx">${esc(t('len'))}</label>`}<input type="number" inputmode="decimal" data-i="${i}" data-f="l" value="${r.l}"></div><div>${i ? '' : `<label class="tx">${esc(t('pcs'))}</label>`}<input type="number" inputmode="numeric" data-i="${i}" data-f="n" value="${r.n}"></div><button class="x" data-i="${i}" aria-label="remove"${rows.length < 2 ? ' style="visibility:hidden"' : ''}>×</button></div>`).join('')}
$('#rows').oninput = e => {const i = e.target.dataset.i; if (i == null) return; rows[i][e.target.dataset.f] = +e.target.value || 0; patta()};
$('#rows').onclick = e => {if (e.target.classList.contains('x')){rows.splice(+e.target.dataset.i, 1); drawRows(); patta()}};
$('#addr').onclick = () => {const l = rows[rows.length - 1]; rows.push({l:l ? Math.max(0, l.l - 4) : 40, n:1}); drawRows(); patta()};
['#pw', '#pt'].forEach(s => $(s).oninput = patta);
function patta(){
  const w = +$('#pw').value || 0, h = +$('#pt').value || 0; st.set('rows', rows);
  let tot = 0, c = 0; rows.forEach(r => {if (r.l > 0 && r.n > 0){tot += kg(w, h, r.l * 25.4) * r.n; c += r.n}});
  const one = rows[0] && rows[0].l > 0 ? kg(w, h, rows[0].l * 25.4) : 0;
  $('#pres').innerHTML = `<div class="l tx">${esc(t('pres'))}</div><div class="v">${fmt(tot, 2)}<small>kg</small></div><div style="direction:ltr;text-align:start;opacity:.85">${fmt(w)} × ${fmt(h)} mm</div><div class="s"><div><span class="tx">${esc(t('each'))} · ${fmt(rows[0]?.l || 0)}"</span><b>${fmt(one, 2)} kg</b></div><div><span class="tx">${esc(t('leaves'))}</span><b>${fmt(c, 0)}</b></div></div>`;
}

/* ---------- flat bar ---------- */
$('#pre').innerHTML = [[90,14],[90,18],[88,17],[80,12],[80,13],[70,10],[70,11],[100,14]].map(([a, b]) => `<button class="chip" data-a="${a}" data-b="${b}">${a}×${b}</button>`).join('');
$('#pre').onclick = e => {const c = e.target.closest('.chip'); if (!c) return; $('#fw').value = c.dataset.a; $('#ft').value = c.dataset.b; flat()};
['#fw', '#ft', '#fl', '#fn'].forEach(s => $(s).oninput = flat);
function flat(){
  const w = +$('#fw').value || 0, h = +$('#ft').value || 0, l = +$('#fl').value || 0, n = +$('#fn').value || 1, pf = kg(w, h, 304.8);
  $('#fres').innerHTML = `<div class="l tx">${esc(t('fres'))}</div><div class="v">${fmt(pf * l * n, 2)}<small>kg</small></div><div style="direction:ltr;text-align:start;opacity:.85">${fmt(w)} × ${fmt(h)} mm · ${fmt(l)} ft × ${fmt(n, 0)}</div><div class="s"><div><span class="tx">${esc(t('kgft'))}</span><b>${fmt(pf, 3)}</b></div><div><span class="tx">${esc(t('kgbar'))}</span><b>${fmt(pf * l, 2)} kg</b></div></div>`;
}

/* ---------- social links ---------- */
const ICON = {
  facebook:'<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8z"/>',
  instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>',
  youtube:'<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>',
  tiktok:'<path d="M14 3v11a4 4 0 1 1-4-4"/><path d="M14 3c0 3 2 5 5 5"/>',
  whatsapp:'<path d="M4 20l1.3-4A8 8 0 1 1 8 19z"/><path d="M9 9c0 3 3 6 6 6l1-2-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z" fill="currentColor"/>',
  website:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'};
function linkFor(k, v){v = String(v || '').trim(); if (!v) return ''; if (k === 'whatsapp' && !/^https?:/.test(v)) {let n = v.replace(/\D/g, ''); if (n.startsWith('0')) n = '92' + n.slice(1); return 'https://wa.me/' + n} return /^https?:\/\//.test(v) ? v : 'https://' + v}
function social(){
  const s = SOC();
  $('#soc').innerHTML = Object.keys(ICON).filter(k => s[k]).map(k => `<a href="${esc(linkFor(k, s[k]))}" target="_blank" rel="noopener" aria-label="${k}"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg></a>`).join('');
}

/* ================= ADMIN ================= */
let XL = null;
async function loadXLSX(){if (XL) return XL; await new Promise((res, rej) => {const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s)}); return XL = window.XLSX}
function admin(){azForm().catch(() => {}); online(); guestAdmin().catch(() => {}); rpList(); appForm(); oemAdmin(); files(); ads(); staff(); fix(); socForm(); fvList(); nForm(); $('#adSec').value = settings.splash.seconds || 5}

/* 1. reports */
async function files(){
  const r = await sb.from('report_files').select('*').order('last_day', {ascending:false});
  const d = r.data || [];
  $('#files').innerHTML = `<tr><th>File</th><th>Dates</th><th class="n">Lines</th><th></th></tr>` + d.map(f => `<tr><td>${esc(f.source)}</td><td>${esc(f.first_day || '')} → ${esc(f.last_day || '')}</td><td class="n">${f.lines}</td><td><button class="mini" data-s="${esc(f.source)}">Delete</button></td></tr>`).join('');
}
$('#files').onclick = async e => {const s = e.target.dataset.s; if (!s) return; if (e.target.dataset.c !== '1'){e.target.dataset.c = '1'; e.target.textContent = 'Pakka?'; return} await sb.from('report_rows').delete().eq('source', s); toast('Deleted'); files(); load()};
$('#upFiles').onchange = async e => {
  const fl = [...e.target.files]; if (!fl.length) return;
  const msg = $('#upMsg'), bar = $('#upBar'); msg.textContent = 'Excel reader load ho raha hai…';
  try {
    const X = await loadXLSX(); let all = [], log = [];
    for (const f of fl){
      const wb = X.read(await f.arrayBuffer(), {cellDates:true});
      const r = KKParse.parseWorkbook(X, wb, f.name, new Date(f.lastModified || Date.now()));
      log.push(r.error ? `<span class="bad">✗ ${esc(f.name)}: ${esc(r.error)}</span>` : `✓ ${esc(f.name)}: ${r.rows.length} lines`);
      all = all.concat(r.rows);
    }
    msg.innerHTML = log.join('<br>') + `<br>Upload ho raha hai… 0 / ${all.length}`;
    for (let i = 0; i < all.length; i += 500){
      const b = all.slice(i, i + 500);
      const r = await sb.from('report_rows').upsert(b, {onConflict:'source,rn', ignoreDuplicates:true});
      if (r.error) throw r.error;
      bar.style.width = Math.round(Math.min(all.length, i + 500) / all.length * 100) + '%';
      msg.innerHTML = log.join('<br>') + `<br>Upload… ${Math.min(all.length, i + 500)} / ${all.length}`;
    }
    msg.innerHTML = log.join('<br>') + `<br><span class="ok">Ho gaya! ${all.length} lines save. Weights update ho gaye.</span>`;
    e.target.value = ''; files(); load(); fix();
  } catch (err){msg.innerHTML += `<br><span class="bad">Error: ${esc(err.message || err)}</span>`}
};

/* 2. ads + logo */
async function ads(){
  const d = (await sb.from('ads').select('*').order('sort')).data || [];
  $('#ads').innerHTML = d.length ? d.map(a => `<div>${a.kind === 'video' ? `<video src="${esc(a.url)}" muted playsinline></video>` : `<img src="${esc(a.url)}" alt="">`}<div class="r"><button class="sw${a.active ? ' on' : ''}" data-id="${a.id}" data-on="${a.active ? 1 : 0}" aria-label="active"></button><button class="mini" data-del="${a.id}" data-p="${esc(a.path || '')}">Delete</button></div></div>`).join('') : '<p class="note">Abhi koi ad nahi.</p>';
}
async function upMedia(file, folder){
  const ext = (file.name.split('.').pop() || 'bin').toLowerCase(), path = `${folder}/${Date.now()}.${ext}`;
  const r = await sb.storage.from('media').upload(path, file, {upsert:true, contentType:file.type});
  if (r.error) throw r.error;
  return {path, url:sb.storage.from('media').getPublicUrl(path).data.publicUrl};
}
$('#adFile').onchange = async e => {
  const f = e.target.files[0]; if (!f) return; const m = $('#adMsg');
  if (f.size > 8 * 1024 * 1024 * (f.type.startsWith('video') ? 1 : 0.5)){m.innerHTML = `<span class="bad">File bari hai. Image 4 MB, video 8 MB tak.</span>`; return}
  m.textContent = 'Upload ho raha hai…';
  try {const u = await upMedia(f, 'ads'); const r = await sb.from('ads').insert({kind:f.type.startsWith('video') ? 'video' : 'image', url:u.url, path:u.path, title:f.name, active:true, sort:Date.now() % 100000}); if (r.error) throw r.error; m.innerHTML = '<span class="ok">Ad add ho gaya</span>'; e.target.value = ''; ads()}
  catch (err){m.innerHTML = `<span class="bad">${esc(err.message)}</span>`}
};
$('#ads').onclick = async e => {
  const s = e.target.closest('.sw'), d = e.target.dataset.del;
  if (s){await sb.from('ads').update({active:s.dataset.on !== '1'}).eq('id', +s.dataset.id); ads()}
  if (d){if (e.target.dataset.p) await sb.storage.from('media').remove([e.target.dataset.p]); await sb.from('ads').delete().eq('id', +d); ads()}
};
async function saveSetting(k, v){settings[k] = v; const r = await sb.from('settings').upsert({k, v}); if (r.error) throw r.error}
$('#adSec').onchange = async () => {try {await saveSetting('splash', {...settings.splash, seconds:Math.max(2, Math.min(30, +$('#adSec').value || 5))}); toast('Saved')} catch (e){toast(e.message)}};
$('#logoFile').onchange = async e => {
  const f = e.target.files[0]; if (!f) return; $('#adMsg').textContent = 'Logo upload…';
  try {const u = await upMedia(f, 'logo'); await saveSetting('splash', {...settings.splash, logo:u.url}); st.set('logo', u.url); setLogo(u.url); $('#adMsg').innerHTML = '<span class="ok">Logo lag gaya</span>'} catch (err){$('#adMsg').innerHTML = `<span class="bad">${esc(err.message)}</span>`}
};

/* 3. staff */
async function staff(){
  const d = (await sb.from('profiles').select('*').order('created_at')).data || [];
  $('#staff').innerHTML = `<tr><th>Naam</th><th>Username</th><th>Active</th><th>OEM</th><th></th></tr>` + d.map(u => `<tr><td>${esc(u.full_name || '')}${u.role === 'admin' ? ' <span class="ok">(admin)</span>' : ''}</td><td>${esc(u.username)}</td><td>${u.role === 'admin' ? '—' : `<button class="sw${u.active ? ' on' : ''}" data-u="${u.id}" data-on="${u.active ? 1 : 0}" aria-label="active"></button>`}</td><td>${u.role === 'admin' ? '—' : `<button class="sw${u.oem_access ? ' on' : ''}" data-oem="${u.id}" data-on="${u.oem_access ? 1 : 0}" aria-label="OEM"></button>`}</td><td style="white-space:nowrap">${u.role === 'admin' ? '' : `<button class="mini" data-pw="${u.id}" data-n="${esc(u.username)}" style="color:var(--ink)">Password</button><button class="mini" data-del="${u.id}" data-n="${esc(u.username)}">Delete</button>`}</td></tr>`).join('');
}
$('#staff').onclick = async e => {
  const s = e.target.closest('.sw'), m = $('#sfMsg');
  if (s && s.dataset.oem){const r = await sb.from('profiles').update({oem_access:s.dataset.on !== '1'}).eq('id', s.dataset.oem); toast(r.error ? r.error.message : (s.dataset.on === '1' ? 'OEM band' : 'OEM access de diya')); return staff()}
  if (s){await sb.from('profiles').update({active:s.dataset.on !== '1'}).eq('id', s.dataset.u); return staff()}
  const pw = e.target.dataset.pw, del = e.target.dataset.del;
  if (pw){
    const row = e.target.closest('td'); if (row.querySelector('input')) return;
    row.insertAdjacentHTML('beforeend', `<div style="display:flex;gap:6px;margin-top:6px"><input type="text" placeholder="Naya password" style="height:40px;font-size:15px"><button class="btn" style="min-height:40px;padding:0 12px">OK</button></div>`);
    row.querySelector('.btn').onclick = async () => {
      const np = row.querySelector('input').value; if (np.length < 6){m.innerHTML = '<span class="bad">Password 6+ letter ka ho</span>'; return}
      const r = await sb.rpc('admin_set_password', {uid:pw, new_password:np});
      m.innerHTML = r.error ? `<span class="bad">${esc(r.error.message)}</span>` : `<span class="ok">${esc(e.target.dataset.n)} ka naya password: ${esc(np)}</span>`; staff();
    };
  }
  if (del){
    if (e.target.dataset.c !== '1'){e.target.dataset.c = '1'; e.target.textContent = 'Pakka delete?'; return}
    const r = await sb.rpc('admin_delete_staff', {uid:del});
    m.innerHTML = r.error ? `<span class="bad">${esc(r.error.message)}</span>` : `<span class="ok">${esc(e.target.dataset.n)} delete ho gaya</span>`; staff();
  }
};
$('#sfAdd').onclick = async () => {
  const name = $('#sfName').value.trim(), user = $('#sfUser').value.trim().toLowerCase(), pass = $('#sfPass').value, m = $('#sfMsg');
  if (!user || pass.length < 6){m.innerHTML = '<span class="bad">Username aur 6+ letter ka password zaroori hai</span>'; return}
  m.textContent = 'Ban raha hai…';
  try {
    const tmp = window.KK_MOCK ? window.KK_MOCK.tempClient() : supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY, {auth:{persistSession:false, autoRefreshToken:false, storageKey:'kk-tmp'}});
    const r = await tmp.auth.signUp({email:toEmail(user), password:pass, options:{data:{username:user, full_name:name}}});
    if (r.error) throw r.error;
    await wait(400);
    const u = await sb.from('profiles').update({active:true}).eq('username', user).select();
    if (u.error) throw u.error;
    m.innerHTML = `<span class="ok">Ban gaya: ${esc(user)} / ${esc(pass)} — staff ko de dein</span>`;
    $('#sfName').value = $('#sfUser').value = $('#sfPass').value = ''; staff();
  } catch (err){m.innerHTML = `<span class="bad">${esc(/registered/i.test(err.message) ? 'Ye username pehle se hai' : err.message)}</span>`}
};

/* 4. fix weights */
async function fix(){
  const q = qparse($('#fxQ').value);
  const r = q ? P.filter(p => hit(p, q)).slice(0, 25) : P.filter(p => p.fixed).slice(0, 25);
  $('#fx').innerHTML = `<tr><th>Product</th><th class="n">kg</th><th></th></tr>` + r.map(p => `<tr><td style="direction:ltr">${esc(p.name)}${p.fixed ? ' <span class="ok">(fixed)</span>' : ''}</td><td class="n"><input type="number" step="0.1" value="${p.weight}" data-k="${esc(p.key)}" style="width:96px;height:40px;font-size:15px"></td><td style="white-space:nowrap"><button class="mini" data-h="${esc(p.key)}">Hide</button>${p.fixed ? `<button class="mini" data-r="${esc(p.key)}">Reset</button>` : ''}</td></tr>`).join('');
}
let fq; $('#fxQ').oninput = () => {clearTimeout(fq); fq = setTimeout(fix, 150)};
$('#fx').onchange = async e => {const k = e.target.dataset.k; if (!k) return; const r = await sb.from('overrides').upsert({key:k, weight:+e.target.value, updated_at:new Date().toISOString()}); toast(r.error ? r.error.message : 'Weight saved'); await load(); fix()};
$('#fx').onclick = async e => {const h = e.target.dataset.h, r = e.target.dataset.r; if (h){await sb.from('overrides').upsert({key:h, hidden:true}); toast('Hidden')} if (r){await sb.from('overrides').delete().eq('key', r); toast('Reset')} if (h || r){await load(); fix()}};

/* 5. social */
/* purani app ke icons nayi app kholte hain; nayi app asli links 'social_new' se padhti hai */
const SOC = () => settings.social_new || settings.social || {};
function socForm(){const s = SOC(); $('#socF').innerHTML = Object.keys(ICON).map(k => `<div style="margin-top:10px"><label>${k[0].toUpperCase() + k.slice(1)}</label><input data-s="${k}" value="${esc(s[k] || '')}" placeholder="${k === 'whatsapp' ? '0300-1234567' : 'https://…'}"></div>`).join('')}
$('#socSave').onclick = async () => {const v = {}; $$('#socF input').forEach(i => v[i.dataset.s] = i.value.trim()); try {await saveSetting(settings.social_new ? 'social_new' : 'social', v); social(); $('#socMsg').innerHTML = '<span class="ok">Saved</span>'} catch (e){$('#socMsg').innerHTML = `<span class="bad">${esc(e.message)}</span>`}};


/* ---------- KK TV: Facebook videos ---------- */
function fbEmbed(url){
  const u = encodeURIComponent(url);
  return `https://www.facebook.com/plugins/video.php?href=${u}&show_text=false&autoplay=true&mute=true&allowfullscreen=true`;
}
function tvStop(){clearInterval(tvT); tvT = null}
const tvList = () => ((settings.fbvideos || {}).list || []);
function tv(){
  const L = tvList();
  $('#tvList').innerHTML = L.map((v, i) => `<button class="tv-it${i === tvI ? ' on' : ''}" data-i="${i}"><span class="n">${i + 1}</span><span>${esc(v.title || 'Video ' + (i + 1))}</span></button>`).join('');
  const fb = SOC().facebook;
  $('#fbPage').innerHTML = fb ? `<h3 class="tx">${esc(t('fbp'))}</h3><iframe title="Facebook page" height="560" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; web-share" src="https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(linkFor('facebook', fb))}&tabs=timeline&width=500&height=560&small_header=true&adapt_container_width=true&hide_cover=false"></iframe>` : '';
  $('#fbPage').style.display = fb ? '' : 'none';
  if (!L.length){$('#tvFrame').innerHTML = `<div class="tv-empty tx">${esc(t('tvnone'))}</div>`; $('#tvTitle').textContent = 'KK TV'; tvStop(); return}
  tvShow(tvI % L.length);
}
function tvShow(i){
  const L = tvList(); if (!L.length) return; tvI = (i + L.length) % L.length; const v = L[tvI];
  $('#tvFrame').innerHTML = `<iframe title="${esc(v.title || 'Video')}" src="${esc(fbEmbed(v.url))}" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen scrolling="no"></iframe>`;
  $('#tvTitle').textContent = v.title || 'Video ' + (tvI + 1);
  $$('#tvList .tv-it').forEach(b => b.classList.toggle('on', +b.dataset.i === tvI));
  tvStop(); const sec = Math.max(10, +((settings.fbvideos || {}).seconds) || 45); let left = sec * 10;
  $('#tvProg').style.width = '0';
  tvT = setInterval(() => {if (tvPaused) return; left--; $('#tvProg').style.width = (100 - left / (sec * 10) * 100) + '%'; if (left <= 0) tvShow(tvI + 1)}, 100);
}
const PLAY = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>', PAUSE = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
$('#tvPlay').innerHTML = PAUSE;
$('#tvPlay').onclick = () => {tvPaused = !tvPaused; $('#tvPlay').innerHTML = tvPaused ? PLAY : PAUSE};
$('#tvPrev').onclick = () => tvShow(tvI - 1); $('#tvNext').onclick = () => tvShow(tvI + 1);
$('#tvList').onclick = e => {const b = e.target.closest('.tv-it'); if (b) tvShow(+b.dataset.i)};

/* admin: Facebook videos */
function fvList(){
  const fv = settings.fbvideos || {seconds:45, list:[]}; $('#fvSec').value = fv.seconds || 45;
  $('#fvTab').innerHTML = (fv.list || []).length ? `<tr><th>#</th><th>Title</th><th>Link</th><th></th></tr>` + fv.list.map((v, i) => `<tr><td>${i + 1}</td><td>${esc(v.title || '')}</td><td style="max-width:280px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"><a href="${esc(v.url)}" target="_blank" rel="noopener">${esc(v.url)}</a></td><td style="white-space:nowrap">${i ? `<button class="mini" data-up="${i}" style="color:var(--ink)">↑</button>` : ''}<button class="mini" data-rm="${i}">Delete</button></td></tr>`).join('') : '<tr><td class="note">Abhi koi video nahi.</td></tr>';
}
async function fvSave(fv){try {await saveSetting('fbvideos', fv); fvList(); return true} catch (e){$('#fvMsg').innerHTML = `<span class="bad">${esc(e.message)}</span>`; return false}}
$('#fvAdd').onclick = async () => {
  const url = $('#fvUrl').value.trim();
  if (!/^https?:\/\/(www\.|m\.|web\.)?(facebook\.com|fb\.watch)\//i.test(url)){$('#fvMsg').innerHTML = '<span class="bad">Facebook video ya reel ka poora link daalein</span>'; return}
  const fv = {seconds:+$('#fvSec').value || 45, list:[...tvList(), {url, title:$('#fvTitle').value.trim()}]};
  if (await fvSave(fv)){$('#fvUrl').value = $('#fvTitle').value = ''; $('#fvMsg').innerHTML = '<span class="ok">Video add ho gayi — KK TV tab mein chalegi</span>'}
};
$('#fvSec').onchange = () => fvSave({...(settings.fbvideos || {list:[]}), seconds:Math.max(10, +$('#fvSec').value || 45)});
$('#fvTab').onclick = e => {
  const rm = e.target.dataset.rm, up = e.target.dataset.up, L = [...tvList()];
  if (rm != null){L.splice(+rm, 1); fvSave({...settings.fbvideos, list:L})}
  if (up != null){const i = +up; [L[i - 1], L[i]] = [L[i], L[i - 1]]; fvSave({...settings.fbvideos, list:L})}
};

/* ---------- presence: who is using the app (admin sees it) ---------- */
const devName = () => {const u = navigator.userAgent; return /Android/i.test(u) ? 'Android' : /iPhone|iPad/i.test(u) ? 'iPhone' : /Windows/i.test(u) ? 'Windows PC' : /Mac/i.test(u) ? 'Mac' : 'Other'};
async function ping(open){if (!me) return; try {await sb.rpc('kk_ping', {is_open:!!open, dev:devName()})} catch (e){}}
setInterval(() => {if (me && document.visibilityState === 'visible') ping(false)}, 60 * 1000);
document.addEventListener('visibilitychange', () => {if (me && document.visibilityState === 'visible') ping(false)});
const ago = s => {if (!s) return 'Kabhi nahi'; const m = Math.round((Date.now() - new Date(s)) / 60000); if (m < 1) return 'Abhi'; if (m < 60) return m + ' min pehle'; const hr = Math.round(m / 60); if (hr < 24) return hr + ' ghante pehle'; return Math.round(hr / 24) + ' din pehle'};
async function online(){
  if (!me || me.role !== 'admin' || !$('#onl')) return;
  const d = ((await sb.from('profiles').select('full_name,username,role,active,last_seen,last_login,login_count,device')).data || []).sort((a, b) => new Date(b.last_seen || 0) - new Date(a.last_seen || 0));
  const now = Date.now(), on = u => u.last_seen && now - new Date(u.last_seen) < 3 * 60000, today = u => u.last_seen && new Date(u.last_seen).toDateString() === new Date().toDateString();
  $('#onlSum').innerHTML = `<b style="color:#16a34a">● ${d.filter(on).length}</b> abhi online · <b>${d.filter(today).length}</b> aaj aaye · ${d.length} total users`;
  $('#onl').innerHTML = `<tr><th>Naam</th><th>Status</th><th>Last open</th><th class="n">Kitni dafa</th><th>Device</th></tr>` + d.map(u => `<tr><td>${esc(u.full_name || u.username)}${u.role === 'admin' ? ' <span class="ok">(admin)</span>' : ''}${u.active ? '' : ' <span class="bad">(band)</span>'}</td><td style="white-space:nowrap">${on(u) ? '<b style="color:#16a34a">● Online</b>' : `<span style="opacity:.75">○ ${esc(ago(u.last_seen))}</span>`}</td><td style="white-space:nowrap">${u.last_login ? esc(new Date(u.last_login).toLocaleString('en-GB', {day:'2-digit', month:'short', hour:'2-digit', minute:'2-digit'})) : '–'}</td><td class="n">${u.login_count || 0}</td><td>${esc(u.device || '–')}</td></tr>`).join('');
}
if ($('#onlR')) $('#onlR').onclick = online;
setInterval(() => {const v = $('#v-a'); if (v && v.classList.contains('on')) online()}, 30 * 1000);

/* ---------- OEM list (locked: admin + staff with OEM access, password every 20 min) ---------- */
let OEM = [], OG = '', oemUnlock = 0;
T.en.t8 = 'OEM'; T.hi.t8 = 'OEM'; T.ur.t8 = 'OEM';
async function oemOpen(){
  if (!me) return false;
  if (!(me.role === 'admin' || me.oem_access)){toast(L === 'en' ? 'No OEM access — ask admin.' : 'OEM ka access nahi — admin se baat karein'); return false}
  if (Date.now() - oemUnlock < 20 * 60 * 1000) return true;
  const ok = await gate('OEM', L === 'ur' ? 'OEM دیکھنے کے لیے اپنا پاس ورڈ ڈالیں' : L === 'en' ? 'Enter your password to open the OEM list.' : 'OEM list dekhne ke liye apna password daalein.');
  if (ok) oemUnlock = Date.now();
  return ok;
}
async function oemList(){
  const box = $('#ogrid'); if (!box) return;
  if (!OEM.length){
    box.innerHTML = typeof skel === 'function' ? skel(4) : '';
    const r = await sb.from('oem_items').select('*').order('sno').order('id');
    if (r.error){box.innerHTML = `<div class="empty">${esc(r.error.message)}</div>`; return}
    OEM = (r.data || []).map(o => ({...o, k:key(o.customer + ' ' + o.part + ' ' + (o.sections || []).map(x => x[0]).join(' '))}));
  }
  const q = $('#oq').value.trim().split(/\s+/).map(key).filter(Boolean), c = {};
  OEM.forEach(o => c[o.customer] = (c[o.customer] || 0) + 1);
  if (OG && !c[OG]) OG = '';
  $('#ochips').innerHTML = [['', t('all'), OEM.length], ...Object.keys(c).map(g => [g, g, c[g]])].map(([v, l, n]) => `<button class="chip${v === OG ? ' on' : ''}" data-g="${esc(v)}">${esc(l)}<small>${n}</small></button>`).join('');
  const r = OEM.filter(o => (!OG || o.customer === OG) && q.every(k => o.k.includes(k)));
  $('#ometa').textContent = t('found').replace('{n}', r.length);
  box.innerHTML = r.length ? r.map((o, j) => `<div class="lc" style="--d:${Math.min(j, 16) * 30}ms"><div class="lh"><div><div class="g">${esc(o.customer)}</div><div class="nm">${esc(o.part)}</div></div><span class="sec">#${esc(o.sno)}</span></div>
    <div class="lrows">${(o.sections || []).map(x => `<div class="lrw"><span class="pl">${esc(String(x[0]).replace('x', '×'))}</span><span class="pm"></span><b>${fmt(x[1], 2)}<small> kg</small></b><span></span></div>`).join('')}
    <div class="lrw otot"><span class="pl">Total</span><span class="pm">${esc(t('one'))}</span><b style="color:#d71920">${fmt(o.total, 2)}<small> kg</small></b><span></span></div></div></div>`).join('') : `<div class="empty tx">${esc(t('none'))}</div>`;
}
$('#ochips').onclick = e => {const c = e.target.closest('.chip'); if (!c) return; OG = c.dataset.g; oemList()};
let oqt; $('#oq').oninput = () => {clearTimeout(oqt); oqt = setTimeout(oemList, 120)};


/* ---------- v5b: app settings (admin A to Z), problem reports, OEM editor ---------- */
Object.assign(T.en, {rp:'Report a problem', rph:'Tell us what is wrong — the admin will see it.', rk_weight:'Wrong weight', rk_app:'App problem', rk_idea:'Suggestion', rk_other:'Other', rpprod:'Product (optional)', rpmsg:'Write the problem…', rpsend:'Send report', rpok:'Thanks! Your report reached the admin.', rpwrong:'Weight wrong? Report it', rpempty:'Please write a few words'});
Object.assign(T.hi, {rp:'Problem batayein', rph:'Kya masla hai likhein — admin tak pohanch jayega.', rk_weight:'Galat weight', rk_app:'App ka masla', rk_idea:'Mashwara', rk_other:'Kuch aur', rpprod:'Product (agar ho)', rpmsg:'Masla yahan likhein…', rpsend:'Report bhejo', rpok:'Shukriya! Report admin tak pohanch gayi.', rpwrong:'Weight ghalat hai? Batayein', rpempty:'Thora sa likh dein'});
Object.assign(T.ur, {rp:'مسئلہ بتائیں', rph:'کیا مسئلہ ہے لکھیں — ایڈمن تک پہنچ جائے گا', rk_weight:'غلط وزن', rk_app:'ایپ کا مسئلہ', rk_idea:'مشورہ', rk_other:'کچھ اور', rpprod:'پروڈکٹ (اگر ہو)', rpmsg:'مسئلہ یہاں لکھیں…', rpsend:'رپورٹ بھیجیں', rpok:'شکریہ! رپورٹ ایڈمن تک پہنچ گئی', rpwrong:'وزن غلط ہے؟ بتائیں', rpempty:'تھوڑا سا لکھ دیں'});
const APPV = [['r', 't6'], ['l', 't7'], ['p', 't2'], ['f', 't3'], ['v', 't5'], ['o', 't8'], ['sc', 'scn'], ['s1', 's1'], ['s2', 's2'], ['s3', 's3']];
const app = () => settings.app_new || settings.app || {};
const GUESTX = new Set(['c', 'o', 'sc', 'a', 's1', 's2', 's3']);
const hiddenV = v => {let g = false; try {g = isGuest() && GUESTX.has(v)} catch (e){} return g || !!((app().hide || {})[v])};
function applyApp(){
  const A = app(), r = document.documentElement, hd = A.hide || {};
  if (A.accent && /^#[0-9a-f]{6}$/i.test(A.accent)){r.style.setProperty('--red', A.accent); r.style.setProperty('--grad', `linear-gradient(135deg, ${A.accent}, color-mix(in srgb, ${A.accent} 72%, #000))`)}
  else {r.style.removeProperty('--red'); r.style.removeProperty('--grad')}
  APPV.forEach(([v]) => $$(`button[data-v="${v}"]`).forEach(b => b.classList.toggle('off', !!hd[v])));
  $$('.dr-sec.stk').forEach(e => e.classList.toggle('off', ['sc', 's1', 's2', 's3'].every(v => hd[v])));
  $('#drReport').classList.toggle('off', A.report === false);
  tind();
}
function appText(){const A = app(); if (A.sub) $$('[data-t="sub"]').forEach(e => e.textContent = A.sub); if (A.tag) $$('[data-t="tag"]').forEach(e => e.textContent = A.tag)}

let rpKind = 'weight';
function reportOpen(prod){
  close(); drawer(false); if (prod) rpKind = 'weight';
  $('#sheet').innerHTML = `<div class="sh-h"><div><div class="g tx">KORANGI KAMANI</div><h2 class="tx" style="direction:inherit">${esc(t('rp'))}</h2></div><button class="ib sm" id="rpx" aria-label="Close">${ic('x', 18)}</button></div>
    <p class="note tx" style="margin:6px 0 14px">${esc(t('rph'))}</p>
    <div class="rpk">${['weight', 'app', 'idea', 'other'].map(k => `<button class="chip${k === rpKind ? ' on' : ''} tx" data-k="${k}">${esc(t('rk_' + k))}</button>`).join('')}</div>
    <label class="tx">${esc(t('rpprod'))}</label><input id="rpP" value="${esc(prod || '')}" autocomplete="off" style="direction:ltr">
    <div style="height:12px"></div><textarea id="rpM" rows="4" placeholder="${esc(t('rpmsg'))}"></textarea>
    <div class="err bad tx" id="rpE" style="min-height:22px;margin:6px 0"></div>
    <button class="btn full tx" id="rpS">${esc(t('rpsend'))}</button>`;
  $('#ov').classList.add('on');
  $('#rpx').onclick = close;
  $$('.rpk .chip').forEach(b => b.onclick = () => {rpKind = b.dataset.k; $$('.rpk .chip').forEach(x => x.classList.toggle('on', x === b))});
  $('#rpS').onclick = async () => {
    const m = $('#rpM').value.trim(); if (!m){$('#rpE').textContent = t('rpempty'); return}
    $('#rpS').disabled = true;
    const r = await sb.from('problem_reports').insert({kind:rpKind, product:$('#rpP').value.trim() || null, message:m.slice(0, 2000), username:me ? (me.full_name || me.username) : '', device:devName()});
    $('#rpS').disabled = false;
    if (r.error){$('#rpE').textContent = r.error.message; return}
    close(); toast(t('rpok'));
  };
  setTimeout(() => {const x = $('#rpM'); if (x) x.focus()}, 80);
}
$('#drReport').onclick = () => reportOpen('');

/* admin: problem reports */
async function rpList(){
  const box = $('#rpList'); if (!box) return;
  const r = await sb.from('problem_reports').select('*').neq('kind', 'guest').order('created_at', {ascending:false}).limit(100);
  const d = r.data || [], open = d.filter(x => x.status === 'open').length;
  $('#rpCount').textContent = open ? open + ' open' : '';
  box.innerHTML = d.length ? d.map(x => `<div class="rpi${x.status === 'done' ? ' done' : ''}"><div class="rpt"><span class="rpb k-${esc(x.kind)}">${esc(T.hi['rk_' + x.kind] || x.kind)}</span><b>${esc(x.username || '')}</b><small>${esc(ago(x.created_at))}${x.device ? ' · ' + esc(x.device) : ''}</small></div>${x.product ? `<div class="rpp">${esc(x.product)}</div>` : ''}<p>${esc(x.message)}</p><div class="rpa"><button class="mini" data-rd="${x.id}" data-s="${x.status}" style="color:var(--ink)">${x.status === 'done' ? '↺ Dobara kholo' : '✓ Hal ho gaya'}</button><button class="mini" data-rx="${x.id}">Delete</button></div></div>`).join('') : '<p class="note">Abhi koi report nahi aayi.</p>';
}
$('#rpR').onclick = rpList;
$('#rpList').onclick = async e => {
  const d = e.target.dataset;
  if (d.rd){await sb.from('problem_reports').update({status:d.s === 'done' ? 'open' : 'done'}).eq('id', +d.rd); rpList()}
  if (d.rx){if (d.c !== '1'){e.target.dataset.c = '1'; e.target.textContent = 'Pakka?'; return} await sb.from('problem_reports').delete().eq('id', +d.rx); rpList()}
};

/* admin: app settings A to Z */
function appForm(){
  const A = app(), hd = A.hide || {};
  $('#apSub').value = A.sub || ''; $('#apTag').value = A.tag || ''; $('#apAcc').value = A.accent || '#d4161c';
  $('#apTabs').innerHTML = APPV.map(([v, k]) => `<div class="aprow"><span>${esc(T.hi[k] || k)}</span><button type="button" class="sw${hd[v] ? '' : ' on'}" data-av="${v}" aria-label="${esc(T.hi[k] || k)}"></button></div>`).join('')
    + `<div class="aprow"><span>${esc(T.hi.rp)} (button)</span><button type="button" class="sw${A.report === false ? '' : ' on'}" data-av="report" aria-label="report"></button></div>`;
  $('#apStock').innerHTML = STK.map(([id]) => `<div style="margin-top:12px"><label>${esc(T.hi[id])} — screen ka message</label><textarea data-as="${id}" rows="2" placeholder="${esc(T.hi.wipd.replace('{x}', T.hi[id]))}">${esc((A.stock || {})[id] || '')}</textarea></div>`).join('');
}
$('#apTabs').onclick = e => {const b = e.target.closest('.sw'); if (b) b.classList.toggle('on')};
$('#apReset').onclick = () => {$('#apAcc').value = '#d4161c'};
$('#apSave').onclick = async () => {
  const hide = {}; let report = true;
  $$('#apTabs .sw').forEach(b => {if (b.dataset.av === 'report') report = b.classList.contains('on'); else if (!b.classList.contains('on')) hide[b.dataset.av] = true});
  const stock = {}; $$('#apStock textarea').forEach(x => {if (x.value.trim()) stock[x.dataset.as] = x.value.trim()});
  const acc = $('#apAcc').value.toLowerCase();
  const v = {sub:$('#apSub').value.trim(), tag:$('#apTag').value.trim(), accent:acc === '#d4161c' ? '' : acc, hide, stock, report};
  try {await saveSetting(settings.app_new ? 'app_new' : 'app', v); applyApp(); lang(); $('#apMsg').innerHTML = '<span class="ok">Save ho gaya ✓ — baqi sab ke phone pe app dobara kholne pe lag jayega</span>'}
  catch (e){$('#apMsg').innerHTML = `<span class="bad">${esc(e.message)}</span>`}
};

/* admin: OEM list editor */
let OA = [];
async function oemAdmin(){const r = await sb.from('oem_items').select('*').order('sno').order('id'); OA = r.data || []; oaDraw()}
const secTxt = s => (s || []).map(x => x[0] + ':' + x[1]).join(', ');
const secParse = s => String(s).split(/[,\n]+/).map(x => x.trim()).filter(Boolean).map(x => {const m = x.match(/^(\d+\s*[x×*]\s*\d+)\s*[:=]\s*(\d+(?:\.\d+)?)$/i); return m ? [m[1].replace(/\s+/g, '').replace(/[×*X]/, 'x'), +m[2]] : null});
const secSum = sec => +sec.reduce((s, x) => s + x[1], 0).toFixed(2);
function oaDraw(){
  const q = ($('#oaQ').value || '').trim().toUpperCase();
  const r = OA.filter(o => !q || (o.customer + ' ' + o.part).toUpperCase().includes(q)).slice(0, 80);
  $('#oaT').innerHTML = `<tr><th>#</th><th>Customer</th><th>Part</th><th>Sections (size:kg)</th><th class="n">Total kg</th><th></th></tr>` + r.map(o => `<tr data-id="${o.id}"><td><input data-f="sno" type="number" value="${o.sno}" style="width:64px"></td><td><input data-f="customer" value="${esc(o.customer)}" style="min-width:140px"></td><td><input data-f="part" value="${esc(o.part)}" style="min-width:230px"></td><td><input data-f="sections" value="${esc(secTxt(o.sections))}" style="min-width:210px"></td><td class="n"><input data-f="total" type="number" step="0.01" value="${o.total}" style="width:96px"></td><td style="white-space:nowrap"><button class="mini" data-os="${o.id}" style="color:var(--ink)">Save</button><button class="mini" data-od="${o.id}">Delete</button></td></tr>`).join('');
}
$('#oaQ').oninput = oaDraw;
$('#oaT').onclick = async e => {
  const d = e.target.dataset, tr = e.target.closest('tr'), m = $('#oaMsg'); if (!tr || !(d.os || d.od)) return;
  const row = f => tr.querySelector(`[data-f="${f}"]`).value;
  if (d.os){
    const sec = secParse(row('sections')); if (!sec.length || sec.some(x => !x)){m.innerHTML = '<span class="bad">Sections is tarah likhein: 70x10:64.92, 70x11:13.97</span>'; return}
    const r = await sb.from('oem_items').update({sno:+row('sno') || 0, customer:row('customer').trim(), part:row('part').trim(), sections:sec, total:+row('total') || secSum(sec)}).eq('id', +d.os);
    m.innerHTML = r.error ? `<span class="bad">${esc(r.error.message)}</span>` : '<span class="ok">Save ho gaya ✓</span>'; OEM = []; oemAdmin();
  }
  if (d.od){
    if (d.c !== '1'){e.target.dataset.c = '1'; e.target.textContent = 'Pakka?'; return}
    const r = await sb.from('oem_items').delete().eq('id', +d.od); m.innerHTML = r.error ? `<span class="bad">${esc(r.error.message)}</span>` : 'Delete ho gaya'; OEM = []; oemAdmin();
  }
};
$('#oaAdd').onclick = async () => {
  const m = $('#oaMsg'), sec = secParse($('#oaS').value), cu = $('#oaC').value.trim(), pa = $('#oaP').value.trim();
  if (!cu || !pa || !sec.length || sec.some(x => !x)){m.innerHTML = '<span class="bad">Customer, part aur sections (jaise 70x10:64.92, 70x11:13.97) zaroori hain</span>'; return}
  const sno = OA.reduce((mx, o) => Math.max(mx, o.sno), 0) + 1;
  const r = await sb.from('oem_items').insert({sno, customer:cu, part:pa, sections:sec, total:+$('#oaW').value || secSum(sec)});
  if (r.error){m.innerHTML = `<span class="bad">${esc(r.error.message)}</span>`; return}
  ['#oaC', '#oaP', '#oaS', '#oaW'].forEach(s => $(s).value = ''); m.innerHTML = '<span class="ok">Add ho gaya ✓</span>'; OEM = []; oemAdmin();
};


/* ---------- v5c: motion & depth ---------- */
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* v50: naqli touch effects band — click par phailne wale gol ripple aur mouse ke saath cards ka 3D jhukna hata diya */
function bnind(){
  const nav = $('#bnav'), b = $('#bnav button.on'), i = $('#bind'); if (!nav || !i) return;
  if (!b || !b.offsetWidth){i.style.opacity = 0; return}
  const p = b.querySelector('.pi'), pr = p.getBoundingClientRect(), nr = nav.getBoundingClientRect();
  i.style.width = pr.width + 'px'; i.style.transform = `translateX(${pr.left - nr.left - nav.clientLeft}px)`; i.style.opacity = 1;
}
addEventListener('resize', () => bnind());
addEventListener('scroll', () => document.body.classList.toggle('scrolled', scrollY > 6), {passive:true});
$$('#drawer .dr-nav > *').forEach((e, i) => e.style.setProperty('--i', i));


/* ---------- v5d: staff chat ---------- */
Object.assign(T.en, {chat:'Chat', chmine:'My chats', chevery:'All chats', chgrp:'All staff (group)', chsay:'Type a message…', chpick:'Pick someone to start chatting', chnone:'No messages yet — say salam!', chon:'Online', chlast:'Last seen', chro:'Admin view — only you can see this', chtoday:'Today', chyday:'Yesterday', chno:'No chats yet'});
Object.assign(T.hi, {chat:'Chat', chmine:'Meri chats', chevery:'Sab chats', chgrp:'Sab staff (group)', chsay:'Message likhein…', chpick:'Kisi ko chunein aur baat shuru karein', chnone:'Abhi koi message nahi — salam karein!', chon:'Online', chlast:'Akhri baar', chro:'Admin view — ye sirf aap dekh rahe hain', chtoday:'Aaj', chyday:'Kal', chno:'Abhi koi chat nahi'});
Object.assign(T.ur, {chat:'چیٹ', chmine:'میری چیٹس', chevery:'سب چیٹس', chgrp:'سب اسٹاف (گروپ)', chsay:'پیغام لکھیں…', chpick:'کسی کو چنیں اور بات شروع کریں', chnone:'ابھی کوئی پیغام نہیں — سلام کریں!', chon:'آن لائن', chlast:'آخری بار', chro:'ایڈمن ویو — یہ صرف آپ دیکھ رہے ہیں', chtoday:'آج', chyday:'کل', chno:'ابھی کوئی چیٹ نہیں'});
APPV.push(['c', 'chat']);
let CP = [], CI = {}, CA = [], chConv = null, chRO = false, chMode = 'me', chLast = null, chBusy = false;
const meId = () => me && me.id;
const convFor = id => [meId(), id].sort().join(':');
const pBy = id => CP.find(p => p.id === id);
let NN = {}, chOther = null, CG = [];
const pName = id => id === meId() ? (me.full_name || me.username) : (NN[id] || (pBy(id) || {}).name || 'User');
const isOn = s => s && Date.now() - new Date(s) < 3 * 60000;
const hm = s => new Date(s).toLocaleTimeString('en-GB', {hour:'2-digit', minute:'2-digit'});
function dayLbl(s){const d = new Date(s), n = new Date(), y = new Date(Date.now() - 864e5); return d.toDateString() === n.toDateString() ? t('chtoday') : d.toDateString() === y.toDateString() ? t('chyday') : d.toLocaleDateString('en-GB', {day:'numeric', month:'short'})}
function when(s){if (!s) return ''; const d = new Date(s); return d.toDateString() === new Date().toDateString() ? hm(s) : dayLbl(s)}
async function chatLoad(){
  if (!me) return;
  try {const [p, i] = await Promise.all([sb.rpc('chat_people'), sb.rpc('chat_inbox')]); CP = p.data || []; try {const gg = await sb.rpc('chat_my_groups'); CG = gg.data || []} catch (e){} try {const nn = await sb.from('chat_nicknames').select('target,name'); NN = Object.fromEntries((nn.data || []).map(x => [x.target, x.name]))} catch (e){} CP.forEach(x => {x.real = x.real || x.name; x.name = NN[x.id] || x.real}); CI = Object.fromEntries((i.data || []).map(x => [x.conv, x])); chBadge()} catch (e){}
}
function chBadge(){
  const n = Object.values(CI).reduce((s, x) => s + (x.conv === chConv && $('#v-c').classList.contains('on') ? 0 : (x.unread || 0)), 0);
  $$('.chb').forEach(b => {b.textContent = n > 99 ? '99+' : n; b.classList.toggle('hide', !n)});
}
const avatar = (name, grp, on) => `<span class="ch-av${grp ? ' grp' : ''}">${grp ? ic('users', 20) : esc((String(name).trim()[0] || '?').toUpperCase())}${on ? '<i></i>' : ''}</span>`;
async function chatOpen(){await chatLoad(); chList(); if (chConv) chThread(chConv, chRO, true); else chEmpty()}
function chEmpty(){$('#chThread').innerHTML = `<div class="ch-empty"><div>${ic('chat', 40)}<p class="tx">${esc(t('chpick'))}</p></div></div>`; $('#chat').classList.remove('open')}
async function chList(){
  $$('#chMode button').forEach(b => b.classList.toggle('on', b.dataset.m === chMode));
  const box = $('#chItems');
  if (chMode === 'all' && me.role === 'admin'){
    const r = await sb.rpc('chat_all_convs'); CA = r.data || [];
    box.innerHTML = CA.length ? CA.map(x => `<button class="ch-it${x.conv === chConv ? ' on' : ''}" data-cv="${esc(x.conv)}" data-ro="1"><span class="ch-av eye">${ic('eye', 18)}</span><span class="ch-mid"><b>${esc(x.a_name)} ↔ ${esc(x.b_name)}</b><small>${esc(x.last_body || '')}</small></span><span class="ch-end">${esc(when(x.last_at))}<span class="ch-c">${x.n}</span></span></button>`).join('') : `<p class="note tx" style="text-align:center;padding:20px">${esc(t('chno'))}</p>`;
    return;
  }
  const g = CI.all || {}, rows = [{conv:'all', name:t('chgrp'), grp:1, last:g}, ...CG.map(x => ({conv:'g:' + x.id, name:x.name, grp:1, g:x, last:CI['g:' + x.id] || {}})), ...CP.map(p => ({conv:convFor(p.id), name:p.name, p, last:CI[convFor(p.id)] || {}}))];
  rows.sort((x, y) => (x.conv === 'all' ? -1 : y.conv === 'all' ? 1 : 0) || (new Date(y.last.last_at || 0) - new Date(x.last.last_at || 0)) || String(x.name).localeCompare(y.name));
  box.innerHTML = rows.map(x => {const l = x.last, pre = l.last_body ? (l.last_sender === meId() ? '✓ ' : x.grp && l.last_sender ? pName(l.last_sender).split(' ')[0] + ': ' : '') + l.last_body : (x.p ? (x.p.role === 'admin' ? 'Admin' : 'Staff') : '');
    return `<button class="ch-it${x.conv === chConv ? ' on' : ''}" data-cv="${esc(x.conv)}">${avatar(x.name, x.grp, x.p && isOn(x.p.last_seen))}<span class="ch-mid"><b class="tx">${esc(x.name)}</b><small>${esc(pre)}</small></span><span class="ch-end">${esc(when(l.last_at))}${l.unread && x.conv !== chConv ? `<span class="ch-n">${l.unread}</span>` : ''}</span></button>`}).join('');
}
window.KK_chRows = () => [{conv:'all', name:t('chgrp'), grp:1, last:CI.all || {}}, ...CG.map(x => ({conv:'g:' + x.id, name:x.name, grp:1, last:CI['g:' + x.id] || {}})), ...CP.map(p => ({conv:convFor(p.id), name:p.name, p, last:CI[convFor(p.id)] || {}}))];
$('#chItems').onclick = e => {const b = e.target.closest('.ch-it'); if (b) chThread(b.dataset.cv, !!b.dataset.ro)};
$('#chMode').onclick = e => {const b = e.target.closest('button'); if (!b) return; chMode = b.dataset.m; chConv = null; chEmpty(); chList()};
async function chThread(conv, ro, keep){
  const same = conv === chConv && !!ro === chRO && keep;
  chConv = conv; chRO = !!ro;
  let title, sub = '', av;
  if (conv === 'all'){title = t('chgrp'); sub = CP.length + 1 + ' members'; av = avatar('', 1)}
  else if (conv.startsWith('g:')){const G = CG.find(x => 'g:' + x.id === conv) || {name:'Group', members:[]}; title = G.name; sub = (G.members || []).map(id => id === meId() ? 'Aap' : pName(id).split(' ')[0]).join(', '); av = avatar('', 1)}
  else if (ro){const x = CA.find(x => x.conv === conv) || {}; title = (x.a_name || '') + ' ↔ ' + (x.b_name || ''); sub = t('chro'); av = `<span class="ch-av eye">${ic('eye', 18)}</span>`}
  else {const other = conv.split(':').find(x => x !== meId()), p = pBy(other) || {}; title = p.name || 'User'; chOther = other; sub = isOn(p.last_seen) ? t('chon') : p.last_seen ? t('chlast') + ' ' + ago(p.last_seen) : ''; av = avatar(title, 0, isOn(p.last_seen))}
  if (!same){
    chLast = null;
    $('#chThread').innerHTML = `<div class="ch-h"><button class="ib sm ch-back" id="chBack" aria-label="Back">${ic('arrowLeft', 18)}</button>${av}<div class="ch-ht"><b class="tx">${esc(title)}</b><small class="tx${sub === t('chon') ? ' on' : ''}">${esc(sub)}</small></div>${conv.startsWith('g:') && !ro ? `<button class="ib sm ch-ren" id="chGset" title="Group settings" aria-label="Group settings">⚙️</button>` : conv !== 'all' && !ro ? `<button class="ib sm ch-ren" id="chRen" title="Naam badlein" aria-label="Rename">✏️</button>` : ''}</div>
      <div class="ch-msgs" id="chMsgs"><div class="ch-loading">${typeof skel === 'function' ? '' : ''}</div></div>
      ${ro ? `<div class="ch-ro tx">${ic('eye', 14)} ${esc(t('chro'))}</div>` : `<form class="ch-form" id="chForm"><textarea id="chIn" rows="1" maxlength="1000" placeholder="${esc(t('chsay'))}"></textarea><button class="btn" aria-label="Send">${ic('send', 20)}</button></form>`}`;
    $('#chBack').onclick = () => {chConv = null; chEmpty(); chList()};
    if ($('#chRen')) $('#chRen').onclick = () => chRename(chOther);
    if ($('#chGset')) $('#chGset').onclick = () => grpForm(CG.find(x => 'g:' + x.id === chConv));
    if (!ro){
      const inp = $('#chIn');
      inp.oninput = () => {inp.style.height = 'auto'; inp.style.height = Math.min(120, inp.scrollHeight) + 'px'};
      inp.onkeydown = e => {if (e.key === 'Enter' && !e.shiftKey && matchMedia('(pointer: fine)').matches){e.preventDefault(); $('#chForm').requestSubmit()}};
      $('#chForm').onsubmit = async e => {
        e.preventDefault(); const body = inp.value.trim(); if (!body) return;
        inp.value = ''; inp.style.height = ''; inp.focus();
        const r = await sb.from('chat_messages').insert({conv:chConv, body}).select('id').single();
        if (r.error){toast(r.error.message); inp.value = body; return}
        if (r.data && r.data.id && sb.functions) sb.functions.invoke('chat-push', {body:{id:r.data.id}}).catch(() => {});
        chPull();
      };
    }
  }
  $('#chat').classList.add('open');
  $$('#chItems .ch-it').forEach(b => b.classList.toggle('on', b.dataset.cv === conv));
  await chPull();
}
/* v49: voice message columns (purane database par khud basic columns pe aa jata hai) */
const VN_BASIC = 'id,conv,sender,body,created_at'; let VN_COLS = VN_BASIC + ',kind,media,dur', VN_OK = true;
async function chPull(){
  if (!chConv || chBusy) return; chBusy = true;
  try {
    const conv = chConv;
    let q = sb.from('chat_messages').select(VN_COLS).eq('conv', conv);
    const r = chLast ? await q.gt('created_at', chLast).order('created_at', {ascending:true}) : await q.order('created_at', {ascending:false}).limit(150);
    if (conv !== chConv) return;
    let d = r.data || []; if (!chLast) d = d.reverse();
    const box = $('#chMsgs'); if (!box) return;
    if (!chLast){box.innerHTML = d.length ? '' : `<div class="ch-empty sm tx">${esc(t('chnone'))}</div>`; box._day = ''}
    if (d.length){
      const atEnd = box.scrollHeight - box.scrollTop - box.clientHeight < 80, empty = box.querySelector('.ch-empty'); if (empty) empty.remove();
      const showWho = conv === 'all' || conv.startsWith('g:') || chRO;
      box.insertAdjacentHTML('beforeend', d.map(m => {const dl = dayLbl(m.created_at), day = dl !== box._day ? `<div class="ch-day tx">${esc(dl)}</div>` : ''; box._day = dl; const mine = m.sender === meId() && !chRO;
        return day + `<div class="bub ${mine ? 'me' : 'them'}">${showWho && !mine ? `<span class="who">${esc(pName(m.sender))}</span>` : ''}${m.kind === 'voice' && m.media ? vnHtml(m) : esc(m.body)}<time>${hm(m.created_at)}${mine ? `<i class="tk sent" data-ts="${esc(m.created_at)}"></i>` : ''}</time></div>`}).join(''));
      chLast = d[d.length - 1].created_at;
      if (atEnd || d.some(m => m.sender === meId())) box.scrollTop = box.scrollHeight;
      if (!chRO){try {await sb.from('chat_reads').upsert({user_id:meId(), conv, last_read:new Date().toISOString()}, {onConflict:'user_id,conv'})} catch (e){} if (CI[conv]) CI[conv].unread = 0; chBadge()}
    } else if (!chRO && CI[conv] && CI[conv].unread){try {await sb.from('chat_reads').upsert({user_id:meId(), conv, last_read:new Date().toISOString()}, {onConflict:'user_id,conv'})} catch (e){} CI[conv].unread = 0; chBadge()}
  } finally {chBusy = false}
}
setInterval(() => {if (me && !document.hidden && chConv && $('#v-c').classList.contains('on')) chPull()}, 4000);
setInterval(async () => {if (!me || document.hidden) return; await chatLoad(); if ($('#v-c').classList.contains('on')) chList()}, 20000);

/* ---------- Supply chain v2: one-page sync (Factory ↔ shops) — orders, stock, baat-cheet, live ---------- */
const SCS = {requested:['Request', '#d97706'], accepted:['Accept', '#2563eb'], production:['Production', '#7c3aed'], dispatched:['Rawana', '#0891b2'], received:['Mil gaya', '#16a34a'], cancelled:['Cancel', '#6b7280']};
const SCFLOW = ['requested', 'accepted', 'production', 'dispatched', 'received'];
const SCV = {s1:'factory', s2:'mega', s3:'lee'};
let SCL = [], SCO = [], SCST = [], SCM = [], SCLOG = [], SCEV = [], scTab = st.get('sctab', 'orders'), scOTab = 'active', scLoc = st.get('scloc', ''), scBusy = false, scRT = null, scLoaded = 0, scSeen = st.get('scseen', 0), scTo = 'all';
const scName = id => (SCL.find(l => l.id === id) || {}).name || id || '';
const scWho = id => {if (me && id === me.id) return 'Aap'; const p = (CP || []).find(p => p.id === id); return p ? p.name : 'Staff'};
const scW = k => {const p = P.find(p => p.key === k); return p ? +p.weight || 0 : 0};
const scAgo = s => {const m = Math.round((Date.now() - new Date(s)) / 60000); return m < 1 ? 'abhi' : m < 60 ? m + ' min' : m < 1440 ? Math.round(m / 60) + ' ghante' : new Date(s).toLocaleDateString('en-GB', {day:'numeric', month:'short'})};
const scOpenO = o => !['received', 'cancelled'].includes(o.status);
const scIco = id => {const l = SCL.find(l => l.id === id); return ic(l && l.kind === 'factory' ? 'factory' : id === 'lee' ? 'building' : 'store', 18)};
const scPush = (kind, id) => {try {if (sb.functions && id) sb.functions.invoke('sc-push', {body:{kind, id}}).catch(() => {})} catch (e){}};
const scVib = n => {try {navigator.vibrate && navigator.vibrate(n)} catch (e){}};

/* product search: "hino 90x14 18" → har token key/name mein ho */
const scTok = s => (String(s || '').toUpperCase().replace(/SPACERS?|SPCR/g, 'SP').match(/[A-Z]+|\d+(?:\.\d+)?/g) || []).map(x => /^\d/.test(x) ? String(+x) : x);
function scSearch(q, n = 8){
  const qt = scTok(q); if (!qt.length) return [];
  const out = [];
  for (const p of P){
    const kt = (p.key || '').split(' '), nm = String(p.name).toUpperCase(); let ok = true, sc = 0;
    for (const t of qt){const i = kt.indexOf(t); if (i >= 0) sc += 3; else if (nm.includes(t)) sc += 1; else {ok = false; break}}
    if (!ok) continue; if (nm.startsWith(qt[0])) sc += 2; sc += Math.min(3, Math.log10(1 + (+p.made || 0)));
    out.push([sc, p]);
  }
  return out.sort((a, b) => b[0] - a[0]).slice(0, n).map(x => x[1]);
}

async function scLoad(force){
  if (!me) return;
  if (!force && Date.now() - scLoaded < 4000) return;
  const [l, o, s, m, g, e] = await Promise.all([
    sb.from('sc_locations').select('*').order('sort'),
    sb.from('sc_orders').select('*').order('created_at', {ascending:false}).limit(300),
    sb.from('sc_stock').select('*').order('product_name'),
    sb.from('sc_msgs').select('*').order('at', {ascending:false}).limit(200),
    sb.from('sc_stock_log').select('*').order('at', {ascending:false}).limit(120),
    sb.from('sc_events').select('*').order('at', {ascending:false}).limit(200)]);
  if (l.error) throw l.error;
  SCL = l.data || []; SCO = o.data || []; SCST = s.data || []; SCM = m.data || []; SCLOG = g.data || []; SCEV = e.data || []; scLoaded = Date.now();
  if (!(CP || []).length) try {const p = await sb.rpc('chat_people'); CP = p.data || []} catch (x){}
  if (!scLoc && me.sc_loc) {scLoc = me.sc_loc; st.set('scloc', scLoc)}
  scLive(); scBadge();
}
/* realtime: sab screens par foran update */
function scLive(){
  if (scRT || !sb.channel) return;
  let t = null; const redraw = () => {clearTimeout(t); t = setTimeout(() => {scBadge(); scRedraw()}, 350)};
  const up = (arr, row, key) => {const i = arr.findIndex(x => key(x) === key(row)); if (i >= 0) arr[i] = row; else arr.unshift(row)};
  try {
    scRT = sb.channel('kk-sc')
      .on('postgres_changes', {event:'*', schema:'public', table:'sc_orders'}, p => {
        if (p.eventType === 'DELETE') SCO = SCO.filter(o => o.id !== p.old.id); else {
          const isNew = p.eventType === 'INSERT' && !SCO.some(o => o.id === p.new.id); up(SCO, p.new, x => x.id);
          if (p.new.created_by !== (me && me.id) && (!scLoc || [p.new.from_loc, p.new.to_loc].includes(scLoc))){toast((isNew ? '📦 Naya order: ' : '🔄 ' + (SCS[p.new.status] || [p.new.status])[0] + ': ') + p.new.product_name); scVib([20, 40, 20])}
        } redraw()})
      .on('postgres_changes', {event:'*', schema:'public', table:'sc_stock'}, p => {if (p.eventType !== 'DELETE'){up(SCST, p.new, x => x.loc + '|' + x.product_key)} redraw()})
      .on('postgres_changes', {event:'INSERT', schema:'public', table:'sc_msgs'}, p => {if (!SCM.some(m => m.id === p.new.id)) SCM.unshift(p.new); if (p.new.by_user !== (me && me.id)){toast('💬 ' + scWho(p.new.by_user) + ': ' + p.new.body.slice(0, 60)); scVib(15)} redraw(); scThreadRefresh(p.new.order_id)})
      .on('postgres_changes', {event:'INSERT', schema:'public', table:'sc_events'}, p => {if (!SCEV.some(e => e.id === p.new.id)) SCEV.unshift(p.new); redraw()})
      .subscribe(s => {const d = $('#scLive'); if (d) d.classList.toggle('on', s === 'SUBSCRIBED')});
  } catch (e){scRT = null}
}
function scRedraw(){
  if ($('#v-sc') && $('#v-sc').classList.contains('on')) scDraw();
  for (const v of Object.keys(SCV)) if ($('#v-' + v) && $('#v-' + v).classList.contains('on')) stockDraw(v, SCV[v], (($('#v-' + v).querySelector('.sc-q') || {}).value) || '');
  if ($('#scSheet') && $('#scSheet').classList.contains('on') && $('#scSheet').dataset.o) scDetail($('#scSheet').dataset.o, true);
  if (window.KK_home && $('#v-h') && $('#v-h').classList.contains('on')) KK_home();
}
/* badge: mere liye naye kaam */
function scMine(){return SCO.filter(o => scOpenO(o) && (!scLoc ? true : (o.to_loc === scLoc && ['requested', 'accepted', 'production'].includes(o.status)) || (o.from_loc === scLoc && o.status === 'dispatched')))}
function scBadge(){
  const n = scMine().length, nm = SCM.filter(m => new Date(m.at).getTime() > scSeen && m.by_user !== (me && me.id)).length;
  $$('.sc-bdg').forEach(b => {b.textContent = n + nm; b.classList.toggle('hide', !(n + nm))});
}
function stockViews(){for (const id of Object.keys(SCV)){const el = $('#v-' + id); if (el && !el.dataset.sc) el.innerHTML = `<div class="sc-load"><div class="sc-spin"></div>Load ho raha hai…</div>`}}
const scErr = (el, e) => {el.innerHTML = `<div class="card" style="margin-top:14px"><p class="bad">Data load nahi hua: ${esc(e.message || e)}</p><button class="btn full sc-retry">Dobara try karo</button></div>`; el.querySelector('.sc-retry').onclick = () => {el.dataset.sc = ''; view(el.id.slice(2))}};

/* ---------- stock page (Factory / Mega / Lee) ---------- */
async function stockOpen(v){
  const el = $('#v-' + v); if (!el) return;
  try {await scLoad()} catch (e){scErr(el, e); return}
  el.dataset.sc = 1; stockDraw(v, SCV[v], '');
}
function stockDraw(v, loc, q){
  const el = $('#v-' + v); if (!el) return;
  const rows = SCST.filter(r => r.loc === loc), ql = q.trim();
  const qt = scTok(ql), shown = rows.filter(r => !qt.length || qt.every(t => (r.product_key || '').split(' ').includes(t) || r.product_name.toUpperCase().includes(t))).sort((a, b) => (a.qty === 0) - (b.qty === 0) || b.qty - a.qty);
  const tq = rows.reduce((s, r) => s + r.qty, 0), tw = rows.reduce((s, r) => s + r.qty * scW(r.product_key), 0), zero = rows.filter(r => !r.qty).length;
  const act = SCO.filter(o => (o.from_loc === loc || o.to_loc === loc) && scOpenO(o));
  const hist = SCLOG.filter(h => h.loc === loc).slice(0, 25);
  const focus = document.activeElement && document.activeElement.classList.contains('sc-q');
  el.innerHTML = `<header class="pg-h"><button class="pg-b" type="button" aria-label="Home">${ic('arrowLeft', 18)}</button><div><h1>${esc(scName(loc))}</h1><p><span class="sc-dotlive" id="scLive2"></span> Stock · live</p></div></header>
  <div class="sc-hero">${scIco(loc)}<div><small>Kul stock</small><b>${fmt(tq, 0)} <i>pcs</i></b><span>${fmt(tw / 1000, 2)} ton andazan · ${fmt(rows.length, 0)} products${zero ? ` · <em>${zero} khatam</em>` : ''}</span></div></div>
  <button class="sc-big" type="button" data-addstock="${loc}">${ic('box', 22)}<span><b>Stock likho</b><small>Ginti, aaya (+) ya gaya (−) — tez tareeqa</small></span><i>＋</i></button>
  <div class="sbox"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input class="sc-q" type="search" placeholder="Is jagah ke stock mein dhoondo…" value="${esc(q)}"></div>
  <div class="sc-list">${shown.length ? shown.map(r => `<div class="sc-it${r.qty ? '' : ' zero'}" data-k="${esc(r.product_key)}"><div class="sc-n"><b>${esc(r.product_name)}</b><small>${r.qty ? (scW(r.product_key) ? fmt(r.qty * scW(r.product_key), 0) + ' kg · ' : '') : '<em>Khatam</em> · '}${esc(scAgo(r.updated_at))}</small></div><div class="sc-step"><button data-d="-1" aria-label="kam">−</button><span>${fmt(r.qty, 0)}</span><button data-d="1" aria-label="zyada">+</button></div></div>`).join('') : `<div class="sc-empty">${ic('box', 34)}<p>${rows.length ? 'Kuch nahi mila' : 'Abhi is jagah ka stock nahi likha gaya.'}</p>${rows.length ? '' : `<button class="btn" data-addstock="${loc}">Pehla stock likho</button>`}</div>`}</div>
  ${act.length ? `<h3 class="sc-h3">Chalte orders <span>${act.length}</span></h3>${act.map(scCard).join('')}` : ''}
  ${hist.length ? `<details class="sc-histbox"><summary>Stock ki tareekh (aakhri ${hist.length})</summary>${hist.map(h => `<div><b>${esc(h.product_name)}</b><span>${h.old_qty == null ? 'naya' : fmt(h.old_qty, 0)} → <b>${fmt(h.new_qty, 0)}</b> <em class="${h.old_qty == null || h.new_qty >= h.old_qty ? 'up' : 'dn'}">${h.old_qty == null ? '' : (h.new_qty >= h.old_qty ? '+' : '') + fmt(h.new_qty - h.old_qty, 0)}</em></span><small>${esc(scWho(h.by_user))} · ${esc(scAgo(h.at))}</small></div>`).join('')}</details>` : ''}
  <button class="btn dark full sc-goall" style="margin-top:14px">${ic('chart', 18)} Supply chain — poori chain</button>`;
  el.querySelector('.pg-b').onclick = () => view('h');
  el.querySelector('.sc-goall').onclick = () => view('sc');
  if (scRT) $('#scLive2').classList.add('on');
  el.querySelectorAll('[data-addstock]').forEach(b => b.onclick = () => scStockSheet(b.dataset.addstock));
  const sq = el.querySelector('.sc-q'); if (focus){sq.focus(); sq.setSelectionRange(sq.value.length, sq.value.length)}
  sq.oninput = () => {clearTimeout(sq._t); sq._t = setTimeout(() => stockDraw(v, loc, sq.value), 220)};
  /* +/- seedha list se: tap-tap jama karke 0.8s baad save */
  el.querySelectorAll('.sc-it').forEach(it => {
    const r = SCST.find(s => s.loc === loc && s.product_key === it.dataset.k); if (!r) return; let n = r.qty, t = null;
    const sp = it.querySelector('.sc-step span');
    it.querySelectorAll('.sc-step button').forEach(b => b.onclick = e => {e.stopPropagation(); n = Math.max(0, n + +b.dataset.d); sp.textContent = fmt(n, 0); it.classList.add('dirty'); scVib(6); clearTimeout(t); t = setTimeout(async () => {const res = await sb.rpc('sc_stock_set', {l:loc, k:r.product_key, nm:r.product_name, q:n}); it.classList.remove('dirty'); if (res.error){toast(res.error.message); sp.textContent = fmt(r.qty, 0); n = r.qty; return} r.qty = n; r.updated_at = new Date().toISOString(); toast('Save ✓ ' + r.product_name + ' = ' + n)}, 800)});
    it.querySelector('.sc-n').onclick = () => scStockSheet(loc, r.product_key);
  });
  scBind(el);
}

/* ---------- PHONE STOCK SHEET (tez entry) ---------- */
let scSS = {loc:'', mode:st.get('scmode', 'set'), p:null, n:0, done:[]};
function scStockSheet(loc, key){
  scSS.loc = loc || scLoc || 'factory'; scSS.p = key ? (P.find(p => p.key === key) || (() => {const r = SCST.find(s => s.product_key === key); return r ? {key, name:r.product_name, grp:''} : null})()) : null; scSS.n = 0; scSS.done = [];
  let ov = $('#scStk'); if (!ov){document.body.insertAdjacentHTML('beforeend', '<div class="sc-ov" id="scStk"><div class="sc-sh sc-stksh" role="dialog" aria-label="Stock likho"></div></div>'); ov = $('#scStk'); ov.onclick = e => {if (e.target === ov) scStkClose()}}
  ov.classList.add('on'); document.body.classList.add('lock'); scStkDraw(true);
}
function scStkClose(){const ov = $('#scStk'); if (ov) ov.classList.remove('on'); document.body.classList.remove('lock'); if (scSS.done.length) scRedraw()}
const scCur = () => {const r = scSS.p && SCST.find(s => s.loc === scSS.loc && s.product_key === scSS.p.key); return r ? r.qty : 0};
const scNew = () => {const c = scCur(), n = Math.max(0, Math.round(+scSS.n || 0)); return scSS.mode === 'set' ? n : scSS.mode === 'in' ? c + n : Math.max(0, c - n)};
function scStkDraw(first){
  const sh = $('#scStk .sc-sh'), p = scSS.p, c = scCur(), MODES = [['set', 'Ginti', 'Jitna rakha hai'], ['in', 'Aaya +', 'Maal aaya'], ['out', 'Gaya −', 'Maal gaya']];
  const recent = st.get('screc', []).map(k => P.find(p => p.key === k)).filter(Boolean).slice(0, 6);
  sh.innerHTML = `<div class="sc-grab"></div>
  <div class="sh-h"><div><div class="g">${ic('box', 13)} Stock likho</div><h2>${esc(scName(scSS.loc))}</h2></div><button class="ib" id="scStkX" aria-label="Band karo">✕</button></div>
  <div class="sc-locs">${SCL.map(l => `<button data-l="${l.id}" class="${l.id === scSS.loc ? 'on' : ''}">${scIco(l.id)}<span>${esc(l.name)}</span></button>`).join('')}</div>
  <div class="sc-modes">${MODES.map(([m, a, b]) => `<button data-m="${m}" class="${m === scSS.mode ? 'on' : ''} m-${m}"><b>${a}</b><small>${b}</small></button>`).join('')}</div>
  ${p ? `<div class="sc-pick"><div class="sc-pn2"><small>${esc(p.grp || '')}</small><b>${esc(p.name)}</b><span>Abhi: <b>${fmt(c, 0)}</b> pcs${scW(p.key) ? ' · 1 = ' + fmt(scW(p.key), 1) + ' kg' : ''}</span></div><button class="mini" id="scChg">Badlo</button></div>
    <div class="sc-num"><button class="sc-pm" data-d="-1" aria-label="kam">−</button><input id="scN" type="number" inputmode="numeric" min="0" value="${scSS.n || ''}" placeholder="0"><button class="sc-pm" data-d="1" aria-label="zyada">+</button></div>
    <div class="sc-chips">${[1, 5, 10, 20, 50, 100].map(x => `<button data-a="${x}">+${x}</button>`).join('')}<button data-a="0" class="clr">0</button></div>
    <div class="sc-res">${scSS.mode === 'set' ? 'Naya stock' : scSS.mode === 'in' ? fmt(c, 0) + ' + ' + fmt(+scSS.n || 0, 0) + ' =' : fmt(c, 0) + ' − ' + fmt(+scSS.n || 0, 0) + ' ='} <b id="scResN">${fmt(scNew(), 0)}</b> pcs${scW(p.key) ? ` <small>(${fmt(scNew() * scW(p.key), 0)} kg)</small>` : ''}</div>
    <div class="sc-acts"><button class="btn ghost" id="scSave1">Save</button><button class="btn" id="scSaveN">Save + agla ➜</button></div>`
  : `<div class="sbox sc-ssearch"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="scSq" type="search" autocomplete="off" placeholder="Product: hino 90x14 18…">${SR ? '<button class="qmic" id="scMic" aria-label="Bol kar">🎙️</button>' : ''}</div>
    <div class="sc-sres" id="scSres">${recent.length ? `<small class="sc-lbl">Haal hi mein</small>${recent.map(p => `<button data-k="${esc(p.key)}"><b>${esc(p.name)}</b><small>${esc(p.grp || '')} · abhi ${fmt((SCST.find(s => s.loc === scSS.loc && s.product_key === p.key) || {qty:0}).qty, 0)}</small></button>`).join('')}` : '<p class="note" style="text-align:center;padding:14px 0">Size, patti ya gaari ka naam likhein — jaise <b>hino 90x14 18</b> ya <b>mazda 15</b></p>'}</div>`}
  ${scSS.done.length ? `<div class="sc-done"><small class="sc-lbl">Is dafa save hue (${scSS.done.length})</small>${scSS.done.slice().reverse().slice(0, 6).map((d, i) => `<div><span>${esc(d.name)}</span><b>${fmt(d.from, 0)} → ${fmt(d.to, 0)}</b>${i === 0 ? '<button class="mini" id="scUndo">Wapas</button>' : ''}</div>`).join('')}</div>` : ''}`;
  $('#scStkX').onclick = scStkClose;
  sh.querySelectorAll('.sc-locs button').forEach(b => b.onclick = () => {scSS.loc = b.dataset.l; scStkDraw()});
  sh.querySelectorAll('.sc-modes button').forEach(b => b.onclick = () => {scSS.mode = b.dataset.m; st.set('scmode', scSS.mode); scStkDraw(); scVib(5)});
  const und = $('#scUndo'); if (und) und.onclick = async () => {const d = scSS.done.pop(); const r = await sb.rpc('sc_stock_set', {l:d.loc, k:d.key, nm:d.name, q:d.from}); if (r.error){toast(r.error.message); scSS.done.push(d); return} const x = SCST.find(s => s.loc === d.loc && s.product_key === d.key); if (x) x.qty = d.from; toast('Wapas ho gaya'); scStkDraw()};
  if (!p){
    const sq = $('#scSq'), res = $('#scSres');
    const pickBind = () => res.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {scSS.p = P.find(p => p.key === b.dataset.k); scSS.n = scSS.mode === 'set' ? scCur() || '' : ''; scVib(8); scStkDraw(true)});
    pickBind();
    sq.oninput = () => {const r = scSearch(sq.value, 10); if (!sq.value.trim()) return; res.innerHTML = r.length ? r.map(p => {const h = SCST.find(s => s.loc === scSS.loc && s.product_key === p.key); return `<button data-k="${esc(p.key)}"><b>${esc(p.name)}</b><small>${esc(p.grp || '')}${h ? ' · abhi ' + fmt(h.qty, 0) : ' · naya'}${scW(p.key) ? ' · ' + fmt(scW(p.key), 1) + ' kg' : ''}</small></button>`}).join('') : '<p class="note" style="text-align:center;padding:14px 0">Koi product nahi mila — size ya naam badal kar dekhein</p>'; pickBind()};
    if (first) setTimeout(() => sq.focus(), 250);
    const mic = $('#scMic'); if (mic) mic.onclick = () => {try {const r = new SR(); r.lang = 'en-IN'; r.interimResults = false; mic.classList.add('on'); r.onresult = e => {sq.value = e.results[0][0].transcript.replace(/\bby\b/gi, 'x'); sq.oninput()}; r.onend = () => mic.classList.remove('on'); r.onerror = () => {mic.classList.remove('on'); toast('Mic se nahi suna — likh dein')}; r.start()} catch (e){toast('Mic nahi chala')}};
    return;
  }
  const ni = $('#scN'), upd = () => {scSS.n = ni.value; const c2 = scCur(); $('#scResN').textContent = fmt(scNew(), 0); const rs = sh.querySelector('.sc-res'); rs.firstChild.nodeValue = (scSS.mode === 'set' ? 'Naya stock' : scSS.mode === 'in' ? fmt(c2, 0) + ' + ' + fmt(+scSS.n || 0, 0) + ' =' : fmt(c2, 0) + ' − ' + fmt(+scSS.n || 0, 0) + ' =') + ' '; const k = rs.querySelector('small'); if (k) k.textContent = `(${fmt(scNew() * scW(p.key), 0)} kg)`};
  ni.oninput = upd; if (first) setTimeout(() => {ni.focus(); ni.select()}, 250);
  sh.querySelectorAll('.sc-pm').forEach(b => b.onclick = () => {ni.value = Math.max(0, (+ni.value || 0) + +b.dataset.d); upd(); scVib(5)});
  sh.querySelectorAll('.sc-chips button').forEach(b => b.onclick = () => {ni.value = +b.dataset.a ? (+ni.value || 0) + +b.dataset.a : 0; upd(); scVib(5)});
  $('#scChg').onclick = () => {scSS.p = null; scSS.n = 0; scStkDraw(true)};
  const save = async next => {
    if (ni.value === '' && scSS.mode === 'set'){toast('Ginti likhein'); ni.focus(); return}
    if (scSS.mode !== 'set' && !(+ni.value > 0)){toast('Kitne aaye / gaye — likhein'); ni.focus(); return}
    const from = scCur(), to = scNew(); $('#scSave1').disabled = $('#scSaveN').disabled = true;
    const r = await sb.rpc('sc_stock_set', {l:scSS.loc, k:p.key, nm:p.name, q:to});
    if (r.error){toast(r.error.message); $('#scSave1').disabled = $('#scSaveN').disabled = false; return}
    const x = SCST.find(s => s.loc === scSS.loc && s.product_key === p.key); if (x){x.qty = to; x.updated_at = new Date().toISOString()} else SCST.push({loc:scSS.loc, product_key:p.key, product_name:p.name, qty:to, updated_at:new Date().toISOString()});
    scSS.done.push({loc:scSS.loc, key:p.key, name:p.name, from, to}); st.set('screc', [p.key, ...st.get('screc', []).filter(k => k !== p.key)].slice(0, 8));
    scVib([10, 30, 10]); toast(`✓ ${p.name}: ${fmt(from, 0)} → ${fmt(to, 0)}`);
    if (next){scSS.p = null; scSS.n = 0; scStkDraw(true)} else scStkClose();
  };
  $('#scSave1').onclick = () => save(false); $('#scSaveN').onclick = () => save(true);
  ni.onkeydown = e => {if (e.key === 'Enter'){e.preventDefault(); save(true)}};
}

/* ---------- order card + detail sheet (thread) ---------- */
function scCard(o){
  const s = SCS[o.status] || [o.status, '#666'], i = SCFLOW.indexOf(o.status), closed = !scOpenO(o), w = scW(o.product_key) * o.qty;
  const nm = SCM.filter(m => m.order_id === o.id).length, mine = scMine().some(x => x.id === o.id);
  return `<div class="sc-card${o.urgent ? ' urg' : ''}${closed ? ' done' : ''}${mine ? ' mine' : ''}" data-o="${o.id}" role="button" tabindex="0">
    <div class="sc-top"><span class="sc-st" style="--c:${s[1]}">${esc(s[0])}</span>${o.urgent ? '<span class="sc-u">⚡ Urgent</span>' : ''}${mine ? '<span class="sc-my">Aap ki baari</span>' : ''}<small>${esc(scAgo(o.updated_at || o.created_at))}</small></div>
    <div class="sc-p"><b>${esc(o.product_name)}</b><span>${fmt(o.qty, 0)} pcs${w ? '<small>' + fmt(w, 0) + ' kg</small>' : ''}</span></div>
    <div class="sc-route">${esc(scName(o.to_loc))} <i>→</i> ${esc(scName(o.from_loc))}<small>Mangwaya: ${esc(scWho(o.created_by))}${nm ? ` · 💬 ${nm}` : ''}</small></div>
    ${o.status !== 'cancelled' ? `<div class="sc-flow">${SCFLOW.map((f, j) => `<i class="${j <= i ? 'on' : ''}"></i>`).join('')}</div>` : ''}
    ${scBtns(o)}
  </div>`;
}
function scBtns(o){
  if (!scOpenO(o)) return '';
  const admin = me && me.role === 'admin', atTo = admin || !scLoc || scLoc === o.to_loc, atFrom = admin || !scLoc || scLoc === o.from_loc, b = [];
  if (o.status === 'requested' && atTo) b.push(['accepted', 'Accept karo']);
  if (['requested', 'accepted'].includes(o.status) && atTo) b.push(['production', 'Production mein']);
  if (['accepted', 'production'].includes(o.status) && atTo) b.push(['dispatched', 'Rawana kar diya 🚚']);
  if (o.status === 'dispatched' && atFrom) b.push(['received', 'Maal mil gaya ✓']);
  if (['requested', 'accepted'].includes(o.status) && (atFrom || atTo)) b.push(['cancelled', 'Cancel']);
  return b.length ? `<div class="sc-btns">${b.map(([s2, l]) => `<button class="mini${s2 === 'cancelled' ? ' ghost' : ' pri'}" data-st="${s2}">${esc(l)}</button>`).join('')}</div>` : '';
}
function scBind(root){
  root.querySelectorAll('.sc-card').forEach(c => {c.onclick = e => {if (!e.target.closest('button')) scDetail(c.dataset.o)}; c.onkeydown = e => {if (e.key === 'Enter') scDetail(c.dataset.o)}});
  root.querySelectorAll('.sc-card [data-st], .sc-dsh [data-st]').forEach(b => b.onclick = e => {e.stopPropagation(); scStatus(b, (b.closest('[data-o]') || {}).dataset.o)});
}
async function scStatus(b, id){
  if (scBusy || !id) return; const stt = b.dataset.st;
  if (stt === 'cancelled' && b.dataset.c !== '1'){b.dataset.c = '1'; b.textContent = 'Pakka cancel?'; return}
  let note = null; if (stt === 'dispatched'){note = prompt('Gaari number / bilty / note (optional):', ''); if (note === null) return; note = note.trim() || null}
  scBusy = true; b.disabled = true;
  const r = await sb.rpc('sc_set_status', {oid:id, st:stt, n:note}); scBusy = false;
  if (r.error){toast(r.error.message); b.disabled = false; return}
  const o = SCO.find(x => x.id === id); if (o){o.status = stt; o.updated_at = new Date().toISOString()}
  if (stt === 'received') try {await scLoad(true)} catch (e){}
  toast(stt === 'received' ? '✓ Maal mil gaya — dono jagah stock update' : '✓ ' + SCS[stt][0]); scVib([10, 30, 10]); scPush('status', id); scRedraw();
}
function scDetail(id, keep){
  const o = SCO.find(x => x.id === id); if (!o) return;
  let ov = $('#scSheet'); if (!ov){document.body.insertAdjacentHTML('beforeend', '<div class="sc-ov" id="scSheet"><div class="sc-sh sc-dsh" role="dialog"></div></div>'); ov = $('#scSheet'); ov.onclick = e => {if (e.target === ov) scDClose()}}
  const sh = ov.querySelector('.sc-sh'), draft = keep && $('#scTxt') ? $('#scTxt').value : '';
  ov.dataset.o = id; sh.dataset.o = id;
  const s = SCS[o.status], ev = SCEV.filter(e => e.order_id === id), ms = SCM.filter(m => m.order_id === id);
  const items = [...ev.map(e => ({t:e.at, h:`<div class="sc-tl ev"><span class="sc-dot" style="--c:${(SCS[e.status] || [0, '#999'])[1]}"></span><div><b>${esc((SCS[e.status] || [e.status])[0])}</b> · ${esc(scWho(e.by_user))}${e.note ? `<p>📝 ${esc(e.note)}</p>` : ''}<small>${esc(new Date(e.at).toLocaleString('en-GB', {day:'numeric', month:'short', hour:'2-digit', minute:'2-digit'}))}</small></div></div>`})),
    ...ms.map(m => ({t:m.at, h:`<div class="sc-msg${m.by_user === (me && me.id) ? ' me' : ''}"><small>${esc(scWho(m.by_user))}${m.from_loc ? ' · ' + esc(scName(m.from_loc)) : ''}</small><p>${esc(m.body)}</p><time>${esc(scAgo(m.at))}</time></div>`}))].sort((a, b) => new Date(a.t) - new Date(b.t));
  sh.innerHTML = `<div class="sc-grab"></div><div class="sh-h"><div><div class="g"><span class="sc-st" style="--c:${s[1]}">${esc(s[0])}</span>${o.urgent ? ' <span class="sc-u">⚡ Urgent</span>' : ''}</div><h2>${esc(o.product_name)}</h2></div><button class="ib" id="scDX" aria-label="Band karo">✕</button></div>
    <div class="sc-dinfo"><div><small>Ginti</small><b>${fmt(o.qty, 0)} pcs</b></div><div><small>Wazan</small><b>${scW(o.product_key) ? fmt(o.qty * scW(o.product_key), 0) + ' kg' : '—'}</b></div><div><small>Raasta</small><b>${esc(scName(o.to_loc))} → ${esc(scName(o.from_loc))}</b></div></div>
    ${o.status !== 'cancelled' ? `<div class="sc-flow sc-fbig">${SCFLOW.map((f, j) => `<div class="${j <= SCFLOW.indexOf(o.status) ? 'on' : ''}"><i></i><small>${esc(SCS[f][0])}</small></div>`).join('')}</div>` : ''}
    ${o.note ? `<p class="sc-note">📝 ${esc(o.note)}</p>` : ''}
    ${scBtns(o)}
    <div class="sc-thr" id="scThr">${items.map(x => x.h).join('') || '<p class="note">Abhi koi baat nahi hui</p>'}</div>
    <form class="sc-cmp" id="scCmp"><input id="scTxt" maxlength="1000" placeholder="Is order par baat karein…" autocomplete="off" value="${esc(draft)}"><button class="btn" type="submit" aria-label="Bhejo">${ic('send', 18)}</button></form>
    <div class="sc-quick">${['Kab tak milega?', 'Kal tak ho jayega', 'Gaari nikal gayi', 'Stock nahi hai', 'Theek hai 👍'].map(q => `<button type="button">${esc(q)}</button>`).join('')}</div>`;
  ov.classList.add('on'); document.body.classList.add('lock');
  $('#scDX').onclick = scDClose;
  const thr = $('#scThr'); thr.scrollTop = thr.scrollHeight;
  const send = async txt => {
    txt = (txt || '').trim(); if (!txt) return; const r = await sb.from('sc_msgs').insert({order_id:id, from_loc:scLoc || null, body:txt.slice(0, 1000), by_user:me.id}).select('*').single();
    if (r.error){toast(r.error.message); return} if (!SCM.some(m => m.id === r.data.id)) SCM.unshift(r.data); $('#scTxt').value = ''; scVib(8); scPush('msg', r.data.id); scDetail(id, true); scRedraw();
  };
  $('#scCmp').onsubmit = e => {e.preventDefault(); send($('#scTxt').value)};
  sh.querySelectorAll('.sc-quick button').forEach(b => b.onclick = () => send(b.textContent));
  scBind(sh);
}
function scDClose(){const ov = $('#scSheet'); if (ov){ov.classList.remove('on'); ov.dataset.o = ''} document.body.classList.remove('lock')}
function scThreadRefresh(oid){if (oid && $('#scSheet') && $('#scSheet').classList.contains('on') && $('#scSheet').dataset.o === oid) scDetail(oid, true)}

/* ---------- one-page supply chain ---------- */
async function scOpen(){
  const el = $('#v-sc'); if (!el) return;
  if (!el.dataset.sc) el.innerHTML = '<div class="sc-load"><div class="sc-spin"></div>Chain jod raha hoon…</div>';
  try {await scLoad(true)} catch (e){scErr(el, e); return}
  el.dataset.sc = 1; scDraw();
}
function scChain(){
  const fac = SCL.find(l => l.kind === 'factory') || SCL[0]; if (!fac) return '';
  const shops = SCL.filter(l => l.id !== fac.id);
  const node = l => {const rows = SCST.filter(r => r.loc === l.id), q = rows.reduce((s, r) => s + r.qty, 0); const v = Object.keys(SCV).find(k => SCV[k] === l.id); return `<button class="sc-node${l.id === scLoc ? ' me' : ''}" data-go="${v || ''}">${scIco(l.id)}<b>${esc(l.name)}</b><small>${fmt(q, 0)} pcs</small>${l.id === scLoc ? '<em>Aap</em>' : ''}</button>`};
  const link = s => {const go = SCO.filter(o => scOpenO(o) && ((o.to_loc === fac.id && o.from_loc === s.id) || (o.to_loc === s.id && o.from_loc === fac.id))), road = go.filter(o => o.status === 'dispatched').length, wait = go.length - road;
    return `<div class="sc-link${road ? ' moving' : ''}"><span class="sc-wire"><i></i></span><small>${road ? `🚚 ${road} raaste mein` : ''}${road && wait ? ' · ' : ''}${wait ? `⏳ ${wait} pending` : ''}${!go.length ? 'sab theek' : ''}</small></div>`};
  return `<div class="sc-chain">${node(fac)}<div class="sc-branches">${shops.map(s => `<div class="sc-br">${link(s)}${node(s)}</div>`).join('')}</div></div>`;
}
function scFeed(){
  const it = [
    ...SCEV.slice(0, 80).map(e => {const o = SCO.find(x => x.id === e.order_id); return o ? {t:e.at, o:o.id, ic:'🔄', c:(SCS[e.status] || [0, '#999'])[1], h:`<b>${esc((SCS[e.status] || [e.status])[0])}</b> · ${esc(o.product_name)} <span>${fmt(o.qty, 0)} pcs</span>`, w:e.by_user} : null}),
    ...SCLOG.slice(0, 80).map(h => ({t:h.at, ic:'📦', c:'#0f766e', h:`<b>${esc(scName(h.loc))}</b> stock · ${esc(h.product_name)} <span>${h.old_qty == null ? '' : fmt(h.old_qty, 0) + ' → '}${fmt(h.new_qty, 0)}</span>`, w:h.by_user})),
    ...SCM.slice(0, 80).map(m => ({t:m.at, o:m.order_id, ic:'💬', c:'#2563eb', h:`${m.order_id ? '' : `<b>${m.to_loc ? esc(scName(m.from_loc) || 'Staff') + ' → ' + esc(scName(m.to_loc)) : 'Sab ko'}</b>: `}${esc(m.body.slice(0, 120))}`, w:m.by_user}))
  ].filter(Boolean).sort((a, b) => new Date(b.t) - new Date(a.t)).slice(0, 60);
  return it.length ? it.map(x => `<div class="sc-fd"${x.o ? ` data-fo="${x.o}"` : ''}><span class="sc-fi" style="--c:${x.c}">${x.ic}</span><div><p>${x.h}</p><small>${esc(scWho(x.w))} · ${esc(scAgo(x.t))}</small></div></div>`).join('') : '<p class="note" style="text-align:center;padding:22px 0">Abhi koi halchal nahi</p>';
}
function scBoard(){
  const ms = SCM.filter(m => !m.order_id).slice(0, 80).reverse();
  return `<div class="sc-thr sc-board" id="scBoard">${ms.map(m => `<div class="sc-msg${m.by_user === (me && me.id) ? ' me' : ''}"><small>${esc(scWho(m.by_user))}${m.from_loc ? ' · ' + esc(scName(m.from_loc)) : ''} → ${m.to_loc ? esc(scName(m.to_loc)) : 'Sab'}</small><p>${esc(m.body)}</p><time>${esc(scAgo(m.at))}</time></div>`).join('') || '<p class="note" style="text-align:center;padding:18px 0">Factory aur shops yahan aapas mein baat karein — sab ko ek saath pata chalta hai.</p>'}</div>
  <div class="sc-tochips"><small>Kis ko:</small>${[['all', 'Sab'], ...SCL.filter(l => l.id !== scLoc).map(l => [l.id, l.name])].map(([v, n]) => `<button data-to="${v}" class="${scTo === v ? 'on' : ''}">${esc(n)}</button>`).join('')}</div>
  <form class="sc-cmp" id="scBCmp"><input id="scBTxt" maxlength="1000" placeholder="Message likhein…" autocomplete="off"><button class="btn" type="submit" aria-label="Bhejo">${ic('send', 18)}</button></form>`;
}
function scDraw(){
  const el = $('#v-sc'); if (!el) return;
  const fac = SCL.find(l => l.kind === 'factory') || SCL[0] || {id:'factory'};
  const mine = scLoc || '', from = mine && mine !== fac.id ? mine : (SCL.find(l => l.id !== fac.id) || {}).id || '';
  const open = SCO.filter(scOpenO), list = scOTab === 'mine' ? scMine() : SCO.filter(o => scOTab === 'active' ? scOpenO(o) : !scOpenO(o));
  const draftB = $('#scBTxt') ? $('#scBTxt').value : '', focusB = document.activeElement && document.activeElement.id === 'scBTxt';
  const newOpen = $('#scNew') ? $('#scNew').open : !SCO.length, nf = $('#scNew') ? {pn:$('#scPn').value, q:$('#scQ').value, n:$('#scNn').value, u:$('#scU').checked, to:$('#scTo').value, fr:$('#scFrom').value} : null;
  const unreadB = SCM.filter(m => !m.order_id && new Date(m.at).getTime() > scSeen && m.by_user !== (me && me.id)).length;
  el.innerHTML = `<header class="pg-h"><button class="pg-b" type="button" aria-label="Home">${ic('arrowLeft', 18)}</button><div><h1>Supply Chain</h1><p><span class="sc-dotlive${scRT ? ' on' : ''}" id="scLive"></span> Factory ↔ shops · live sync</p></div></header>
  ${!mine ? `<div class="sc-warn">👋 Pehle batayein aap kahan kaam karte hain — phir aap ko sirf apne kaam ke buttons aur alerts milenge</div>` : ''}
  <div class="sc-me"><small>Meri jagah</small><div class="sc-locs">${SCL.map(l => `<button data-l="${l.id}" class="${mine === l.id ? 'on' : ''}">${scIco(l.id)}<span>${esc(l.name)}</span></button>`).join('')}</div></div>
  ${scChain()}
  <div class="sc-kpi">${[['requested', open.filter(o => o.status === 'requested').length], ['production', open.filter(o => ['accepted', 'production'].includes(o.status)).length], ['dispatched', open.filter(o => o.status === 'dispatched').length], ['received', SCO.filter(o => o.status === 'received' && Date.now() - new Date(o.updated_at) < 7 * 864e5).length]].map(([s, n]) => `<div style="--c:${SCS[s][1]}"><b>${n}</b><small>${s === 'received' ? 'Mile (7 din)' : s === 'production' ? 'Ban raha' : esc(SCS[s][0])}</small></div>`).join('')}</div>
  <div class="sc-tabs">${[['orders', 'Orders', open.length], ['talk', 'Baat-cheet', unreadB], ['feed', 'Halchal', 0]].map(([t2, l, n]) => `<button data-t="${t2}" class="${scTab === t2 ? 'on' : ''}">${esc(l)}${n ? `<b>${n}</b>` : ''}</button>`).join('')}</div>
  <div class="sc-pane">${scTab === 'orders' ? `
    <details class="card sc-new" id="scNew"${newOpen ? ' open' : ''}><summary><span>${ic('box', 18)}</span><b>Naya order — maal mangwao</b><i>＋</i></summary>
      <div class="f" style="margin-top:12px"><div><label>Kahan se (supply)</label><select id="scTo">${SCL.map(l => `<option value="${l.id}"${l.id === fac.id ? ' selected' : ''}>${esc(l.name)}</option>`).join('')}</select></div><div><label>Kahan chahiye</label><select id="scFrom">${SCL.map(l => `<option value="${l.id}"${l.id === from ? ' selected' : ''}>${esc(l.name)}</option>`).join('')}</select></div></div>
      <label style="margin-top:10px">Product</label><div class="sc-acw"><input id="scPn" autocomplete="off" placeholder="Search: hino 90x14 18…"><div class="sc-ac" id="scAc"></div></div>
      <div class="f" style="margin-top:10px"><div><label>Kitni kamani</label><div class="sc-num sm"><button type="button" class="sc-pm" data-d="-1">−</button><input id="scQ" type="number" inputmode="numeric" min="1" value="10"><button type="button" class="sc-pm" data-d="1">+</button></div></div><div><label>&nbsp;</label><label class="sc-chk"><input type="checkbox" id="scU"> ⚡ Urgent</label></div></div>
      <label style="margin-top:10px">Note (optional)</label><input id="scNn" maxlength="400" placeholder="Rang, stencil, kab tak chahiye…">
      <button class="btn full" id="scAdd" style="margin-top:12px">Order bhejo ➜</button><div class="note" id="scMsg"></div>
    </details>
    <div class="seg sc-otab">${[['mine', 'Meri baari', scMine().length], ['active', 'Chalte', open.length], ['done', 'Mukammal', 0]].map(([t2, l, n]) => `<button data-ot="${t2}" class="${scOTab === t2 ? 'on' : ''}">${esc(l)}${n ? ` (${n})` : ''}</button>`).join('')}</div>
    <div class="sc-ords">${list.length ? list.map(scCard).join('') : `<div class="sc-empty">${ic('ok', 34)}<p>${scOTab === 'mine' ? 'Aap ke liye abhi koi kaam nahi 👍' : scOTab === 'active' ? 'Koi chalta order nahi. Upar se naya order bhejein.' : 'Abhi koi mukammal order nahi.'}</p></div>`}</div>`
  : scTab === 'talk' ? scBoard() : `<div class="sc-feed">${scFeed()}</div>`}</div>
  <button class="mini sc-ref" style="color:var(--ink);margin-top:12px">↻ Refresh</button>`;
  el.querySelector('.pg-b').onclick = () => view('h');
  el.querySelectorAll('.sc-me .sc-locs button').forEach(b => b.onclick = async () => {scLoc = b.dataset.l; st.set('scloc', scLoc); scVib(8); try {await sb.rpc('sc_set_my_loc', {l:scLoc}); me.sc_loc = scLoc} catch (e){} if (scOTab === 'active' && scMine().length) scOTab = 'mine'; scBadge(); scDraw(); toast('Aap ki jagah: ' + scName(scLoc))});
  el.querySelectorAll('.sc-node').forEach(b => b.onclick = () => {if (b.dataset.go) view(b.dataset.go)});
  el.querySelectorAll('.sc-tabs button').forEach(b => b.onclick = () => {scTab = b.dataset.t; st.set('sctab', scTab); if (scTab === 'talk'){scSeen = Date.now(); st.set('scseen', scSeen); scBadge()} scDraw()});
  el.querySelector('.sc-ref').onclick = () => scOpen();
  if (scTab === 'orders'){
    if (nf){$('#scPn').value = nf.pn; $('#scQ').value = nf.q; $('#scNn').value = nf.n; $('#scU').checked = nf.u; $('#scTo').value = nf.to; $('#scFrom').value = nf.fr}
    el.querySelectorAll('.sc-otab button').forEach(b => b.onclick = () => {scOTab = b.dataset.ot; scDraw()});
    el.querySelectorAll('#scNew .sc-pm').forEach(b => b.onclick = () => {const q = $('#scQ'); q.value = Math.max(1, (+q.value || 0) + +b.dataset.d); scVib(5)});
    let picked = null; const pn = $('#scPn'), ac = $('#scAc');
    pn.oninput = () => {picked = null; const r = scSearch(pn.value, 6); ac.innerHTML = pn.value.trim() ? r.map(p => `<button type="button" data-k="${esc(p.key)}"><b>${esc(p.name)}</b><small>${esc(p.grp || '')}${scW(p.key) ? ' · ' + fmt(scW(p.key), 1) + ' kg' : ''}</small></button>`).join('') : ''; ac.classList.toggle('on', !!r.length && !!pn.value.trim()); ac.querySelectorAll('button').forEach(b => b.onclick = () => {picked = P.find(p => p.key === b.dataset.k); pn.value = picked.name; ac.classList.remove('on')})};
    pn.onblur = () => setTimeout(() => ac.classList.remove('on'), 200);
    $('#scAdd').onclick = async () => {
      const m = $('#scMsg'), q = Math.round(+$('#scQ').value), to = $('#scTo').value, fr = $('#scFrom').value;
      const p = picked || P.find(x => String(x.name).toUpperCase() === pn.value.trim().toUpperCase()) || null;
      if (to === fr){m.innerHTML = '<span class="bad">Dono jagah alag honi chahiye</span>'; return}
      const name = p ? p.name : pn.value.trim();
      if (!name){m.innerHTML = '<span class="bad">Product likhein ya list se chunein</span>'; pn.focus(); return}
      if (!(q > 0)){m.innerHTML = '<span class="bad">Ginti likhein</span>'; return}
      $('#scAdd').disabled = true; m.textContent = 'Bhej raha hoon…';
      const r = await sb.from('sc_orders').insert({from_loc:fr, to_loc:to, product_key:p ? p.key : null, product_name:name.slice(0, 160), qty:q, urgent:$('#scU').checked, note:$('#scNn').value.trim() || null, created_by:me.id, status:'requested'}).select('*').single();
      $('#scAdd').disabled = false;
      if (r.error){m.innerHTML = `<span class="bad">${esc(r.error.message)}</span>`; return}
      if (!SCO.some(o => o.id === r.data.id)) SCO.unshift(r.data);
      toast('✓ Order chala gaya — ' + scName(to) + ' ko alert gaya'); scVib([10, 30, 10]); scPush('order', r.data.id); scOTab = 'active';
      $('#scPn').value = ''; $('#scNn').value = ''; $('#scU').checked = false; $('#scNew').open = false; scDraw();
    };
    scBind(el);
  } else if (scTab === 'talk'){
    const bd = $('#scBoard'); bd.scrollTop = bd.scrollHeight; if (draftB) $('#scBTxt').value = draftB; if (focusB) $('#scBTxt').focus();
    el.querySelectorAll('.sc-tochips button').forEach(b => b.onclick = () => {scTo = b.dataset.to; scDraw()});
    $('#scBCmp').onsubmit = async e => {e.preventDefault(); const txt = $('#scBTxt').value.trim(); if (!txt) return;
      const r = await sb.from('sc_msgs').insert({order_id:null, from_loc:scLoc || null, to_loc:scTo === 'all' ? null : scTo, body:txt.slice(0, 1000), by_user:me.id}).select('*').single();
      if (r.error){toast(r.error.message); return} if (!SCM.some(m => m.id === r.data.id)) SCM.unshift(r.data); $('#scBTxt').value = ''; scVib(8); scPush('msg', r.data.id); scDraw(); $('#scBTxt').focus()};
    scSeen = Date.now(); st.set('scseen', scSeen); scBadge();
  } else el.querySelectorAll('.sc-fd[data-fo]').forEach(d => d.onclick = () => scDetail(d.dataset.fo));
}
addEventListener('keydown', e => {if (e.key === 'Escape'){if ($('#scStk') && $('#scStk').classList.contains('on')) scStkClose(); else if ($('#scSheet') && $('#scSheet').classList.contains('on')) scDClose()}});


/* ---------- Admin: Azure "Asad" awaaz key ---------- */
async function azForm(){
  const r = await sb.rpc('admin_secret_status'); const d = r.data || {};
  $('#azStat').innerHTML = d.azure_key ? `<span class="ok">✓ Azure awaaz ON — ${esc(d.azure_voice || 'ur-PK-AsadNeural')} (${esc(d.azure_region || '')})</span>` : '<span class="bad">Azure key abhi nahi lagi — Gemini / phone awaaz chal rahi hai</span>';
  if (d.azure_region) $('#azReg').value = d.azure_region;
}
if ($('#azSave')) $('#azSave').onclick = async () => {
  const k = $('#azKey').value.trim(), m = $('#azMsg'); m.textContent = 'Save ho raha hai…';
  try {
    if (k){const r1 = await sb.rpc('admin_set_secret', {n:'AZURE_SPEECH_KEY', v:k}); if (r1.error) throw r1.error}
    const r2 = await sb.rpc('admin_set_secret', {n:'AZURE_SPEECH_REGION', v:$('#azReg').value}); if (r2.error) throw r2.error;
    $('#azKey').value = ''; m.innerHTML = '<span class="ok">Save ho gaya ✓ — 1 minute mein nayi awaaz lag jayegi. "Awaaz suno" se check karein.</span>'; kTTSoff = 0; kTTSc.clear(); azForm();
  } catch (e){m.innerHTML = `<span class="bad">${esc(e.message)}</span>`}
};
if ($('#azTest')) $('#azTest').onclick = () => {kTTSoff = 0; kTTSc.clear(); kSpeak('Assalam o Alaikum. Mazda front 70 by 8, 10 patti — ek kamani 36.4 kilo. Korangi Kamani mein khush aamdeed.')};


/* ---------- Admin = Settings: search, icons, khulne-band hone wale hisse ---------- */
(function admUI(){
  const adm = $('.adm'); if (!adm || adm.dataset.ui) return; adm.dataset.ui = 1;
  const MAP = [
    [/App settings/i, '⚙️', 'App settings', 'tabs on off rang color tagline heading supply chain stock chalu band', 1],
    [/Staff logins/i, '👥', 'Staff logins', 'staff user banda login password naya delete band', 2],
    [/Notifications/i, '🔔', 'Notifications (ghanti)', 'notification ghanti bell naya feature push panel elaan', 2.5],
    [/Notice/i, '📢', 'Notice / announcement', 'notice elaan ticker popup patti message', 3],
    [/AI awaaz/i, '🔊', 'AI awaaz (Asad)', 'awaaz voice azure asad ai bolna key', 4],
    [/Weight theek/i, '⚖️', 'Weight theek karo', 'weight wazan ghalat theek chhupao hide override', 5],
    [/Production reports/i, '📊', 'Production reports upload', 'excel report upload production data daily', 6],
    [/Opening ads/i, '🖼️', 'Opening ads + logo', 'ad ads tasveer video logo splash', 7],
    [/OEM list/i, '🔒', 'OEM list', 'oem customer part number isuzu', 8],
    [/KK TV|Facebook videos/i, '📺', 'KK TV videos', 'facebook video reel tv', 9],
    [/Social links/i, '🌐', 'Social links', 'facebook instagram youtube tiktok whatsapp website link', 10],
    [/Active users/i, '🟢', 'Active users', 'online active kaun chala raha', 11],
    [/Guest login/i, '👤', 'Guest login', 'guest mehman login naam on off band chalu', 11.5],
    [/Problem reports/i, '⚠️', 'Problem reports', 'masla problem report shikayat', 12]];
  const cards = [...adm.children].filter(c => c.classList.contains('card'));
  cards.forEach(c => {
    const h = c.querySelector('h3'); if (!h) return;
    const m = MAP.find(x => x[0].test(h.textContent)) || [null, '•', h.textContent.replace(/^\d+\.\s*/, ''), '', 50];
    const extra = h.querySelector('span'); h.innerHTML = `<span class="ah-ic">${m[1]}</span><span class="ah-tt">${esc(m[2])}</span>`; if (extra) h.appendChild(extra); h.insertAdjacentHTML('beforeend', '<i class="ah-cv">▾</i>');
    const body = document.createElement('div'); body.className = 'adm-body'; [...c.childNodes].filter(n => n !== h).forEach(n => body.appendChild(n)); c.appendChild(body);
    c.style.order = m[4]; c.dataset.k = (m[2] + ' ' + m[3]).toLowerCase(); c.classList.add('acard'); c.classList.add('wide');
    if (m[4] === 1) c.classList.add('open');
    h.onclick = () => {c.classList.toggle('open'); if (c.classList.contains('open')) setTimeout(() => c.scrollIntoView({behavior:'smooth', block:'start'}), 60)};
  });
  adm.insertAdjacentHTML('afterbegin', `<div class="card wide adm-head" style="order:0"><div class="ah-t"><span class="ah-big">⚙️</span><div><h2>Settings</h2><p>App ki har setting yahan hai — dhoondein ya neeche se kholein</p></div></div>
    <div class="sbox"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="admQ" type="search" autocomplete="off" placeholder="Search: staff, notice, awaaz, weight, ads…"></div>
    <div class="adm-chips">${MAP.slice(0, 10).map(m => `<button type="button" data-q="${esc(m[2])}">${m[1]} ${esc(m[2].split(' ')[0])}</button>`).join('')}</div><div class="note" id="admNo" style="display:none">Kuch nahi mila — doosra lafz likhein</div></div>`);
  const q = $('#admQ'), run = () => {
    const t = q.value.trim().toLowerCase(), w = t.split(/\s+/).filter(Boolean); let n = 0;
    $$('.adm > .acard').forEach(c => {const hay = c.dataset.k + ' ' + c.textContent.toLowerCase(); const ok = !w.length || w.every(x => hay.includes(x)); c.style.display = ok ? '' : 'none'; if (ok) n++; if (w.length && ok) c.classList.add('open')});
    $('#admNo').style.display = n ? 'none' : '';
  };
  q.oninput = run;
  $$('.adm-chips button').forEach(b => b.onclick = () => {q.value = b.dataset.q; run(); const c = $$('.adm > .acard').find(x => x.style.display !== 'none'); if (c){c.classList.add('open'); c.scrollIntoView({behavior:'smooth', block:'start'})}});
})();

/* ---------- Pehli dafa: app kaise chalayein (tutorial) ---------- */
const TOUR = [
  ['#hmSearch', '🔎 Kamani dhoondo', 'Yahan kamani ka naam ya size likho — jaise "hino 90x14 18" — 1 kamani ka wazan foran milega.'],
  ['#hmAI', '🎙️ KK AI', 'Bol kar ya likh kar poochho: "mazda front 70 by 8, 10 patti ka wazan". Jawab awaaz mein bhi milega.'],
  ['#hmGrid', '📂 Sab kuch ek jagah', 'Weight list, Running, Loose maal, Patti / Flat Bar calculator, Chat aur KK TV — yahan se kholo.'],
  ['#bnav', '⬇️ Neeche ki patti', 'Kisi bhi page se seedha Home, Weight, Running ya Loose par jao. "More" mein baaki sab.', () => matchMedia('(max-width: 760px)').matches],
  ['#tabs', '📑 Upar ke tabs', 'Yahan se pages badlo.', () => !matchMedia('(max-width: 760px)').matches],
  ['#menuBtn', '☰ Menu', 'Print list, notifications, masla batana, zubaan (English / Roman / Urdu) aur logout — sab menu mein.'],
  ['#chatBtn', '💬 Chat', 'Staff se baat karo — akele ya sab ko ek saath.'],
  [null, '🖨️ Print / PDF', 'Kisi product par ＋ dabao to woh Print list mein chala jata hai. Phir PDF bana kar WhatsApp par bhejo. Bas! 👍']];
function tourStart(force){
  if (!me || $('#tour')) return; if (!force && st.get('tour1', 0)) return;
  const vis = sel => {const e = $(sel); if (!e) return false; const r = e.getBoundingClientRect(); return e.offsetParent !== null && r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'};
  const steps = TOUR.filter(s => (!s[3] || s[3]()) && (!s[0] || vis(s[0]))); let i = 0;
  document.body.insertAdjacentHTML('beforeend', '<div id="tour"><div class="tr-spot"></div><div class="tr-box"><small class="tr-n"></small><h3></h3><p></p><div class="tr-b"><button class="mini tr-skip" type="button">Chhoro</button><button class="btn tr-next" type="button">Aage ➜</button></div></div></div>');
  const T = $('#tour'), spot = T.querySelector('.tr-spot'), box = T.querySelector('.tr-box');
  const end = () => {st.set('tour1', Date.now()); T.remove()};
  const show = () => {
    const [sel, h, p] = steps[i]; const el = sel && $(sel);
    T.querySelector('.tr-n').textContent = `${i + 1} / ${steps.length}`; T.querySelector('h3').textContent = h; T.querySelector('p').textContent = p;
    T.querySelector('.tr-next').textContent = i === steps.length - 1 ? 'Shuru karo ✓' : 'Aage ➜';
    if (el && el.offsetParent !== null){
      el.scrollIntoView({block:'center'});
      const r = el.getBoundingClientRect(), pad = 6;
      Object.assign(spot.style, {display:'block', left:(r.left - pad) + 'px', top:(r.top - pad) + 'px', width:(r.width + pad * 2) + 'px', height:(r.height + pad * 2) + 'px'});
      const below = r.bottom + 190 < innerHeight; box.style.top = below ? (r.bottom + 14) + 'px' : ''; box.style.bottom = below ? '' : (innerHeight - r.top + 14) + 'px';
      if (!below && r.top < 200){box.style.bottom = ''; box.style.top = '50%'}
    } else {Object.assign(spot.style, {display:'block', left:'50%', top:'50%', width:'0px', height:'0px'}); box.style.top = '50%'; box.style.bottom = ''}
  };
  T.querySelector('.tr-next').onclick = () => {i++; if (i >= steps.length) end(); else show()};
  T.querySelector('.tr-skip').onclick = end;
  addEventListener('resize', () => {if ($('#tour')) show()});
  show();
}
window.KK_tour = () => tourStart(true);

/* ---------- v53 offline mode ---------- */
function offBar(){
  let b = $('#offBar'); const off = navigator.onLine === false;
  if (!b){b = document.createElement('div'); b.id = 'offBar'; b.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);top:max(8px,env(safe-area-inset-top));z-index:60;background:#111;color:#fff;border-radius:99px;padding:8px 16px;font:600 13px/1.3 system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.35);display:none;align-items:center;gap:8px;max-width:92vw;text-align:center;pointer-events:none'; document.body.appendChild(b)}
  b.innerHTML = '<span style="width:8px;height:8px;border-radius:50%;background:#f5a524;flex:none"></span>Offline — phone mein save weights dikh rahe hain' + (st.get('pt', 0) ? ' (' + new Date(st.get('pt', 0)).toLocaleDateString('en-GB', {day:'numeric', month:'short'}) + ' tak ke)' : '');
  b.style.display = off ? 'flex' : 'none';
}
addEventListener('offline', offBar);
addEventListener('online', async () => {
  offBar(); if (!me) return; toast('Internet wapis aa gaya — data update ho raha hai');
  try {const r = await sb.auth.getSession(); const s = r.data.session;
    if (!s && !(r.error && isNet(r.error))){st.set('me', null); return $('#logout').onclick()}
    if (s){const p = await sb.from('profiles').select('*').eq('id', s.user.id).single(); if (p.data){st.set('me', p.data); if (!p.data.active){st.set('me', null); await $('#logout').onclick(); $('#lgErr').textContent = t('off'); return}}}
  } catch (e){}
  loaded = false; lLoaded = false; load(); if (!isGuest()) try {chatLoad()} catch (e){}
});
setTimeout(offBar, 400);

/* ---------- boot ---------- */
lang();
(async () => {await wait(st.get('me', null) ? 700 : 300); try {await kkTimeout(enter(true, false, true), 25000, 'Internet slow hai')} catch (e){kkStuck(e && e.message)}})();
/* splash par kabhi na atke: 20s baad bhi splash ho to rasta do */
function kkStuck(msg){
  try {hideSplash(); $('#ad').classList.add('hide')} catch (x){}
  if (me && !$('#app').classList.contains('hide')) return;
  if (me){$('#app').classList.remove('hide'); try {view('h')} catch (x){} return}
  $('#login').classList.remove('hide'); $('#lgErr').innerHTML = `${esc(msg || 'App load nahi hui')} — <button type="button" class="mini" onclick="location.reload()">↻ Dobara kholo</button>`;
}
setTimeout(() => {const sp = $('#splash'); if (sp && !sp.classList.contains('hide')) kkStuck('Load hone mein der ho gayi')}, 20000);
if ('serviceWorker' in navigator && !window.KK_MOCK){const hadSW = !!navigator.serviceWorker.controller; navigator.serviceWorker.addEventListener('controllerchange', () => {if (hadSW && !me && !sessionStorage.getItem('kkUpd')){sessionStorage.setItem('kkUpd', 1); location.reload()}}); navigator.serviceWorker.register('sw.js', {updateViaCache:'none'}).then(r => {try {r.update()} catch (e){} }).catch(() => {});
}


/* ---------- v43: Guest login (sirf weights dekhe, naam ke saath, admin on/off) ---------- */
function isGuest(){try {return !!(me && CFG.GUEST_USER && me.username === CFG.GUEST_USER)} catch (e){return false}}
const GUEST_OFF = 'Guest login abhi band hai — admin se kahein.';
async function guestLog(what){
  if (!isGuest()) return;
  await sb.from('problem_reports').insert({kind:'guest', status:'done', message:what, username:st.get('gname', '') || 'Guest', device:devName()});
}
function guestTmp(){return window.KK_MOCK ? window.KK_MOCK.tempClient() : supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON_KEY, {auth:{persistSession:false, autoRefreshToken:false, storageKey:'kk-tmp'}})}
if ($('#lgGuest')) $('#lgGuest').onclick = () => {
  $('#sheet').innerHTML = `<form class="gate" id="gsF"><div class="lock" style="font-size:24px">👤</div><h2 class="tx">Guest login</h2><p class="tx">Apna naam likhein — phir aap sab kamaniyon ke weights dekh sakte hain.</p>
    <label class="tx">Aap ka naam</label><input id="gsN" autocomplete="name" required minlength="2" maxlength="40" value="${esc(st.get('gname', ''))}"><div class="err bad tx" id="gsE" style="min-height:24px;margin:8px 0"></div>
    <div style="display:flex;gap:10px"><button type="button" class="btn ghost" id="gsC" style="flex:1">✕</button><button class="btn" id="gsGo" style="flex:2">Login</button></div></form>`;
  $('#ov').classList.add('on'); setTimeout(() => $('#gsN').focus(), 50);
  $('#gsC').onclick = () => $('#ov').classList.remove('on');
  $('#gsF').onsubmit = async e => {
    e.preventDefault(); const name = $('#gsN').value.trim().replace(/\s+/g, ' ');
    if (name.length < 2){$('#gsE').textContent = 'Apna naam likhein'; return}
    $('#gsGo').disabled = true; $('#gsGo').textContent = '…';
    try {
      const email = toEmail(CFG.GUEST_USER);
      const r = await kkTimeout(sb.auth.signInWithPassword({email, password:CFG.GUEST_PASS}), 20000, 'Server jawab nahi de raha — internet check karein');
      if (r.error){
        if (/fetch|network/i.test(r.error.message || '')) throw new Error('Internet nahi mil raha — dobara try karein');
        try {await guestTmp().auth.signUp({email, password:CFG.GUEST_PASS, options:{data:{username:CFG.GUEST_USER, full_name:'Guest'}}})} catch (x){}
        throw new Error(GUEST_OFF);
      }
      const pr = await sb.from('profiles').select('active').eq('id', r.data.session.user.id).single();
      if (!pr.data || !pr.data.active){await sb.auth.signOut(); throw new Error(GUEST_OFF)}
      st.set('gname', name); $('#ov').classList.remove('on'); $('#lgErr').textContent = '';
      await enter(true, false); guestLog('Login').catch(() => {});
    } catch (err){$('#gsE').textContent = err.message || String(err)}
    $('#gsGo').disabled = false; $('#gsGo').textContent = 'Login';
  };
};

/* admin: guest on/off + kaun kab aaya/gaya */
async function guestAdmin(){
  const box = $('#gsBox'); if (!box || !me || me.role !== 'admin') return;
  const g = ((await sb.from('profiles').select('id,active,last_seen').eq('username', CFG.GUEST_USER)).data || [])[0];
  const on = g && g.active, live = g && g.last_seen && Date.now() - new Date(g.last_seen) < 3 * 60000;
  box.innerHTML = g ? `<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><button class="sw${on ? ' on' : ''}" id="gsSw" aria-label="Guest on/off"></button><span class="${on ? 'gs-on' : 'gs-off'}">${on ? 'Guest login CHALU hai' : 'Guest login BAND hai'}</span>${live ? '<b style="color:#16a34a">● Abhi koi guest online hai</b>' : ''}</div>`
    : `<p>Guest account abhi bana nahi. <button class="mini" id="gsMk" style="color:var(--ink)">Guest login banao aur chalu karo</button></p>`;
  const sw = $('#gsSw'); if (sw) sw.onclick = async () => {const r = await sb.from('profiles').update({active:!on}).eq('id', g.id); toast(r.error ? r.error.message : (!on ? 'Guest login chalu' : 'Guest login band')); guestAdmin()};
  const mk = $('#gsMk'); if (mk) mk.onclick = async () => {
    mk.disabled = true;
    try {const r = await guestTmp().auth.signUp({email:toEmail(CFG.GUEST_USER), password:CFG.GUEST_PASS, options:{data:{username:CFG.GUEST_USER, full_name:'Guest'}}}); if (r.error && !/registered/i.test(r.error.message)) throw r.error; await wait(500); const u = await sb.from('profiles').update({active:true}).eq('username', CFG.GUEST_USER); if (u.error) throw u.error; toast('Guest login chalu ho gaya')} catch (e){toast(e.message)}
    guestAdmin();
  };
  const d = (await sb.from('problem_reports').select('id,username,message,device,created_at').eq('kind', 'guest').order('created_at', {ascending:false}).limit(200)).data || [];
  const fm = s => new Date(s).toLocaleString('en-GB', {day:'2-digit', month:'short', hour:'2-digit', minute:'2-digit'});
  /* har login ke saath us ka logout jodo (same naam + device, baad wala) */
  const asc = [...d].sort((x, y) => new Date(x.created_at) - new Date(y.created_at)), rows = [];
  asc.forEach(x => {if (x.message === 'Login') rows.push({n:x.username, dev:x.device, in:x.created_at, out:null}); else {const s = [...rows].reverse().find(r => !r.out && r.n === x.username && r.dev === x.device); if (s) s.out = x.created_at}});
  rows.reverse();
  const latest = rows[0];
  if (live && (!latest || latest.out)) box.querySelectorAll('b').forEach(x => {if (/online/i.test(x.textContent)) x.remove()});
  $('#gsLog').innerHTML = rows.length ? `<tr><th>Naam</th><th>Login</th><th>Logout</th><th>Device</th></tr>` + rows.map(r => `<tr><td>${esc(r.n)}</td><td style="white-space:nowrap">${esc(fm(r.in))}</td><td style="white-space:nowrap">${r.out ? esc(fm(r.out)) : (r === latest && live && !r.out ? '<b style="color:#16a34a">● Online</b>' : '<span style="opacity:.7">Logout nahi kiya</span>')}</td><td>${esc(r.dev || '–')}</td></tr>`).join('') : '<tr><td class="note">Abhi tak koi guest nahi aaya.</td></tr>';
}
if ($('#gsR')) $('#gsR').onclick = () => guestAdmin();

/* ================= v49: chat voice message · notification panel (ghanti) · naye features ka elaan ================= */

/* ---------- 1) Chat mein voice message (WhatsApp jaisa) ---------- */
// database mein voice columns na hon to chat purane tareeqe se chalti rahe (mic button chhup jata hai)
(async () => {try {const r = await sb.from('chat_messages').select('kind,media,dur').limit(1); if (r && r.error && /column|42703|schema cache/i.test((r.error.message || '') + (r.error.code || ''))){VN_COLS = VN_BASIC; VN_OK = false; $$('.ch-vo').forEach(b => b.remove())}} catch (e){}})();
const VN_MAX = 120;   // zyada se zyada 2 minute
const IS_APPLE = isIOS || /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
/* recording format: Apple = m4a (AAC); baaqi = AAC mp4 agar mile, warna webm -> bhejne se pehle WAV (taake iPhone par bhi chale) */
const VN_MT = (() => {try {if (!window.MediaRecorder || !MediaRecorder.isTypeSupported) return ''; return (IS_APPLE ? ['audio/mp4', 'audio/aac', 'audio/webm;codecs=opus'] : ['audio/mp4;codecs=mp4a.40.2', 'audio/webm;codecs=opus', 'audio/ogg;codecs=opus', 'audio/webm']).find(x => MediaRecorder.isTypeSupported(x)) || ''} catch (e){return ''}})();
const VPLAY = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>', VPAUSE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4.5" width="4.2" height="15" rx="1.2"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.2"/></svg>';
let VN = null;
const vnFmt = s => {s = Math.max(0, Math.round(+s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0')};
function vnHtml(m){const d = +m.dur || 0; return `<span class="vn" data-p="${esc(m.media)}" data-d="${d}"><button type="button" class="vn-pl" aria-label="Play">${VPLAY}</button><span class="vn-tr"><span class="vn-bar"><i></i></span><small class="vn-t">${vnFmt(d)}</small></span><span class="vn-ic" aria-hidden="true">🎤</span></span>`}
function micOff(){if (kR || VN) return; clearTimeout(kMicT); try {kMic && kMic.getTracks().forEach(t => t.stop())} catch (e){} kMic = null; kSess('auto')}

function vnBind(){
  const f = $('#chForm'); if (!f || f._vn || !VN_OK) return; f._vn = 1;
  const inp = $('#chIn'), send = f.querySelector('.btn'); if (!inp || !send) return;
  send.classList.add('ch-snd');
  send.insertAdjacentHTML('beforebegin', `<button type="button" class="btn ch-vo" id="chVo" aria-label="Voice message" title="Voice message">${ic('mic', 21)}</button>`);
  f.insertAdjacentHTML('beforeend', `<div class="ch-rec" id="chRec"><button type="button" class="ch-rx" id="chRx" aria-label="Cancel" title="Cancel">${ic('x', 20)}</button><span class="ch-rd"></span><b id="chRt">0:00</b><span class="ch-lv"><i id="chLv"></i></span><button type="button" class="btn ch-rs" id="chRs" aria-label="Bhejo" title="Bhejo">${ic('send', 20)}</button></div>`);
  const sync = () => f.classList.toggle('empty', !inp.value.trim());
  inp.addEventListener('input', sync); f.addEventListener('submit', () => setTimeout(sync, 0)); sync();
  $('#chVo').onclick = vnStart; $('#chRx').onclick = () => vnStop(true); $('#chRs').onclick = () => vnStop(false);
}
function vnStart(){
  if (VN || !chConv || chRO) return;
  if (kR) kStop(true);
  const conv = chConv, p = getMic();   // isi tap ke andar (iPhone)
  kStopAll(); vnPlayStop();
  p.then(stream => {
    if (VN || chConv !== conv) {relMic(); return}
    if (!window.MediaRecorder){toast('Is browser mein recording nahi chalti'); relMic(0); return}
    let rec; try {rec = new MediaRecorder(stream, VN_MT ? {mimeType:VN_MT} : undefined)} catch (e){try {rec = new MediaRecorder(stream)} catch (x){toast('Recording shuru nahi hui — dobara dabayein'); return}}
    const S = VN = {rec, chunks:[], t0:Date.now(), conv, cancel:false};
    rec.ondataavailable = e => {if (e.data && e.data.size) S.chunks.push(e.data)};
    rec.onstop = () => vnDone(S);
    rec.onerror = () => {S.cancel = true; toast('Recording ruk gayi — dobara try karein'); try {rec.stop()} catch (e){vnDone(S)}};
    try {rec.start(300)} catch (e){VN = null; toast('Recording shuru nahi hui — dobara dabayein'); return}
    try {const ac = kACtx(); if (ac){S.an = ac.createAnalyser(); S.an.fftSize = 512; S.src = ac.createMediaStreamSource(stream); S.src.connect(S.an); S.buf = new Float32Array(S.an.fftSize)}} catch (e){}
    const f = $('#chForm'); if (f) f.classList.add('recing'); const rt = $('#chRt'); if (rt) rt.textContent = '0:00';
    S.iv = setInterval(() => {const el = (Date.now() - S.t0) / 1000, t = $('#chRt'); if (t) t.textContent = vnFmt(el); if (el >= VN_MAX){toast('2 minute poore — bhej raha hoon'); vnStop(false)}}, 250);
    const lv = () => {if (VN !== S) return; if (S.an){S.an.getFloatTimeDomainData(S.buf); let m = 0; for (const x of S.buf) if (Math.abs(x) > m) m = Math.abs(x); const l = $('#chLv'); if (l) l.style.transform = `scaleX(${Math.min(1, .06 + m * 2.4).toFixed(3)})`} requestAnimationFrame(lv)}; lv();
    try {navigator.vibrate && navigator.vibrate(15)} catch (e){}
  }).catch(e => {toast(micErrMsg(e)); if (!/NotFound|NotReadable|Abort|NoMediaDevices/.test((e && e.name) || '')) micPrompt(true)});
}
function vnStop(cancel){const S = VN; if (!S) return; S.cancel = !!cancel; try {if (S.rec.state !== 'inactive') S.rec.stop(); else vnDone(S)} catch (e){vnDone(S)}}
async function vnDone(S){
  if (S.done) return; S.done = true;
  clearInterval(S.iv); try {S.src && S.src.disconnect()} catch (e){}
  if (VN === S) VN = null; relMic();
  const f = $('#chForm'); if (f) f.classList.remove('recing');
  S.dur = (Date.now() - S.t0) / 1000;
  if (S.cancel) return;
  if (S.dur < 0.8 || !S.chunks.length){toast('Recording bohat chhoti thi — mic dabayein, bolein, phir ➤ dabayein'); return}
  vnSend(S);
}
async function toWav16(blob){
  const raw = await blob.arrayBuffer(), C = window.AudioContext || window.webkitAudioContext, dc = new C();
  let ab; try {ab = await new Promise((ok, no) => dc.decodeAudioData(raw, ok, no))} finally {try {dc.close()} catch (e){}}
  const sr = 16000, len = Math.max(1, Math.floor(ab.duration * sr)), off = new OfflineAudioContext(1, len, sr), src = off.createBufferSource(); src.buffer = ab; src.connect(off.destination); src.start();
  const out = (await off.startRendering()).getChannelData(0), dv = new DataView(new ArrayBuffer(44 + out.length * 2)), ws = (o, s) => {for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i))};
  ws(0, 'RIFF'); dv.setUint32(4, 36 + out.length * 2, true); ws(8, 'WAVEfmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, sr, true); dv.setUint32(28, sr * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); ws(36, 'data'); dv.setUint32(40, out.length * 2, true);
  for (let i = 0; i < out.length; i++) dv.setInt16(44 + i * 2, Math.max(-1, Math.min(1, out[i])) * 32767, true);
  return new Blob([dv.buffer], {type:'audio/wav'});
}
async function vnSend(S){
  const box = $('#chMsgs'), tmp = document.createElement('div'); tmp.className = 'bub me vn-tmp'; tmp.innerHTML = '🎤 Voice bhej raha hoon…';
  if (box && chConv === S.conv){const em = box.querySelector('.ch-empty'); if (em) em.remove(); box.appendChild(tmp); box.scrollTop = box.scrollHeight}
  try {
    if (!S.blob){
      let type = ((S.rec.mimeType || VN_MT || (S.chunks[0] && S.chunks[0].type) || '').split(';')[0]) || 'audio/mp4';
      let blob = new Blob(S.chunks, {type});
      if (!/mp4|aac|m4a|mpeg/.test(type)){blob = await toWav16(blob); type = 'audio/wav'}
      S.blob = blob; S.type = type;
    }
    const ext = S.type === 'audio/wav' ? 'wav' : /mpeg/.test(S.type) ? 'mp3' : 'm4a';
    if (!S.path) S.path = S.conv.replace(/:/g, '_') + '/' + meId() + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7) + '.' + ext;
    if (!S.up){const up = await sb.storage.from('chat-voice').upload(S.path, S.blob, {contentType:S.type, upsert:false}); if (up.error && !/exists|Duplicate/i.test(up.error.message || '')) throw up.error; S.up = 1}
    const r = await sb.from('chat_messages').insert({conv:S.conv, body:'🎤 Voice message (' + vnFmt(S.dur) + ')', kind:'voice', media:S.path, dur:Math.round(S.dur * 10) / 10}).select('id').single();
    if (r.error) throw r.error;
    if (r.data && r.data.id && sb.functions) sb.functions.invoke('chat-push', {body:{id:r.data.id}}).catch(() => {});
    setTimeout(() => rtSend('msg'), 300);
    tmp.remove(); if (chConv === S.conv) chPull();
  } catch (e){
    tmp.classList.add('err'); tmp.innerHTML = `⚠️ Voice nahi gaya <small>(${esc((e && e.message) || 'internet')})</small> <button type="button" class="vn-retry">↻ Dobara bhejo</button>`;
    tmp.querySelector('.vn-retry').onclick = () => {tmp.remove(); vnSend(S)};
  }
}
/* chalana: signed link pehle se tayyar (iPhone par ▶ dabate hi chale, intezar ke baad play() block ho jata hai) */
const VA = new Audio(), VU = new Map(); let VAel = null; VA.preload = 'auto';
async function vnSign(){
  const els = $$('#chMsgs .vn:not([data-u])'); if (!els.length) return;
  const now = Date.now(), need = [...new Set(els.map(e => e.dataset.p).filter(p => !(VU.get(p) && VU.get(p).exp > now)))];
  if (need.length){try {const r = await sb.storage.from('chat-voice').createSignedUrls(need, 6 * 3600); (r.data || []).forEach(x => {if (x && x.signedUrl) VU.set(x.path, {u:x.signedUrl, exp:now + 5.5 * 3600e3})})} catch (e){}}
  els.forEach(e => {const v = VU.get(e.dataset.p); if (v) e.dataset.u = v.u});
}
function vnUi(el, on){if (!el) return; el.classList.toggle('on', on); const b = el.querySelector('.vn-pl'); if (b){b.innerHTML = on ? VPAUSE : VPLAY; b.setAttribute('aria-label', on ? 'Pause' : 'Play')}}
function vnPlayStop(){try {VA.pause()} catch (e){} if (VAel){vnUi(VAel, false); VAel.classList.remove('ld')}}
function vnPlay(el){
  if (VAel === el && el.isConnected){if (!VA.paused){VA.pause(); return} if (VA.src){micOff(); VA.play().catch(() => {}); return}}
  vnPlayStop();
  const u = el.dataset.u || (VU.get(el.dataset.p) || {}).u;
  if (!u){el.classList.add('ld'); vnSign().then(() => {el.classList.remove('ld'); if (el.dataset.u) toast('▶ dobara dabayein'); else toast('Voice load nahi hui — internet check karein')}); return}
  VAel = el; micOff(); kStopAll(); el.classList.add('ld'); VA.src = u; VA.currentTime = 0;
  VA.play().catch(err => {el.classList.remove('ld'); vnUi(el, false); toast(err && err.name === 'NotAllowedError' ? '▶ dobara dabayein' : 'Ye voice chal nahi saki — dobara try karein')});
}
const vnLen = () => isFinite(VA.duration) && VA.duration > 0 ? VA.duration : (VAel ? +VAel.dataset.d || 1 : 1);
VA.addEventListener('playing', () => {if (VAel){VAel.classList.remove('ld'); vnUi(VAel, true)}});
VA.addEventListener('pause', () => vnUi(VAel, false));
VA.addEventListener('ended', () => {if (!VAel) return; vnUi(VAel, false); const i = VAel.querySelector('.vn-bar i'); if (i) i.style.width = '0'; const t = VAel.querySelector('.vn-t'); if (t) t.textContent = vnFmt(VAel.dataset.d)});
VA.addEventListener('timeupdate', () => {if (!VAel) return; const L = vnLen(), i = VAel.querySelector('.vn-bar i'), t = VAel.querySelector('.vn-t'); if (i) i.style.width = Math.min(100, VA.currentTime / L * 100) + '%'; if (t) t.textContent = vnFmt(Math.max(0, L - VA.currentTime))});
VA.addEventListener('error', () => {if (VAel){VAel.classList.remove('ld'); vnUi(VAel, false); toast('Ye voice chal nahi saki')}});
document.addEventListener('click', e => {const b = e.target.closest('.vn-pl'); if (b){e.preventDefault(); vnPlay(b.closest('.vn'))}});
document.addEventListener('visibilitychange', () => {if (document.hidden && VN) vnStop(true)});
{const _p = chPull; chPull = async function(){await _p(); vnSign()}}
{const _t = chThread; chThread = async function(conv, ro, keep){if (VN && VN.conv !== conv) vnStop(true); const r = _t(conv, ro, keep); vnBind(); return r}}

/* ---------- 2) Notification panel — upar ghanti 🔔 (ghanti hilti nahi, sirf ginti) ---------- */
let NT = [], ntSeen = 0, ntHi = 0, ntUser = null, ntRT = null, ntBusy = false;
const NT_IC = {notice:'📢', feature:'✨', update:'🆕', info:'ℹ️'};
const ntUnread = () => NT.filter(n => n.id > ntSeen).length;
function ntBadge(){const n = me && !isGuest() ? ntUnread() : 0; $$('.nfb').forEach(b => {b.textContent = n > 99 ? '99+' : n; b.classList.toggle('hide', !n)})}
async function ntLoad(){
  if (!me || isGuest() || ntBusy) return; ntBusy = true;
  try {
    const uid = meId();
    const [r, s] = await Promise.all([sb.from('notifications').select('id,kind,icon,title,body,view,created_at').order('id', {ascending:false}).limit(60), sb.from('notif_seen').select('last_id').eq('user_id', uid).maybeSingle()]);
    if (r.error || uid !== meId()) return;
    const first = !ntLoad.done, old = new Set(NT.map(n => n.id)); ntLoad.done = 1; NT = r.data || [];
    const srv = (s && s.data && +s.data.last_id) || 0; if (srv > ntSeen){ntSeen = srv; st.set('ntseen_' + uid, ntSeen)}
    ntBadge(); if ($('#nfOv') && $('#nfOv').classList.contains('on')) ntDraw();
    const fresh = NT.filter(n => n.id > ntSeen && (first || !old.has(n.id)));
    if (first && fresh.length) setTimeout(() => {if (ntUnread()) toast('🔔 ' + ntUnread() + ' nayi notification — upar ghanti dabayein')}, 6500);
    else if (!first && fresh.length) toast((fresh[0].icon || NT_IC[fresh[0].kind] || '🔔') + ' ' + fresh[0].title);
  } catch (e){} finally {ntBusy = false}
}
function ntLive(){if (ntRT || !sb.channel || !me || isGuest()) return; try {ntRT = sb.channel('kk-ntf').on('postgres_changes', {event:'*', schema:'public', table:'notifications'}, () => setTimeout(ntLoad, 300)).subscribe()} catch (e){}}
async function ntMark(){
  const mx = NT.reduce((m, n) => Math.max(m, n.id), 0); if (!me || mx <= ntSeen) return;
  ntSeen = mx; st.set('ntseen_' + meId(), mx); ntBadge();
  try {await sb.from('notif_seen').upsert({user_id:meId(), last_id:mx, at:new Date().toISOString()}, {onConflict:'user_id'})} catch (e){}
}
const ntStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
function ntPushRow(){
  if (isIOS && !ntStandalone()) return `<div class="nf-push off">📲 <span><b>iPhone par phone notification ke liye</b><small>Safari mein <b>Share ⬆️ → Add to Home Screen</b> karein, phir Home Screen wali KK app kholein aur yahan se ON karein.</small></span></div>`;
  if (!window.Notification || !('PushManager' in window)) return '';
  if (Notification.permission === 'granted') return '';
  if (Notification.permission === 'denied') return `<div class="nf-push off">🔕 <span><b>Phone notification band hain</b><small>Phone ki Settings → Notifications (ya browser ke 🔒 → Notifications) se "Allow" karein.</small></span></div>`;
  return `<button class="nf-push" id="nfPush" type="button">📲 <span><b>Phone pe notification ON karein</b><small>Naya notice ya naya feature aate hi phone par khabar</small></span></button>`;
}
function ntDraw(){
  const sh = $('#nfOv .nf-sh'); if (!sh) return;
  sh.innerHTML = `<div class="sc-grab"></div><div class="sh-h"><div><div class="g">KORANGI KAMANI</div><h2>🔔 Notifications</h2></div><button class="ib" id="nfX" aria-label="Band">✕</button></div>${ntPushRow()}
    <div class="nf-list">${NT.length ? NT.map(n => `<div class="nf-it${n.id > ntHi ? ' new' : ''}${n.kind === 'feature' ? ' feat' : ''}"><span class="nf-ic">${esc(n.icon || NT_IC[n.kind] || '🔔')}</span><div class="nf-tx"><div class="nf-top"><b>${esc(n.title)}</b>${n.kind === 'feature' ? '<em>NAYA FEATURE</em>' : ''}</div>${n.body ? `<p>${esc(n.body)}</p>` : ''}<small>${esc(ago(n.created_at))}${n.view ? ` · <button type="button" class="nf-go" data-go2="${esc(n.view)}">${n.view === 'ai' ? 'KK AI kholo' : n.view === 'ntf' ? 'Theek hai' : 'Kholo'} →</button>` : ''}</small></div></div>`).join('') : '<div class="nf-empty">🔔<br>Abhi koi notification nahi.<br><small>Naya notice ya naya feature aayega to yahan dikhega.</small></div>'}</div>`;
  $('#nfX').onclick = ntClose;
  if ($('#nfPush')) $('#nfPush').onclick = async () => {await pushOn(true); setTimeout(ntDraw, 600)};
}
function ntOpen(){
  if (!me || isGuest()) return; try {drawer(false)} catch (e){}
  let ov = $('#nfOv'); if (!ov){document.body.insertAdjacentHTML('beforeend', '<div class="sc-ov nf-ov" id="nfOv"><div class="sc-sh nf-sh"></div></div>'); ov = $('#nfOv'); ov.onclick = e => {if (e.target === ov) ntClose()}}
  ntHi = ntSeen; ntDraw(); ov.classList.add('on');
  ntLoad().then(() => {ntDraw(); setTimeout(ntMark, 600)});
}
function ntClose(){const ov = $('#nfOv'); if (ov) ov.classList.remove('on'); ntHi = ntSeen}
function ntGo(v){if (v === 'ntf') return; if (v === 'ai') return kOpen(false); view(v)}
document.addEventListener('click', e => {const b = e.target.closest('[data-go2]'); if (!b) return; ntClose(); ntGo(b.dataset.go2)});
addEventListener('keydown', e => {if (e.key === 'Escape') ntClose()});
$('#ntfBtn').onclick = ntOpen; if ($('#drNtfP')) $('#drNtfP').onclick = ntOpen;
if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => {if (e.data && e.data.ntf){const go = () => me ? ntOpen() : setTimeout(go, 800); go()}});
{const q = new URLSearchParams(location.search); if (q.get('ntf')){history.replaceState(null, '', location.pathname); const go = () => me ? setTimeout(ntOpen, 600) : setTimeout(go, 800); go()}}
/* login / logout / user badalne par panel dobara */
setInterval(() => {
  const id = me && !isGuest() ? meId() : null; if (id === ntUser) return;
  ntUser = id; NT = []; ntLoad.done = 0; ntAuto.done = 0; try {if (ntRT){sb.removeChannel(ntRT); ntRT = null}} catch (e){}
  ntSeen = id ? st.get('ntseen_' + id, 0) : 0; ntBadge();
  if (id){ntLoad(); ntLive(); setTimeout(ntAuto, 3000)}
}, 1500);
setInterval(() => {if (me && !document.hidden) ntLoad()}, 120000);
document.addEventListener('visibilitychange', () => {if (!document.hidden && me) ntLoad()});

/* ---------- 3) Har naye feature ka elaan ----------
   Naya feature daalo to bas yahan ek line add karo (key nayi ho). Admin ke app kholte hi ye khud
   notification panel mein chala jata hai aur sab ke phone par ek push notification jata hai. */
const KK_FEATS = [
  {key:'v49-voice', icon:'🎤', title:'Chat mein Voice Message', body:'Ab likhne ki zaroorat nahi — chat mein mic 🎤 dabayein, bolein aur ➤ dabakar bhej dein (✕ se cancel). iPhone, Android aur PC sab par chalta hai.', view:'c'},
  {key:'v49-panel', icon:'🔔', title:'Notification panel aa gaya', body:'Upar ghanti 🔔 dabayein — har zaroori notice, naya feature aur update yahan milega. Phone pe notification ON kar lein taake koi khabar miss na ho.', view:'ntf'},
  {key:'v49-iphone-mic', icon:'🎙️', title:'iPhone par KK AI mic theek ho gaya', body:'iPhone par KK AI se bol kar poochna ab theek chalta hai. Pehli dafa mic dabane par "Allow" karein — awaaz seedha AI tak jayegi.', view:'ai'},
  {key:'v52-fast', icon:'⚡', title:'App ab data par tez khulti hai', body:'Mobile data par bhi app ab foran khulti hai — weights pichli dafa ki copy se turant dikhte hain aur naya data peeche se update ho jata hai. Agar kabhi purana lage to thori der ruk kar dobara kholein.', view:'w'},
  {key:'v53-offline', icon:'📴', title:'App ab bina internet bhi chalti hai', body:'Ek dafa internet par login karne ke baad app offline bhi khulti hai — weights, loose items, patti aur flat bar calculator sab chalenge. Upar "Offline" likha aaye to data pichli dafa ka hai; internet aate hi khud update ho jayega. Chat, stock aur supply chain ke liye internet zaroori hai.', view:'w'}
];
async function ntAuto(){
  if (!me || me.role !== 'admin' || ntAuto.done) return; ntAuto.done = 1;
  try {
    const ex = await sb.from('notifications').select('key').in('key', KK_FEATS.map(f => f.key)); if (ex.error) return;
    const have = new Set((ex.data || []).map(x => x.key)), add = KK_FEATS.filter(f => !have.has(f.key)).reverse().map(f => ({...f, kind:'feature'}));
    if (add.length){const r = await sb.from('notifications').insert(add); if (r.error && !/duplicate/i.test(r.error.message || '')) return}
    const pend = await sb.from('notifications').select('id').eq('pushed', false).order('id');
    const ids = (pend.data || []).map(x => x.id);
    if (ids.length && sb.functions) await sb.functions.invoke('kk-notify', {body:{ids}});
    ntLoad();
  } catch (e){}
}
async function ntSend(n, push){
  const r = await sb.from('notifications').insert({kind:n.kind || 'notice', icon:n.icon || null, title:String(n.title).slice(0, 120), body:n.body || null, view:n.view || null, pushed:!push}).select('id').single();
  if (r.error) throw r.error;
  let res = {};
  if (push && sb.functions){const p = await sb.functions.invoke('kk-notify', {body:{ids:[r.data.id]}}); if (p.error) throw new Error('Panel mein aa gaya, lekin push nahi gaya: ' + p.error.message); res = p.data || {}}
  ntLoad(); return res;
}
/* admin: notification bhejo + list */
async function ntAdm(){
  const tb = $('#nfAdm'); if (!tb) return;
  const r = await sb.from('notifications').select('id,kind,icon,title,created_at,pushed').order('id', {ascending:false}).limit(40);
  if (r.error){tb.innerHTML = `<tr><td class="note">Notification table abhi nahi bana (${esc(r.error.message)})</td></tr>`; return}
  const d = r.data || [];
  tb.innerHTML = d.length ? '<tr><th></th><th>Heading</th><th>Kab</th><th></th></tr>' + d.map(n => `<tr><td>${esc(n.icon || NT_IC[n.kind] || '🔔')}</td><td>${esc(n.title)}${n.kind === 'feature' ? ' <small class="note">(feature)</small>' : ''}</td><td style="white-space:nowrap">${esc(ago(n.created_at))}</td><td><button class="mini" data-nd="${n.id}" type="button">Delete</button></td></tr>`).join('') : '<tr><td class="note">Abhi koi notification nahi bheja.</td></tr>';
}
if ($('#nfAdm')) $('#nfAdm').onclick = async e => {const b = e.target.closest('[data-nd]'); if (!b) return; if (b.dataset.c !== '1'){b.dataset.c = '1'; b.textContent = 'Pakka?'; return} const r = await sb.from('notifications').delete().eq('id', +b.dataset.nd); toast(r.error ? r.error.message : 'Delete ho gaya'); ntAdm(); ntLoad()};
if ($('#nfSend')) $('#nfSend').onclick = async () => {
  const title = $('#nfTitle').value.trim(), body = $('#nfBody').value.trim(), m = $('#nfMsg');
  if (!title){m.innerHTML = '<span class="bad">Pehle heading likhein</span>'; $('#nfTitle').focus(); return}
  const b = $('#nfSend'); b.disabled = true; m.textContent = 'Bhej raha hoon…';
  try {const res = await ntSend({kind:$('#nfKind').value, icon:$('#nfIc').value, title, body, view:$('#nfView').value}, $('#nfPushCk').checked);
    m.innerHTML = `<span class="ok">✓ Panel mein aa gaya${$('#nfPushCk').checked ? ` · 📲 ${res.sent != null ? res.sent + ' phones par push gaya' : 'push chala gaya'}` : ''}</span>`; $('#nfTitle').value = ''; $('#nfBody').value = ''; ntAdm()}
  catch (e){m.innerHTML = `<span class="bad">${esc(e.message)}</span>`; ntAdm()}
  b.disabled = false;
};
{const _a = admin; admin = function(){_a(); ntAdm().catch(() => {})}}

/* ================= v51: staff activity (sirf admin dekhe) · admin pattern lock · naya Settings ================= */

/* ---------- 1) Staff ne kya kiya — log (admin ka apna kaam log nahi hota) ---------- */
const TRK_SEEN = new Map();
function trk(action, item, detail, key){
  try {
    if (!me || me.role === 'admin') return;
    item = String(item || '').replace(/\s+/g, ' ').trim().slice(0, 160); if (!item) return;
    const k = action + '|' + String(key || item).toLowerCase(), now = Date.now();
    if (TRK_SEEN.get(k) > now - 5 * 60 * 1000) return; TRK_SEEN.set(k, now);   // 5 minute mein wahi cheez dobara = ek hi dafa
    sb.from('activity_log').insert({action, item, item_key:key || null, detail:detail ? String(detail).slice(0, 300) : null, uname:me.full_name || me.username || '', device:devName()}).then(() => {}, () => {});
  } catch (e){}
}
{const _o = openSheet; openSheet = function(p){const r = _o.apply(this, arguments); try {if (p && p.name) trk('weight', p.name, `${fmt(p.weight, p.u ? 2 : 1)} kg · ${p.u ? '1 patti' : '1 kamani'}${p.grp ? ' · ' + p.grp : ''}`, p.key)} catch (e){} return r}}
[['#q', 'Weight list'], ['#rq', 'Running items'], ['#lq', 'Loose maal'], ['#hpQ', 'Home']].forEach(([s, where]) => {const el = $(s); if (!el) return; let tm; el.addEventListener('input', () => {clearTimeout(tm); tm = setTimeout(() => {const v = el.value.trim(); if (v.length >= 2) trk('search', v, where)}, 2500)})});
{let ct; const calcLog = k => {clearTimeout(ct); ct = setTimeout(() => {const box = $(k === 'p' ? '#pres' : '#fres'); if (!box) return; const v = ((box.querySelector('.v') || {}).textContent || '').trim(), sz = ((box.querySelector('div[style]') || {}).textContent || '').trim(); if (!parseFloat(v)) return; trk('calc', (k === 'p' ? 'Patti calculator: ' : 'Flat bar: ') + sz, 'Jawab: ' + v.replace(/kg$/, ' kg'))}, 4000)};
  document.addEventListener('input', e => {if (e.target.closest('#v-p')) calcLog('p'); else if (e.target.closest('#v-f')) calcLog('f')});
  document.addEventListener('click', e => {if (e.target.closest('#v-p .chip,#v-p button')) calcLog('p'); else if (e.target.closest('#v-f .chip,#v-f button')) calcLog('f')})}
{const _pp = printPL; printPL = function(){try {trk('print', PL.length + ' items ki weight list', 'Kul ' + fmt(plTotal()) + ' kg · ' + PL.slice(0, 3).map(x => x.name).join(', '))} catch (e){} return _pp.apply(this, arguments)}}
{const _oo = oemOpen; oemOpen = async function(){const ok = await _oo.apply(this, arguments); if (ok) trk('oem', 'OEM list kholi'); return ok}}
setInterval(() => {if (!me || me.role === 'admin') return; const k = 'kktrk_open_' + meId(); try {if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, 1)} catch (e){return} trk('open', 'App khola', isGuest() ? 'Guest login' : '')}, 3000);

/* ---------- 2) Admin ki ghanti: "Staff activity" (sirf admin ke panel mein, phone push nahi) ---------- */
let ACT = [], actSeen = 0, actHi = 0, actRT = null, actBusy = false, actF = 'all', actU = '', ntTab = 'ntf', actUser = null, actToastAt = 0;
const ACT_IC = {open:'📱', weight:'⚖️', search:'🔍', ai:'🤖', calc:'🧮', print:'🖨️', oem:'🔒'};
const ACT_TX = {open:'ne app khola', weight:'ne weight dekha', search:'ne search kiya', ai:'ne KK AI se poocha', calc:'ne calculator chalaya', print:'ne weight list print ki', oem:'ne OEM list kholi'};
const ACT_F = [['all', 'Sab'], ['weight', '⚖️ Weight'], ['search', '🔍 Search'], ['ai', '🤖 KK AI'], ['calc', '🧮 Calculator'], ['print', '🖨️ Print'], ['open', '📱 App khola']];
const isAdm = () => !!(me && me.role === 'admin' && !isGuest());
const actUnread = () => isAdm() ? ACT.filter(a => a.id > actSeen).length : 0;
ntBadge = function(){const n = me && !isGuest() ? ntUnread() + actUnread() : 0; $$('.nfb').forEach(b => {b.textContent = n > 99 ? '99+' : n; b.classList.toggle('hide', !n)})};
async function actLoad(){
  if (!isAdm() || actBusy) return; actBusy = true;
  try {
    const uid = meId();
    const [r, s] = await Promise.all([sb.from('activity_log').select('id,user_id,uname,action,item,detail,device,at').order('id', {ascending:false}).limit(250), sb.from('notif_seen').select('act_last_id').eq('user_id', uid).maybeSingle()]);
    if (r.error || uid !== meId()) return;
    ACT = r.data || []; const sv = (s && s.data && +s.data.act_last_id) || 0; if (sv > actSeen){actSeen = sv; st.set('actseen_' + uid, sv)}
    ntBadge(); if (ntTab === 'act' && $('#nfOv') && $('#nfOv').classList.contains('on')) ntDraw();
  } catch (e){} finally {actBusy = false}
}
function actLive(){
  if (actRT || !sb.channel || !isAdm()) return;
  try {actRT = sb.channel('kk-act').on('postgres_changes', {event:'INSERT', schema:'public', table:'activity_log'}, ({new:a}) => {
    if (!a || !isAdm() || ACT.some(x => x.id === a.id)) return; ACT.unshift(a); ACT = ACT.slice(0, 300); ntBadge();
    const open = $('#nfOv') && $('#nfOv').classList.contains('on');
    if (open && ntTab === 'act') ntDraw();
    else if (!document.hidden && Date.now() - actToastAt > 20000){actToastAt = Date.now(); toast('👁️ ' + (a.uname || 'Staff') + ' ' + (ACT_TX[a.action] || '') + (a.item && a.action !== 'open' ? ': ' + a.item : ''))}
  }).subscribe()} catch (e){}
}
async function actMark(){
  const mx = ACT.reduce((m, a) => Math.max(m, a.id), 0); if (!isAdm() || mx <= actSeen) return;
  actSeen = mx; st.set('actseen_' + meId(), mx); ntBadge();
  try {await sb.from('notif_seen').upsert({user_id:meId(), act_last_id:mx}, {onConflict:'user_id'})} catch (e){}
}
function actRows(list, hi){
  if (!list.length) return '<div class="nf-empty">👁️<br>Abhi koi activity nahi.<br><small>Staff jab weight dekhenge, search karenge ya KK AI se poochenge — yahan dikhega.</small></div>';
  let day = '';
  return list.map(a => {const d = dayLbl(a.at), h = d !== day ? `<div class="act-day">${esc(d)}</div>` : ''; day = d;
    return h + `<div class="act-it${a.id > hi ? ' new' : ''}"><span class="act-av">${esc(((a.uname || '?').trim()[0] || '?').toUpperCase())}</span><div class="act-tx"><p><b>${esc(a.uname || 'Staff')}</b> ${esc(ACT_TX[a.action] || a.action)}${a.item && a.action !== 'open' ? `: <span class="act-item">${esc(a.item)}</span>` : ''}</p>${a.detail ? `<small class="act-d">${ACT_IC[a.action] || '•'} ${esc(a.detail)}</small>` : ''}<small class="act-t">${esc(hm(a.at))} · ${esc(ago(a.at))}${a.device ? ' · ' + esc(a.device) : ''}</small></div></div>`}).join('');
}
/* panel: admin ko do tab — Notifications | Staff activity */
const _ntDrawV49 = ntDraw;
ntDraw = function(){
  if (!isAdm()){ntTab = 'ntf'; return _ntDrawV49()}
  _ntDrawV49();
  const sh = $('#nfOv .nf-sh'); if (!sh) return;
  const nU = NT.filter(n => n.id > ntHi).length, aU = ACT.filter(a => a.id > actHi).length;
  sh.querySelector('.sh-h').insertAdjacentHTML('afterend', `<div class="nf-tabs" role="tablist"><button type="button" data-nt="ntf" class="${ntTab === 'ntf' ? 'on' : ''}">🔔 Notifications${nU ? ` <b>${nU}</b>` : ''}</button><button type="button" data-nt="act" class="${ntTab === 'act' ? 'on' : ''}">👁️ Staff activity${aU ? ` <b>${aU}</b>` : ''}</button></div>`);
  if (ntTab === 'act'){
    const push = sh.querySelector('.nf-push'); if (push) push.remove();
    const names = [...new Set(ACT.map(a => a.uname).filter(Boolean))].sort();
    const list = ACT.filter(a => (actF === 'all' || a.action === actF) && (!actU || a.uname === actU));
    sh.querySelector('.nf-list').outerHTML = `<div class="act-fl"><div class="act-chips">${ACT_F.map(([k, l]) => `<button type="button" data-af="${k}" class="${actF === k ? 'on' : ''}">${l}</button>`).join('')}</div>
      <select id="actUsel" aria-label="Staff"><option value="">👥 Sab staff</option>${names.map(n => `<option${n === actU ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></div><div class="nf-list act-list">${actRows(list, actHi)}</div>`;
    const us = $('#actUsel'); if (us) us.onchange = () => {actU = us.value; ntDraw()};
  }
  sh.querySelectorAll('[data-nt]').forEach(b => b.onclick = () => {ntTab = b.dataset.nt; ntDraw(); if (ntTab === 'act') setTimeout(actMark, 600); else setTimeout(ntMark, 600)});
  sh.querySelectorAll('[data-af]').forEach(b => b.onclick = () => {actF = b.dataset.af; ntDraw()});
};
{const _no = ntOpen; ntOpen = function(){if (isAdm()){actHi = actSeen; if (actUnread() && !ntUnread()) ntTab = 'act'; actLoad().then(() => {if (ntTab === 'act') setTimeout(actMark, 600)})} return _no.apply(this, arguments)}}
{const _nc = ntClose; ntClose = function(){actHi = actSeen; return _nc.apply(this, arguments)}}
// ntOpen ki purani mark sirf notifications ki hai; activity tab khula ho to woh nahi chhedta
setInterval(() => {
  const id = isAdm() ? meId() : null; if (id === actUser) return;
  actUser = id; ACT = []; PAT_SET = null; try {if (actRT){sb.removeChannel(actRT); actRT = null}} catch (e){}
  actSeen = id ? st.get('actseen_' + id, 0) : 0; ntBadge();
  if (id){actLoad(); actLive()}
}, 1500);
setInterval(() => {if (isAdm() && !document.hidden) actLoad()}, 90000);

/* settings card: staff ki report (aaj / 7 din / 30 din) */
let actPer = 1;
async function actReport(){
  const box = $('#actSum'); if (!box || !isAdm()) return;
  const since = new Date(); since.setHours(0, 0, 0, 0); since.setDate(since.getDate() - (actPer - 1));
  box.innerHTML = '<div class="note">Load ho raha hai…</div>';
  const r = await sb.from('activity_log').select('user_id,uname,action,item,at').gte('at', since.toISOString()).order('at', {ascending:false}).limit(3000);
  if (r.error){box.innerHTML = `<div class="note bad">${esc(r.error.message)}</div>`; return}
  const by = new Map(); (r.data || []).forEach(a => {const k = a.uname || 'Staff'; if (!by.has(k)) by.set(k, {n:k, t:0, weight:0, search:0, ai:0, calc:0, print:0, last:a.at, items:new Map()}); const u = by.get(k); u.t++; if (u[a.action] != null) u[a.action]++; if (a.action === 'weight' && a.item) u.items.set(a.item, (u.items.get(a.item) || 0) + 1)});
  const rows = [...by.values()].sort((a, b) => b.t - a.t);
  box.innerHTML = rows.length ? `<div class="act-cards">${rows.map(u => {const top = [...u.items.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);
    return `<div class="act-card"><div class="act-ch"><span class="act-av">${esc((u.n.trim()[0] || '?').toUpperCase())}</span><div><b>${esc(u.n)}</b><small>Akhri baar: ${esc(ago(u.last))}</small></div><button type="button" class="mini" data-au="${esc(u.n)}">Sab dekho →</button></div>
      <div class="act-nums"><span><b>${u.weight}</b>⚖️ Weight</span><span><b>${u.search}</b>🔍 Search</span><span><b>${u.ai}</b>🤖 AI</span><span><b>${u.calc}</b>🧮 Calc</span><span><b>${u.print}</b>🖨️ Print</span></div>
      ${top.length ? `<div class="act-top">Sab se zyada dekha: ${top.map(([n, c]) => `<em>${esc(n)}${c > 1 ? ' ×' + c : ''}</em>`).join('')}</div>` : ''}</div>`}).join('')}</div>` : '<div class="note">Is muddat mein staff ki koi activity nahi.</div>';
  box.querySelectorAll('[data-au]').forEach(b => b.onclick = () => {actU = b.dataset.au; actF = 'all'; ntTab = 'act'; ntOpen()});
}
if ($('#actPer')) $('#actPer').onclick = e => {const b = e.target.closest('[data-p]'); if (!b) return; actPer = +b.dataset.p; $$('#actPer button').forEach(x => x.classList.toggle('on', x === b)); actReport()};
if ($('#actOpen')) $('#actOpen').onclick = () => {actU = ''; actF = 'all'; ntTab = 'act'; ntOpen()};

/* ---------- 3) Admin pattern lock ---------- */
let PAT_SET = null;
async function patStatus(force){
  if (PAT_SET !== null && !force) return PAT_SET;
  try {const r = await sb.rpc('admin_pattern_status'); PAT_SET = !r.error && r.data === true} catch (e){PAT_SET = false}
  return PAT_SET;
}
/* 3x3 dots wala pad (bina hilne wali animation — sirf rang batata hai sahi / ghalat) */
function patUI(o){
  document.querySelectorAll('#patOv').forEach(x => x.remove());
  const P9 = [...Array(9)].map((_, i) => ({n:i + 1, x:50 + (i % 3) * 100, y:50 + Math.floor(i / 3) * 100}));
  document.body.insertAdjacentHTML('beforeend', `<div class="pat-ov" id="patOv" role="dialog" aria-modal="true"><div class="pat-card">
    <img class="pat-logo" src="logo-white.png" alt="Korangi Kamani"><div class="pat-lock">🔒 ADMIN SECURE</div><h2 id="patT"></h2><p id="patS"></p>
    <div class="pat-pad" id="patPad"><svg viewBox="0 0 300 300" aria-label="Pattern"><polyline id="patLine" points="" fill="none" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>${P9.map(p => `<g class="pat-dot" data-n="${p.n}"><circle class="pat-ring" cx="${p.x}" cy="${p.y}" r="27"/><circle class="pat-core" cx="${p.x}" cy="${p.y}" r="9"/></g>`).join('')}</svg></div>
    <div class="pat-msg" id="patM"></div><div class="pat-links">${(o.links || []).map(([id, l]) => `<button type="button" data-pl="${id}">${l}</button>`).join('')}</div></div></div>`);
  const ov = $('#patOv'), svg = ov.querySelector('svg'), line = $('#patLine');
  let seq = [], drawing = false, locked = false, tail = null;
  const pt = e => {const r = svg.getBoundingClientRect(); return {x:(e.clientX - r.left) * 300 / r.width, y:(e.clientY - r.top) * 300 / r.height}};
  const paint = () => {line.setAttribute('points', [...seq.map(n => P9[n - 1]), ...(tail ? [tail] : [])].map(p => p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' ')); ov.querySelectorAll('.pat-dot').forEach(g => g.classList.toggle('on', seq.includes(+g.dataset.n)))};
  const add = q => {const hit = P9.find(p => !seq.includes(p.n) && Math.hypot(p.x - q.x, p.y - q.y) < 36); if (!hit) return;
    const last = seq[seq.length - 1]; if (last){const a = P9[last - 1], mx = (a.x + hit.x) / 2, my = (a.y + hit.y) / 2, mid = P9.find(p => p.x === mx && p.y === my); if (mid && !seq.includes(mid.n)) seq.push(mid.n)}
    seq.push(hit.n); try {navigator.vibrate && navigator.vibrate(8)} catch (e){}};
  const ctl = {
    set(t, s){$('#patT').textContent = t; $('#patS').textContent = s || ''},
    msg(m, k){const el = $('#patM'); el.textContent = m || ''; el.className = 'pat-msg' + (k ? ' ' + k : '')},
    clear(){seq = []; tail = null; locked = false; ov.classList.remove('ok', 'bad'); paint()},
    state(k, m){locked = true; ov.classList.remove('ok', 'bad'); ov.classList.add(k); if (m != null) ctl.msg(m, k); if (k === 'bad') setTimeout(() => {if (ov.isConnected && ov.classList.contains('bad')) ctl.clear()}, 1100)},
    close(){ov.remove(); document.body.classList.remove('pat-open')}
  };
  svg.addEventListener('pointerdown', e => {if (locked) return; e.preventDefault(); ctl.clear(); ctl.msg(''); drawing = true; try {svg.setPointerCapture(e.pointerId)} catch (x){} const q = pt(e); add(q); tail = q; paint()});
  svg.addEventListener('pointermove', e => {if (!drawing) return; e.preventDefault(); const q = pt(e); add(q); tail = q; paint()});
  const up = () => {if (!drawing) return; drawing = false; tail = null; paint(); if (!seq.length) return; locked = true; o.onDraw(seq.join('-'), ctl)};
  svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
  ov.querySelectorAll('[data-pl]').forEach(b => b.onclick = () => o.onLink(b.dataset.pl, ctl));
  document.body.classList.add('pat-open'); ctl.set(o.title, o.sub); return ctl;
}
const patLeft = iso => {const m = Math.max(1, Math.ceil((new Date(iso) - Date.now()) / 60000)); return m + ' minute'};
/* pattern check: kamyabi par drawn pattern (string) wapas, 'pw' = password se kholna, false = band */
function patCheck(mode){
  return new Promise(res => {
    const links = mode === 'gate' ? [['pw', '🔑 Password se kholo'], ['x', 'Band karo']] : mode === 'login' ? [['forgot', 'Pattern bhool gaye?'], ['x', '← Wapas']] : [['x', 'Band karo']];
    patUI({title:mode === 'verify' ? 'Purana pattern lagayein' : 'Admin pattern lagayein', sub:mode === 'login' ? 'Password sahi hai ✓ — ab apna pattern draw karein' : 'Settings kholne ke liye apna pattern draw karein', links,
      async onDraw(p, u){
        u.msg('Check ho raha hai…'); let r;
        try {const x = await sb.rpc('admin_pattern_check', {p}); r = x.error ? {err:x.error.message} : (x.data || {})} catch (e){r = {err:'Internet nahi mil raha'}}
        if (r.ok){u.state('ok', '✓ Sahi'); setTimeout(() => {u.close(); res(p)}, 300); return}
        if (r.err){u.state('bad', r.err); return}
        if (r.locked_until){u.state('bad', `5 dafa ghalat — ${patLeft(r.locked_until)} baad dobara try karein`); return}
        u.state('bad', `Ghalat pattern — ${r.left} koshish baqi`);
      },
      onLink(id, u){
        if (id === 'forgot'){u.msg('Pattern bhool gaye hain to developer (Claude) se kahein: "KK admin pattern reset karo" — phir naya pattern bana lein.', 'info'); return}
        u.close(); res(id === 'pw' ? 'pw' : false);
      }});
  });
}
/* naya pattern: do dafa draw (tasdeeq). cur = purana pattern (badalte waqt) */
function patSetup(canSkip, cur){
  return new Promise(res => {
    let first = null;
    const T1 = ['Admin pattern lock banayein', 'Kam az kam 4 dots jor kar apna pattern draw karein. Admin login aur Settings kholne par yehi lagana hoga.'];
    const ui = patUI({title:T1[0], sub:T1[1], links:canSkip ? [['skip', 'Baad mein']] : [['x', 'Band karo']],
      async onDraw(p, u){
        if (p.split('-').length < 4){u.state('bad', 'Kam az kam 4 dots jorein'); return}
        if (!first){first = p; u.clear(); u.set('Dobara wahi pattern lagayein', 'Tasdeeq ke liye same pattern ek dafa aur draw karein'); u.msg('1 / 2 ✓', 'ok'); return}
        if (p !== first){first = null; u.state('bad', 'Dono pattern alag the — shuru se dobara banayein'); setTimeout(() => {if (ui) ui.set(T1[0], T1[1])}, 1100); return}
        u.msg('Save ho raha hai…'); let r;
        try {const x = await sb.rpc('admin_pattern_set', {p, cur:cur || null}); r = x.error ? {err:x.error.message} : (x.data || {})} catch (e){r = {err:'Internet nahi mil raha'}}
        if (r.ok){PAT_SET = true; st.set('pdev', ''); setTimeout(patRegister, 800); u.state('ok', '✓ Pattern save ho gaya'); toast('🔐 Admin pattern lock lag gaya'); setTimeout(() => {u.close(); res(true); patCard()}, 700)}
        else {first = null; u.state('bad', r.err || 'Save nahi hua'); setTimeout(() => {if (ui) ui.set(T1[0], T1[1])}, 1100)}
      },
      onLink(id, u){u.close(); res(false)}});
  });
}
async function adminGate(){
  if (await patStatus()){
    const r = await patCheck('gate');
    if (r === 'pw') return gate();
    if (r){adminUnlock = Date.now(); return true}
    return false;
  }
  const ok = await gate();
  if (ok) setTimeout(() => patOffer(false), 500);
  return ok;
}
async function patOffer(force){
  if (!isAdm() || (await patStatus())) return;
  if (!force && Date.now() - st.get('patskip', 0) < 864e5) return;
  if (!(await patSetup(true))) st.set('patskip', Date.now());
}
async function patCard(){
  const s = $('#patStat'); if (!s) return;
  const on = await patStatus(true);
  s.innerHTML = on ? '<span class="ok">🔐 Pattern lock ON hai</span> — admin login aur Settings kholne par pattern lagta hai.' : '<span class="bad">Pattern lock abhi OFF hai</span> — neeche se bana lein.';
  $('#patSet').textContent = on ? '🔁 Pattern badlo' : '🔐 Pattern banao'; $('#patDel').classList.toggle('hide', !on);
}
if ($('#patSet')) $('#patSet').onclick = async () => {
  if (await patStatus(true)){const cur = await patCheck('verify'); if (!cur) return; await patSetup(false, cur)} else await patSetup(false);
  patCard();
};
if ($('#patDel')) $('#patDel').onclick = async () => {
  const cur = await patCheck('verify'); if (!cur) return;
  const x = await sb.rpc('admin_pattern_clear', {cur}); const r = x.error ? {err:x.error.message} : (x.data || {});
  if (r.ok){PAT_SET = false; toast('Pattern lock hata diya')} else toast(r.err || 'Nahi hua'); patCard();
};
document.addEventListener('keydown', e => {if (e.key === 'Escape' && $('#patOv')){const x = $('#patOv [data-pl="x"],#patOv [data-pl="skip"]'); if (x) x.click()}});

/* ---------- 4) Naya Settings page — tiles, ek waqt mein ek hissa ---------- */
const AS_SEC = [
  ['act', /Staff activity/i, '👁️', 'Staff activity', 'Kis ne kya dekha — weight, search, AI', '#7c3aed', 'staff'],
  ['onl', /Active users/i, '🟢', 'Active users', 'Kaun abhi app chala raha hai', '#16a34a', 'staff'],
  ['stf', /Staff logins/i, '👥', 'Staff logins', 'Naya staff, password, band / chalu', '#2563eb', 'staff'],
  ['gst', /Guest login/i, '👤', 'Guest login', 'Mehman login on/off aur record', '#0891b2', 'staff'],
  ['pat', /pattern lock/i, '🔐', 'Pattern lock', 'Admin login ki hifazat', '#111827', 'staff'],
  ['ntf', /Notifications/i, '🔔', 'Notifications', 'Ghanti mein elaan + phone push', '#d4161c', 'msg'],
  ['ntc', /Notice/i, '📢', 'Notice', 'Upar chalti patti / popup', '#ea580c', 'msg'],
  ['rep', /Production reports/i, '📊', 'Production reports', 'Excel upload — weights update', '#059669', 'data'],
  ['fix', /Weight theek/i, '⚖️', 'Weight theek karo', 'Ghalat weight badlo / chhupao', '#b45309', 'data'],
  ['oem', /OEM list/i, '🔒', 'OEM list', 'Customer parts edit', '#4b5563', 'data'],
  ['app', /App settings/i, '⚙️', 'App settings', 'Text, rang, tabs on/off', '#334155', 'look'],
  ['ads', /Opening ads/i, '🖼️', 'Opening ads + logo', 'Khulte waqt tasveer / video', '#db2777', 'look'],
  ['tv', /KK TV|Facebook videos/i, '📺', 'KK TV videos', 'Facebook reels ki list', '#1d4ed8', 'look'],
  ['soc', /Social links/i, '🌐', 'Social links', 'Facebook, WhatsApp, YouTube…', '#0284c7', 'look'],
  ['az', /AI awaaz/i, '🔊', 'AI awaaz', 'KK AI ki bolne wali awaaz', '#9333ea', 'look'],
  ['rp', /Problem reports/i, '⚠️', 'Problem reports', 'Staff ke bataye masle', '#dc2626', 'help']];
const AS_GRP = [['staff', '👥 Staff aur hifazat'], ['msg', '📢 Elaan aur khabar'], ['data', '📦 Data aur weights'], ['look', '🎨 App ki shakal'], ['help', '🛟 Madad']];
let asCur = '';
(function asBuild(){
  const adm = $('.adm'); if (!adm || adm.dataset.v51) return; adm.dataset.v51 = 1;
  const cards = [...adm.children].filter(c => c.classList.contains('acard'));
  cards.forEach(c => {const h = c.querySelector('h3'), tt = h ? h.textContent : ''; const m = AS_SEC.find(x => x[1].test(tt)); if (!m) return; c.dataset.sec = m[0];
    c.insertAdjacentHTML('afterbegin', `<div class="as-bar"><button type="button" class="as-back" aria-label="Wapas">${ic('arrowLeft', 18)}<span>Settings</span></button><span class="as-bi" style="--c:${m[5]}">${m[2]}</span><b>${esc(m[3])}</b></div>`)});
  const has = k => cards.some(c => c.dataset.sec === k);
  adm.insertAdjacentHTML('afterbegin', `<div class="as-home" id="asHome">
    <div class="as-hero"><div class="as-ht"><span class="as-hic">⚙️</span><div><h2 id="asHi">Control room</h2><p>App ki har cheez yahan se — aasaan aur ek jagah</p></div></div>
      <div class="as-stats"><button type="button" data-go-sec="onl"><b id="asOn">–</b><small>🟢 Abhi online</small></button><button type="button" data-go-sec="act"><b id="asAct">–</b><small>👁️ Aaj activity</small></button><button type="button" data-go-sec="rp"><b id="asRp">–</b><small>⚠️ Masle</small></button><button type="button" data-go-sec="stf"><b id="asSt">–</b><small>👥 Staff</small></button></div>
      <div class="as-search"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="asQ" type="search" autocomplete="off" placeholder="Kya dhoondna hai? staff, notice, weight, awaaz…"></div></div>
    ${AS_GRP.map(([g, gl]) => {const items = AS_SEC.filter(x => x[6] === g && has(x[0])); return items.length ? `<div class="as-grp" data-g="${g}"><h4>${gl}</h4><div class="as-tiles">${items.map(x => `<button type="button" class="as-tile" data-go-sec="${x[0]}" style="--c:${x[5]}" data-k="${esc((x[3] + ' ' + x[4]).toLowerCase())}"><span class="as-ti">${x[2]}</span><span class="as-tt"><b>${esc(x[3])}</b><small>${esc(x[4])}</small></span><i class="as-badge hide" data-badge="${x[0]}"></i></button>`).join('')}</div></div>` : ''}).join('')}
    <div class="note as-none hide" id="asNone">Kuch nahi mila — doosra lafz likhein</div></div>`);
  const old = adm.querySelector('.adm-head'); if (old) old.classList.add('hide');
  adm.addEventListener('click', e => {const g = e.target.closest('[data-go-sec]'); if (g){asOpen(g.dataset.goSec); return} if (e.target.closest('.as-back')) asClose()});
  $('#asQ').oninput = () => {const w = $('#asQ').value.trim().toLowerCase().split(/\s+/).filter(Boolean); let n = 0;
    $$('#asHome .as-tile').forEach(t => {const c = cards.find(x => x.dataset.sec === t.dataset.goSec), hay = t.dataset.k + ' ' + (c ? c.textContent.toLowerCase() : ''), ok = !w.length || w.every(x => hay.includes(x)); t.classList.toggle('hide', !ok); if (ok) n++});
    $$('#asHome .as-grp').forEach(g => g.classList.toggle('hide', !g.querySelector('.as-tile:not(.hide)'))); $('#asNone').classList.toggle('hide', !!n)};
  $('#asQ').onkeydown = e => {if (e.key === 'Enter'){const t = $('#asHome .as-tile:not(.hide)'); if (t) asOpen(t.dataset.goSec)}};
  addEventListener('popstate', () => {if (asCur) asClose(true)});
})();
function asOpen(k){
  const adm = $('.adm'), c = adm && adm.querySelector(`.acard[data-sec="${k}"]`); if (!c) return;
  if (!asCur) try {history.pushState({kkas:1}, '')} catch (e){}
  asCur = k; adm.classList.add('in-sec'); adm.querySelectorAll('.acard').forEach(x => {x.classList.toggle('cur', x === c); if (x === c) x.classList.add('open')});
  scrollTo({top:0}); if (k === 'act') actReport(); if (k === 'pat') patCard(); if (k === 'onl') online();
}
function asClose(fromPop){
  const adm = $('.adm'); if (!adm || !asCur) return; asCur = ''; adm.classList.remove('in-sec'); adm.querySelectorAll('.acard.cur').forEach(x => x.classList.remove('cur'));
  if (!fromPop) try {history.back()} catch (e){}
  scrollTo({top:0}); asStats();
}
async function asStats(){
  if (!isAdm() || !$('#asHome')) return;
  const hi = String(me.full_name || me.username || '').split(' ')[0]; $('#asHi').textContent = hi ? 'Salam, ' + hi + ' 👋' : 'Control room';
  const day = new Date(); day.setHours(0, 0, 0, 0);
  const [p, a, r] = await Promise.all([sb.from('profiles').select('id,role,active,last_seen'), sb.from('activity_log').select('id').gte('at', day.toISOString()).limit(2000), sb.from('problem_reports').select('id,status,kind').neq('kind', 'guest').limit(500)]);
  const pd = p.data || [], now = Date.now();
  $('#asOn').textContent = pd.filter(u => u.last_seen && now - new Date(u.last_seen) < 3 * 60000).length;
  $('#asSt').textContent = pd.filter(u => u.active && u.role !== 'admin').length;
  $('#asAct').textContent = a.error ? '–' : (a.data || []).length;
  const rpOpen = (r.data || []).filter(x => x.status !== 'done').length; $('#asRp').textContent = rpOpen;
  const bd = (k, n) => {const b = $(`#asHome [data-badge="${k}"]`); if (b){b.textContent = n; b.classList.toggle('hide', !n)}};
  bd('rp', rpOpen); bd('act', actUnread());
  const pb = $('#asHome [data-badge="pat"]'); if (pb){const on = await patStatus(); pb.textContent = on ? 'ON' : 'OFF'; pb.classList.toggle('off', !on); pb.classList.remove('hide')}
}
{const _a = admin; admin = function(){_a(); if (asCur) asClose(); else asStats(); patCard().catch(() => {})}}
}

{
const WA='393200651738';
const T={
it:{tag:'Autista privato · Lago di Garda',n1:'Servizi',n2:'Aeroporti',n3:'Sci',n4:'Comfort',n5:'Contatti',cta:'Prenota',
h1a:'Il tuo viaggio,',h1b:'senza pensieri.',lead:'Transfer privati con autista dagli aeroporti di Verona, Venezia, Milano e Bergamo fino al Lago di Garda, alle Dolomiti e in tutta Italia. Puntuali, anche se il volo è in ritardo.',h_b1:'Richiedi un preventivo',t1a:'Licenza NCC',t1b:'e assicurazione',t2:'di esperienza',t3:"tutto l'anno",
q_k:'Prenotazione',q_h:'Dove possiamo portarti?',q_p:'Scrivi percorso, data e numero di passeggeri. Ti rispondiamo con prezzo fisso e disponibilità, di solito entro 15 minuti.',s1:'Invia la richiesta dal modulo o su WhatsApp.',s2:'Ricevi un prezzo fisso: nessun supplemento per attesa o bagagli.',s3:"L'autista segue il tuo volo e ti aspetta agli arrivi con il cartello.",
f_name:'Nome',f_phone:'Telefono / WhatsApp',f_from:'Partenza',f_to:'Destinazione',f_date:'Data',f_time:'Orario',f_pax:'Passeggeri',f_flight:'Volo (facoltativo)',f_notes:'Note',f_btn:'Richiedi preventivo',p_from:'Aeroporto di Verona',p_to:'Riva del Garda',p_notes:'Seggiolino, sci, fermate…',
sv_h:'Più di un semplice transfer',v1:'Aeroporti',v1p:"Da e per Verona, Venezia, Milano, Bergamo, Bologna, Brescia e Firenze, anche all'estero.",v2:'Località sciistiche',v2p:"Dalle piste delle Dolomiti all'aeroporto, con spazio per sci e snowboard.",v3:'Stazioni e città',v3p:'Stazioni di Verona, Milano e Venezia e tutte le grandi città italiane.',v4:'A disposizione',v4p:'Autista per eventi, cene, gite sul lago e viaggi con più tappe.',
a_k:'Transfer aeroportuali',a_h:"Dall'arrivo al lago",a_note:'Tempi indicativi da Arco, senza traffico. Prezzo su richiesta.',a_t:'da Arco',
sk_k:'Inverno nelle Dolomiti',sk_h:"Dall'aereo alla pista, senza cambi",sk_p:"Ti prendiamo a Verona, Venezia, Milano o Bergamo e ti lasciamo davanti all'hotel. Spazio per sci e snowboard, seggiolini per bambini.",sk_b:'Prenota il transfer',
c_k:'Comfort e servizio',c_h:'Ai bagagli pensiamo noi',c_p:"L'autista carica valigie, sci e passeggini. Auto pulite e spaziose con sedili in pelle e acqua a bordo: tu sali e ti rilassi.",c1:'gratuito a bordo',c2a:'Seggiolini',c2:'per bambini, gratis',c3:'pagamento con carta',c4:'anche di notte',
d_k:'Sicurezza',d_h:'Al volante, un professionista',d_p:"Guida attenta, puntualità e un servizio NCC con licenza e assicurazione, dal primo messaggio all'arrivo.",d_km:'km di esperienza alla guida',
r_h:'Dicono di noi',fn_k:'Ovunque tu stia andando',fn_h:'Arriva rilassato.',fn_b:'Richiedi un preventivo',ft:"Transfer NCC in Italia e all'estero. Partner: Garda Lake Transfer.",
m_h:'Invia la richiesta',m_p:'Il messaggio è pronto. Aprilo in WhatsApp oppure copialo.',m_c:'Copia testo',m_ok:'Copiato ✓',err:'Compila nome, telefono, partenza, destinazione, data e orario.',
msg:['Buongiorno, vorrei un preventivo per un transfer.','Nome','Telefono','Partenza','Destinazione','Data','Orario','Passeggeri','Volo','Note'],
faq_h:'Da sapere',faq:[['Quali zone servite?',"Lago di Garda, Trentino, Dolomiti e tutta Italia, con transfer anche verso Austria e Germania."],['Cosa succede se il volo è in ritardo?','Seguiamo il volo e ti aspettiamo agli arrivi: nessun supplemento per il ritardo.'],['Come si paga?','Con carta Visa o Mastercard oppure in contanti.'],['Avete seggiolini per bambini?','Sì, gratuiti. Indicalo nelle note con l’età del bambino.']]},
en:{tag:'Private chauffeur · Lake Garda',n1:'Services',n2:'Airports',n3:'Ski',n4:'Comfort',n5:'Contact',cta:'Book',
h1a:'Your journey,',h1b:'perfectly handled.',lead:'Private chauffeured transfers from Verona, Venice, Milan and Bergamo airports to Lake Garda, the Dolomites and all of Italy. On time, even when your flight is late.',h_b1:'Get a quote',t1a:'NCC licence',t1b:'and insurance',t2:'of experience',t3:'all year round',
q_k:'Booking',q_h:'Where can we take you?',q_p:'Send your route, date and number of passengers. We reply with a fixed price and availability, usually within 15 minutes.',s1:'Send your request through the form or WhatsApp.',s2:'Get a fixed price: no extra charge for waiting or luggage.',s3:'Your driver tracks your flight and meets you at arrivals with a name sign.',
f_name:'Name',f_phone:'Phone / WhatsApp',f_from:'Pickup',f_to:'Destination',f_date:'Date',f_time:'Time',f_pax:'Passengers',f_flight:'Flight (optional)',f_notes:'Notes',f_btn:'Get my quote',p_from:'Verona Airport',p_to:'Riva del Garda',p_notes:'Child seat, skis, stops…',
sv_h:'More than a transfer',v1:'Airports',v1p:'To and from Verona, Venice, Milan, Bergamo, Bologna, Brescia and Florence, and abroad.',v2:'Ski resorts',v2p:'From the Dolomites slopes to the airport, with room for skis and snowboards.',v3:'Stations and cities',v3p:'Verona, Milan and Venice stations and every major Italian city.',v4:'By the hour',v4p:'A driver for events, dinners, lake trips and multi-stop journeys.',
a_k:'Airport transfers',a_h:'From arrival to the lake',a_note:'Indicative times from Arco without traffic. Price on request.',a_t:'from Arco',
sk_k:'Winter in the Dolomites',sk_h:'From the plane to the slopes, no changes',sk_p:'We pick you up in Verona, Venice, Milan or Bergamo and drop you at your hotel door. Room for skis and snowboards, child seats included.',sk_b:'Book your transfer',
c_k:'Comfort and service',c_h:'We take care of the luggage',c_p:'Your driver loads suitcases, skis and strollers. Clean, spacious cars with leather seats and water on board: just sit back and relax.',c1:'free on board',c2a:'Child seats',c2:'free of charge',c3:'card payment',c4:'night service too',
d_k:'Safety',d_h:'A professional behind the wheel',d_p:'Careful driving, punctuality and a licensed, insured NCC service from your first message to arrival.',d_km:'km of driving experience',
r_h:'What clients say',fn_k:"Wherever you're going",fn_h:'Arrive relaxed.',fn_b:'Get a quote',ft:'NCC transfers in Italy and abroad. Partner: Garda Lake Transfer.',
m_h:'Send your request',m_p:'Your message is ready. Open it in WhatsApp or copy it.',m_c:'Copy text',m_ok:'Copied ✓',err:'Please fill in name, phone, pickup, destination, date and time.',
msg:['Hello, I would like a quote for a transfer.','Name','Phone','Pickup','Destination','Date','Time','Passengers','Flight','Notes'],
faq_h:'Good to know',faq:[['Which areas do you serve?','Lake Garda, Trentino, the Dolomites and all of Italy, plus transfers to Austria and Germany.'],['What if my flight is delayed?','We track your flight and wait at arrivals, with no delay surcharge.'],['How can I pay?','By Visa or Mastercard, or in cash.'],['Do you have child seats?','Yes, free of charge. Add the child’s age in the notes.']]},
ru:{tag:'Личный водитель · озеро Гарда',n1:'Услуги',n2:'Аэропорты',n3:'Горнолыжка',n4:'Комфорт',n5:'Контакты',cta:'Заказать',
h1a:'Ваша поездка —',h1b:'без забот.',lead:'Частные трансферы с водителем из аэропортов Вероны, Венеции, Милана и Бергамо на озеро Гарда, в Доломиты и по всей Италии. Вовремя, даже если рейс задержали.',h_b1:'Узнать цену',t1a:'Лицензия NCC',t1b:'и страховка',t2:'опыта',t3:'круглый год',
q_k:'Бронирование',q_h:'Куда вас отвезти?',q_p:'Напишите маршрут, дату и число пассажиров. Ответим с фиксированной ценой и наличием, обычно за 15 минут.',s1:'Отправьте заявку через форму или в WhatsApp.',s2:'Получите фиксированную цену без доплат за ожидание и багаж.',s3:'Водитель следит за рейсом и встречает с табличкой в зоне прилёта.',
f_name:'Имя',f_phone:'Телефон / WhatsApp',f_from:'Откуда',f_to:'Куда',f_date:'Дата',f_time:'Время',f_pax:'Пассажиры',f_flight:'Рейс (необязательно)',f_notes:'Комментарий',f_btn:'Узнать цену',p_from:'Аэропорт Вероны',p_to:'Рива-дель-Гарда',p_notes:'Детское кресло, лыжи, остановки…',
sv_h:'Больше, чем трансфер',v1:'Аэропорты',v1p:'Верона, Венеция, Милан, Бергамо, Болонья, Брешиа, Флоренция и аэропорты за границей.',v2:'Горнолыжные курорты',v2p:'Из Доломитов в аэропорт и обратно, с местом для лыж и сноубордов.',v3:'Вокзалы и города',v3p:'Вокзалы Вероны, Милана и Венеции и все крупные города Италии.',v4:'Почасовая аренда',v4p:'Водитель на мероприятия, ужины, поездки по озеру и маршруты с остановками.',
a_k:'Трансферы из аэропортов',a_h:'Из аэропорта — к озеру',a_note:'Ориентировочное время от Арко без пробок. Цена по запросу.',a_t:'от Арко',
sk_k:'Зима в Доломитах',sk_h:'Из самолёта — к склону, без пересадок',sk_p:'Встретим в Вероне, Венеции, Милане или Бергамо и довезём до дверей отеля. Место для лыж и сноубордов, детские кресла.',sk_b:'Заказать трансфер',
c_k:'Комфорт и сервис',c_h:'Багаж — наша забота',c_p:'Водитель сам загрузит чемоданы, лыжи и коляску. Чистые просторные машины, кожаные сиденья и вода в салоне — вам остаётся только сесть и отдыхать.',c1:'бесплатно в салоне',c2a:'Детские кресла',c2:'бесплатно',c3:'оплата картой',c4:'и ночью тоже',
d_k:'Безопасность',d_h:'За рулём — профессионал',d_p:'Аккуратное вождение, пунктуальность и лицензированный застрахованный сервис NCC — от первого сообщения до прибытия.',d_km:'км опыта за рулём',
r_h:'Отзывы клиентов',fn_k:'Куда бы вы ни ехали',fn_h:'Приезжайте отдохнувшими.',fn_b:'Узнать цену',ft:'Трансферы NCC по Италии и за рубежом. Партнёр: Garda Lake Transfer.',
m_h:'Отправить заявку',m_p:'Сообщение готово. Откройте его в WhatsApp или скопируйте.',m_c:'Скопировать',m_ok:'Скопировано ✓',err:'Заполните имя, телефон, откуда, куда, дату и время.',
msg:['Здравствуйте, хочу узнать цену трансфера.','Имя','Телефон','Откуда','Куда','Дата','Время','Пассажиры','Рейс','Комментарий'],
faq_h:'Полезно знать',faq:[['Где вы работаете?','Озеро Гарда, Трентино, Доломиты и вся Италия, а также трансферы в Австрию и Германию.'],['Что если рейс задержится?','Мы следим за рейсом и ждём в зоне прилёта без доплаты за задержку.'],['Как оплатить?','Картой Visa или Mastercard либо наличными.'],['Есть детские кресла?','Да, бесплатно. Укажите возраст ребёнка в комментарии.']]}
};
const AIR=[['VRN','Verona Catullo','1 h'],['VBS','Brescia Montichiari','1 h 15'],['BGY','Bergamo Orio al Serio','1 h 45'],['LIN','Milano Linate','2 h 15'],['VCE','Venezia Marco Polo','2 h 15'],['BLQ','Bologna','2 h 15'],['MXP','Milano Malpensa','2 h 45'],['INN','Innsbruck','2 h 30'],['FLR','Firenze','3 h 30']];
const DEST=['Riva del Garda','Arco','Torbole','Malcesine','Limone','Verona','Venezia','Milano','Bergamo','Madonna di Campiglio','Cortina','Val Gardena','Bormio','Livigno','Innsbruck','München'];
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let L='it';
const mq=$('#mq');const d=DEST.map(x=>'<span>'+esc(x)+'</span>').join('');mq.innerHTML=d+d;
function render(){const t=T[L];document.documentElement.lang=L;
$$('[data-k]').forEach(e=>{const v=t[e.dataset.k];if(typeof v==='string')e.textContent=v});
$$('[data-p]').forEach(e=>{e.placeholder=t[e.dataset.p]});
$$('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.l===L));
$('#rail').innerHTML=AIR.map(a=>'<article><span class="c">'+a[0]+'</span><h3>'+esc(a[1])+'</h3><p class="t">≈ <b>'+a[2]+'</b> '+esc(t.a_t)+'</p></article>').join('');
$('#faq').innerHTML='<h2 class="rv in" style="margin-bottom:20px">'+esc(t.faq_h)+'</h2>'+t.faq.map(q=>'<details><summary>'+esc(q[0])+'</summary><p>'+esc(q[1])+'</p></details>').join('');}
$$('.lang button').forEach(b=>b.addEventListener('click',()=>{L=b.dataset.l;try{localStorage.setItem('al',L)}catch(e){}render()}));
try{const h=location.hash.slice(1);const s=localStorage.getItem('al');if(T[h])L=h;else if(T[s])L=s}catch(e){}
render();
$('#pv').addEventListener('click',()=>$('#rail').scrollBy({left:-320,behavior:'smooth'}));
$('#nx').addEventListener('click',()=>$('#rail').scrollBy({left:320,behavior:'smooth'}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$$('.rv').forEach(e=>io.observe(e));
const red=matchMedia('(prefers-reduced-motion:reduce)').matches;
const nav=$('#nav'),hb=$('#heroBg'),sb=$('#skiBg'),ph=$('#cfPh');let tick=false;
function onScroll(){tick=false;const y=scrollY,vh=innerHeight;nav.classList.toggle('s',y>40);if(red)return;
if(y<vh*1.2)hb.style.transform='translateY('+(y*.28)+'px) scale(1.02)';
const r=sb.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<vh){const p=(r.top+r.height/2-vh/2)/vh;sb.style.transform='translateY('+(p*-90)+'px)'}
const q=ph.getBoundingClientRect();const k=Math.min(1,Math.max(0,(vh-q.top)/(vh*.8)));const i=12*(1-k);ph.style.clipPath='inset('+i+'% '+i+'% '+i+'% '+i+'% round 28px)';ph.firstElementChild.style.transform='scale('+(1.12-.12*k)+')'}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});
hb.addEventListener('animationend',()=>{hb.style.animation='none';onScroll()});onScroll();
const km=$('#km');const kio=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;kio.disconnect();const end=500000,t0=performance.now();const step=n=>{const p=Math.min(1,(n-t0)/1600);km.textContent=Math.round(end*(1-Math.pow(1-p,3))).toLocaleString('it-IT');if(p<1)requestAnimationFrame(step)};red?km.textContent=end.toLocaleString('it-IT'):requestAnimationFrame(step)},{threshold:.4});kio.observe(km);
const f=$('#f'),md=$('#md');
f.addEventListener('submit',e=>{e.preventDefault();const t=T[L];const v=Object.fromEntries(new FormData(f));const need=['name','phone','from','to','date','time'];
let er=f.querySelector('.err');if(need.some(k=>!String(v[k]||'').trim())){if(!er){er=document.createElement('p');er.className='err';f.prepend(er)}er.textContent=t.err;return}if(er)er.remove();
const m=t.msg,keys=['name','phone','from','to','date','time','pax','flight','notes'];
const txt=m[0]+'\n\n'+keys.map((k,i)=>m[i+1]+': '+(String(v[k]||'').trim()||'—')).join('\n');
$('#mt').textContent=txt;$('#mwa').href='https://wa.me/'+WA+'?text='+encodeURIComponent(txt);$('#mcp').textContent=t.m_c;md.classList.add('on');$('#mx').focus()});
const close=()=>md.classList.remove('on');
$('#mx').addEventListener('click',close);md.addEventListener('click',e=>{if(e.target===md)close()});addEventListener('keydown',e=>{if(e.key==='Escape')close()});
$('#mcp').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#mt').textContent);$('#mcp').textContent=T[L].m_ok}catch(e){}});
}

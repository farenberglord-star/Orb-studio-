// «Сканер слепых зон» (/tools/flow): живая схема эстафеты агентов n8n. Данные: /api/v1/n8n-flow (только сводка, без текстов).
(function(){
var L0=(document.documentElement.lang||'ru').slice(0,2),LANG=/^(ru|de|en)$/.test(L0)?L0:'en';
var TX={
ru:{l1:'Запросы',l2:'Найдено',l3:'Одобрено',play:'Проиграть запуск',hR:'Радар находок',hL:'Журнал эстафеты',hD:'Самодиагностика',
 lg:['найдено','отсеяно','живая ссылка','вердикт Claude'],on:'цепочка включена, раз в сутки',off:'цепочка выключена',
 last:'последний запуск',fin:'✓ запуск завершён',nx:'следующий в',now:'идёт запуск',replay:'повтор последнего запуска',dur:'длился',min:'мин',sec:'с',none:'запусков пока нет',down:'n8n сейчас не отвечает',stale:'данные могут быть устаревшими',
 rej:'отклонено',ok:'одобрено',mb:'под вопросом',src:'Данные: n8n, сводка эстафеты Orb Studio. Только чтение.',vc:'Визитов: ',share:'Поделиться в X',
 ag:'Для агентов: GET /api/v1/n8n-flow — та же сводка без ключа: статус, этапы, счётчики, самодиагностика.',
 st:{trg:['Таймер','Cron · раз в сутки','триггер'],mem:['Память','Две базы и слияние','seen_sources'],q:['Агент запросов','Пишет поисковые запросы','Gemini'],g:['Агент поиска','Ищет в интернете','Exa'],f:['Агент фильтра','Отсеивает лишнее','DeepSeek'],u:['Проверка ссылок','Grok ищет, сайт проверяет','Grok'],v:['Агент вердикта','Решает, что подходит','Claude'],sw:['Развилка','Куда идёт результат','Switch'],p:['Публикация','Задача на GitHub','GitHub'],m2:['Обновить базу','Запомнить источники','seen_sources'],r:['Отчёт','Сводка в чат Grok Bot','Grok Bot']},
 o:{trg:'старт',mem:'базы загружены',q:'запросов: {n}',g:'находок: {n}',f:'прошло: {n}',u:'живых: {n}',vOk:'подходит: {n}',vNo:'не подходит: {n}',vNone:'нечего решать',swP:'ветка «публикация»',swB:'ветка «в базу»',p:'пропущено',pD:'задача создана',pS:'нечего публиковать',pO:'выключено',m2:'обновлено',r:'отправлен',run:'работает…',err:'ошибка',dn:'готово'},
 w:{g:'без Google',u:'{a} из {b}'},
 log:{trg:'Таймер: старт эстафеты',mem:'Память: базы источников и запросов загружены',q:'{pl}: поисковых запросов — {queries}',g:'{gs}: находок — {found}{ng}',f:'{fl}: прошло фильтр {deepseek_passed}, отсеяно {deepseek_rejected}',u:'Проверка: живых ссылок {url_verified} из {deepseek_passed}',v:'Claude: подходит {claude_ok}, под вопросом {claude_maybe}, не подходит {claude_no}',sw:'Развилка: {br}',m2:'Память: база источников обновлена',r:'Grok Bot: отчёт отправлен',ng:', поиск Google не сработал',brP:'есть одобренные: в базу и задача на GitHub',brB:'публиковать нечего, идём в базу'},
 dx:{fallback_filter:['DeepSeek упал, отсеяла Mistral','Сработал запасной фильтр Mistral 5 Nano. Прогон не потерян, но стоит проверить ключ и баланс DeepSeek.'],no_google:['Gemini искал без Google','Поэтому ссылки часто выдуманные. Нужно, чтобы поиск срабатывал.'],no_finds:['Поиск ничего не принёс','Exa не вернул находок. Нужно проверить ключ, баланс или запросы.'],few_live_links:['Мало живых ссылок','Проверка честно отсеяла пустые адреса.'],finished:['Эстафета дошла до конца','Все этапы без ошибок, отчёт ушёл в чат Grok Bot.'],run_error:['Запуск остановился с ошибкой','Смотрим, на каком этапе.'],empty:['Пока всё спокойно','Замечаний к последнему запуску нет.']}},
de:{l1:'Anfragen',l2:'Gefunden',l3:'Freigegeben',play:'Lauf abspielen',hR:'Fund-Radar',hL:'Staffel-Logbuch',hD:'Selbstdiagnose',
 lg:['gefunden','aussortiert','lebender Link','Urteil von Claude'],on:'Kette aktiv, einmal täglich',off:'Kette ausgeschaltet',
 last:'letzter Lauf',fin:'✓ Lauf beendet',nx:'nächster um',now:'Lauf läuft',replay:'Wiederholung des letzten Laufs',dur:'Dauer',min:'Min.',sec:'s',none:'noch keine Läufe',down:'n8n antwortet gerade nicht',stale:'Daten evtl. veraltet',
 rej:'abgelehnt',ok:'freigegeben',mb:'fraglich',src:'Daten: n8n, Zusammenfassung der Orb-Studio-Staffel. Nur lesend.',vc:'Besuche: ',share:'Auf X teilen',
 ag:'Für Agenten: GET /api/v1/n8n-flow — dieselbe Zusammenfassung ohne Schlüssel: Status, Etappen, Zähler, Selbstdiagnose.',
 st:{trg:['Timer','Cron · einmal täglich','Auslöser'],mem:['Gedächtnis','Zwei Tabellen, zusammengeführt','seen_sources'],q:['Anfrage-Agent','Schreibt Suchanfragen','Gemini'],g:['Such-Agent','Sucht im Internet','Exa'],f:['Filter-Agent','Sortiert Unpassendes aus','DeepSeek'],u:['Link-Prüfung','Grok sucht, die Seite prüft','Grok'],v:['Urteils-Agent','Entscheidet, was passt','Claude'],sw:['Weiche','Wohin das Ergebnis geht','Switch'],p:['Veröffentlichung','Aufgabe auf GitHub','GitHub'],m2:['Tabelle aktualisieren','Quellen merken','seen_sources'],r:['Bericht','Zusammenfassung im Grok-Bot-Chat','Grok Bot']},
 o:{trg:'Start',mem:'Tabellen geladen',q:'Anfragen: {n}',g:'Funde: {n}',f:'durch: {n}',u:'lebend: {n}',vOk:'passt: {n}',vNo:'passt nicht: {n}',vNone:'nichts zu entscheiden',swP:'Zweig „Veröffentlichung“',swB:'Zweig „Tabelle“',p:'übersprungen',pD:'Aufgabe erstellt',pS:'nichts zu veröffentlichen',pO:'ausgeschaltet',m2:'aktualisiert',r:'gesendet',run:'arbeitet…',err:'Fehler',dn:'fertig'},
 w:{g:'ohne Google',u:'{a} von {b}'},
 log:{trg:'Timer: Staffel startet',mem:'Gedächtnis: Quellen- und Anfragetabellen geladen',q:'{pl}: Suchanfragen — {queries}',g:'{gs}: Funde — {found}{ng}',f:'{fl}: Filter durch {deepseek_passed}, aussortiert {deepseek_rejected}',u:'Prüfung: lebende Links {url_verified} von {deepseek_passed}',v:'Claude: passt {claude_ok}, fraglich {claude_maybe}, passt nicht {claude_no}',sw:'Weiche: {br}',m2:'Gedächtnis: Quellentabelle aktualisiert',r:'Grok Bot: Bericht gesendet',ng:', Google-Suche griff nicht',brP:'Freigaben vorhanden: in die Tabelle und Aufgabe auf GitHub',brB:'nichts zu veröffentlichen, in die Tabelle'},
 dx:{fallback_filter:['DeepSeek fiel aus, Mistral filterte','Der Ersatzfilter Mistral 5 Nano sprang ein. Der Lauf ist nicht verloren, aber Schlüssel und Guthaben von DeepSeek prüfen.'],no_google:['Gemini suchte ohne Google','Darum sind Links oft erfunden. Die Suche muss greifen.'],no_finds:['Suche ohne Ergebnis','Exa lieferte keine Funde. Schlüssel, Guthaben oder Anfragen prüfen.'],few_live_links:['Wenige lebende Links','Die Prüfung hat leere Adressen ehrlich aussortiert.'],finished:['Staffel bis zum Ende gelaufen','Alle Etappen ohne Fehler, Bericht im Grok-Bot-Chat.'],run_error:['Lauf mit Fehler gestoppt','Wir sehen nach, an welcher Etappe.'],empty:['Alles ruhig','Keine Auffälligkeiten im letzten Lauf.']}},
en:{l1:'Queries',l2:'Found',l3:'Approved',play:'Replay the run',hR:'Finds radar',hL:'Relay log',hD:'Self-diagnosis',
 lg:['found','dropped','live link','Claude verdict'],on:'relay on, once a day',off:'relay switched off',
 last:'last run',fin:'✓ run finished',nx:'next at',now:'run in progress',replay:'replay of the last run',dur:'took',min:'min',sec:'s',none:'no runs yet',down:'n8n is not answering right now',stale:'data may be out of date',
 rej:'rejected',ok:'approved',mb:'maybe',src:'Data: n8n, summary of the Orb Studio relay. Read only.',vc:'Visits: ',share:'Share on X',
 ag:'For agents: GET /api/v1/n8n-flow — the same summary, no key: status, stages, counters, self-diagnosis.',
 st:{trg:['Timer','Cron · once a day','trigger'],mem:['Memory','Two tables, merged','seen_sources'],q:['Query agent','Writes search queries','Gemini'],g:['Search agent','Searches the web','Exa'],f:['Filter agent','Drops what does not fit','DeepSeek'],u:['Link check','Grok finds, the site checks','Grok'],v:['Verdict agent','Decides what fits','Claude'],sw:['Switch','Where the result goes','Switch'],p:['Publishing','Issue on GitHub','GitHub'],m2:['Update table','Remember sources','seen_sources'],r:['Report','Summary to the Grok Bot chat','Grok Bot']},
 o:{trg:'start',mem:'tables loaded',q:'queries: {n}',g:'finds: {n}',f:'passed: {n}',u:'live: {n}',vOk:'fits: {n}',vNo:'does not fit: {n}',vNone:'nothing to decide',swP:'branch “publish”',swB:'branch “table”',p:'skipped',pD:'issue created',pS:'nothing to publish',pO:'switched off',m2:'updated',r:'sent',run:'working…',err:'error',dn:'done'},
 w:{g:'no Google',u:'{a} of {b}'},
 log:{trg:'Timer: relay starts',mem:'Memory: source and query tables loaded',q:'{pl}: search queries — {queries}',g:'{gs}: finds — {found}{ng}',f:'{fl}: filter passed {deepseek_passed}, dropped {deepseek_rejected}',u:'Check: live links {url_verified} of {deepseek_passed}',v:'Claude: fits {claude_ok}, unsure {claude_maybe}, does not fit {claude_no}',sw:'Switch: {br}',m2:'Memory: source table updated',r:'Grok Bot: report sent',ng:', Google search did not kick in',brP:'approvals found: to the table and a GitHub issue',brB:'nothing to publish, to the table'},
 dx:{fallback_filter:['DeepSeek failed, Mistral filtered','The fallback filter Mistral 5 Nano stepped in. The run is not lost, but check the DeepSeek key and balance.'],no_google:['Gemini searched without Google','So links are often made up. Search needs to kick in.'],no_finds:['Search returned nothing','Exa brought no finds. Check the key, the balance or the queries.'],few_live_links:['Few live links','The check honestly dropped empty addresses.'],finished:['Relay ran to the end','All stages without errors, report sent to the Grok Bot chat.'],run_error:['Run stopped with an error','We look at which stage.'],empty:['All calm','Nothing to flag in the last run.']}}
}[LANG];
var COL={trg:'#7ee36b',mem:'#f5a524',q:'#4d8bff',g:'#a77bff',f:'#4d8bff',u:'#2ec4b6',v:'#ff7a59',sw:'#c77dff',p:'#3ddc84',m2:'#f5a524',r:'#3ddc84'};
var ICO={trg:'clock',mem:'db',q:'bot',g:'search',f:'bot',u:'shield',v:'bot',sw:'branch',p:'send',m2:'db',r:'plane'};
var NN={trg:'1',mem:'1b',q:'2 · 2b',g:'3 · 3b',f:'4 · 4b',u:'4c–4e · 5',v:'6 · 6b',sw:'7',p:'7a',m2:'7b',r:'7c · 8'};
var IDS=['trg','mem','q','g','f','u','v','sw','p','m2','r'];
var ED=[['trg','mem'],['mem','q'],['q','g'],['g','f'],['f','u'],['u','v'],['v','sw'],['sw','p'],['sw','m2'],['m2','r']];
var SEQ=['trg','mem','q','g','f','u','v','sw','m2','r'];
var IC={clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 3"/>',db:'<ellipse cx="12" cy="5" rx="9" ry="3.5"/><path d="M3 5v14c0 2 18 2 18 0V5M3 12c0 2 18 2 18 0"/>',bot:'<rect x="3" y="8" width="18" height="13" rx="4"/><path d="M12 8V4M9 14v1M15 14v1"/><circle cx="12" cy="3" r="1.4"/>',search:'<circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/>',shield:'<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M8 12l3 3 5-6"/>',branch:'<circle cx="6" cy="5" r="2.5"/><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="12" r="2.5"/><path d="M6 7.5v9M8 6c6 0 8 2 8 4"/>',send:'<path d="M5 19L19 5M9 5h10v10"/>',plane:'<path d="M3 11l18-8-6 18-3-8z"/><path d="M12 13l9-10"/>'};
var W={vb:[1200,480],w:200,h:96,p:{trg:[20,60],mem:[260,60],q:[500,60],g:[740,60],f:[980,60],u:[980,300],v:[740,300],sw:[500,300],p:[260,220],m2:[260,368],r:[20,300]}};
var T=(function(){var p={};['trg','mem','q','g','f','u','v','sw'].forEach(function(k,i){p[k]=[30,20+128*i]});p.p=[10,1060,172];p.m2=[198,1060,172];p.r=[30,1192];return{vb:[380,1310],w:320,h:96,p:p}})();
function $(i){return document.getElementById(i)}
function esc(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function fill(s,o){return String(s).replace(/\{(\w+)\}/g,function(_,k){return o[k]==null?'–':o[k]})}
var g=$('g'),LY,mode='',D=null,S=null,warns={};
function box(id){var q=LY.p[id];return{x:q[0],y:q[1],w:q[2]||LY.w,h:LY.h}}
function epath(a,b){var A=box(a),B=box(b),x1,y1,x2,y2,m;
 if(B.x>=A.x+A.w){x1=A.x+A.w;y1=A.y+A.h/2;x2=B.x-6;y2=B.y+B.h/2;m=(x1+x2)/2;return'M'+x1+' '+y1+'C'+m+' '+y1+' '+m+' '+y2+' '+x2+' '+y2}
 if(B.x+B.w<=A.x){x1=A.x;y1=A.y+A.h/2;x2=B.x+B.w+6;y2=B.y+B.h/2;m=(x1+x2)/2;return'M'+x1+' '+y1+'C'+m+' '+y1+' '+m+' '+y2+' '+x2+' '+y2}
 x1=A.x+A.w/2;y1=A.y+A.h;x2=B.x+B.w/2;y2=B.y-6;m=(y1+y2)/2;return'M'+x1+' '+y1+'C'+x1+' '+m+' '+x2+' '+m+' '+x2+' '+y2}
function pill(x,y,t,c){var w=String(t).length*6.4+16;return'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="19" rx="9.5" fill="'+c+'" fill-opacity=".18" stroke="'+c+'" stroke-opacity=".6"/><text class="pl" x="'+(x+8)+'" y="'+(y+13.5)+'" fill="'+c+'">'+esc(t)+'</text>'}
function found(s){return s.gemini_found==null&&s.exa_found==null?null:(s.gemini_found||0)+(s.exa_found||0)}
function searcher(s){return s.gemini_found==null?'Exa':s.exa_found==null?'Gemini':'Gemini + Exa'}
function outText(id){var s=S||{},o=TX.o;if(!S&&['q','g','f','u','v','sw'].indexOf(id)>=0)return o.dn;
 if(id==='q')return fill(o.q,{n:s.queries});if(id==='g')return s.exa_found!=null&&s.gemini_found!=null?'Gemini '+s.gemini_found+' · Exa '+s.exa_found:fill(o.g,{n:found(s)});if(id==='f')return fill(o.f,{n:s.deepseek_passed});if(id==='u')return fill(o.u,{n:s.url_verified});
 if(id==='v')return !S?'':(s.approved>0?fill(o.vOk,{n:s.claude_ok}):(s.url_verified===0?o.vNone:fill(o.vNo,{n:s.claude_no})));
 if(id==='sw')return s.approved>0?o.swP:o.swB;if(id==='p'){var ps=pubSt();return ps==='done'?o.pD:ps==='error'?o.err:ps==='skip'?o.pS:ps==='running'?o.run:o.pO}return o[id]||''}
function pubSt(){return D&&D.stages&&D.stages.p?D.stages.p:(D&&D.workflow&&D.workflow.publish==='on'?'skip':'off')}
function draw(){
 var m=g.parentElement.clientWidth<700?'t':'w',keep={};
 Array.prototype.forEach.call(document.querySelectorAll('.cd,.ed'),function(e){keep[e.id]=e.getAttribute('class')});
 mode=m;LY=m==='t'?T:W;g.setAttribute('viewBox','0 0 '+LY.vb[0]+' '+LY.vb[1]);
 var s='<defs>'+IDS.map(function(id){return'<marker id="m-'+id+'" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="'+COL[id]+'"/></marker><filter id="gl-'+id+'" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="0" stdDeviation="7" flood-color="'+COL[id]+'" flood-opacity=".8"/></filter>'}).join('')+'</defs>';
 s+=ED.map(function(e){return'<path class="ed'+((e[0]==='p'||e[1]==='p')&&pubSt()!=='done'?' dim':'')+'" id="e-'+e[0]+'-'+e[1]+'" d="'+epath(e[0],e[1])+'" stroke="'+COL[e[0]]+'" marker-end="url(#m-'+e[0]+')"/>'}).join('');
 s+=IDS.map(function(id){var B=box(id),t=TX.st[id].slice(),c=COL[id];if(id==='g'&&S)t[2]=searcher(S);if(id==='f'&&D&&D.filter==='mistral')t[2]='Mistral';if(id==='q'&&D&&D.planner){t[2]=D.planner==='grok'?'Grok':D.planner==='deepseek'?'DeepSeek':'Gemini';c=D.planner==='grok'?'#e8e8e8':D.planner==='deepseek'?'#4d8bff':'#a77bff'}var h='<g class="cd'+(id==='p'&&pubSt()!=='done'?' off':'')+'" id="c-'+id+'" transform="translate('+B.x+' '+B.y+')"><rect class="bx" width="'+B.w+'" height="'+B.h+'" rx="14" fill="'+c+'" fill-opacity=".09" stroke="'+c+'"/><g class="ic" stroke="'+c+'" transform="translate(12 12) scale(1.05)">'+IC[ICO[id]]+'</g><text class="tt" x="44" y="26">'+esc(t[0])+'</text><text class="sb" x="44" y="44">'+esc(t[1])+'</text><text class="nn" x="'+(B.w-10)+'" y="18">'+esc(NN[id])+'</text>'+pill(12,54,t[2],c)+'<text class="ou" x="14" y="88" id="o-'+id+'">'+esc(outText(id))+'</text>';
  if(warns[id]){var w=warns[id].length*6.4+16;h+='<g class="wn">'+pill(B.w-w-10,54,warns[id],'#ff4d6d')+'</g>'}return h+'</g>'}).join('');
 s+='<g id="pk"></g>';g.innerHTML=s;
 Object.keys(keep).forEach(function(k){var e=$(k);if(e)e.setAttribute('class',keep[k])});
}
try{new ResizeObserver(function(){var m=g.parentElement.clientWidth<700?'t':'w';if(m!==mode)draw()}).observe(g.parentElement)}catch(e){}
// пакеты данных по стрелкам
var pk=[],last=performance.now();
function spawn(a,b,label,big){if(!$('e-'+a+'-'+b))return;pk.push({id:'e-'+a+'-'+b,t:0,sp:big?0.0016:0.0006,c:COL[a],label:big?label:'',r:big?6:3.2,op:big?1:.55})}
function loop(now){var dt=Math.min(100,now-last);last=now;var grp=$('pk');
 if(grp&&!document.hidden){var s='';for(var i=pk.length-1;i>=0;i--){var p=pk[i];p.t+=p.sp*dt;if(p.t>=1){pk.splice(i,1);continue}var e=$(p.id);if(!e)continue;var Ln=e.getTotalLength(),q=e.getPointAtLength(Ln*p.t);s+='<circle cx="'+q.x+'" cy="'+q.y+'" r="'+p.r+'" fill="'+p.c+'" opacity="'+p.op+'" style="filter:drop-shadow(0 0 6px '+p.c+')"/>';if(p.label)s+='<text x="'+q.x+'" y="'+(q.y-12)+'" fill="#fff" font-size="12" font-weight="700" text-anchor="middle">'+esc(p.label)+'</text>'}grp.innerHTML=s}
 radar(dt);requestAnimationFrame(loop)}
// радар находок
var cv=$('radar'),cx=cv.getContext('2d'),ang=0,dpr=Math.min(window.devicePixelRatio||1,2);cv.width=260*dpr;cv.height=260*dpr;cx.scale(dpr,dpr);
var bl=[],rstage='none';
function makeBlips(){var seed=7,rnd=function(){seed=(seed*9301+49297)%233280;return seed/233280},s=S||{},n=Math.min((s.gemini_found||0)+(s.exa_found||0),60),pass=s.deepseek_passed||0,live=s.url_verified||0,okN=s.claude_ok||0,mbN=s.claude_maybe||0;bl=[];
 for(var i=0;i<n;i++){var a=rnd()*Math.PI*2,r=25+rnd()*95;bl.push({x:130+Math.cos(a)*r,y:130+Math.sin(a)*r,f:i<n-pass?'cut':(i<n-live?'dead':(i>=n-okN?'good':(i>=n-okN-mbN?'maybe':'live')))})}}
function bstate(b){if(rstage==='none')return null;if(rstage==='g')return'found';if(rstage==='f')return b.f==='cut'?'cut':'found';if(rstage==='u')return(b.f==='live'||b.f==='good'||b.f==='maybe')?'live':'cut';return b.f==='good'?'good':b.f==='maybe'?'maybe':b.f==='live'?'verdict':'cut'}
function radar(dt){ang+=dt*0.0018;cx.clearRect(0,0,260,260);cx.strokeStyle='rgba(41,224,255,.18)';cx.lineWidth=1;
 [40,80,120].forEach(function(r){cx.beginPath();cx.arc(130,130,r,0,7);cx.stroke()});cx.beginPath();cx.moveTo(10,130);cx.lineTo(250,130);cx.moveTo(130,10);cx.lineTo(130,250);cx.stroke();
 if(cx.createConicGradient){var gr=cx.createConicGradient(ang-0.9,130,130);gr.addColorStop(0,'rgba(41,224,255,0)');gr.addColorStop(0.14,'rgba(41,224,255,.28)');gr.addColorStop(0.15,'rgba(41,224,255,0)');cx.fillStyle=gr;cx.beginPath();cx.arc(130,130,120,0,7);cx.fill()}
 cx.strokeStyle='rgba(41,224,255,.8)';cx.beginPath();cx.moveTo(130,130);cx.lineTo(130+Math.cos(ang)*120,130+Math.sin(ang)*120);cx.stroke();
 var col={found:'#a77bff',cut:'rgba(255,77,109,.35)',live:'#3ddc84',verdict:'rgba(255,122,89,.75)',maybe:'#ffd166',good:'#3ddc84'};
 var cnt={good:0,maybe:0,verdict:0};
 bl.forEach(function(b){var st=bstate(b);if(!st)return;if(cnt[st]!=null)cnt[st]++;var big=st==='live'||st==='maybe'||st==='good',mid=st==='verdict';cx.fillStyle=col[st];cx.shadowColor=col[st];cx.shadowBlur=big?14:mid?8:6;cx.beginPath();cx.arc(b.x,b.y,big?5.5:mid?4.5:3.5,0,7);cx.fill();cx.shadowBlur=0;
  if(st==='good'){cx.fillStyle='#a6ffcf';cx.font='600 11px system-ui';cx.fillText(TX.ok,b.x+8,b.y+4)}});
 // подписи только у одобренных, остальное — счётчик в углу (подписи «отклонено» налезали друг на друга)
 if(rstage==='v'&&(cnt.good||cnt.maybe||cnt.verdict)){cx.font='600 10px system-ui';var y=252;[['verdict',TX.rej,'#ffb59e'],['maybe',TX.mb,'#ffd166'],['good',TX.ok,'#a6ffcf']].forEach(function(r){if(!cnt[r[0]])return;cx.fillStyle=r[2];cx.fillText(r[1]+': '+cnt[r[0]],6,y);y-=13})}}
// журнал и диагностика
var log=$('log');
function logLine(id,tm){var s=S||{},o={};for(var k in s)o[k]=s[k];o.ng=s.grounded===false?TX.log.ng:'';o.gs=searcher(s);o.found=found(s);o.fl=D&&D.filter==='mistral'?'Mistral':'DeepSeek';o.pl=D&&D.planner==='grok'?'Grok':D&&D.planner==='deepseek'?'DeepSeek':'Gemini';o.br=s.approved>0?TX.log.brP:TX.log.brB;
 var li=document.createElement('li'),t=document.createElement('time');t.textContent=tm||'·';li.appendChild(t);li.appendChild(document.createTextNode(S||['q','g','f','u','v','sw'].indexOf(id)<0?fill(TX.log[id],o):TX.st[id][0]+': '+TX.o.dn));log.appendChild(li);log.scrollTop=log.scrollHeight}
function hm(x){try{return new Date(x).toLocaleTimeString(LANG==='en'?'en-GB':LANG,{hour:'2-digit',minute:'2-digit',second:'2-digit'})}catch(e){return''}}
function fullLog(){log.textContent='';SEQ.forEach(function(id,i){logLine(id,i===0&&D.run?hm(D.run.started_at):(i===SEQ.length-1&&D.run?hm(D.run.stopped_at):''))})}
function diag(){var box=$('dx');box.textContent='';var list=(D&&D.diagnosis)||[];if(!list.length)list=[{level:'ok',id:'empty'}];
 list.forEach(function(d){var t=TX.dx[d.id];if(!t)return;var el=document.createElement('div');el.className=d.level==='bad'?'':d.level;var b=document.createElement('b');b.textContent=t[0];var sp=document.createElement('span');sp.textContent=t[1];el.appendChild(b);el.appendChild(sp);box.appendChild(el)})}
// состояния
function setCard(id,cls){var c=$('c-'+id);if(c)c.setAttribute('class','cd'+(cls?' '+cls:'')+(id==='p'&&!/ok|run|err/.test(cls||'')?' off':''))}
function applyPub(){var ps=pubSt();setCard('p',ps==='done'?'ok':ps==='error'?'err':ps==='running'?'run':'');var o=$('o-p');if(o)o.textContent=outText('p')}
function setEdges(){ED.forEach(function(e){var el=$('e-'+e[0]+'-'+e[1]);if(!el)return;var dim=(e[0]==='p'||e[1]==='p')&&pubSt()!=='done';var a=$('c-'+e[0]),b=$('c-'+e[1]);var ca=a&&/ok/.test(a.getAttribute('class')),cb=b&&/(ok|run)/.test(b.getAttribute('class'));
 el.setAttribute('class','ed'+(dim?' dim':ca&&cb?(/run/.test(b.getAttribute('class'))?' act':' dn'):''))})}
function applyStages(st){applyPub();IDS.forEach(function(id){if(id==='p')return;var v=st?st[id]:'done';setCard(id,v==='done'?'ok':v==='running'?'run':v==='error'?'err':'');var o=$('o-'+id);if(o)o.textContent=v==='running'?TX.o.run:v==='error'?TX.o.err:outText(id)});setEdges()}
var playing=false,tm,prevSt={};
function replay(){if(!D||!D.run||D.run.running)return;clearTimeout(tm);rest(false);playing=true;$('play').disabled=true;liveSet('act',TX.replay);
 IDS.forEach(function(id){setCard(id,'')});setEdges();log.textContent='';rstage='none';var k=0;
 (function step(){if(k>0)setCard(SEQ[k-1],'ok');
  if(k>0&&SEQ[k-1]==='sw')applyPub();
  if(k===SEQ.length){playing=false;$('play').disabled=false;setEdges();liveIdle();return}
  var id=SEQ[k],c=$('c-'+id);setCard(id,'run');var r=c&&c.querySelector('rect.bx');if(r){r.setAttribute('filter','url(#gl-'+id+')');setTimeout(function(){r.removeAttribute('filter')},1400)}
  ED.forEach(function(e){if(e[1]===id){var el=$('e-'+e[0]+'-'+e[1]);if(el){el.setAttribute('class','ed act');setTimeout(function(){el.setAttribute('class','ed dn')},900)}}});
  ED.forEach(function(e){if(e[0]===id&&e[1]!=='p')spawn(e[0],e[1],outText(id),true)});
  if(['g','f','u','v'].indexOf(id)>=0)rstage=id;
  logLine(id,k===0?hm(D.run.started_at):(k===SEQ.length-1?hm(D.run.stopped_at):''));k++;
  tm=setTimeout(step,['q','g','f','v'].indexOf(id)>=0?1700:1100)})()}
function liveSet(cls,txt){var l=$('live');l.className='live'+(cls?' '+cls:'');$('liveT').textContent=txt}
function fmtT(x,day){try{var d=new Date(x),o={hour:'2-digit',minute:'2-digit'};if(day)o.day='2-digit',o.month='2-digit';return d.toLocaleString(LANG==='en'?'en-GB':LANG,o)}catch(e){return''}}
function nextRun(){var w=D&&D.workflow,t=w&&w.next_run_at?Date.parse(w.next_run_at):NaN,st=(w&&w.schedule_hours||24)*3600e3;if(!isFinite(t))return null;while(t<=Date.now())t+=st;return t}
var restT;
function rest(on){clearTimeout(restT);restT=null;g.classList.toggle('rest',!!on)}
function restLater(){if(restT||g.classList.contains('rest'))return;restT=setTimeout(function(){restT=null;if(!playing&&!(D&&D.run&&D.run.running))rest(true)},90e3)}
function liveIdle(){if(!D)return;if(!D.run){liveSet('',TX.none);return}
 var ok=D.run.status==='success',end=D.run.stopped_at||D.run.started_at,nx=nextRun(),today=new Date(end).toDateString()===new Date().toDateString();
 var txt=(ok?TX.fin:TX.last)+' '+fmtT(end,!today)+(nx?' · '+TX.nx+' '+fmtT(nx,new Date(nx).toDateString()!==new Date().toDateString()):'')+(D.stale?' · '+TX.stale:'');
 liveSet(ok?'done':'',txt);restLater()}
function hud(){var s=S||{};$('s1').textContent=s.queries!=null?s.queries:'–';$('s2').textContent=found(s)!=null?found(s):'–';$('s3').textContent=s.approved!=null?s.approved:'–';
 $('wf').textContent=D.workflow&&D.workflow.active?TX.on:TX.off;
 var sec=D.run&&D.run.seconds;$('dur').textContent=sec!=null?TX.dur+' '+(sec>=60?Math.floor(sec/60)+' '+TX.min+' ':'')+(sec%60)+' '+TX.sec:''}
function warnCalc(){warns={};var s=S;if(!s)return;if(s.grounded===false)warns.g=TX.w.g;if(s.deepseek_passed>0&&s.url_verified!=null&&s.url_verified/s.deepseek_passed<0.3)warns.u=fill(TX.w.u,{a:s.url_verified,b:s.deepseek_passed})}
var first=true,timer;
function load(){fetch('/api/v1/n8n-flow',{headers:{accept:'application/json'}}).then(function(r){return r.json()}).then(function(d){
  if(!d||d.status!=='ok'){liveSet('',TX.down);schedule(60e3);return}
  var wasRun=D&&D.run&&D.run.running,newRun=!D||!D.run||!d.run||D.run.id!==d.run.id;D=d;
  if(d.stats)S=d.stats;else if(newRun)S=null;
  warnCalc();draw();hud();diag();
  if(d.run&&d.run.running){ // живой запуск: этапы по настоящим данным
   clearTimeout(tm);rest(false);playing=false;$('play').disabled=true;liveSet('on',TX.now);applyStages(d.stages||{trg:'running'});
   var st=d.stages||{};SEQ.forEach(function(id){if(st[id]==='done'&&prevSt[id]!=='done'){logLine(id,'');ED.forEach(function(e){if(e[0]===id&&e[1]!=='p')spawn(e[0],e[1],outText(id),true)})}});prevSt=st;rstage='none';
   schedule(5e3)}
  else{prevSt={};makeBlips();
   if(first||wasRun||newRun){applyStages(d.stages);rstage='v';fullLog();$('play').disabled=!d.run;liveIdle();if(first&&d.run&&!matchMedia('(prefers-reduced-motion: reduce)').matches)setTimeout(replay,600)}
   else if(!playing){liveIdle()}
   schedule(30e3)}
  first=false}).catch(function(){liveSet('',TX.down);schedule(60e3)})}
function schedule(ms){clearTimeout(timer);timer=setTimeout(function(){if(document.hidden){schedule(ms);return}load()},ms)}
document.addEventListener('visibilitychange',function(){if(!document.hidden)load()});
// подписи
['l1','l2','l3','hR','hL','hD','ag','src'].forEach(function(k){$(k).textContent=TX[k]});$('play').textContent=TX.play;$('shareX').textContent=TX.share;$('vcl').firstChild&&$('vcl').insertBefore(document.createTextNode(TX.vc),$('vc'));
$('lg').innerHTML=TX.lg.map(function(t,i){return'<span><i style="background:'+['#a77bff','#ff4d6d','#3ddc84','#ff7a59'][i]+'"></i>'+esc(t)+'</span>'}).join('');
g.setAttribute('aria-label',TX.hL);
$('play').addEventListener('click',replay);
setInterval(function(){if(playing||document.hidden||!D||(D.run&&D.run.running))return;var ok=ED.filter(function(e){return e[0]!=='p'&&e[1]!=='p'});var e=ok[Math.floor(Math.random()*ok.length)];spawn(e[0],e[1],'',false)},350);
draw();load();requestAnimationFrame(loop);
// счётчик визитов
try{var f1=!sessionStorage.getItem('orbCounted_flow');if(f1)sessionStorage.setItem('orbCounted_flow','1');
(f1?fetch('/api/v1/hit',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({page:'flow',lang:LANG,auto:!!navigator.webdriver})}):fetch('/api/v1/stats?page=flow')).then(function(r){return r.json()}).then(function(s){if(s&&s.page_total!=null)$('vc').textContent=s.page_total}).catch(function(){})}catch(e){}
})();

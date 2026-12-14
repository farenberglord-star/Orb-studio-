#!/usr/bin/env python3
# Наше правило: на каждой странице Orb Studio — баннеры Kraken и Starlink.
# Вставляет готовый набор (стили, два баннера, живые курсы, копирование кода) в русскую страницу.
# Запуск: python3 tools/add_banners.py <страница без .html> <from-метка> [маркер] ; потом python3 tools/i18n_pages.py <страница>
import sys, os
ROOT = os.path.join(os.path.dirname(__file__), "..", "public")
CSS = """<style>
.krb,.slb{--mono:"JetBrains Mono",ui-monospace,monospace;--display:"Chakra Petch",system-ui,sans-serif;--up:#4fd8a4;--hot:#ff5d7a;display:block;margin-block:18px}
.krb{position:relative;overflow:hidden;border-radius:16px;padding:18px;border:1px solid rgba(155,140,255,.45);
  background:radial-gradient(120% 90% at 100% 0%,rgba(155,140,255,.28) 0%,transparent 55%),radial-gradient(90% 80% at 0% 100%,rgba(95,227,255,.14) 0%,transparent 60%),linear-gradient(160deg,#120f2e 0%,#0b1226 60%,#070b16 100%);color:#e6e9fb}
.krb-eye{font-family:var(--mono);font-size:10.5px;letter-spacing:.16em;color:#b9aeff;text-transform:uppercase}
.krb h3{font-family:var(--display);font-size:clamp(19px,3.4vw,24px);line-height:1.2;margin:6px 0 4px;max-width:30ch;color:#f4f2ff}
.krb h3 b{color:#b9aeff}
.krb-sub{color:#a3a9c9;font-size:13.5px;margin:0;max-width:60ch}
.krb-px{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0 12px}
.krb-px span{font-family:var(--mono);font-size:12px;background:rgba(7,11,22,.65);border:1px solid rgba(155,140,255,.3);border-radius:999px;padding:5px 10px;font-variant-numeric:tabular-nums;white-space:nowrap}
.krb-px i{font-style:normal;margin-left:6px}.krb-px .up{color:var(--up)}.krb-px .dn{color:var(--hot)}
.krb-cta{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.krb-go{display:inline-flex;align-items:center;gap:8px;text-decoration:none;font-family:var(--display);font-weight:700;letter-spacing:.04em;font-size:15px;color:#0b0820;background:linear-gradient(90deg,#b9aeff,#8f7dff);border-radius:10px;padding:11px 16px}
.krb-go:hover,.krb-go:focus-visible{filter:brightness(1.08);outline:2px solid #e6e1ff;outline-offset:2px}
.krb-code{display:inline-flex;align-items:center;gap:8px;font-family:var(--mono);font-size:13px;color:#e6e1ff;background:rgba(7,11,22,.7);border:1px dashed rgba(185,174,255,.6);border-radius:10px;padding:9px 12px;cursor:pointer}
.krb-note{color:#8a8fae;font-size:11px;line-height:1.5;margin:12px 0 0;max-width:80ch}
.slb{position:relative;overflow:hidden;border-radius:16px;margin-block:18px;padding:18px;border:1px solid rgba(220,228,240,.4);
  background:radial-gradient(70% 90% at 78% 40%,rgba(120,140,255,.16) 0%,transparent 60%),radial-gradient(90% 80% at 0% 100%,rgba(111,230,255,.08) 0%,transparent 60%),linear-gradient(160deg,#070a14 0%,#050812 60%,#02030a 100%);color:#e8edf5}
.slb::before{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(255,255,255,.025) 0 1px,transparent 1px 4px)}
/* Небо Андромеды в баннере Starlink (14.12.2026, просьба владельца) */
.slb::before{z-index:1}
.slb svg.slb-field{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.slb svg.slb-sky{position:absolute;right:0;top:0;height:100%;width:62%;pointer-events:none;opacity:.95}
@media (max-width:640px){.slb svg.slb-sky{width:100%;opacity:.55}}
.slb-lines line{stroke:#9fd8ff;stroke-opacity:.42;stroke-width:.8}
.slb-stars circle.as{fill:#f2f6ff;animation:slbtw 5s ease-in-out infinite}
.slb-field .tw{animation:slbtw 4s ease-in-out infinite}
.slb-lbl text{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:7.5px;letter-spacing:.14em;fill:#9fb3d6;fill-opacity:.75}
.slb-lbl text.m31{fill:#c9b8ff;fill-opacity:.9}
.slb-train{fill:#fff;animation:slbtrain 26s linear infinite}
@keyframes slbtw{0%,100%{opacity:1}50%{opacity:.45}}
@keyframes slbtrain{0%{transform:translate(0,40px);opacity:0}3%{opacity:.9}40%{transform:translate(1120px,300px);opacity:.9}41%,100%{transform:translate(1120px,300px);opacity:0}}
@media (prefers-reduced-motion:reduce){.slb-train,.slb-stars circle.as,.slb-field .tw{animation:none}.slb-train{opacity:0}}
.slb h3,.slb-sub{text-shadow:0 1px 8px rgba(0,0,0,.85)}
.slb-facts li{background:rgba(3,5,12,.72)!important}
.slb>*:not(svg){position:relative;z-index:2}
.slb-eye{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:10.5px;letter-spacing:.16em;color:#c9d4e6;text-transform:uppercase}
.slb h3{font-family:"Chakra Petch",system-ui,sans-serif;font-size:clamp(19px,3.4vw,24px);line-height:1.2;margin:6px 0 4px;max-width:28ch;text-wrap:balance;color:#fff}
.slb h3 b{color:#dfe8f5;letter-spacing:.06em}
.slb-sub{color:#a7b1c4;font-size:13.5px;margin:0;max-width:60ch}
.slb-facts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:14px 0;padding:0;list-style:none}
@media (max-width:640px){.slb-facts{grid-template-columns:repeat(2,minmax(0,1fr))}}
.slb-facts li{background:rgba(5,8,14,.6);border:1px solid rgba(220,228,240,.16);border-radius:10px;padding:9px 10px;min-width:0}
.slb-facts b{display:block;font-family:"Chakra Petch",system-ui,sans-serif;font-size:16px;color:#fff}
.slb-facts span{font-size:11.5px;color:#a7b1c4}
/* Плашки Starlink внизу и компактнее, как у Kraken (14.12.2026, просьба владельца) */
.slb-facts.sl-bottom{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:6px;margin:12px 0 0}
.slb-facts.sl-bottom li{padding:5px 7px;border-radius:8px}
.slb-facts.sl-bottom b{font-size:12.5px;line-height:1.2}
.slb-facts.sl-bottom span{font-size:9.5px;line-height:1.25;display:block}

.slb-go{display:inline-flex;align-items:center;gap:8px;text-decoration:none;font-family:"Chakra Petch",system-ui,sans-serif;font-weight:700;letter-spacing:.04em;font-size:15px;color:#05070c;background:linear-gradient(90deg,#ffffff,#c9d4e6);border-radius:10px;padding:11px 16px;box-shadow:0 8px 24px -10px rgba(220,228,240,.6)}
.slb-go:hover,.slb-go:focus-visible{filter:brightness(1.05);outline:2px solid #fff;outline-offset:2px}
.slb-note{color:#8790a3;font-size:11px;line-height:1.5;margin:12px 0 0;max-width:80ch}
</style>
"""
ASIDE = """<aside class="krb" aria-label="Kraken — реферальная ссылка Orb Studio">
    <div class="krb-eye">Партнёр Orb Studio · реферальная ссылка</div>
    <h3>Радар не спит — и крипто-рынок тоже. Торговать — на <b>Kraken</b></h3>
    <p class="krb-sub">Криптобиржа Kraken: покупка биткоина за евро, Kraken Pro для активной торговли, стейкинг. Котировки крипто-радара Orb Studio — с Kraken API.</p>
    <div class="krb-px" data-krpx><span>BTC/EUR <i>—</i></span><span>ETH/EUR <i>—</i></span><span>XRP/EUR <i>—</i></span></div>
    <div class="krb-cta">
      <a class="krb-go" href="/go/kraken?from=court" target="_blank" rel="sponsored noopener">Открыть счёт на Kraken ↗</a>
      <button class="krb-code" type="button" data-code="ghqspfzq" aria-label="Скопировать реферальный код ghqspfzq">код <b>ghqspfzq</b> ⧉</button>
    </div>
    <p class="krb-note">Реферальная ссылка: Orb Studio может получить вознаграждение. Новому клиенту Kraken может начислить бонус при выполнении условий биржи; бонус не гарантирован, условия — на kraken.com. Не инвестиционный совет. Криптоактивы волатильны, возможна потеря средств.</p>
  </aside>
  <aside class="slb" aria-label="Starlink — реферальная ссылка Orb Studio">
    <svg class="slb-field" viewBox="0 0 1000 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="#dfe8ff"><circle class="tw" style="animation-delay:0.3s" cx="12" cy="45" r="0.8" fill-opacity="0.77"/><circle class="tw" style="animation-delay:4.4s" cx="535" cy="285" r="0.6" fill-opacity="0.61"/><circle cx="137" cy="214" r="0.8" fill-opacity="0.36"/><circle cx="593" cy="47" r="0.8" fill-opacity="0.36"/><circle class="tw" style="animation-delay:1.3s" cx="392" cy="239" r="0.6" fill-opacity="0.57"/><circle cx="547" cy="381" r="0.6" fill-opacity="0.36"/><circle class="tw" style="animation-delay:3.2s" cx="836" cy="396" r="0.5" fill-opacity="0.49"/><circle cx="809" cy="83" r="0.8" fill-opacity="0.36"/><circle class="tw" style="animation-delay:1.8s" cx="641" cy="88" r="0.5" fill-opacity="0.56"/><circle cx="482" cy="260" r="0.7" fill-opacity="0.79"/><circle cx="994" cy="316" r="0.7" fill-opacity="0.56"/><circle class="tw" style="animation-delay:1.2s" cx="936" cy="335" r="0.7" fill-opacity="0.76"/><circle cx="601" cy="278" r="0.5" fill-opacity="0.41"/><circle class="tw" style="animation-delay:1.2s" cx="306" cy="336" r="0.6" fill-opacity="0.43"/><circle class="tw" style="animation-delay:0.6s" cx="403" cy="19" r="1.2" fill-opacity="0.79"/><circle class="tw" style="animation-delay:5.9s" cx="119" cy="78" r="0.7" fill-opacity="0.33"/><circle class="tw" style="animation-delay:2.2s" cx="58" cy="245" r="1" fill-opacity="0.59"/><circle cx="636" cy="15" r="0.5" fill-opacity="0.69"/><circle class="tw" style="animation-delay:4.6s" cx="606" cy="199" r="0.5" fill-opacity="0.79"/><circle cx="349" cy="4" r="0.8" fill-opacity="0.50"/><circle cx="993" cy="53" r="1" fill-opacity="0.28"/><circle cx="614" cy="83" r="0.6" fill-opacity="0.73"/><circle cx="689" cy="222" r="1" fill-opacity="0.54"/><circle class="tw" style="animation-delay:3.7s" cx="860" cy="161" r="1" fill-opacity="0.42"/><circle class="tw" style="animation-delay:4.7s" cx="819" cy="130" r="0.7" fill-opacity="0.66"/><circle cx="943" cy="276" r="1" fill-opacity="0.27"/><circle class="tw" style="animation-delay:2.3s" cx="668" cy="293" r="0.6" fill-opacity="0.42"/><circle cx="426" cy="284" r="1" fill-opacity="0.76"/><circle class="tw" style="animation-delay:3.7s" cx="269" cy="376" r="0.5" fill-opacity="0.74"/><circle cx="259" cy="81" r="1.2" fill-opacity="0.47"/><circle class="tw" style="animation-delay:1.9s" cx="818" cy="154" r="0.6" fill-opacity="0.41"/><circle class="tw" style="animation-delay:1.5s" cx="959" cy="45" r="0.6" fill-opacity="0.59"/><circle class="tw" style="animation-delay:1.1s" cx="480" cy="200" r="1.2" fill-opacity="0.27"/><circle cx="482" cy="119" r="0.8" fill-opacity="0.79"/><circle cx="277" cy="109" r="0.7" fill-opacity="0.75"/><circle class="tw" style="animation-delay:0.9s" cx="579" cy="161" r="0.6" fill-opacity="0.60"/><circle cx="768" cy="340" r="1.2" fill-opacity="0.35"/><circle cx="373" cy="217" r="0.7" fill-opacity="0.54"/><circle cx="858" cy="123" r="0.8" fill-opacity="0.37"/><circle cx="886" cy="307" r="0.5" fill-opacity="0.38"/><circle cx="706" cy="19" r="0.8" fill-opacity="0.43"/><circle cx="983" cy="319" r="0.5" fill-opacity="0.65"/><circle cx="760" cy="171" r="0.5" fill-opacity="0.69"/><circle cx="935" cy="90" r="0.8" fill-opacity="0.29"/><circle cx="493" cy="189" r="0.7" fill-opacity="0.51"/><circle cx="686" cy="360" r="1.2" fill-opacity="0.38"/><circle class="tw" style="animation-delay:3.4s" cx="993" cy="186" r="0.7" fill-opacity="0.75"/><circle class="tw" style="animation-delay:0.3s" cx="322" cy="156" r="0.8" fill-opacity="0.73"/><circle cx="446" cy="353" r="0.8" fill-opacity="0.47"/><circle cx="817" cy="294" r="1.2" fill-opacity="0.43"/><circle cx="239" cy="103" r="0.5" fill-opacity="0.33"/><circle class="tw" style="animation-delay:2.3s" cx="585" cy="348" r="0.6" fill-opacity="0.38"/><circle cx="341" cy="384" r="0.8" fill-opacity="0.71"/><circle cx="598" cy="328" r="0.8" fill-opacity="0.35"/><circle class="tw" style="animation-delay:5.1s" cx="226" cy="104" r="0.6" fill-opacity="0.64"/><circle cx="310" cy="266" r="0.8" fill-opacity="0.29"/><circle cx="94" cy="320" r="1" fill-opacity="0.51"/><circle class="tw" style="animation-delay:3.6s" cx="143" cy="174" r="0.6" fill-opacity="0.42"/><circle class="tw" style="animation-delay:4.2s" cx="847" cy="220" r="0.7" fill-opacity="0.59"/><circle cx="851" cy="354" r="1" fill-opacity="0.57"/><circle cx="178" cy="56" r="0.7" fill-opacity="0.58"/><circle class="tw" style="animation-delay:0.4s" cx="542" cy="342" r="1.2" fill-opacity="0.59"/><circle cx="148" cy="388" r="0.8" fill-opacity="0.65"/><circle cx="719" cy="296" r="0.8" fill-opacity="0.35"/><circle cx="460" cy="53" r="1" fill-opacity="0.46"/><circle class="tw" style="animation-delay:2.2s" cx="898" cy="329" r="0.7" fill-opacity="0.67"/><circle class="tw" style="animation-delay:4.2s" cx="721" cy="193" r="0.7" fill-opacity="0.66"/><circle cx="592" cy="138" r="0.6" fill-opacity="0.29"/><circle cx="897" cy="255" r="0.7" fill-opacity="0.29"/><circle cx="19" cy="21" r="0.7" fill-opacity="0.38"/><circle class="tw" style="animation-delay:1.8s" cx="370" cy="166" r="1" fill-opacity="0.70"/><circle class="tw" style="animation-delay:3.9s" cx="65" cy="162" r="1" fill-opacity="0.44"/><circle cx="543" cy="158" r="0.7" fill-opacity="0.64"/><circle cx="900" cy="130" r="0.6" fill-opacity="0.78"/><circle cx="472" cy="310" r="1" fill-opacity="0.64"/><circle cx="882" cy="66" r="0.7" fill-opacity="0.60"/><circle class="tw" style="animation-delay:4.1s" cx="241" cy="86" r="0.5" fill-opacity="0.61"/><circle class="tw" style="animation-delay:1.4s" cx="105" cy="366" r="1.2" fill-opacity="0.50"/><circle class="tw" style="animation-delay:2.1s" cx="288" cy="280" r="0.6" fill-opacity="0.78"/><circle cx="266" cy="355" r="0.7" fill-opacity="0.46"/><circle class="tw" style="animation-delay:2.8s" cx="433" cy="227" r="1.2" fill-opacity="0.44"/><circle cx="805" cy="380" r="0.8" fill-opacity="0.53"/><circle cx="701" cy="380" r="0.8" fill-opacity="0.54"/><circle cx="553" cy="0" r="1" fill-opacity="0.79"/><circle class="tw" style="animation-delay:2.7s" cx="943" cy="113" r="0.8" fill-opacity="0.34"/><circle cx="603" cy="157" r="1.2" fill-opacity="0.38"/><circle class="tw" style="animation-delay:0.2s" cx="598" cy="296" r="1" fill-opacity="0.77"/><circle class="tw" style="animation-delay:2.4s" cx="695" cy="250" r="0.5" fill-opacity="0.27"/><circle cx="672" cy="38" r="0.5" fill-opacity="0.51"/><circle class="tw" style="animation-delay:2.2s" cx="678" cy="309" r="0.6" fill-opacity="0.34"/></g><g class="slb-train"><circle cx="-60" cy="0.0" r="1.3"/><circle cx="-51" cy="2.2" r="1.3"/><circle cx="-42" cy="4.4" r="1.3"/><circle cx="-33" cy="6.6" r="1.3"/><circle cx="-24" cy="8.8" r="1.3"/><circle cx="-15" cy="11.0" r="1.3"/><circle cx="-6" cy="13.2" r="1.3"/><circle cx="3" cy="15.4" r="1.3"/><circle cx="12" cy="17.6" r="1.3"/></g></svg><svg class="slb-sky" viewBox="0 0 420 250" preserveAspectRatio="xMaxYMid meet" aria-hidden="true"><defs><radialGradient id="slbGlow"><stop offset="0" stop-color="#e8f0ff" stop-opacity=".55"/><stop offset="1" stop-color="#e8f0ff" stop-opacity="0"/></radialGradient><radialGradient id="slbM31"><stop offset="0" stop-color="#f3ecff" stop-opacity=".75"/><stop offset=".35" stop-color="#b9c8ff" stop-opacity=".35"/><stop offset="1" stop-color="#7fa0ff" stop-opacity="0"/></radialGradient><radialGradient id="slbM31c"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff2d8" stop-opacity="0"/></radialGradient></defs><g class="slb-lines"><line x1="251" y1="220" x2="192" y2="203"/><line x1="192" y1="203" x2="134" y2="157"/><line x1="134" y1="157" x2="30" y2="91"/><line x1="134" y1="157" x2="159" y2="129"/><line x1="159" y1="129" x2="172" y2="103"/><line x1="251" y1="220" x2="309" y2="82"/><line x1="309" y1="82" x2="305" y2="72"/><line x1="305" y1="72" x2="310" y2="51"/><line x1="309" y1="82" x2="379" y2="91"/><line x1="172" y1="103" x2="186" y2="102" stroke-dasharray="2 3"/></g><g transform="translate(186 102) rotate(-35)"><ellipse rx="34" ry="9" fill="url(#slbM31)"/><ellipse rx="13" ry="4" fill="url(#slbM31c)"/><ellipse rx="26" ry="6.5" fill="none" stroke="#cfe0ff" stroke-opacity=".18" stroke-width=".6"/></g><g class="slb-stars"><circle class="as" style="animation-delay:0.0s" cx="251" cy="220" r="3.3"/><circle cx="251" cy="220" r="10.5" fill="url(#slbGlow)"/><circle class="as" style="animation-delay:0.7s" cx="192" cy="203" r="2.7"/><circle class="as" style="animation-delay:1.4s" cx="134" cy="157" r="3.3"/><circle cx="134" cy="157" r="10.5" fill="url(#slbGlow)"/><circle class="as" style="animation-delay:2.1s" cx="30" cy="91" r="3.2"/><circle cx="30" cy="91" r="10.4" fill="url(#slbGlow)"/><circle class="as" style="animation-delay:2.8s" cx="159" cy="129" r="2.4"/><circle class="as" style="animation-delay:3.5s" cx="172" cy="103" r="2.0"/><circle class="as" style="animation-delay:4.2s" cx="197" cy="175" r="2.1"/><circle class="as" style="animation-delay:4.9s" cx="309" cy="82" r="2.1"/><circle class="as" style="animation-delay:5.6s" cx="305" cy="72" r="2.2"/><circle class="as" style="animation-delay:6.3s" cx="310" cy="51" r="2.4"/><circle class="as" style="animation-delay:7.0s" cx="379" cy="91" r="2.5"/><circle class="as" style="animation-delay:7.7s" cx="134" cy="44" r="2.2"/><circle class="as" style="animation-delay:8.4s" cx="80" cy="30" r="2.5"/></g><g class="slb-lbl"><text x="259" y="232">ALPHERATZ</text><text x="76" y="173">MIRACH</text><text x="26" y="109">ALMACH</text><text class="m31" x="208" y="88">M31 · ANDROMEDA</text></g></svg>
    <div class="slb-eye">Партнёр Orb Studio · реферальная ссылка</div>
    <h3>Слушай «Радар не спит» хоть в лесу — с интернетом <b>STARLINK</b></h3>
    <p class="slb-sub">Спутниковый интернет SpaceX для дома, дачи, кемпинга и поездок. Работает там, где нет кабеля и стабильной мобильной связи.</p>
    <a class="slb-go" href="/go/starlink?from=court" target="_blank" rel="sponsored noopener">Подключить Starlink ↗</a>
    <p class="slb-note">Реферальная ссылка: Orb Studio может получить вознаграждение. Бонусы для новых клиентов зависят от действующей программы Starlink и не гарантированы; цены и условия — на starlink.com.</p>
    <ul class="slb-facts sl-bottom">
      <li><b>LEO</b><span>спутники на низкой орбите</span></li>
      <li><b>без кабеля</b><span>антенна и розетка</span></li>
      <li><b>дом и поездки</b><span>тарифы на выбор</span></li>
      <li><b>DE · EU</b><span>доступен в Германии</span></li>
    </ul>
  </aside>"""
JS = """<script>
(function(){
function krFill(market){if(!market)return;const map={BTC:/XBT/,ETH:/ETH/,XRP:/XRP/};
 document.querySelectorAll('[data-krpx]').forEach(box=>{box.innerHTML=Object.entries(map).map(([n,re])=>{const k=Object.keys(market).find(x=>re.test(x));if(!k)return'';
  const m=market[k],ch=m.change_pct;return `<span>${n}/EUR ${Number(m.last).toLocaleString('de-DE',{maximumFractionDigits:m.last<10?4:0})} € <i class="${ch>=0?'up':'dn'}">${ch>=0?'▲':'▼'} ${Math.abs(ch).toFixed(2).replace(".",",")}%</i></span>`;}).join('')||box.innerHTML;});}
fetch('/api/v1/radar/crypto').then(r=>r.ok?r.json():null).then(d=>{if(d)krFill(d.market)}).catch(()=>{});
const L=(document.documentElement.lang||'ru').slice(0,2),OK={ru:'скопировано ✓',de:'kopiert ✓',en:'copied ✓'}[L]||'copied ✓';
document.addEventListener('click',e=>{const b=e.target.closest('.krb-code');if(!b)return;const t=b.innerHTML;
 try{navigator.clipboard.writeText(b.dataset.code).then(()=>{b.innerHTML=OK;setTimeout(()=>b.innerHTML=t,1600)})}catch(err){}});
})();
</script>
<script src="/banners.js" defer></script>
"""
def main(page, tag, marker=None):
    # С 11.12.2026 (просьба владельца): на всех страницах, кроме главной, — компактные баннеры в стиле главной
    # (public/partners.css + partners.js, без реферального кода). Большой набор CSS/ASIDE выше оставлен только для истории.
    p = os.path.join(ROOT, page + ".html"); s = open(p, encoding="utf-8").read()
    if 'class="orb-partners"' in s or 'class="krb"' in s: print(page, "— баннеры уже есть"); return
    if "/partners.css" not in s:
        s = s.replace("</head>", '<link rel="stylesheet" href="/partners.css">\n<script src="/partners.js" defer></script>\n</head>', 1)
    block = ('\n<div class="orb-partners" data-from="' + tag + '"><p class="pstrip"><a href="/go/kraken?from=' + tag + '" target="_blank" rel="sponsored noopener">Kraken ↗</a> '
             '<a href="/go/starlink?from=' + tag + '" target="_blank" rel="sponsored noopener">Starlink ↗</a></p></div>\n')
    if marker and marker in s: s = s.replace(marker, block + marker, 1)
    elif "</main>" in s: s = s.replace("</main>", block + "</main>", 1)
    else: s = s.replace("</body>", block + "</body>", 1)
    open(p, "w", encoding="utf-8").write(s); print(page, "— баннеры добавлены")
if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else None)

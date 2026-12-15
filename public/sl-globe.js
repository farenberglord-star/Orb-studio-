/* Фон баннера Starlink: голограмма Земли крупным планом, вокруг спутники Starlink, рядом Луна, мерцающее звёздное небо,
   угол обзора всё время медленно меняется (14.12.2026, просьба владельца).
   Живые данные: /api/v1/starlink-overhead — спутники Starlink над Гамбургом выше 10° (CelesTrak, src/starlink-overhead.js, с 15.12.2026); без ответа строка «Над Гамбургом» скрыта.
   Каждый новый спутник над нами даёт «импульс»: вспышку и луч к Гамбургу. Без данных — только декоративные орбиты, без подписи.
   Подключается из partners.js; находит каждый aside.slb, прячет прежнее небо Андромеды и рисует canvas под текстом. */
(function () {
  if (window.__slGlobe) return; window.__slGlobe = 1;
  var still = false; try { still = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  var lang = (document.documentElement.lang || 'ru').slice(0, 2);
  var TX = { ru: ['Над Гамбургом сейчас', 'спутников Starlink', 'новый импульс'], de: ['Jetzt über Hamburg', 'Starlink-Satelliten', 'neuer Impuls'], en: ['Above Hamburg now', 'Starlink satellites', 'new pulse'] }[lang] || ['Above Hamburg now', 'Starlink satellites', 'new pulse'];
  var D = Math.PI / 180, HAM = [53.55, 9.99];
  function v3(lat, lon, r) { r = r || 1; var a = lat * D, b = lon * D; return [r * Math.cos(a) * Math.cos(b), r * Math.sin(a), -r * Math.cos(a) * Math.sin(b)]; }
  var LAND = [], L = '0a02d0a03c0a04b0a05a0a0870a0a50a0b40a0c30a0d20a0e10a0f00a0ff0a10e0a11d0a12c0a13b0a14a0c0180c0240c0300c03c0c0480c0540c0600c09c0c0a80c0b40c0c00c0cc0c0d80c0e40c0f00c0fc0c1080c1140c1200c12c0c1380c1440c1500c15c0e03c0e04e0e05a0e0630e06c0e0a80e0b40e0bd0e0c60e0d20e0db0e0e40e0f00e0f90e1020e10e0e1170e1200e12c0e1350e13e0e14a0e1531206f120ab120b4120bd120c3120cc120d5120de120e7120f0120f9120ff12108121111211a121231212c121351213b121441214d121561406f140e1140e7140f0140f6141051410e141141411d141231412c141321413b141411414a14150160e716111161171611d1612316132161381613e1a0782406f2606c26078280692806f2c0692c06c2c15c2e06c2e06f300693006f3007230144340693406c3406f34075340783414134147341653606c3606f3607236075360783614136144361473806c3806f3807238075380783807b380c6380c9380cf381293812c3812f3813b3813e3814138144381473a06c3a06f3a0723a0753a0783a07b3a07e3a0c63a0c93a0cc3a0cf3a1263a1293a12f3a1323a1353a1383a13b3a13e3a1413a1443a1473a14a3a14d3e06c3e06f3e0723e0753e0783e07b3e07e3e0813e0c63e0c93e0cc3e0cf3e0d23e0d23e1263e1293e12c3e12f3e1323e1353e1383e13b3e13e3e1413e1443e1473e14a4006f4007240075400784007b4007e40081400c3400c6400c9400cc400cf400d2400d5401294012c4012c4012f4013240135401384013b4013e4014140144401474014a4206f4206f4207242075420784207b4207e420814208442087420c3420c6420c9420cc420cf420d2420d5420d5420de420e142126421294212c4212f4213242135421384213b4213b4213e4214142144421474606f4607246075460784607b4607e4607e4608146084460874608a460c3460c6460c9460cc460cf460cf460d2460e14612c4612f4613246135461384613b4613e4614146144461474806c4806f4807248075480784807b4807e480814808448087480874808a480c0480c3480c6480c9480c9480cc480cf480d2480d5480d8480e1480e44812c4812f4813248135481384813b4813e48141481444a0694a06c4a06f4a0724a0724a0754a0784a07b4a07e4a0814a0844a0874a08a4a08d4a0c04a0c34a0c64a0c64a0c94a0cc4a0cf4a0d24a0d54a0d84a0db4a0e14a0e44a1324a1354a1354a1384a1414a1444e0664e0694e06c4e06f4e0724e0754e0784e07b4e07b4e07e4e0814e0844e0874e08a4e08d4e0c34e0c34e0c64e0c94e0cc4e0cf4e0d24e0d54e0d84e0db4e0e44e1384e13b4e14150066500695006c5006f500725007250075500785007b5007e5008150084500875008a5008a5008d500c3500c6500c9500cc500cc500cf500d2500d5500d8500db5012f5014752066520695206c5206c5206f5207252075520785207b5207e520815208152084520875208a5208d52090520c0520c3520c6520c9520cc520cf520d2520d5520d5520d85211d5212052123521415214152144540635406654066540695406c5406f5407254075540785407b5407b5407e5408154084540875408a5408d540c0540c3540c6540c9540c9540cc540cf540d2540d5540d8540db5411a5412c5413e54141541415806658066580695806c5806f5807258075580785807b5807b5807e5808158084580bd580c0580c3580c6580c9580c9580cc580cf580d2580d5580d8580db5811a5811a58123581265812c581385813e5a0665a0665a0695a06c5a06f5a0725a0755a0785a07b5a07b5a07e5a0bd5a0c05a0c35a0c65a0c95a0c95a0cc5a0cf5a0d25a0d55a0d85a0db5a0de5a1175a11a5a1205a1235a1265a1295a12f5a1325c0665c0695c06c5c06f5c0725c0755c0785c07b5c07b5c07e5c0bd5c0c05c0c35c0c65c0c95c0c95c0cc5c0cf5c0d25c0d55c0d85c0db5c0de5c0de5c1175c11a5c126600696006c6006c6006f6007260075600786007b600ab600ab600ae600b1600ba600bd600c0600c0600c3600c6600c9600cc600cf600d2600d5600d5600d8600db600de600e1600e460117601296206062066620696206c6206f620726207262075620a5620a8620ab620ae620b1620b4620b7620b7620ba620bd620c0620c3620c6620c9620cc620cc620cf620d2620d5620d8620db620de620e1620e46212f64060640696406c640a5640a8640ab640ab640ae640b1640b4640b7640ba640bd640c0640c3640c3640c6640c9640cc640cf640d2640d5640d8640db640db640e4640ff641026411d641206412f6805a6805d680a2680a5680a8680ab680ae680b1680b4680b7680b7680ba680bd680c0680c3680c6680c9680cc680cf680d2680d2680d5680d8680db680e1680ff68102681176811a6811d6811d6a0546a0576a05a6a0a26a0a56a0a86a0ab6a0ae6a0b16a0b46a0b76a0b76a0ba6a0bd6a0c06a0c36a0c66a0c96a0cc6a0cf6a0d26a0d56a0d56a0d86a0de6a0e16a0e46a0e76a0fc6a0ff6a1026a1116a1146a1176a11a6a11d6c04b6c04e6c0516c05a6c06c6c0a56c0a86c0a86c0ab6c0ae6c0b16c0b46c0b76c0ba6c0bd6c0c06c0c36c0c66c0c96c0c96c0cc6c0cf6c0d26c0d56c0d86c0de6c0e16c0e46c0e76c0ea6c0ea6c0ff6c1026c1056c1086c1116c1146c1176c11a6e04b6e04e6e0516e05d6e0a26e0a56e0a86e0ab6e0ae6e0b16e0b46e0b76e0ba6e0ba6e0bd6e0c06e0c36e0c66e0c96e0cc6e0cf6e0d26e0d56e0d86e0db6e0de6e0e16e0e46e0e76e0e76e0ea6e0ed6e0f96e0fc6e0ff6e1026e1056e1086e1116e1146e1146e1176e11a6e11d720487204b7204e720a5720a8720ab720ae720b1720b4720b7720ba720bd720bd720c0720c3720c6720c9720cc720cf720d2720d5720db720de720e1720e4720e7720ea720f9720f9720fc720ff7210272105721087210b7210e7211172114721177211a7211d7212072123721267212974042740487404b7404e7405174063740a5740a8740ab740ae740b1740b4740b7740ba740bd740c0740c3740c6740c9740cc740cf740d2740d5740d8740db740de740e1740e4740f0740f3740f6740f9740fc740ff741027410274105741087410b7410e7411174114741177411a7411d741207412374126741297604276045760487604b7604e760517605476063760ab760ae760b1760b4760b7760ba760bd760c0760c3760c6760c9760cc760cf760d2760d5760d8760db760de760e1760e4760e7760ea760ed760f0760f3760f6760f9760fc760ff7610276105761087610b7610e7611176114761177611a7611d761207612376126761297612c7a03f7a0427a0457a0487a04b7a04e7a0517a0547a0577a05a7a05d7a0607a0ab7a0ae7a0b17a0b47a0b77a0ba7a0bd7a0c07a0c67a0c97a0d57a0d87a0de7a0e17a0e47a0e77a0ea7a0ed7a0f07a0f37a0f67a0f97a0fc7a0ff7a1027a1057a1087a10b7a10e7a1117a1147a1177a11a7a11d7a1207a1237a1267a1297a12c7a1357c03f7c0427c0457c0487c04b7c04e7c0517c0547c0577c05a7c05d7c0607c0637c0ae7c0b17c0b47c0b77c0ba7c0bd7c0d87c0db7c0de7c0e17c0e77c0ea7c0ed7c0f07c0f37c0f67c0f97c0fc7c0ff7c1027c1057c1087c10b7c10e7c1117c1147c1177c11a7c11d7c1237c1267c1297c12c7c1387c13b7e0397e03c7e03f7e0457e0487e04b7e04e7e0517e0547e0577e05a7e05d7e0607e0637e0ab7e0b17e0ba7e0bd7e0c97e0cf7e0d57e0d87e0db7e0de7e0e17e0e47e0e77e0ea7e0ed7e0f07e0f37e0f97e0fc7e0ff7e1027e1057e1087e10b7e10e7e1117e1147e1177e11d7e1207e1237e1267e1297e12c7e1327e141820398203c8203f82042820458204b8204e8205182054820578205a8205d820608206682069820ab820b1820b7820c6820cf820d2820d5820d8820db820de820e4820e7820ea820ed820f0820f3820f6820f9820ff8210282105821088210b8210e82111821148211a8211d821208212382126821298212c82132840368403c8403f8404284045840488404e8405184054840578405a8405d840638406684069840ab840ae840b4840c0840c9840cc840de840e1840e4840e7840ea840f0840f3840f6840f9840fc8410284105841088410b8410e84111841178411a8411d8412084123841268412c8412f84132860398603c8604286045860488604b8605186054860578605a860608606386066860698606c860b4860b7860ba860bd860c6860c9860cc860db860de860e4860e7860ea860ed860f0860f6860f9860fc860ff86105861088610b8610e86114861178611a8611d8612086126861298612c8612f86135861388613b880398803c8804288045880488804b8805188054880578805d8806088063880698806c8806f880b1880b4880ba880bd880c0880c3880c9880cc880cf880d5880d8880db880e1880e4880e7880ea880f0880f3880f6880fc880ff88102881058810b8810e88111881178811a8811d8812088126881298812c8813288135881388813b8c0338c0398c03c8c03f8c0458c0488c04b8c0518c0548c0578c05d8c0608c0638c0698c06c8c0b48c0ba8c0bd8c0c08c0c68c0c98c0cc8c0d28c0d58c0d88c0de8c0e18c0e78c0ea8c0ed8c0f38c0f68c0f98c0ff8c1028c1058c10b8c10e8c1118c1178c11a8c11d8c1238c1268c1298c12f8c1328c1358c13b8c13e8c1448e0338e0368e03c8e03f8e0458e0488e04b8e0518e0548e05a8e05d8e0668e0698e06f8e0728e0788e0ab8e0b48e0bd8e0c08e0c38e0c98e0cc8e0d28e0d58e0db8e0de8e0e18e0e78e0ea8e0f08e0f38e0f98e0fc8e0ff8e1058e1088e10e8e1118e1178e11a8e11d8e1238e1268e12c8e12f8e1358e1388e13b9003090036900399003f90042900489004b90051900579005a90060900699006c9007290075900b1900cc900d2900d5900db900de900e4900e7900ed900f0900f6900f9900ff90102901089010b90111901149011a9011d90123901269012c9012f90135901389015090156940189402a9403094036940399403f94045940489404e94054940669406c9406f940c0940cf940d2940d8940de940e1940e7940ed940f0940f6940fc940ff94105941089410e94114941179411d94123941269412c94132941359413b941539600f96015960189601e960249602a9603096033960399603f96045960489604e9605496069960bd960c3960d2960d8960de960e4960e7960ed960f3960f9960fc96102961089610e96111961179611d96123961269612c96132961389613e96141961479614d961569800f980159801b98021980279802d98033980399803f980459804b98051980579806c98084980c0980c3980c9980cf980d5980db980e1980e7980ed980f3980f9980ff981059810b98111981179811d98120981269812c98132981389813e981449814a98150981569815c981629c0009c0069c00c9c0129c0189c01e9c0249c02a9c0339c0399c03f9c0459c04b9c0519c0579c05d9c0699c0849c08a9c09c9c0a29c0c39c0cf9c0d59c0db9c0e19c0ea9c0f09c0f69c0fc9c1029c1089c10e9c1149c11a9c1239c1299c12f9c1359c13b9c1419c1479c14d9c1539c1599c1629e0009e00c9e0159e01b9e0219e02a9e0309e0369e03f9e0699e06f9e0849e08d9e0939e0c69e0cc9e0d29e0db9e0e19e0e79e0f09e0f69e1059e10b9e1119e11a9e1209e1269e12f9e1359e13e9e1449e14a9e1539e1599e15fa0018a003fa0048a0060a0066a0087a0090a00f6a00ffa0108a010ea0117a0120a0126a012fa0138a013ea0147a0150a2048a205aa2066a2081a208aa2093a209ca210ba2114a211da2126a212fa2141a603fa6078a6081a608da6099a611aa804ea805da8078a8084a8093aa066aa078aa087aa099';
  for (var i = 0; i < L.length; i += 5) LAND.push(v3(parseInt(L.substr(i, 2), 16) - 90, parseInt(L.substr(i + 2, 3), 16) - 180));
  var GRID = [];
  for (var la = -60; la <= 60; la += 30) for (var lo = 0; lo < 360; lo += 4) GRID.push(v3(la, lo));
  for (lo = 0; lo < 360; lo += 30) for (la = -86; la <= 86; la += 4) GRID.push(v3(la, lo));
  // декоративные орбиты Starlink: несколько оболочек, плоскости и спутники в них
  var DECO = [], shells = [[53, 14, 7, 1.11], [43, 8, 6, 1.10], [70, 6, 6, 1.13], [97.6, 6, 6, 1.14]], k = 0;
  shells.forEach(function (s) { for (var p = 0; p < s[1]; p++) for (var q = 0; q < s[2]; q++) DECO.push({ inc: s[0] * D, raan: p / s[1] * 2 * Math.PI + s[0], ph: q / s[2] * 2 * Math.PI + p * .7, r: s[3], sp: .05 + (k % 5) * .002, bl: (k++ * 1.7) % 6.28 }); });
  var STARS = []; for (i = 0; i < 160; i++) STARS.push([Math.random(), Math.random(), Math.random() * 1.2 + .3, Math.random() * 6.28, .6 + Math.random() * 2]);
  var LIVE = null, LIVE_T = 0, PULSES = [], SEEN = {};
  function poll() {
    try {
      fetch('/api/v1/starlink-overhead').then(function (r) { return r.json(); }).then(function (j) {
        if (!j || j.status !== 'ok' || !j.sats) return;
        var now = performance.now();
        j.sats.forEach(function (s) { if (!SEEN[s.id] && LIVE) PULSES.push({ id: s.id, t: now }); SEEN[s.id] = 1; });
        LIVE = j; LIVE_T = now;
        boxes.forEach(function (b) { if (b.lab) { b.lab.style.display = 'block'; b.n.textContent = j.count; } });
      }).catch(function () {});
    } catch (e) {}
  }
  function tapeSync(el, frac) { // все бегущие строки баннеров идут с одной скоростью, 30 пикселей в секунду (просьба владельца 14.12.2026)
    if (!el) return; var go = function () { var d = el.offsetWidth * frac; if (d > 0) el.style.animationDuration = (d / 30).toFixed(1) + 's'; };
    go(); if (window.ResizeObserver && !el.__ts) { el.__ts = 1; new ResizeObserver(go).observe(el); }
  }
    var boxes = [];

  // Бегущая строка космоса (14.12.2026): /api/v1/space-ticker — космическая погода NOAA, Starlink на орбите (CelesTrak),
  // люди в космосе и старты ракет всех стран (Launch Library 2). Идёт слева направо, как у Kraken. Нет данных — строки нет.
  var TT = {
    ru: { kp: 'КОСМОПОГОДА', calm: 'спокойно', storm: 'магнитная буря', wind: 'СОЛНЕЧНЫЙ ВЕТЕР', kms: 'км/с', fl: 'ВСПЫШКИ НА СОЛНЦЕ', fl0: 'сильных за сутки нет', flN: 'за сутки', top: 'сильнейшая', sl: 'STARLINK НА ОРБИТЕ', ppl: 'ЛЮДЕЙ В КОСМОСЕ', st: 'СТАРТ', done: 'СОСТОЯЛСЯ', ok: 'успешно', bad: 'авария', in: 'через', h: 'ч', m: 'мин', cn: 'Китай', Roscosmos: 'Роскосмос' },
    de: { kp: 'WELTRAUMWETTER', calm: 'ruhig', storm: 'geomagnetischer Sturm', wind: 'SONNENWIND', kms: 'km/s', fl: 'SONNENERUPTIONEN', fl0: 'keine starken in 24 h', flN: 'in 24 h', top: 'stärkste', sl: 'STARLINK IM ORBIT', ppl: 'MENSCHEN IM ALL', st: 'START', done: 'GESTARTET', ok: 'erfolgreich', bad: 'Fehlstart', in: 'in', h: 'h', m: 'min', cn: 'China', Roscosmos: 'Roskosmos' },
    en: { kp: 'SPACE WEATHER', calm: 'quiet', storm: 'geomagnetic storm', wind: 'SOLAR WIND', kms: 'km/s', fl: 'SOLAR FLARES', fl0: 'no strong ones in 24 h', flN: 'in 24 h', top: 'strongest', sl: 'STARLINK IN ORBIT', ppl: 'PEOPLE IN SPACE', st: 'LAUNCH', done: 'LAUNCHED', ok: 'success', bad: 'failure', in: 'in', h: 'h', m: 'min', cn: 'China', Roscosmos: 'Roscosmos' }
  }[lang] || null;
  var T2 = TT || { kp: 'SPACE WEATHER', calm: 'quiet', storm: 'geomagnetic storm', wind: 'SOLAR WIND', kms: 'km/s', fl: 'SOLAR FLARES', fl0: 'no strong ones in 24 h', flN: 'in 24 h', top: 'strongest', sl: 'STARLINK IN ORBIT', ppl: 'PEOPLE IN SPACE', st: 'LAUNCH', done: 'LAUNCHED', ok: 'success', bad: 'failure', in: 'in', h: 'h', m: 'min', cn: 'China', Roscosmos: 'Roscosmos' };
  var LOC = lang === 'en' ? 'en-GB' : 'de-DE', TICK = null;
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function nf(v, d) { return Number(v).toLocaleString(LOC, { maximumFractionDigits: d || 0 }); }
  function when(net) {
    var t = Date.parse(net), dt = t - Date.now();
    if (dt > 0 && dt < 48 * 3600e3) { var h = Math.floor(dt / 3600e3), m = Math.floor(dt % 3600e3 / 60e3); return T2.in + ' ' + (h ? h + ' ' + T2.h + ' ' : '') + m + ' ' + T2.m; }
    var d = new Date(t); return d.toLocaleDateString(LOC, { day: '2-digit', month: '2-digit' }) + ' ' + d.toLocaleTimeString(LOC, { hour: '2-digit', minute: '2-digit' });
  }
  function ag(i) { return esc(T2[i.agency] || i.agency) + (i.china ? ' (' + T2.cn + ')' : ''); }
  function fmt(i) {
    var b = function (x) { return '<b>' + x + '</b>'; };
    if (i.k === 'kp') return b(T2.kp) + ' Kp ' + nf(i.kp, 1) + ' · ' + (i.storm ? '<span class="dn">' + T2.storm + '</span>' : T2.calm);
    if (i.k === 'wind') return b(T2.wind) + ' ' + nf(i.speed) + ' ' + T2.kms;
    if (i.k === 'flares') return b(T2.fl) + ' ' + (i.n ? i.n + ' ' + T2.flN + (i.top ? ' · ' + T2.top + ' ' + esc(i.top) : '') : T2.fl0);
    if (i.k === 'starlink') return b(T2.sl) + ' ' + nf(i.n);
    if (i.k === 'people') return b(T2.ppl) + ' ' + nf(i.n);
    if (i.k === 'launch') return b(T2.st) + ' ' + ag(i) + ' · ' + esc(i.rocket || '') + (i.mission ? ' · ' + esc(i.mission) : '') + ' — ' + when(i.net);
    if (i.k === 'launched') { var ok = /success/i.test(i.status || ''), bad = /fail/i.test(i.status || ''); return b(T2.done) + ' ' + ag(i) + ' · ' + esc(i.rocket || '') + (i.mission ? ' · ' + esc(i.mission) : '') + (ok ? ' · <span class="up">' + T2.ok + '</span>' : bad ? ' · <span class="dn">' + T2.bad + '</span>' : ''); }
    return '';
  }
  function fillTapes() {
    if (!TICK || !TICK.items || !TICK.items.length) return;
    var h = TICK.items.map(fmt).filter(Boolean).join(' &nbsp;◆&nbsp; ');
    boxes.forEach(function (b) { if (b.tape) { b.tape.style.display = 'block'; b.tape.firstChild.innerHTML = h + ' &nbsp;◆&nbsp; ' + h; tapeSync(b.tape.firstChild, 1); } });
  }
  function pollTicker() {
    try { fetch('/api/v1/space-ticker').then(function (r) { return r.json(); }).then(function (j) { if (j && j.items) { TICK = j; fillTapes(); } }).catch(function () {}); } catch (e) {}
  }
  if (!document.getElementById('sl-tape-css')) {
    var stc = document.createElement('style'); stc.id = 'sl-tape-css';
    stc.textContent = '.slb .sl-tape{display:none;position:relative;z-index:2;margin:12px -18px 0;height:22px;overflow:hidden;pointer-events:none;-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}' +
      '.slb .sl-tape div{display:inline-block;white-space:nowrap;padding-left:100%;font:11px/22px "JetBrains Mono",ui-monospace,monospace;color:#cfe0ff;opacity:.85;animation:slTape 200s linear infinite reverse}' +
      '.slb .sl-tape b{font-weight:600;color:#fff;letter-spacing:.06em}.slb .sl-tape .up{color:#4fd8a4}.slb .sl-tape .dn{color:#ffb36b}' +
      '@keyframes slTape{to{transform:translateX(-100%)}}' +
      '@media (prefers-reduced-motion:reduce){.slb .sl-tape div{animation:none;padding-left:0}}';
    (document.head || document.documentElement).appendChild(stc);
  }
  function draw(b, t) {
    var cv = b.cv, W = cv.clientWidth, H = cv.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
    if (!W || !H) return;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    var g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    var s = t / 1000, narrow = W < 460;
    var R = narrow ? W * .4 : Math.min(W * (W < 800 ? .26 : .2), H * .34), cx = narrow ? W * .78 : W * .74, cy = narrow ? H * .58 : H * .42;
    g.globalAlpha = narrow ? .6 : 1;
    var yaw = s * .045 + 1.2, pitch = .32 + .22 * Math.sin(s * .06), spin = s * .02, zoom = 1 + .04 * Math.sin(s * .05);
    R *= zoom;
    var cyw = Math.cos(yaw), syw = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), cs = Math.cos(spin), ss = Math.sin(spin);
    function earth(v) { return [v[0] * cs + v[2] * ss, v[1], -v[0] * ss + v[2] * cs]; }
    function P(v) { var x = v[0] * cyw - v[2] * syw, z = v[0] * syw + v[2] * cyw, y = v[1] * cp - z * sp, z2 = v[1] * sp + z * cp; return [cx + R * x, cy - R * y, z2]; }
    function hidden(p) { var dx = p[0] - cx, dy = p[1] - cy; return p[2] < 0 && dx * dx + dy * dy < R * R; }
    var sun = [Math.cos(s * .01 + 2), .25, Math.sin(s * .01 + 2)];
    // звёзды
    STARS.forEach(function (st) {
      var a = .35 + .65 * Math.abs(Math.sin(s * st[4] * .5 + st[3]));
      g.fillStyle = 'rgba(225,235,255,' + (a * .8).toFixed(2) + ')';
      g.fillRect(((st[0] * W + yaw * 18) % W + W) % W, st[1] * H, st[2], st[2]);
    });
    // Луна: слева выше Земли, слегка смещается вместе с углом обзора
    var mR = R * .2, mx = cx - R * (1.75 + .12 * Math.sin(yaw)), my = cy - R * (.85 + .1 * Math.cos(pitch * 3));
    if (narrow) { mx = cx - R * 1.35; my = cy - R * .9; }
    var mg = g.createRadialGradient(mx - mR * .4, my - mR * .4, mR * .1, mx, my, mR);
    mg.addColorStop(0, 'rgba(235,238,248,.95)'); mg.addColorStop(.7, 'rgba(170,180,205,.8)'); mg.addColorStop(1, 'rgba(90,100,130,.6)');
    g.fillStyle = mg; g.beginPath(); g.arc(mx, my, mR, 0, 7); g.fill();
    g.fillStyle = 'rgba(110,120,150,.45)';
    [[-.3, -.2, .22], [.25, .15, .16], [-.05, .4, .12], [.35, -.35, .1]].forEach(function (c) { g.beginPath(); g.arc(mx + c[0] * mR, my + c[1] * mR, c[2] * mR, 0, 7); g.fill(); });
    g.fillStyle = 'rgba(4,6,16,.55)'; g.beginPath(); g.arc(mx + mR * .45, my + mR * .1, mR * .95, 0, 7); g.fill();
    // Земля: тёмный шар с голографическим свечением
    var eg = g.createRadialGradient(cx - R * .3, cy - R * .35, R * .1, cx, cy, R);
    eg.addColorStop(0, 'rgba(25,60,120,.45)'); eg.addColorStop(.8, 'rgba(6,18,45,.6)'); eg.addColorStop(1, 'rgba(60,170,255,.3)');
    g.fillStyle = eg; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
    var at = g.createRadialGradient(cx, cy, R * .95, cx, cy, R * 1.18);
    at.addColorStop(0, 'rgba(111,220,255,.35)'); at.addColorStop(1, 'rgba(111,220,255,0)');
    g.fillStyle = at; g.beginPath(); g.arc(cx, cy, R * 1.18, 0, 7); g.fill();
    // сетка
    g.fillStyle = 'rgba(130,210,255,.22)';
    GRID.forEach(function (v) { var p = P(earth(v)); if (p[2] > 0) g.fillRect(p[0], p[1], 1, 1); });
    // суша: голубые точки, ночная сторона темнее
    LAND.forEach(function (v) {
      var e = earth(v), p = P(e); if (p[2] <= 0) return;
      var lit = e[0] * sun[0] + e[1] * sun[1] + e[2] * sun[2], a = (.45 + .55 * Math.max(0, lit + .2)) * (.35 + .65 * p[2]);
      g.fillStyle = 'rgba(120,235,255,' + a.toFixed(2) + ')'; g.fillRect(p[0] - .9, p[1] - .9, 1.8, 1.8);
    });
    // Гамбург
    var hm = P(earth(v3(HAM[0], HAM[1]))), hv = hm[2] > 0;
    if (hv) {
      var pr = (s % 2) / 2;
      g.strokeStyle = 'rgba(255,210,120,' + (1 - pr).toFixed(2) + ')'; g.lineWidth = 1.2; g.beginPath(); g.arc(hm[0], hm[1], 3 + pr * 12, 0, 7); g.stroke();
      g.fillStyle = '#ffd27a'; g.beginPath(); g.arc(hm[0], hm[1], 2.4, 0, 7); g.fill();
    }
    // следы орбит: тонкие голографические кольца
    g.strokeStyle = 'rgba(150,200,255,.12)'; g.lineWidth = .7;
    for (var oi = 0; oi < 5; oi++) {
      var inc = (53 + oi * 9) * D, ra = oi * 1.25 + .4, rr = 1.11 + oi * .008; g.beginPath();
      for (var j = 0, pen = false; j <= 72; j++) {
        var u = j / 72 * 2 * Math.PI, x = Math.cos(u), y = Math.sin(u) * Math.sin(inc), z = Math.sin(u) * Math.cos(inc);
        var q = P([rr * (x * Math.cos(ra) + z * Math.sin(ra)), rr * y, rr * (-x * Math.sin(ra) + z * Math.cos(ra))]);
        if (hidden(q)) { pen = false; continue; } if (pen) g.lineTo(q[0], q[1]); else { g.moveTo(q[0], q[1]); pen = true; }
      }
      g.stroke();
    }
    // декоративные спутники на орбитах (инерциальная система, без вращения Земли)
    DECO.forEach(function (d) {
      var u = d.ph + s * d.sp, x = Math.cos(u), y = Math.sin(u) * Math.sin(d.inc), z = Math.sin(u) * Math.cos(d.inc);
      var cr = Math.cos(d.raan), sr = Math.sin(d.raan), v = [d.r * (x * cr + z * sr), d.r * y, d.r * (-x * sr + z * cr)], p = P(v);
      if (hidden(p)) return;
      var a = (.3 + .7 * Math.abs(Math.sin(s * 1.3 + d.bl))) * (p[2] < 0 ? .35 : .85);
      g.fillStyle = 'rgba(235,240,255,' + a.toFixed(2) + ')'; g.fillRect(p[0] - 1.1, p[1] - 1.1, 2.2, 2.2);
    });
    // живые спутники над Гамбургом: положение по данным, между опросами — по скорости
    if (LIVE) {
      var dt = Math.min(120, (performance.now() - LIVE_T) / 1000 + (LIVE.age || 0)), nowp = performance.now();
      LIVE.sats.forEach(function (st) {
        var f = dt / (LIVE.step || 60), la1 = st.lat + (st.lat2 - st.lat) * f, dlo = st.lon2 - st.lon; if (dlo > 180) dlo -= 360; if (dlo < -180) dlo += 360;
        var e = earth(v3(la1, st.lon + dlo * f, 1 + (st.alt || 550) / 6371 * 1.4)), p = P(e);
        if (hidden(p)) return;
        var bl = .55 + .45 * Math.abs(Math.sin(s * 2.2 + (st.id % 7)));
        g.fillStyle = 'rgba(255,255,255,' + bl.toFixed(2) + ')'; g.beginPath(); g.arc(p[0], p[1], 2, 0, 7); g.fill();
        var gl = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], 9); gl.addColorStop(0, 'rgba(170,225,255,' + (bl * .5).toFixed(2) + ')'); gl.addColorStop(1, 'rgba(170,225,255,0)');
        g.fillStyle = gl; g.beginPath(); g.arc(p[0], p[1], 9, 0, 7); g.fill();
        if (hv && st.el >= 25) { g.strokeStyle = 'rgba(255,210,120,.18)'; g.lineWidth = .8; g.beginPath(); g.moveTo(hm[0], hm[1]); g.lineTo(p[0], p[1]); g.stroke(); }
        PULSES.forEach(function (pu) {
          if (pu.id !== st.id) return; var k2 = (nowp - pu.t) / 1600; if (k2 > 1) return;
          g.strokeStyle = 'rgba(255,230,160,' + (1 - k2).toFixed(2) + ')'; g.lineWidth = 1.5; g.beginPath(); g.arc(p[0], p[1], 3 + k2 * 22, 0, 7); g.stroke();
          if (hv) { g.strokeStyle = 'rgba(255,220,140,' + (.8 * (1 - k2)).toFixed(2) + ')'; g.beginPath(); g.moveTo(hm[0], hm[1]); g.lineTo(p[0], p[1]); g.stroke(); }
        });
      });
      PULSES = PULSES.filter(function (pu) { return nowp - pu.t < 1600; });
    }
    g.globalAlpha = 1;
  }
  var vis = new Map();
  var io = window.IntersectionObserver ? new IntersectionObserver(function (es) { es.forEach(function (e) { vis.set(e.target, e.isIntersecting); }); }) : null;
  var last = 0;
  function loop(t) {
    if (!document.hidden && t - last > 33) { last = t; boxes.forEach(function (b) { if (!io || vis.get(b.cv) !== false) draw(b, t); }); }
    if (!still) requestAnimationFrame(loop);
  }
  function attach(box) {
    if (box.__slGlobe) return; box.__slGlobe = 1;
    box.querySelectorAll('svg.slb-field,svg.slb-sky,svg.slb-orbit').forEach(function (x) { x.style.display = 'none'; });
    var cv = document.createElement('canvas'); cv.className = 'slb-globe'; cv.setAttribute('aria-hidden', 'true');
    var mask = 'linear-gradient(90deg,rgba(0,0,0,.45) 0%,rgba(0,0,0,.8) 40%,#000 65%)';
    cv.style.cssText = 'position:absolute;inset:0;z-index:0;width:100%;height:100%;pointer-events:none;-webkit-mask-image:' + mask + ';mask-image:' + mask;
    box.insertBefore(cv, box.firstChild);
    var lab = document.createElement('div'); lab.className = 'sl-live'; lab.setAttribute('aria-live', 'off');
    lab.style.cssText = 'display:none;margin-top:12px;font:11px/1.3 "JetBrains Mono",ui-monospace,monospace;color:#cfe0ff;letter-spacing:.04em';
    lab.innerHTML = '<span style="color:#ffd27a">●</span> ' + TX[0] + ': <b style="color:#fff">—</b> ' + TX[1];
    var facts = box.querySelector('.slb-facts'); box.insertBefore(lab, facts || null);
    var tp = document.createElement('div'); tp.className = 'sl-tape'; tp.setAttribute('aria-hidden', 'true'); tp.appendChild(document.createElement('div'));
    box.insertBefore(tp, facts || null);
    var b = { box: box, cv: cv, lab: lab, n: lab.querySelector('b'), tape: tp }; boxes.push(b);
    fillTapes();
    if (io) io.observe(cv);
    if (still) draw(b, 0);
  }
  function scan() { var bs = document.querySelectorAll('aside.slb'); for (var i = 0; i < bs.length; i++) attach(bs[i]); }
  function start() {
    scan(); poll(); setInterval(poll, window.__slPollMs || 60000); pollTicker(); setInterval(pollTicker, 300000);
    if (window.MutationObserver && document.body) new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
    if (!still) requestAnimationFrame(loop);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

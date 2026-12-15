/* Модели зданий для голограммы баннера Klarna (15.12.2026, просьба владельца): министерства финансов и крупнейшие банки мира.
   Каждая модель — схематичный каркас из линий (x вправо, y вверх, z к зрителю), по открытым фотографиям фасадов.
   Это условные лазерные силуэты, не чертежи и не логотипы: ни одного знака банка не рисуем, только название обычным шрифтом.
   Экспорт: window.KL_BANKS = [{ id, name: {ru,de,en}, seg: [[x1,y1,z1,x2,y2,z2,кат], …] }], кат: 0 — контур, 1 — окна и детали. */
(function () {
  if (window.KL_BANKS) return;
  var DET = 1.7;
  function M() { var s = []; return {
    s: s,
    line: function (a, b, c, d, e, f, k) { s.push([a, b, c, d, e, f, k || 0]); },
    box: function (x0, y0, z0, x1, y1, z1, k) {
      var L = this.line;
      [[y0], [y1]].forEach(function (y) { y = y[0]; L(x0, y, z0, x1, y, z0, k); L(x1, y, z0, x1, y, z1, k); L(x1, y, z1, x0, y, z1, k); L(x0, y, z1, x0, y, z0, k); });
      L(x0, y0, z0, x0, y1, z0, k); L(x1, y0, z0, x1, y1, z0, k); L(x1, y0, z1, x1, y1, z1, k); L(x0, y0, z1, x0, y1, z1, k);
    },
    // сетка окон на фасаде z = const (front) или x = const (side): этажные линии и простенки
    gridZ: function (x0, x1, y0, y1, z, rows, cols) { cols = Math.round(cols * DET); // DET: простенки чаще — больше деталей на крупном плане
      for (var r = 1; r < rows; r++) { var y = y0 + (y1 - y0) * r / rows; this.line(x0, y, z, x1, y, z, 1); }
      for (var c = 1; c < cols; c++) { var x = x0 + (x1 - x0) * c / cols; this.line(x, y0, z, x, y1, z, 1); }
    },
    gridX: function (z0, z1, y0, y1, x, rows, cols) { cols = Math.round(cols * DET);
      for (var r = 1; r < rows; r++) { var y = y0 + (y1 - y0) * r / rows; this.line(x, y, z0, x, y, z1, 1); }
      for (var c = 1; c < cols; c++) { var z = z0 + (z1 - z0) * c / cols; this.line(x, y0, z, x, y1, z, 1); }
    },
    cols: function (x0, x1, n, y0, y1, z) { // колоннада: ствол, база и капитель
      for (var i = 0; i < n; i++) { var x = x0 + (x1 - x0) * i / (n - 1), w = .14;
        this.line(x, y0, z, x, y1, z, 0); this.line(x - w, y1, z, x + w, y1, z, 0); this.line(x - w, y0, z, x + w, y0, z, 0); }
    }
  }; }
  var B = [];
  function add(id, ru, de, en, build) { var m = M(); build(m); B.push({ id: id, name: { ru: ru, de: de, en: en }, seg: m.s }); }

  // Министерство финансов США (Treasury Building, Вашингтон): длинный неоклассический корпус с колоннадой и балюстрадой
  add('treasury', 'Минфин США · Вашингтон', 'US-Finanzministerium · Washington', 'U.S. Treasury · Washington', function (m) {
    m.box(-9, 0, -2.6, 9, .5, 2.6); m.box(-8.6, .5, -2.2, 8.6, 3.4, 2.2);
    m.cols(-7.2, 7.2, 21, .5, 2.7, 2.6); m.box(-8.8, 2.7, -2.4, 8.8, 3.1, 2.6); m.line(-8.8, 3.4, 2.4, 8.8, 3.4, 2.4);
    for (var x = -8.6; x <= 8.6; x += .8) m.line(x, 3.1, 2.4, x, 3.4, 2.4, 1);
    m.gridX(-2.2, 2.2, .5, 2.7, 8.6, 3, 5); m.gridX(-2.2, 2.2, .5, 2.7, -8.6, 3, 5);
    m.gridZ(-8.6, 8.6, .5, 2.7, 2.2, 3, 20); m.box(-3, 3.4, -1.6, 3, 3.9, 1.6); m.gridZ(-3, 3, 3.4, 3.9, 1.6, 1, 8);
    m.line(-9.6, 0, 3.4, 9.6, 0, 3.4, 1); for (var i = 0; i < 4; i++) m.line(-3 + i * .1, i * .12, 3.4 - i * .25, 3 - i * .1, i * .12, 3.4 - i * .25, 1);
  });
  // Министерство финансов России (Москва, Ильинка, 9 — бывший банк, 1910, неоклассика): ордер на три этажа и карниз
  add('minfin_ru', 'Минфин России · Москва, Ильинка 9', 'Finanzministerium Russland · Moskau', 'Ministry of Finance of Russia · Moscow', function (m) {
    m.box(-5, 0, -3, 5, 6, 3); m.box(-5.3, 6, -3.3, 5.3, 6.4, 3.3); m.box(-4.6, 6.4, -2.8, 4.6, 7.2, 2.8);
    m.line(-5, 1.4, 3, 5, 1.4, 3); m.gridZ(-5, -2.6, 1.4, 6, 3, 4, 3); m.gridZ(2.6, 5, 1.4, 6, 3, 4, 3);
    m.cols(-2.2, 2.2, 6, 1.6, 5.4, 3.2); m.box(-2.6, 5.4, 2.9, 2.6, 6, 3.3); m.box(-2.6, 1.4, 2.9, 2.6, 1.6, 3.3);
    m.gridX(-3, 3, 0, 6, 5, 5, 6); m.gridZ(-1, 1, 0, 1.4, 3, 1, 2);
    for (var ry = .25; ry < 1.4; ry += .28) m.line(-5, ry, 3, 5, ry, 3, 1); m.gridX(-3, 3, 0, 6, -5, 5, 6);
  });
  // Федеральное министерство финансов Германии (Детлев-Роведдер-Хаус, Берлин): огромный корпус, частая сетка окон, крыло
  add('bmf', 'Минфин Германии · Берлин', 'Bundesfinanzministerium · Berlin', 'German Finance Ministry · Berlin', function (m) {
    m.box(-11, 0, -1.4, 11, 5, 1.4); m.gridZ(-11, 11, .6, 5, 1.4, 7, 44); m.line(-11, .6, 1.4, 11, .6, 1.4);
    m.box(7, 0, 1.4, 9.6, 5, 9); m.gridX(1.4, 9, .6, 5, 7, 7, 14);
    m.box(-2, 0, 1.4, 2, 4.2, 2.6); m.gridZ(-2, 2, .2, 4.2, 2.6, 1, 6);
  });
  // Министерство финансов Японии (Касумигасэки, Токио, 1943): строгий корпус и центральная башенка
  add('mof_jp', 'Минфин Японии · Токио', 'Finanzministerium Japan · Tokio', 'Ministry of Finance Japan · Tokyo', function (m) {
    m.box(-8, 0, -2.4, 8, 4.6, 2.4); m.gridZ(-8, 8, .5, 4.4, 2.4, 6, 32); m.gridX(-2.4, 2.4, .5, 4.4, 8, 6, 6);
    m.box(-1.6, 4.6, -1.8, 1.6, 6.2, 1.8); m.gridZ(-1.6, 1.6, 4.6, 6.2, 1.8, 2, 4); m.box(-1.8, 0, 2.4, 1.8, 1.4, 3.2);
  });
  // Bank of America Tower (Нью-Йорк): гранёная башня со скошенными гранями и шпилем
  add('boa', 'Bank of America Tower · Нью-Йорк', 'Bank of America Tower · New York', 'Bank of America Tower · New York', function (m) {
    var b = [[-3, -3], [3, -3], [3.6, 2], [-3, 3]], t = [[-1.6, -2], [2.4, -1.4], [1.8, 1.2], [-2.2, 1.8]], H = 26;
    for (var i = 0; i < 4; i++) { var j = (i + 1) % 4;
      m.line(b[i][0], 0, b[i][1], b[j][0], 0, b[j][1]); m.line(t[i][0], H, t[i][1], t[j][0], H, t[j][1]); m.line(b[i][0], 0, b[i][1], t[i][0], H, t[i][1]); }
    for (var f = 1; f < 26; f++) { var k = f / 26; for (i = 0; i < 4; i++) { j = (i + 1) % 4;
      m.line(b[i][0] + (t[i][0] - b[i][0]) * k, f, b[i][1] + (t[i][1] - b[i][1]) * k, b[j][0] + (t[j][0] - b[j][0]) * k, f, b[j][1] + (t[j][1] - b[j][1]) * k, 1); } }
    for (i = 0; i < 4; i++) { j = (i + 1) % 4; for (var c = 1; c < 6; c++) { var u = c / 6;
      m.line(b[i][0] + (b[j][0] - b[i][0]) * u, 0, b[i][1] + (b[j][1] - b[i][1]) * u, t[i][0] + (t[j][0] - t[i][0]) * u, H, t[i][1] + (t[j][1] - t[i][1]) * u, 1); } }
    m.line(.6, H, 0, .6, H + 8, 0); m.line(.2, H, .3, .6, H + 3, 0, 1); m.line(1, H, -.3, .6, H + 3, 0, 1);
  });
  // ICBC (крупнейший банк мира по активам, штаб-квартира в Пекине): массивный блок с огромным проёмом-воротами
  add('icbc', 'ICBC · Пекин', 'ICBC · Peking', 'ICBC · Beijing', function (m) {
    m.box(-8, 0, -4, 8, 8, 4); m.box(-2.6, 0, 3.6, 2.6, 5.6, 4.4); m.line(-2.6, 0, 4, -2.6, 0, -4, 1); m.line(2.6, 0, 4, 2.6, 0, -4, 1);
    m.gridZ(-8, -2.6, .8, 8, 4, 9, 7); m.gridZ(2.6, 8, .8, 8, 4, 9, 7); m.gridZ(-2.6, 2.6, 5.6, 8, 4, 3, 6); m.gridX(-4, 4, .8, 8, 8, 9, 9);
  });
  // JPMorganChase (Нью-Йорк, 270 Park Avenue): уступы башни и «веер» колонн у основания
  add('jpm', 'JPMorganChase · Нью-Йорк', 'JPMorganChase · New York', 'JPMorganChase · New York', function (m) {
    m.box(-3, 5, -2.2, 3, 24, 2.2); m.box(-2.4, 24, -1.7, 2.4, 31, 1.7); m.box(-1.6, 31, -1.1, 1.6, 35, 1.1);
    m.gridZ(-3, 3, 5, 24, 2.2, 19, 6); m.gridZ(-2.4, 2.4, 24, 31, 1.7, 7, 4); m.gridX(-2.2, 2.2, 5, 24, 3, 19, 4);
    [-2.6, 0, 2.6].forEach(function (x) { m.line(x, 0, 2.2, x - 1.2, 5, 2.2); m.line(x, 0, 2.2, x, 5, 2.2); m.line(x, 0, 2.2, x + 1.2, 5, 2.2); });
    m.line(-3, 5, 2.2, 3, 5, 2.2); m.gridZ(-1.6, 1.6, 31, 35, 1.1, 4, 3); m.line(0, 35, 0, 0, 39, 0);
  });
  // HSBC Main Building (Гонконг, Норман Фостер): три уступа и открытые фермы-«вешалки» на фасаде
  add('hsbc', 'HSBC · Гонконг', 'HSBC · Hongkong', 'HSBC · Hong Kong', function (m) {
    var parts = [[-6, -2, 17], [-2, 2, 21], [2, 6, 14]];
    parts.forEach(function (p) { m.box(p[0], 2, -3, p[1], p[2], 3); m.gridZ(p[0], p[1], 2, p[2], 3, Math.round(p[2] - 2), 3);
      for (var y = 6; y < p[2]; y += 5) { var c = (p[0] + p[1]) / 2; m.line(p[0], y, 3.1, c, y - 1.6, 3.1); m.line(p[1], y, 3.1, c, y - 1.6, 3.1); m.line(p[0], y, 3.1, p[1], y, 3.1); } });
    [-6, -2, 2, 6].forEach(function (x) { m.line(x, 0, 3.1, x, 2, 3.1); });
  });
  // Deutsche Bank (Франкфурт): две одинаковые стеклянные башни-близнецы на общем подиуме
  add('db', 'Deutsche Bank · Франкфурт', 'Deutsche Bank · Frankfurt', 'Deutsche Bank · Frankfurt', function (m) {
    m.box(-7, 0, -4, 7, 3, 4); m.gridZ(-7, 7, 0, 3, 4, 2, 10);
    [[-5.2, -1.2, -2.6, 1.4], [1.2, 5.2, -1.4, 2.6]].forEach(function (p) { m.box(p[0], 3, p[2], p[1], 31, p[3]);
      m.gridZ(p[0], p[1], 3, 31, p[3], 28, 4); m.gridX(p[2], p[3], 3, 31, p[1], 28, 4); m.line(p[0] + 2, 3, p[3], p[0] + 2, 31, p[3], 1); });
  });
  // Sparkasse: типовое отделение сберкассы — стеклянный фасад, козырёк и стела у входа (без логотипа)
  add('sparkasse', 'Sparkasse · типовое отделение', 'Sparkasse · typische Filiale', 'Sparkasse · typical branch', function (m) {
    m.box(-6, 0, -3, 6, 4, 3); m.gridZ(-6, 6, 0, 4, 3, 3, 12); m.gridX(-3, 3, 0, 4, 6, 3, 6);
    m.box(-3, 2.6, 3, 3, 2.9, 5); m.line(-3, 0, 5, -3, 2.6, 5); m.line(3, 0, 5, 3, 2.6, 5);
    m.box(7, 0, 3.4, 7.8, 5.2, 4); m.gridZ(7, 7.8, 3.6, 5, 4, 1, 1);
  });
  window.KL_BANKS = B;
})();

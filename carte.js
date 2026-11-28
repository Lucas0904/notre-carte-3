(function () {
  var W = 794, H = 930;
  var PINK = "#D93A6A", PLUM = "#5B2A3C", SEA = "#44688F", LAND = "#FFD3D6", SHADOW = "#CFE6F5", WAVE = "#9CC3E3";
  var HEART = "M0,0 C-0.2,-0.2 -1,-0.8 -1,-1.35 C-1,-1.8 -0.65,-2.05 -0.35,-2.05 C-0.15,-2.05 0,-1.9 0,-1.7 C0,-1.9 0.15,-2.05 0.35,-2.05 C0.65,-2.05 1,-1.8 1,-1.35 C1,-0.8 0.2,-0.2 0,0Z";

  // Projection conique conforme de Lambert (forme classique de la France)
  var r = Math.PI / 180, p1 = 44 * r, p2 = 49 * r, p0 = 46.5 * r, l0 = 3 * r;
  var n = Math.log(Math.cos(p1) / Math.cos(p2)) / Math.log(Math.tan(Math.PI / 4 + p2 / 2) / Math.tan(Math.PI / 4 + p1 / 2));
  var F = Math.cos(p1) * Math.pow(Math.tan(Math.PI / 4 + p1 / 2), n) / n;
  var rho0 = F / Math.pow(Math.tan(Math.PI / 4 + p0 / 2), n);
  function proj(lon, lat) {
    var rho = F / Math.pow(Math.tan(Math.PI / 4 + lat * r / 2), n), th = n * (lon * r - l0);
    return [rho * Math.sin(th), rho0 - rho * Math.cos(th)];
  }
  var minx = -0.09000729817821586, maxx = 0.08431058754657311, maxy = 0.08013498990227308;
  var S = 676 / (maxx - minx), OX = 59, OY = 228;
  function T(lon, lat) { var p = proj(lon, lat); return [OX + (p[0] - minx) * S, OY + (maxy - p[1]) * S]; }
  function f(v) { return v.toFixed(1); }

  function smooth(poly) {
    var pts = poly.map(function (p) { return T(p[0], p[1]); }), m = pts.length, k = 1 / 6;
    var d = "M" + f(pts[0][0]) + "," + f(pts[0][1]);
    for (var i = 0; i < m; i++) {
      var a = pts[(i - 1 + m) % m], b = pts[i], c = pts[(i + 1) % m], e = pts[(i + 2) % m];
      d += " C" + f(b[0] + (c[0] - a[0]) * k) + "," + f(b[1] + (c[1] - a[1]) * k) + " " +
           f(c[0] - (e[0] - b[0]) * k) + "," + f(c[1] - (e[1] - b[1]) * k) + " " + f(c[0]) + "," + f(c[1]);
    }
    return d + "Z";
  }

  var out = [];
  function add(s) { out.push(s); }

  // vagues
  [[140,254,46],[222,244,40],[295,252,44],[150,592,40],[150,664,46],[100,726,46],[140,760,40],[300,850,44],[372,866,46],[520,852,40],[600,834,40],[560,876,44],[430,886,44],[60,480,44]].forEach(function (v) {
    var q = v[2] / 8;
    add('<path d="M' + v[0] + ',' + v[1] + ' q' + q + ',-6 ' + 2*q + ',0 t' + 2*q + ',0 t' + 2*q + ',0 t' + 2*q + ',0" fill="none" stroke="' + WAVE + '" stroke-width="2.6" stroke-linecap="round"/>');
  });
  // étoiles
  [[62,300,1],[738,430,1.2],[715,560,.9],[520,258,.8],[214,820,.9],[742,640,.8]].forEach(function (s) {
    add('<path transform="translate(' + s[0] + ',' + s[1] + ') scale(' + s[2] + ')" d="M0,-7 Q1,-1.2 7,0 Q1,1.2 0,7 Q-1,1.2 -7,0 Q-1,-1.2 0,-7Z" fill="#FFD966" stroke="#F2A93B" stroke-width="1.2" stroke-linejoin="round"/>');
  });

  // pays : ombre, autocollant, pointillés
  var shapes = [[smooth(FRANCE), 8], [smooth(CORSE), 6], [smooth(OLERON), 5], [smooth(RE), 5]];
  add('<g transform="translate(5,8)">');
  shapes.forEach(function (s) { add('<path d="' + s[0] + '" fill="' + SHADOW + '" stroke="' + SHADOW + '" stroke-width="' + (s[1] + 1) + '" stroke-linejoin="round"/>'); });
  add('</g>');
  shapes.forEach(function (s) { add('<path d="' + s[0] + '" fill="' + LAND + '" stroke="#fff" stroke-width="' + s[1] + '" stroke-linejoin="round"/>'); });
  shapes.forEach(function (s) { add('<path d="' + s[0] + '" fill="none" stroke="' + PINK + '" stroke-width="2.2" stroke-dasharray="0.1 6.2" stroke-linecap="round" stroke-linejoin="round"/>'); });

  // décors
  function cloud(x, y, s) {
    var c = [[-16,2,11],[-2,-6,14],[14,-2,12],[24,6,8],[-24,8,8]], g = '<g transform="translate(' + x + ',' + y + ') scale(' + s + ')">';
    c.forEach(function (a) { g += '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="' + a[2] + '" fill="#fff" stroke="#A9CBE8" stroke-width="3"/>'; });
    g += '<rect x="-26" y="2" width="52" height="14" rx="7" fill="#fff" stroke="#A9CBE8" stroke-width="3"/>';
    c.forEach(function (a) { g += '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="' + a[2] + '" fill="#fff"/>'; });
    return g + '<rect x="-25" y="3" width="50" height="12" rx="6" fill="#fff"/></g>';
  }
  add(cloud(585, 312, 1.15)); add(cloud(92, 436, .9)); add(cloud(660, 392, .7));

  var sun = '<g transform="translate(672,268)">';
  for (var i = 0; i < 10; i++) {
    var a = i * 36 * r;
    sun += '<path d="M' + f(Math.cos(a)*27) + ',' + f(Math.sin(a)*27) + ' L' + f(Math.cos(a)*37) + ',' + f(Math.sin(a)*37) + '" fill="none" stroke="#F2A93B" stroke-width="3.2" stroke-linecap="round"/>';
  }
  sun += '<circle r="21" fill="#FFD966" stroke="#F2A93B" stroke-width="2.5"/><circle cx="-7" cy="-3" r="2" fill="' + PLUM + '"/><circle cx="7" cy="-3" r="2" fill="' + PLUM + '"/>' +
         '<path d="M-7,5 Q0,12 7,5" fill="none" stroke="' + PLUM + '" stroke-width="2" stroke-linecap="round"/><circle cx="-12" cy="4" r="3.4" fill="#FFB3A7"/><circle cx="12" cy="4" r="3.4" fill="#FFB3A7"/></g>';
  add(sun);

  add('<g transform="translate(100,694)" stroke="' + PLUM + '" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">' +
      '<path d="M0,0 L0,-40" fill="none"/><path d="M3,-38 L3,-5 L26,-5 Z" fill="' + LAND + '"/><path d="M-3,-30 L-3,-5 L-18,-5 Z" fill="#fff"/>' +
      '<path d="M-26,-1 L28,-1 L19,13 L-17,13 Z" fill="#FFD966"/><path transform="translate(0,-37) scale(3.6)" d="' + HEART + '" fill="' + PINK + '" stroke="none"/></g>');

  add('<g transform="translate(82,590)" stroke="' + PLUM + '" stroke-linejoin="round" stroke-linecap="round"><path d="M0,0 L-18,-20 A26,26 0 0 1 18,-20 Z" fill="#FFE9A8" stroke-width="2.2"/>' +
      '<g fill="none" stroke-width="1.6"><path d="M0,0 L-9,-25.6"/><path d="M0,0 L0,-27"/><path d="M0,0 L9,-25.6"/><path d="M0,0 L-15,-23"/><path d="M0,0 L15,-23"/></g>' +
      '<path d="M-5,0 L5,0 L4,5 L-4,5 Z" fill="#FFE9A8" stroke-width="2"/></g>');

  var lav = '<g transform="translate(708,676)">';
  [[-9,'#9B7FD1'],[0,'#B79BE6'],[9,'#9B7FD1']].forEach(function (t) {
    lav += '<path d="M0,0 Q' + t[0]/2 + ',-22 ' + t[0] + ',-44" fill="none" stroke="#6FA876" stroke-width="2.2" stroke-linecap="round"/>';
    for (var k = 0; k < 5; k++) lav += '<ellipse cx="' + (t[0] + (k % 2 ? 2.6 : -2.6)) + '" cy="' + (-44 + k*5) + '" rx="2.6" ry="3.8" fill="' + t[1] + '"/>';
  });
  add(lav + '</g>');

  // textes de mer
  function txt(s, x, y, rot) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" transform="rotate(' + rot + ' ' + x + ' ' + y + ')" font-family="Caveat, cursive" font-weight="500" font-size="24" fill="' + SEA + '">' + s + '</text>';
  }
  add(txt("la Manche", 232, 244, -3)); add(txt("Océan Atlantique", 112, 632, -5)); add(txt("Mer Méditerranée", 485, 840, 1));

  // lieux : traits, cœurs, étiquettes
  var pos = LIEUX.map(function (l) {
    var p = T(l.lon, l.lat), dx = l.dx == null ? 60 : l.dx, dy = l.dy == null ? -40 : l.dy;
    return { l: l, x: p[0], y: p[1], cx: p[0] + dx, cy: p[1] + dy };
  });
  pos.forEach(function (p) {
    add('<path d="M' + f(p.x) + ',' + f(p.y - 6) + ' L' + f(p.cx) + ',' + f(p.cy) + '" fill="none" stroke="' + PINK + '" stroke-width="2.4" stroke-dasharray="0.1 6" stroke-linecap="round"/>');
  });
  pos.slice().sort(function (a, b) { return a.y - b.y; }).forEach(function (p) {
    var i = pos.indexOf(p);
    add('<g class="lieu" data-i="' + i + '" tabindex="0" role="button" aria-label="' + p.l.nom + '" transform="translate(' + f(p.x) + ',' + f(p.y) + ')"><g class="battement"><path transform="scale(8.2)" d="' + HEART + '" fill="' + PINK + '" stroke="#fff" stroke-width="0.24" stroke-linejoin="round"/></g><circle r="16" cy="-9" fill="transparent"/></g>');
  });
  pos.forEach(function (p, i) {
    var fs = p.l.grand ? 21 : 16;
    add('<g class="etiquette" data-i="' + i + '" transform="translate(' + f(p.cx) + ',' + f(p.cy) + ')"><rect rx="15" ry="15" fill="#fff" stroke="' + PINK + '" stroke-width="2.5"/>' +
        '<text text-anchor="middle" dominant-baseline="central" font-family="Fredoka, sans-serif" font-weight="600" font-size="' + fs + '" fill="' + PLUM + '">' + p.l.nom + '</text></g>');
  });

  var svg = document.getElementById("carte");
  svg.setAttribute("viewBox", "0 205 " + W + " " + (H - 205));
  svg.innerHTML = out.join("");

  // taille des étiquettes ajustée au texte (après chargement des polices)
  function ajuster() {
    svg.querySelectorAll(".etiquette").forEach(function (g) {
      var t = g.querySelector("text"), b = t.getBBox(), h = b.height + 12, w = b.width + 30, rect = g.querySelector("rect");
      rect.setAttribute("x", -w / 2); rect.setAttribute("y", -h / 2); rect.setAttribute("width", w); rect.setAttribute("height", h);
      rect.setAttribute("rx", h / 2); rect.setAttribute("ry", h / 2);
      rect.setAttribute("style", "filter:drop-shadow(2px 3px 0 #F6B9CB)");
    });
  }
  ajuster();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajuster);

  // fiche d'un souvenir
  var fiche = document.getElementById("fiche"), courant = -1;
  function ouvrir(i) {
    var l = LIEUX[i];
    if (courant === i) { fiche.hidden = true; courant = -1; return; }
    courant = i;
    var txtDate = l.date ? '<small>' + l.date + '</small>' : '';
    var txtNote = l.note ? '<p>' + l.note + '</p>' : '<p class="vide">Un souvenir à raconter ici ♥</p>';
    fiche.innerHTML = '<h2>' + l.nom + '</h2>' + txtDate + txtNote;
    fiche.hidden = false;
  }
  svg.addEventListener("click", function (e) {
    var g = e.target.closest(".lieu, .etiquette");
    if (g) ouvrir(+g.getAttribute("data-i"));
  });
  svg.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var g = e.target.closest(".lieu");
    if (g) { e.preventDefault(); ouvrir(+g.getAttribute("data-i")); }
  });
  document.getElementById("compteur").textContent = LIEUX.length + (LIEUX.length > 1 ? " souvenirs" : " souvenir");
})();

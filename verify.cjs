#!/usr/bin/env node
/* verify.cjs – kontrollerar Bokstavsordningens uppgifter oberoende av app.js.
   Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(__dirname, 'public/data.js'), 'utf8'), sandbox);
const D = sandbox.window.BO;

const KOL = new Intl.Collator('sv', { sensitivity: 'base' });
let fel = 0, kontroller = 0;
function ok(villkor, meddelande) {
  kontroller += 1;
  if (!villkor) { fel += 1; console.log('FEL:', meddelande); }
}

const ALFABET = 'abcdefghijklmnopqrstuvwxyzåäö';
ok(D.rundor.length === 15, 'appen ska ha 15 rundor, har ' + D.rundor.length);

const perNiva = { 1: 0, 2: 0, 3: 0 };
D.rundor.forEach(function (r, idx) {
  const id = 'runda ' + (idx + 1) + ' (' + r.ord.join(', ') + ')';
  perNiva[r.niva] += 1;
  ok(r.niva === 1 ? r.ord.length === 3 : true, id + ': nivå 1 har tre ord');
  ok(r.niva === 2 ? r.ord.length === 3 : true, id + ': nivå 2 har tre ord');
  ok(r.niva === 3 ? r.ord.length === 4 : true, id + ': nivå 3 har fyra ord');

  ok(new Set(r.ord).size === r.ord.length, id + ': orden är inte unika');

  r.ord.forEach(function (o) {
    ok(/^[a-zåäö]+$/.test(o), id + ': ordet "' + o + '" innehåller tecken utanför alfabetet');
    ok(o === o.toLowerCase(), id + ': ordet "' + o + '" är inte gemener');
    ok(ALFABET.indexOf(o[0]) >= 0, id + ': första bokstaven i "' + o + '" finns inte i alfabetet');
  });

  for (let a = 0; a < r.ord.length; a += 1) {
    for (let b = a + 1; b < r.ord.length; b += 1) {
      ok(KOL.compare(r.ord[a], r.ord[b]) !== 0, id + ': "' + r.ord[a] + '" och "' + r.ord[b] + '" jämför lika');
    }
  }

  const sorterad = r.ord.slice().sort(KOL.compare);
  const steg = [];
  const kvar = r.ord.slice();
  while (kvar.length) {
    const m = kvar.slice().sort(KOL.compare)[0];
    steg.push(m);
    kvar.splice(kvar.indexOf(m), 1);
  }
  ok(JSON.stringify(steg) === JSON.stringify(sorterad), id + ': stegordningen skiljer sig från sorterad ordning');

  if (r.niva === 1) {
    const forsta = r.ord.map(function (o) { return o[0]; });
    ok(new Set(forsta).size === forsta.length, id + ': nivå 1 ska ha olika första bokstav');
  }
  if (r.niva === 2) {
    const forsta = r.ord.map(function (o) { return o[0]; });
    ok(new Set(forsta).size === 1, id + ': nivå 2 ska ha samma första bokstav');
    const andra = r.ord.map(function (o) { return o.slice(0, 2); });
    ok(new Set(andra).size >= 2, id + ': nivå 2 måste kräva att man tittar längre än första bokstaven');
  }
  if (r.niva === 3) {
    const harSvensk = r.ord.some(function (o) { return /[åäö]/.test(o); });
    ok(harSvensk, id + ': nivå 3 ska innehålla å, ä eller ö');
    const sista = sorterad[sorterad.length - 1];
    ok(/[åäö]/.test(sista[0]), id + ': nivå 3 ska sluta på ett ord med å, ä eller ö');
  }

  sorterad.forEach(function (o) {
    ok(r.forklaring.indexOf(o) >= 0, id + ': förklaringen nämner inte "' + o + '"');
  });
  ok(/[.!]$/.test(r.forklaring), id + ': förklaringen saknar skiljetecken');
});

ok(perNiva[1] === 5 && perNiva[2] === 5 && perNiva[3] === 5, 'fem rundor per nivå, har ' + JSON.stringify(perNiva));

['start', 'n1', 'n2', 'n3', 'ratt', 'fel1', 'fel2', 'n1klar', 'n2klar', 'n3klar', 'alla', 'klart', 'igen']
  .forEach(function (k) { ok(!!D.fraser[k], 'frasen ' + k + ' saknas'); });

const appjs = fs.readFileSync(path.join(__dirname, 'public/app.js'), 'utf8');
ok(appjs.indexOf('speechSynthesis') < 0, 'app.js innehåller speechSynthesis');
ok(appjs.indexOf('__rost(') >= 0, 'app.js anropar inte __rost');

const html = fs.readFileSync(path.join(__dirname, 'public/index.html'), 'utf8');
ok(html.indexOf('kotten.js') >= 0, 'kodsnutten kotten.js saknas i index.html');
ok(html.indexOf('ljud/lines.js') < html.indexOf('ljud/rosten.js'), 'lines.js måste laddas före rosten.js');
ok(html.indexOf('lang="sv"') >= 0, 'html lang="sv" saknas');
ok(html.indexOf('Lgr22') >= 0, 'Lgr22-raden för vuxna saknas');
ok(html.indexOf('SV.1-3.1.7') >= 0, 'Lgr22-punkten SV.1-3.1.7 saknas i texten för vuxna');

const linesPath = path.join(__dirname, 'public/ljud/lines.js');
if (fs.existsSync(linesPath)) {
  const l = { window: {} };
  vm.createContext(l);
  vm.runInContext(fs.readFileSync(linesPath, 'utf8'), l);
  const ROST = l.window.__ROST;
  const alla = Object.keys(D.fraser).map(function (k) { return D.fraser[k]; });
  D.rundor.forEach(function (r) { r.ord.forEach(function (o) { alla.push(o); }); alla.push(r.forklaring); });
  alla.forEach(function (t) {
    const id = ROST[t];
    ok(!!id, 'repliken saknar röstnyckel: ' + t);
    if (id) ok(fs.existsSync(path.join(__dirname, 'public/ljud', id + '.mp3')), 'mp3 saknas för: ' + t);
  });
} else {
  ok(false, 'public/ljud/lines.js saknas – kör gen_ljud.py');
}

console.log(kontroller + ' kontroller, ' + fel + ' fel');
process.exit(fel ? 1 : 0);

// Persistência local (localStorage). Tudo fica só no aparelho.
import { DEFAULT_EXAMS } from './rules.js';
import { clone } from './utils.js';

const KEY = 'endurance:v1';

export function fresh() {
  return {
    v: 1,
    rev: 0,
    setup: null, // { startDate, setupDate }
    rules: {}, // { 'AAAA-MM': regras que valem a partir desse mês }
    days: {}, // { 'AAAA-MM-DD': { off: {id: bool}, c: {id: n}, joker, note } }
    closings: {}, // { 'AAAA-MM': { balance, spent, note, closedAt } }
    goal: null, // { name, amount }
    exams: clone(DEFAULT_EXAMS),
    seenMedals: {},
    celebrated: {},
    lastBackup: null,
    hideInstall: false,
    weighings: {},
    scale: {},
    mig: { runFri: true, saladManual: true, trainManual: true, meditation: true, readPages: true, body: true, walk: true, stretch: true, dinner: true, garminAuto: true, noSync: true, floss: true, drink: true, coffee: true },
  };
}

export function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = migrate(JSON.parse(raw));
      if (s._migrated) {
        delete s._migrated;
        localStorage.setItem(KEY, JSON.stringify(s));
      }
      return s;
    }
  } catch (e) {
    console.warn('Falha ao carregar dados', e);
  }
  return fresh();
}

let onSave = null;
export const setOnSave = (fn) => (onSave = fn);

export function save(S) {
  S.rev = (S.rev || 0) + 1;
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
    if (onSave) onSave();
    return true;
  } catch (e) {
    console.warn('Falha ao salvar', e);
    return false;
  }
}

export function replace(data) {
  const S = migrate(data);
  localStorage.setItem(KEY, JSON.stringify(S));
  return S;
}

export function wipe() {
  localStorage.removeItem(KEY);
}

function makeManual(s, ids) {
  for (const r of Object.values(s.rules || {})) for (const h of r.recurring || []) if (ids.includes(h.id)) h.manual = true;
  if (!s.setup) return;
  const pad = (n) => String(n).padStart(2, '0');
  const key = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const t = key(new Date());
  for (const d = new Date(s.setup.startDate + 'T00:00:00'); key(d) < t; d.setDate(d.getDate() + 1)) {
    const e = (s.days[key(d)] = s.days[key(d)] || {});
    e.off = e.off || {};
    for (const id of ids) if (e.off[id] === undefined) e.off[id] = false; // feito, como era antes
  }
}

function migrate(s) {
  const f = fresh();
  for (const k of Object.keys(f)) if (!(k in s)) s[k] = f[k];
  s.mig = s.mig || {};
  // v1.1: corrida passa de domingo para sexta (seg, qua, sex, sáb)
  if (!s.mig.runFri) {
    for (const r of Object.values(s.rules || {})) {
      const run = (r.recurring || []).find((h) => h.id === 'run');
      if (run && [...run.days].sort().join() === '0,1,3,6') run.days = [1, 3, 5, 6];
    }
    const rem = (s.reminders || []).find((x) => x.id === 'run');
    if (rem && rem.days === 'SA,SU,MO,WE') rem.days = 'FR,SA,MO,WE';
    s.mig.runFri = true;
    s._migrated = true;
  }
  // v1.2: salada manual. v1.3: corrida e academia manuais também.
  // Os dias que já passaram ficam como estavam; a partir de hoje é manual.
  if (!s.mig.saladManual) {
    makeManual(s, ['salad']);
    s.mig.saladManual = true;
    s._migrated = true;
  }
  if (!s.mig.trainManual) {
    makeManual(s, ['run', 'gym']);
    s.mig.trainManual = true;
    s._migrated = true;
  }
  // v1.5: meditação diária opcional (10, 15 ou 20 min), já valendo neste mês.
  if (!s.mig.meditation) {
    for (const r of Object.values(s.rules || {})) {
      if (r.extras && !r.extras.some((h) => h.id === 'meditation'))
        r.extras.push({ id: 'meditation', name: 'Meditação', emoji: '🧘', type: 'tiers', tiers: [{ label: '10 min', value: 3 }, { label: '15 min', value: 5 }, { label: '20 min', value: 7 }] });
    }
    s.mig.meditation = true;
    s._migrated = true;
  }
  // v1.6: leitura passa a ser "10 páginas" em vez de "30 min".
  if (!s.mig.readPages) {
    for (const r of Object.values(s.rules || {})) {
      const rd = (r.extras || []).find((h) => h.id === 'reading');
      if (rd && rd.name === 'Ler 30 min') rd.name = 'Ler 10 páginas';
    }
    s.mig.readPages = true;
    s._migrated = true;
  }
  // v1.8: balança (bônus de progresso: gordura % e visceral caindo no mês).
  if (!s.mig.body) {
    for (const r of Object.values(s.rules || {})) if (r.bonuses && !r.bonuses.body) r.bonuses.body = { fatPct: 15, visceral: 10 };
    s.mig.body = true;
    s._migrated = true;
  }
  // v1.9: caminhada com a esposa (extra diário, valendo já neste mês).
  if (!s.mig.walk) {
    for (const r of Object.values(s.rules || {})) {
      if (r.extras && !r.extras.some((h) => h.id === 'walk')) {
        const i = r.extras.findIndex((h) => h.id === 'meditation');
        r.extras.splice(i >= 0 ? i : r.extras.length, 0, { id: 'walk', name: 'Caminhada com a esposa', emoji: '👫', value: 3, max: 1 });
      }
    }
    s.mig.walk = true;
    s._migrated = true;
  }
  // v2.1: alongamento de 5 min (extra diário, valendo já neste mês).
  if (!s.mig.stretch) {
    for (const r of Object.values(s.rules || {})) {
      if (r.extras && !r.extras.some((h) => h.id === 'stretch')) {
        const i = r.extras.findIndex((h) => h.id === 'meditation');
        r.extras.splice(i >= 0 ? i : r.extras.length, 0, { id: 'stretch', name: 'Alongamento 5 min', emoji: '🤸', value: 2, max: 1 });
      }
    }
    s.mig.stretch = true;
    s._migrated = true;
  }
  // v2.2: "Salada no jantar" vira "Jantar dentro da dieta" (mesmo hábito, histórico mantido).
  if (!s.mig.dinner) {
    for (const r of Object.values(s.rules || {})) {
      const h = (r.recurring || []).find((x) => x.id === 'salad');
      if (h && h.name === 'Salada no jantar') {
        h.name = 'Jantar dentro da dieta';
        h.emoji = '🍽️';
      }
    }
    const rem = (s.reminders || []).find((x) => x.id === 'salad');
    if (rem && /Salada no jantar/.test(rem.title)) rem.title = '🍽️ Jantar dentro da dieta = dinheiro no bolso';
    s.mig.dinner = true;
    s._migrated = true;
  }
  // v2.3: o Garmin marca corrida e meditação sozinho, a partir do mês atual.
  if (!s.mig.garminAuto) {
    const d = new Date();
    s.garmin = s.garmin || {};
    s.garmin.autoFrom = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-01`;
    s.mig.garminAuto = true;
    s._migrated = true;
  }
  // v2.4: Garmin e Strava saem do app (marcação só manual). Antes de apagar, congela
  // o que o Garmin já tinha marcado sozinho, para não perder esses valores.
  if (!s.mig.noSync) {
    const g = s.garmin || {};
    if (s.setup && g.acts && g.autoMark !== false) {
      const rulesAt = (ym) => {
        const keys = Object.keys(s.rules || {}).sort();
        let r = s.rules[keys[0]];
        for (const k of keys) if (k <= ym) r = s.rules[k];
        return r;
      };
      const RUN = ['Run', 'TrailRun', 'VirtualRun'];
      for (const [d, acts] of Object.entries(g.acts)) {
        if (d < (g.autoFrom || '9999') || d < s.setup.startDate || (s.closings || {})[d.slice(0, 7)]) continue;
        const r = rulesAt(d.slice(0, 7));
        if (!r) continue;
        const e = (s.days[d] = s.days[d] || {});
        const wd = new Date(d + 'T00:00:00').getDay();
        if (acts.some((a) => RUN.includes(a.type))) {
          const run = (r.recurring || []).find((h) => h.id === 'run');
          if (run && run.days.includes(wd)) {
            e.off = e.off || {};
            if (e.off.run === undefined) e.off.run = false;
          } else if (run) {
            e.x = e.x || {};
            if (e.x.run === undefined) e.x.run = 1;
          }
        }
        const med = (r.extras || []).find((h) => h.id === 'meditation');
        const min = acts.filter((a) => a.type === 'Breathwork').reduce((t, a) => t + (a.min || 0), 0);
        if (med && med.tiers && min) {
          e.c = e.c || {};
          if (e.c.meditation === undefined) {
            let n = 0;
            med.tiers.forEach((t, i) => {
              if (min >= (parseInt(t.label, 10) || 0) - 0.5) n = i + 1;
            });
            if (n) e.c.meditation = n;
          }
        }
      }
    }
    delete s.garmin;
    delete s.strava; // inclui chaves do Strava guardadas no aparelho/nuvem
    s.mig.noSync = true;
    s._migrated = true;
  }
  // v2.5: novo hábito diário "Fio dental", com R$ 2 por corrida passados para ele
  // (peso da corrida 6 → 3,9; fio dental 1,3). Vale para o mês atual inteiro sem mexer
  // nos meses anteriores, e libera por 2 dias a edição dos dias deste mês.
  if (!s.mig.floss) {
    if (s.setup && s.rules && Object.keys(s.rules).length) {
      const d = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      const ym = `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
      const keys = Object.keys(s.rules).sort();
      let base = s.rules[keys[0]];
      for (const k of keys) if (k <= ym) base = s.rules[k];
      if (!s.rules[ym]) s.rules[ym] = JSON.parse(JSON.stringify(base));
      for (const k of Object.keys(s.rules)) {
        if (k < ym) continue;
        const r = s.rules[k];
        const run = (r.recurring || []).find((h) => h.id === 'run');
        if (run && run.weight === 6) run.weight = 3.9;
        if (!r.recurring.some((h) => h.id === 'floss')) {
          const i = r.recurring.findIndex((h) => h.id === 'salad');
          r.recurring.splice(i >= 0 ? i + 1 : r.recurring.length, 0, { id: 'floss', name: 'Fio dental', emoji: '🦷', days: [0, 1, 2, 3, 4, 5, 6], weight: 1.3, manual: true });
        }
      }
      const until = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 2);
      s.editGrace = { from: `${ym}-01`, until: `${until.getFullYear()}-${pad(until.getMonth() + 1)}-${pad(until.getDate())}` };
    }
    s.mig.floss = true;
    s._migrated = true;
  }
  // v2.6: cerveja e vinho viram "Bebida alcoólica" com cota semanal, a partir do mês atual.
  // Meses anteriores mantêm as regras antigas; os dias deste mês são convertidos em doses.
  if (!s.mig.drink) {
    if (s.setup && s.rules && Object.keys(s.rules).length) {
      const d = new Date();
      const ym = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const keys = Object.keys(s.rules).sort();
      let base = s.rules[keys[0]];
      for (const k of keys) if (k <= ym) base = s.rules[k];
      if (!s.rules[ym]) s.rules[ym] = JSON.parse(JSON.stringify(base));
      for (const k of Object.keys(s.rules)) {
        if (k < ym) continue;
        const p = s.rules[k].penalties || [];
        if (p.some((h) => h.id === 'drink')) continue;
        const i = p.findIndex((h) => h.id === 'beer' || h.id === 'wine');
        s.rules[k].penalties = p.filter((h) => h.id !== 'beer' && h.id !== 'wine');
        s.rules[k].penalties.splice(i >= 0 ? i : s.rules[k].penalties.length, 0, { id: 'drink', name: 'Bebida alcoólica', emoji: '🍷', type: 'tiers', quota: 2, dryBonus: 5, tiers: [{ label: '1–2 doses', value: 8 }, { label: '3–4 doses', value: 15 }, { label: '5 ou mais', value: 25 }] });
      }
      for (const [day, e] of Object.entries(s.days || {})) {
        if (day.slice(0, 7) < ym || !e.c) continue;
        const doses = (e.c.beer || 0) + (e.c.wine || 0);
        delete e.c.beer;
        delete e.c.wine;
        if (doses) e.c.drink = doses <= 2 ? 1 : doses <= 4 ? 2 : 3;
      }
    }
    s.mig.drink = true;
    s._migrated = true;
  }
  // v2.7: alongamento até 2x por dia e novo extra "Café" (só 1: +R$ 2; só 2: +R$ 1), a partir do mês atual.
  if (!s.mig.coffee) {
    const d = new Date();
    const ym = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    for (const [k, r] of Object.entries(s.rules || {})) {
      const st = (r.extras || []).find((h) => h.id === 'stretch');
      if (st && (st.max || 1) < 2) st.max = 2;
      if (k >= ym && r.extras && !r.extras.some((h) => h.id === 'coffee')) {
        const i = r.extras.findIndex((h) => h.id === 'stretch');
        r.extras.splice(i >= 0 ? i + 1 : r.extras.length, 0, { id: 'coffee', name: 'Café', emoji: '☕', type: 'tiers', noneLabel: '3 ou mais', hint: 'quantos cafés hoje?', tiers: [{ label: 'Só 1', value: 2 }, { label: 'Só 2', value: 1 }] });
      }
    }
    if (s.rules && Object.keys(s.rules).length && !s.rules[ym]) {
      const keys = Object.keys(s.rules).sort();
      let base = s.rules[keys[0]];
      for (const k of keys) if (k <= ym) base = s.rules[k];
      s.rules[ym] = JSON.parse(JSON.stringify(base));
      if (!s.rules[ym].extras.some((h) => h.id === 'coffee')) s.rules[ym].extras.push({ id: 'coffee', name: 'Café', emoji: '☕', type: 'tiers', noneLabel: '3 ou mais', hint: 'quantos cafés hoje?', tiers: [{ label: 'Só 1', value: 2 }, { label: 'Só 2', value: 1 }] });
    }
    s.mig.coffee = true;
    s._migrated = true;
  }
  return s;
}

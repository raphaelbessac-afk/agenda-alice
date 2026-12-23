// Medalhas de conquista, no estilo de medalhas de prova.
import { timeline, monthSummary, monthsTracked, examStatus } from './engine.js';
import { todayISO, addDays, weekday } from './utils.js';
import { weighings } from './body.js';

export const MEDALS = [
  { id: 'first', emoji: '👟', name: 'Primeiro passo', desc: 'Um dia completo: tudo feito e nenhum deslize.', color: '#3DD6F5' },
  { id: 'week', emoji: '🏁', name: 'Semana perfeita', desc: 'Todas as corridas e treinos da semana.', color: '#FF6B2C' },
  { id: 'clean7', emoji: '✨', name: 'Semana limpa', desc: '7 dias seguidos sem nenhum deslize.', color: '#8B6CFF' },
  { id: 'salad30', emoji: '🍽️', name: 'Mestre da dieta', desc: '30 jantares seguidos dentro da dieta.', color: '#B8F23A' },
  { id: 'cookie30', emoji: '🍪', name: 'Adeus, biscoito', desc: '30 dias seguidos sem biscoito recheado.', color: '#FFD23F' },
  { id: 'sleep30', emoji: '😴', name: 'Sono de atleta', desc: '30 noites seguidas dormindo antes da meia-noite.', color: '#6C8BFF' },
  { id: 'zen', emoji: '🧘', name: 'Mente zen', desc: 'Meditar em 15 dias do mesmo mês.', color: '#3DD6F5' },
  { id: 'reader', emoji: '📚', name: 'Rato de biblioteca', desc: '10 leituras de 10 páginas no mesmo mês.', color: '#FF9F43' },
  { id: 'goal', emoji: '🥇', name: 'Linha de chegada', desc: 'Bater o pote do mês (R$ 300).', color: '#FFD23F' },
  { id: 'ultra', emoji: '🚀', name: 'Ultramaratona', desc: 'Passar R$ 50 além do pote no mês.', color: '#FF3D8B' },
  { id: 'perfectMonth', emoji: '👑', name: 'Mês perfeito', desc: 'Todos os hábitos recorrentes de um mês inteiro.', color: '#FFD23F' },
  { id: 'nobeer', emoji: '🚱', name: 'Mês seco', desc: 'Um mês inteiro sem bebida alcoólica.', color: '#3DD6F5' },
  { id: 'measure', emoji: '🥂', name: 'Na medida', desc: 'Um mês inteiro sem nenhum dia de 3 doses ou mais.', color: '#FF9F43' },
  { id: 'dryweek', emoji: '💧', name: 'Semana seca', desc: 'Uma semana inteira sem bebida alcoólica.', color: '#3DD6F5' },
  { id: 'checkup', emoji: '🩺', name: 'Check-up em dia', desc: 'Todos os exames da lista em dia.', color: '#B8F23A' },
  { id: 'fat1', emoji: '🔥', name: '−1 kg de gordura', desc: 'Cada kg de massa gorda a menos desde a 1ª pesagem.', color: '#FF6B2C' },
  { id: 'muscle1', emoji: '💪', name: '+1 kg de músculo', desc: 'Cada kg de massa muscular a mais desde a 1ª pesagem.', color: '#B8F23A' },
  { id: 'visc7', emoji: '🫀', name: 'Visceral abaixo de 8', desc: 'Uma pesagem com gordura visceral menor que 8.', color: '#FF3D8B' },
  { id: 'weigh4', emoji: '⚖️', name: '4 semanas pesando', desc: 'Pesar em 4 semanas seguidas.', color: '#3DD6F5' },
  { id: 'walk8', emoji: '👫', name: 'Casal em movimento', desc: '8 caminhadas com a esposa no mesmo mês.', color: '#FF9F43' },

  { id: 'combo4', emoji: '🎯', name: 'Combo', desc: '4 extras diferentes no mesmo dia.', color: '#FF9F43' },
  { id: 'pentathlon', emoji: '🏅', name: 'Pentatlo', desc: 'Dia completo, sem deslize, com 3 ou mais extras.', color: '#FFD23F' },
  { id: 'comeback', emoji: '🔄', name: 'Volta por cima', desc: '3 dias completos seguidos logo depois de um dia com deslize.', color: '#3DD6F5' },
  { id: 'weekend', emoji: '⚔️', name: 'Fim de semana guerreiro', desc: 'Sábado com corrida e o fim de semana inteiro sem deslize.', color: '#FF6B2C' },
  { id: 'stretch10', emoji: '🤸', name: 'Elástico', desc: '10 alongamentos no mesmo mês.', color: '#B8F23A' },
  { id: 'bookworm', emoji: '📖', name: 'Devorador de livros', desc: '20 leituras de 10 páginas no mesmo mês.', color: '#FF9F43' },
  { id: 'deepzen', emoji: '🕉️', name: 'Meditação profunda', desc: '10 meditações de 20 min no mesmo mês.', color: '#8B6CFF' },
  { id: 'nojoker', emoji: '💪', name: 'Sem coringa', desc: 'Um mês inteiro sem usar coringa.', color: '#FF3D8B' },
  { id: 'closer', emoji: '🧾', name: 'Contas em dia', desc: 'Fechar 3 meses no app.', color: '#3DD6F5' },

  // Constância: premiam manter o que já deu medalha
  { sec: 'const', id: 'floss7', emoji: '🦷', name: 'Sorriso de atleta', desc: 'Fio dental 7 dias seguidos.', color: '#3DD6F5', streak: 'floss', n: 7 },
  { sec: 'const', id: 'floss30', emoji: '😁', name: 'Dentista orgulhoso', desc: 'Fio dental 30 dias seguidos.', color: '#B8F23A', streak: 'floss', n: 30 },
  { sec: 'const', id: 'coffee7', emoji: '☕', name: 'Mente tranquila', desc: 'Até 2 cafés por dia, 7 dias seguidos.', color: '#FF9F43', streak: 'coffee', n: 7 },
  { sec: 'const', id: 'coffee30', emoji: '🫖', name: 'Cafeína sob controle', desc: 'Até 2 cafés por dia, 30 dias seguidos.', color: '#8B6CFF', streak: 'coffee', n: 30 },
  { sec: 'const', id: 'stretch7', emoji: '🧘‍♂️', name: 'Flexível', desc: 'Alongar 7 dias seguidos.', color: '#B8F23A', streak: 'stretch', n: 7 },
  { sec: 'const', id: 'nopizza30', emoji: '🍕', name: 'Pizza? Não, obrigado', desc: '30 dias seguidos sem pizza.', color: '#FF6B2C', streak: 'nopizza', n: 30 },
  { sec: 'const', id: 'nofried30', emoji: '🥦', name: 'Adeus, fritura', desc: '30 dias seguidos sem fritura.', color: '#B8F23A', streak: 'nofried', n: 30 },
  { sec: 'const', id: 'noalc30', emoji: '🥤', name: 'Mês abstêmio', desc: '30 dias seguidos sem cerveja nem vinho.', color: '#3DD6F5', streak: 'noalc', n: 30 },
  { sec: 'const', id: 'full7', emoji: '🌟', name: 'Semana impecável', desc: '7 dias completos seguidos: tudo feito, nenhum deslize.', color: '#3DD6F5', streak: 'full', n: 7 },
  { sec: 'const', id: 'full14', emoji: '💎', name: 'Quinzena impecável', desc: '14 dias completos seguidos.', color: '#8B6CFF', streak: 'full', n: 14 },
  { sec: 'const', id: 'week2', emoji: '🏃', name: 'Ritmo de prova', desc: '2 semanas perfeitas de treino seguidas.', color: '#FF6B2C', streak: 'pw', n: 2 },
  { sec: 'const', id: 'week4', emoji: '🏅', name: 'Mês de atleta', desc: '4 semanas perfeitas de treino seguidas.', color: '#FFD23F', streak: 'pw', n: 4 },
  { sec: 'const', id: 'week8', emoji: '🏆', name: 'Maratonista', desc: '8 semanas perfeitas de treino seguidas.', color: '#FF3D8B', streak: 'pw', n: 8 },
  { sec: 'const', id: 'clean14', emoji: '🧼', name: 'Quinzena limpa', desc: '14 dias seguidos sem nenhum deslize.', color: '#8B6CFF', streak: 'clean', n: 14 },
  { sec: 'const', id: 'clean30', emoji: '🕊️', name: 'Mês limpo', desc: '30 dias seguidos sem nenhum deslize.', color: '#3DD6F5', streak: 'clean', n: 30 },
  { sec: 'const', id: 'salad60', emoji: '🥬', name: 'Prato limpo', desc: '60 jantares seguidos dentro da dieta.', color: '#B8F23A', streak: 'salad', n: 60 },
  { sec: 'const', id: 'salad100', emoji: '🌳', name: 'Lenda da dieta', desc: '100 jantares seguidos dentro da dieta.', color: '#B8F23A', streak: 'salad', n: 100 },
  { sec: 'const', id: 'zen7', emoji: '🌬️', name: 'Respira', desc: 'Meditar 7 dias seguidos.', color: '#3DD6F5', streak: 'zen', n: 7 },
  { sec: 'const', id: 'zen30', emoji: '🪷', name: 'Monge', desc: 'Meditar 30 dias seguidos.', color: '#8B6CFF', streak: 'zen', n: 30 },
  { sec: 'const', id: 'read7', emoji: '📖', name: 'Leitor diário', desc: 'Ler 10 páginas 7 dias seguidos.', color: '#FF9F43', streak: 'read', n: 7 },
  { sec: 'const', id: 'walk4w', emoji: '🚶', name: 'Parceiros de caminhada', desc: 'Caminhar com a esposa em 4 semanas seguidas.', color: '#FF9F43', streak: 'walkw', n: 4 },
  { sec: 'const', id: 'weigh8', emoji: '📉', name: '8 semanas pesando', desc: 'Pesar em 8 semanas seguidas.', color: '#3DD6F5', streak: 'weigh', n: 8 },
  { sec: 'const', id: 'weigh12', emoji: '📊', name: 'Trimestre na balança', desc: 'Pesar em 12 semanas seguidas.', color: '#8B6CFF', streak: 'weigh', n: 12 },
  { sec: 'const', id: 'goal2', emoji: '🥈', name: 'Bicampeão', desc: 'Bater o pote do mês 2 meses seguidos.', color: '#FFD23F', streak: 'goal', n: 2 },
  { sec: 'const', id: 'goal3', emoji: '🏆', name: 'Tricampeão', desc: 'Bater o pote do mês 3 meses seguidos.', color: '#FFD23F', streak: 'goal', n: 3 },
];

export function computeMedals(S) {
  const res = {};
  const prog = {};
  if (!S.setup) return { res, prog };
  const add = (id) => (res[id] = (res[id] || 0) + 1);
  const T = timeline(S);
  let first = false;
  const st = { cookie: 0, sleep: 0, clean: 0, salad: 0, full: 0, zen: 0, read: 0, pw: 0, walkw: 0, weigh: 0, goal: 0, floss: 0, stretch: 0, nopizza: 0, nofried: 0, noalc: 0, coffee: 0 };
  let red = false;
  let comeback = 0;
  const best = {};
  const hit = (k) => {
    best[k] = Math.max(best[k] || 0, st[k]);
    for (const m of MEDALS) if (m.streak === k && st[k] === m.n) add(m.id);
  };
  const today = todayISO();
  const start = S.setup.startDate;
  const walkWeeks = new Set();
  for (const d of T.order) {
    const b = T.days[d];
    const pendingToday = d === today && b.recurring.some((x) => x.pending);
    if (!pendingToday) {
      st.full = b.status === 'perfect' && b.recurring.length ? st.full + 1 : 0;
      hit('full');
    }
    const ex = (id) => b.extras.find((x) => x.h.id === id);
    // Dia: combos e volta por cima
    const extrasDone = b.extras.filter((x) => x.n).length;
    if (extrasDone >= 4) add('combo4');
    const perfect = b.status === 'perfect' && b.recurring.length;
    if (perfect && extrasDone >= 3) add('pentathlon');
    if (b.lost > 0) {
      red = true;
      comeback = 0;
    } else if (perfect && red) {
      comeback++;
      if (comeback === 3) {
        add('comeback');
        red = false;
        comeback = 0;
      }
    } else if (!pendingToday && red) comeback = 0;
    if (weekday(d) === 0) {
      const sat = T.days[addDays(d, -1)];
      const satRun = sat && sat.recurring.find((x) => x.h.id === 'run');
      if (sat && sat.lost === 0 && b.lost === 0 && satRun && satRun.done) add('weekend');
    }
    // Sequências sem deslize específico (o dia de hoje conta enquanto não houver deslize)
    const penN = (id) => (b.penalties.find((x) => x.h.id === id) || { n: 0 }).n;
    for (const [k, ids] of [['nopizza', ['pizza']], ['nofried', ['fried']], ['noalc', ['beer', 'wine', 'drink']]]) {
      st[k] = ids.some((id) => penN(id)) ? 0 : st[k] + 1;
      hit(k);
    }
    const fl = b.recurring.find((x) => x.h.id === 'floss');
    if (fl && !fl.pending) {
      st.floss = fl.done ? st.floss + 1 : 0;
      hit('floss');
    }
    for (const [k, id] of [['zen', 'meditation'], ['read', 'reading'], ['stretch', 'stretch'], ['coffee', 'coffee']]) {
      const x = ex(id);
      if (x && x.n) {
        st[k]++;
        hit(k);
      } else if (d !== today) st[k] = 0;
    }
    if (ex('walk') && ex('walk').n) walkWeeks.add(addDays(d, -((weekday(d) + 6) % 7)));
    if (weekday(d) === 0 && addDays(d, -6) >= start) {
      if (b.bonuses.some((x) => x.id === 'week')) {
        st.pw++;
        hit('pw');
      } else if (d !== today) st.pw = 0;
    }
    if (b.status === 'perfect' && b.recurring.length) first = true;
    const pen = (id) => b.penalties.find((x) => x.h.id === id);
    const ck = pen('cookie');
    if (ck) {
      st.cookie = ck.n ? 0 : st.cookie + 1;
      if (st.cookie && st.cookie % 30 === 0) add('cookie30');
    }
    const sl = pen('sleep');
    if (sl) {
      st.sleep = sl.n ? 0 : st.sleep + 1;
      if (st.sleep && st.sleep % 30 === 0) add('sleep30');
    }
    st.clean = b.lost > 0 ? 0 : st.clean + 1;
    if (st.clean && st.clean % 7 === 0) add('clean7');
    hit('clean');
    const sa = b.recurring.find((x) => x.h.id === 'salad');
    if (sa && !sa.pending) {
      st.salad = sa.done ? st.salad + 1 : 0;
      if (st.salad && st.salad % 30 === 0) add('salad30');
      hit('salad');
    }
    if (b.bonuses.some((x) => x.id === 'week')) add('week');
    if (b.bonuses.some((x) => x.id === 'dry')) add('dryweek');
  }
  if (first) res.first = 1;

  [...walkWeeks].sort().forEach((wk, i, arr) => {
    st.walkw = i && addDays(arr[i - 1], 7) === wk ? st.walkw + 1 : 1;
    hit('walkw');
  });
  if (walkWeeks.size && ![...walkWeeks].some((wk) => wk >= addDays(today, -13))) st.walkw = 0;

  let bestReading = 0;
  for (const ym of monthsTracked(S)) {
    const ms = monthSummary(S, ym);
    if (ms.balance >= ms.pool - 0.005) {
      add('goal');
      st.goal++;
      hit('goal');
    } else if (ms.complete) st.goal = 0;
    if (ms.stats.walk && ms.stats.walk.n >= 8) add('walk8');
    if (ms.stats.stretch && ms.stats.stretch.n >= 10) add('stretch10');
    if (ms.stats.reading && ms.stats.reading.n >= 20) add('bookworm');
    if (ms.days.filter((b) => (b.extras.find((x) => x.h.id === 'meditation') || {}).n === 3).length >= 10) add('deepzen');
    if (ms.complete && ms.fullTracked && ms.jokers === 0) add('nojoker');
    if (ms.balance >= ms.pool + 50 - 0.005) add('ultra');
    const reading = ms.stats.reading ? ms.stats.reading.n : 0;
    bestReading = Math.max(bestReading, reading);
    if (reading >= 10) add('reader');
    if (ms.stats.meditation && ms.stats.meditation.days >= 15) add('zen');
    if (ms.complete && ms.fullTracked) {
      if (ms.recPossible > 0 && ms.recDone >= ms.recPossible - 0.005) add('perfectMonth');
      const alc = ms.stats.drink || ms.stats.beer;
      if (alc && alc.n === 0 && !(ms.stats.wine && ms.stats.wine.n)) add('nobeer');
      if (ms.stats.drink && !ms.days.some((b) => (b.penalties.find((x) => x.h.id === 'drink') || {}).n >= 2)) add('measure');
    }
  }
  // Balança
  const ws = weighings(S);
  if (ws.length) {
    const f0 = ws[0];
    const lastWith = (k) => [...ws].reverse().find((w) => w[k] != null) || {};
    const fatDrop = (f0.massa_gorda ?? 0) - Math.min(...ws.map((w) => w.massa_gorda ?? Infinity));
    const musGain = Math.max(...ws.map((w) => w.massa_muscular ?? -Infinity)) - (f0.massa_muscular ?? 0);
    if (f0.massa_gorda != null && fatDrop >= 1) res.fat1 = Math.floor(fatDrop + 1e-9);
    if (f0.massa_muscular != null && musGain >= 1) res.muscle1 = Math.floor(musGain + 1e-9);
    if (ws.some((w) => w.gordura_visceral != null && w.gordura_visceral < 8)) res.visc7 = 1;
    const mon = (d) => addDays(d, -((weekday(d) + 6) % 7));
    const weeks = [...new Set(ws.map((w) => mon(w.data)))].sort();
    let run = 0, best = 0;
    weeks.forEach((wk, i) => {
      run = i && addDays(weeks[i - 1], 7) === wk ? run + 1 : 1;
      best = Math.max(best, run);
      if (run && run % 4 === 0) add('weigh4');
      st.weigh = run;
      hit('weigh');
    });
    if (weeks.length && weeks[weeks.length - 1] < addDays(mon(today), -7)) st.weigh = 0;
    prog.fat1 = f0.massa_gorda != null && lastWith('massa_gorda').massa_gorda != null ? `Até agora: ${(f0.massa_gorda - lastWith('massa_gorda').massa_gorda).toFixed(1).replace('.', ',')} kg` : '';
    prog.muscle1 = f0.massa_muscular != null && lastWith('massa_muscular').massa_muscular != null ? `Até agora: ${(lastWith('massa_muscular').massa_muscular - f0.massa_muscular).toFixed(1).replace('.', ',')} kg` : '';
    prog.visc7 = lastWith('gordura_visceral').gordura_visceral != null ? `Última: ${lastWith('gordura_visceral').gordura_visceral}` : '';
    prog.weigh4 = `Sequência: ${run % 4}/4 semanas`;
  } else {
    prog.fat1 = prog.muscle1 = prog.visc7 = prog.weigh4 = 'Registre pesagens na aba Corpo';
  }

  const exams = S.exams || [];
  const okExams = exams.filter((e) => ['ok', 'soon'].includes(examStatus(e, today).state)).length;
  if (exams.length && okExams === exams.length) res.checkup = 1;

  const cur = monthSummary(S, today.slice(0, 7));
  prog.first = first ? '' : 'Complete um dia inteiro';
  prog.clean7 = `Sequência atual: ${st.clean % 7}/7`;
  prog.salad30 = `Sequência atual: ${st.salad % 30}/30`;
  prog.cookie30 = `Sequência atual: ${st.cookie % 30}/30`;
  prog.sleep30 = `Sequência atual: ${st.sleep % 30}/30`;
  prog.zen = `Este mês: ${cur.stats.meditation ? cur.stats.meditation.days : 0}/15 dias`;
  prog.reader = `Este mês: ${cur.stats.reading ? cur.stats.reading.n : 0}/10`;
  prog.goal = `Este mês: ${Math.max(0, Math.round((cur.balance / cur.pool) * 100))}%`;
  prog.ultra = prog.goal;
  prog.checkup = `${okExams}/${exams.length} exames em dia`;
  prog.week = 'Feche uma semana sem falhar';
  prog.perfectMonth = 'Termine um mês sem desmarcar nada';
  prog.nobeer = 'Termine um mês sem beber';
  prog.measure = 'Termine um mês sem dia de 3+ doses';
  prog.dryweek = 'Passe uma semana (seg a dom) sem beber';
  const curDeep = cur.days.filter((b) => (b.extras.find((x) => x.h.id === 'meditation') || {}).n === 3).length;
  const closed = Object.keys(S.closings || {}).length;
  if (closed >= 3) res.closer = Math.floor(closed / 3);
  prog.combo4 = 'Faça 4 extras num dia';
  prog.pentathlon = 'Rotina completa + 3 extras, sem deslize';
  prog.comeback = 'Depois de um deslize, 3 dias completos';
  prog.weekend = 'Corra no sábado e não deslize no fim de semana';
  prog.stretch10 = `Este mês: ${cur.stats.stretch ? cur.stats.stretch.n : 0}/10`;
  prog.bookworm = `Este mês: ${cur.stats.reading ? cur.stats.reading.n : 0}/20`;
  prog.deepzen = `Este mês: ${curDeep}/10`;
  prog.nojoker = `Este mês: ${cur.jokers ? `${cur.jokers} coringa(s) usado(s)` : 'nenhum coringa até agora'}`;
  prog.closer = `${closed % 3}/3 meses fechados`;
  prog.walk8 = `Este mês: ${cur.stats.walk ? cur.stats.walk.n : 0}/8`;
  for (const m of MEDALS) if (m.streak) prog[m.id] = `${st[m.streak] >= m.n ? `🔥 ${st[m.streak]} seguidos agora` : `Atual: ${st[m.streak]}/${m.n}`}${best[m.streak] ? ` · recorde ${best[m.streak]}` : ''}`;
  return { res, prog, best: { bestReading } };
}

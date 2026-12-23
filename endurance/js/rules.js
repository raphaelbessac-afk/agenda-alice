// Regras padrão do Endurance. Dias da semana: 0 = domingo ... 6 = sábado.
// Hábitos recorrentes dividem o "pote" do mês (R$300) proporcionalmente ao peso,
// de modo que um mês perfeito some exatamente o valor do pote.

export const DEFAULT_RULES = {
  pool: 300,
  recurring: [
    { id: 'run', name: 'Correr', emoji: '🏃', days: [1, 3, 5, 6], weight: 3.9, manual: true },
    { id: 'gym', name: 'Malhar', emoji: '🏋️', days: [2, 4], weight: 9, manual: true },
    { id: 'salad', name: 'Jantar dentro da dieta', emoji: '🍽️', days: [0, 1, 2, 3, 4, 5, 6], weight: 4, manual: true },
    { id: 'floss', name: 'Fio dental', emoji: '🦷', days: [0, 1, 2, 3, 4, 5, 6], weight: 1.3, manual: true },
  ],
  extras: [
    { id: 'medical', name: 'Consulta ou exame', emoji: '🩺', value: 40, max: 3 },
    { id: 'reading', name: 'Ler 10 páginas', emoji: '📖', value: 8, max: 2 },
    { id: 'walk', name: 'Caminhada com a esposa', emoji: '👫', value: 3, max: 1 },
    { id: 'stretch', name: 'Alongamento 5 min', emoji: '🤸', value: 2, max: 2 },
    { id: 'coffee', name: 'Café', emoji: '☕', type: 'tiers', noneLabel: '3 ou mais', hint: 'quantos cafés hoje?', tiers: [{ label: 'Só 1', value: 2 }, { label: 'Só 2', value: 1 }] },
    { id: 'meditation', name: 'Meditação', emoji: '🧘', type: 'tiers', tiers: [{ label: '10 min', value: 3 }, { label: '15 min', value: 5 }, { label: '20 min', value: 7 }] },
  ],
  penalties: [
    { id: 'cookie', name: 'Biscoito recheado', emoji: '🍪', value: 25, max: 5 },
    { id: 'drink', name: 'Bebida alcoólica', emoji: '🍷', type: 'tiers', quota: 2, dryBonus: 5, tiers: [{ label: '1–2 doses', value: 8 }, { label: '3–4 doses', value: 15 }, { label: '5 ou mais', value: 25 }] },
    { id: 'pizza', name: 'Pizza', emoji: '🍕', value: 15, max: 5 },
    { id: 'fried', name: 'Fritura', emoji: '🍟', value: 6, max: 5 },
    { id: 'sleep', name: 'Dormi depois da meia-noite', emoji: '🌙', type: 'toggle', value: 10 },
  ],
  bonuses: {
    streak: { habit: 'salad', every: 7, value: 5 },
    perfectWeek: { habits: ['run', 'gym'], value: 10 },
    body: { fatPct: 15, visceral: 10 },
    jokers: 2,
  },
};

export const DEFAULT_EXAMS = [
  { id: 'clinico', name: 'Check-up clínico', emoji: '🩺', months: 12, last: null },
  { id: 'sangue', name: 'Exame de sangue', emoji: '🩸', months: 12, last: null },
  { id: 'dentista', name: 'Dentista', emoji: '🦷', months: 6, last: null },
  { id: 'oftalmo', name: 'Oftalmologista', emoji: '👓', months: 12, last: null },
  { id: 'dermato', name: 'Dermatologista', emoji: '🧴', months: 12, last: null },
];

export const RUN_TYPES = ['Run', 'TrailRun', 'VirtualRun'];
export const GYM_TYPES = ['WeightTraining', 'Workout', 'Crossfit', 'HighIntensityIntervalTraining'];

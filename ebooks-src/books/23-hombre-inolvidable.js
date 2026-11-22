const C = require('../load.js');
const x = C.modules.find(m => m.id === 'x3');
const weeks = [['Semana 1 · Disciplina', 0, 7], ['Semana 2 · Mente', 7, 14], ['Semana 3 · Imagen y vida social', 14, 21], ['Semana 4 · Propósito', 21, 30]];
module.exports = {
  slug: 'hombre-inolvidable-desafio-30-dias',
  tag: 'DESAFÍO 30 DÍAS', short: 'Hombre Inolvidable',
  title: 'Hombre Inolvidable',
  subtitle: 'Desafío de 30 Días',
  tagline: 'Un reto por día para transformar tu confianza, tu cuerpo, tu mente y tu vida social. Funciona tanto si ella vuelve como si no.',
  intro: `<p>Durante los próximos 30 días vas a hacer un reto diario. Algunos son fáciles, otros te van a sacar de tu zona de confort. Todos suman.</p>
<p>Marca cada día aquí o en la pestaña 👑 Desafío de tu app, y al final de cada semana completa la reflexión.</p>
<div class="tip">💡 Regla del desafío: si fallas un día, no reinicias. Simplemente sigues al día siguiente. La constancia gana a la perfección.</div>`,
  chapters: [
    ...x.lessons.map(l => ({ title: l.title, body: l.body })),
    ...weeks.map(([t, a, b]) => ({ title: t, body: `<ul class="check">${C.challenges.slice(a, b).map((c, i) => `<li><b style="color:#b45309">Día ${a + i + 1}.</b> ${C.esc(c)}</li>`).join('')}</ul><div class="box"><b class="t">Reflexión de la semana</b>¿Qué fue lo más difícil? ¿Qué cambió en ti?${C.lines(4)}</div>` })),
    { title: 'Mi antes y después', body: `<table class="t"><tr><th>Área</th><th>Día 1</th><th>Día 30</th></tr>${['Confianza (1–10)', 'Energía (1–10)', 'Sueño (horas)', 'Entrenamientos por semana', 'Horas en redes por día', 'Planes sociales por semana'].map(a => `<tr><td>${a}</td><td></td><td></td></tr>`).join('')}</table><div class="box"><b class="t">Carta al hombre que era hace 30 días</b>${C.lines(6)}</div>` },
  ],
  outroTitle: 'Inolvidable, por ti',
  outro: 'Lo que construiste en 30 días es tuyo para siempre. Repite el desafío cuando quieras subir otro nivel.'
};

const C = require('../load.js');
const x = C.modules.find(m => m.id === 'x2');
const ws = [
  `<div class="box"><b class="t">Qué vamos a hacer distinto esta vez</b>${C.lines(4)}</div>`,
  `<div class="box"><b class="t">Nuestros acuerdos</b>${C.lines(6)}</div>`,
  `<div class="box"><b class="t">Nuestra señal para pausar una discusión</b>${C.lines(2)}</div>`,
  `<div class="box"><b class="t">Mis señales de alerta personales</b>${C.lines(4)}</div>`,
  `<div class="box"><b class="t">Nuestros rituales</b>${C.lines(4)}</div>`,
];
module.exports = {
  slug: 'plan-anti-recaida',
  tag: 'CONTENIDO EXTRA', short: 'Plan Anti-Recaída',
  title: 'Plan Anti-Recaída',
  tagline: 'Cómo construir una relación nueva y más fuerte cuando ella vuelva, para no repetir la ruptura.',
  intro: `<p>Volver es solo la mitad del camino. Muchas parejas se reconcilian y, a los pocos meses, vuelven a terminar por exactamente los mismos motivos. Este plan existe para que eso no les pase.</p>
<p>Cada capítulo tiene una hoja de trabajo. Lo ideal es completarlas <b>juntos</b>, en un momento tranquilo.</p>
<div class="tip">💡 Este contenido también está en tu app, en la sección de Contenido Extra.</div>`,
  chapters: x.lessons.map((l, i) => ({ title: l.title, body: l.body + (ws[i] || '') })),
  outroTitle: 'Esta vez, distinto',
  outro: 'Una relación que sobrevivió a una ruptura y aprendió de ella puede ser más fuerte que antes. Cuídenla todos los días.'
};

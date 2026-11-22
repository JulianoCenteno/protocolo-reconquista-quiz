const C = require('../load.js');
const L = C.lines;
const core = C.modules.filter(m => m.product === 'core' && !m.bonus);
const lessonHtml = m => m.lessons.map((l, i) => `<h3 style="font-family:Cinzel;color:#b45309;font-size:10.5pt;margin-top:${i ? 7 : 1}mm">Lección ${i + 1} · ${l.title}</h3>${l.body}`).join('');
const worksheet = {
  m1: `<div class="box"><b class="t">Mi diagnóstico</b>¿Por qué terminaron, según ella? ¿Y según tú? ¿Qué parte fue tuya?${L(5)}</div>`,
  m2: `<div class="box"><b class="t">Mi borrador de Mensaje Restaurador</b>${L(4)}</div>`,
  m3: `<div class="box"><b class="t">Mi Disculpa Invisible</b>¿Qué cambio concreto voy a mostrar con hechos (no con palabras)?${L(3)}</div>`,
  m5: `<div class="box"><b class="t">Mis ejercicios de esta semana</b>${L(3)}</div>`,
  m6: `<div class="box"><b class="t">Mi plan de vida propia</b>Una meta física · una social · una personal:${L(3)}</div>`,
  m9: `<div class="box"><b class="t">Mi plan para el encuentro</b>Lugar, horario y duración ideal:${L(3)}</div>`,
};
const route = C.route.map(d => `<div class="box"><b class="t">Día ${d.day} · ${d.title}</b><ul class="check" style="margin-top:1mm">${d.tasks.map(t => `<li>${C.esc(t)}</li>`).join('')}</ul></div>`).join('');
module.exports = {
  slug: 'protocolo-de-la-reconquista',
  tag: 'MANUAL OFICIAL', short: 'Manual',
  title: 'Protocolo de la Reconquista',
  subtitle: 'El método paso a paso',
  tagline: 'El plan completo para recuperar tu calma, reconstruir la conexión y darle a tu relación una nueva oportunidad, sin desesperación y sin presión.',
  intro: `
<p>Bienvenido. Si tienes este manual en tus manos, es porque algo se rompió y quieres arreglarlo. Antes de empezar, una promesa honesta: este protocolo no hace magia ni controla la voluntad de nadie. Lo que hace es algo más poderoso: te convierte en la mejor versión de ti y te muestra cómo comunicarte para que ella <b>quiera</b> volver a acercarse.</p>
<h3>Cómo está organizado</h3>
<ul>
<li><b>Capítulos 1 a 10:</b> el método, en el orden en que lo vas a aplicar.</li>
<li><b>Capítulo 11:</b> la Ruta de 15 Días, tu plan diario con tareas concretas.</li>
<li><b>Hojas de trabajo:</b> espacios para escribir. Úsalos. Escribir te ordena la cabeza.</li>
</ul>
<div class="tip">💡 Todo este contenido también está en tu app, con tu progreso, tus tareas marcadas, los mensajes listos para copiar y el botón 🆘 para los momentos difíciles.</div>
<p><b>Las 3 reglas del protocolo:</b> primero tú, después ella · un paso por día · ella decide, y respetarlo es parte de lo que te hace atractivo.</p>`,
  chapters: [
    ...core.map(m => ({ title: m.title.replace(/^.*?:\s(?=Tu Diag)/, ''), lead: m.desc, body: lessonHtml(m) + (worksheet[m.id] || '') })),
    { title: 'La Ruta de 15 Días', lead: 'Tu plan diario. Marca cada tarea cuando la completes.', body: `<p>Sigue los días en orden. No te adelantes aunque te mueras de ganas de escribirle: el orden importa. Puedes marcar las tareas aquí o en la pestaña Ruta 15 de tu app.</p>${route}` },
  ],
  outroTitle: 'Un paso por día',
  outro: 'Ya tienes el mapa completo. Ahora es cuestión de recorrerlo, día a día. Abre tu app, marca la primera tarea y empieza hoy.'
};

const C = require('../load.js');
const x = C.modules.find(m => m.id === 'x1');
const M = C.msgs('bump1');
const cats = Object.entries(M);
const half = Math.ceil(cats.length / 2);
const block = arr => arr.map(([cat, list]) => `<h3>${cat}</h3>` + list.map(t => `<div class="msg">${C.esc(t)}</div>`).join('')).join('');
module.exports = {
  slug: 'pack-de-mensajes-para-cada-situacion',
  tag: 'CONTENIDO EXTRA', short: 'Pack de Mensajes', openers: false,
  title: 'Pack de Mensajes para Cada Situación',
  tagline: '+40 mensajes listos para las situaciones más difíciles: si responde seco, si está enojada, si escribe primero, fechas especiales y mucho más.',
  intro: `<p>Este pack complementa la Guía de Mensajes Estratégicos con mensajes para situaciones específicas, esas en las que normalmente uno se queda sin saber qué decir o dice lo peor posible.</p>
<div class="tip">💡 Todos estos mensajes también están en la pestaña Mensajes de tu app, marcados con ⭐, con botón de copiar.</div>
<p>Antes de usarlos, lee el primer capítulo: un mensaje copiado tal cual se nota. Un mensaje adaptado suena a ti.</p>`,
  chapters: [
    ...x.lessons.map(l => ({ title: l.title, body: l.body })),
    { title: 'Mensajes, parte 1', body: block(cats.slice(0, half)) },
    { title: 'Mensajes, parte 2', body: block(cats.slice(half)) },
    { title: 'Mis mensajes personalizados', body: `<p>Escribe aquí tus versiones de los mensajes que más vas a usar, con tus palabras.</p>${[1,2,3].map(i => `<div class="box"><b class="t">Situación:</b>${C.lines(3)}</div>`).join('')}` },
  ],
  outroTitle: 'Siempre sabrás qué decir',
  outro: 'Y cuando no sepas, recuerda: a veces el mejor mensaje es el que no envías.'
};

const C = require('../load.js');
const M = C.msgs('core');
const L = C.lines;
module.exports = {
  slug: 'bono-1-guia-de-mensajes-estrategicos',
  tag: 'BONO 1', short: 'Bono 1', openers: false,
  title: 'Guía de Mensajes Estratégicos',
  tagline: 'Cómo escribirle sin parecer desesperado, mantener una conversación agradable y saber exactamente cuándo hablar y cuándo callar.',
  intro: `
<p>Un mensaje no se juzga por las palabras bonitas que tiene, sino por la sensación que deja. Después de una ruptura, cada mensaje que le mandas responde en silencio una pregunta que ella se hace: <b>"¿cambió algo, o es más de lo mismo?"</b></p>
<p>Esta guía te enseña a escribir mensajes que dejan una buena sensación: tranquilos, ligeros, seguros. Sin presión, sin reproches y sin manipulación.</p>
<div class="tip">💡 Las plantillas de esta guía también están en la pestaña <b>Mensajes</b> de tu app, listas para copiar. Pero no las copies tal cual: adáptalas a tu forma de hablar. Ella conoce tu voz.</div>`,
  chapters: [
    { title: 'Las 5 reglas de oro de cada mensaje', body: `
<ol>
<li><b>Más corto que el suyo.</b> Si ella escribe una línea, no respondas con diez. La longitud transmite ansiedad o calma.</li>
<li><b>Una idea por mensaje.</b> No mezcles el recuerdo, la pregunta y la disculpa en el mismo texto. Cada idea pierde fuerza.</li>
<li><b>Termina en positivo.</b> El último sentimiento de la conversación es el que queda. Cierra con una sonrisa, no con una queja.</li>
<li><b>Nada de interrogatorios.</b> Máximo una pregunta por mensaje. Tres preguntas seguidas parecen un examen.</li>
<li><b>Lee antes de enviar.</b> Pregúntate: ¿lo mandaría un hombre tranquilo y seguro? Si la respuesta es no, bórralo.</li>
</ol>
<h3>El test de los 3 segundos</h3>
<p>Imagina que ella lee tu mensaje en 3 segundos, entre otras notificaciones. ¿Qué siente? Si siente alivio, curiosidad o una sonrisa, envíalo. Si siente peso, culpa o presión, reescríbelo.</p>
<div class="ex">✍️ <b>Ejercicio:</b> Busca los últimos 5 mensajes que le enviaste antes de la ruptura (o después). ¿Cuántas reglas rompían? Anota cuáles.</div>${L(4)}` },
    { title: 'Ritmo: cuándo escribir y cuándo esperar', body: `
<p>El ritmo comunica tanto como las palabras. Un hombre ansioso responde al segundo, escribe varias veces seguidas y no soporta el silencio. Un hombre tranquilo tiene su vida y responde cuando puede.</p>
<h3>Reglas de ritmo</h3>
<ul>
<li><b>No hace falta responder al instante,</b> pero tampoco calcules "castigos" de horas. Juegos de tiempo se notan.</li>
<li><b>Nunca envíes dos mensajes seguidos sin respuesta.</b> Si ella no contestó, la conversación está en pausa.</li>
<li><b>Si deja de responder,</b> no mandes más. Espera a que retome, o deja pasar al menos una semana antes de un nuevo mensaje ligero.</li>
<li><b>Cierra tú a veces.</b> Terminar una conversación cuando está en su mejor momento deja ganas de más.</li>
</ul>
<h3>Horarios</h3>
<table class="t"><tr><th>Mejor</th><th>Evitar</th></tr>
<tr><td>Tarde o primeras horas de la noche, cuando suele estar libre.</td><td>Madrugada (parece impulso o alcohol).</td></tr>
<tr><td>Días normales, sin carga emocional.</td><td>Fechas sensibles (aniversarios) en las primeras semanas.</td></tr></table>
<div class="tip">💡 Si dudas entre enviar ahora o mañana, casi siempre la respuesta es mañana.</div>` },
    { title: 'Cómo llevar una conversación que la acerque', body: `
<p>Que ella responda es solo el comienzo. Lo importante es que hablar contigo vuelva a ser <b>agradable</b>. Para eso:</p>
<h3>Habla de ella, no de la relación</h3>
<p>Interésate de verdad por su vida: su trabajo, sus planes, lo que le gusta. Escucha y recuerda detalles. En las primeras conversaciones, la relación no se toca.</p>
<h3>Comparte tu vida (real)</h3>
<p>Cuenta cosas buenas que te están pasando: un proyecto, un viaje, algo que aprendiste. Sin exagerar ni presumir. Es la forma natural de que ella vea tu cambio.</p>
<h3>Usa el humor que tenían</h3>
<p>Una broma interna, un apodo divertido (no romántico), una referencia que solo ustedes entienden. El humor reconecta más rápido que cualquier declaración.</p>
<h3>Lo que apaga una conversación</h3>
<ul class="no">
<li>Preguntar con quién está o qué hizo el fin de semana.</li>
<li>Hablar de lo mal que lo pasaste sin ella.</li>
<li>Pedir explicaciones sobre la ruptura.</li>
<li>Responder con "jaja" y nada más.</li>
</ul>` },
    { title: 'Cómo responder en situaciones difíciles', body: `
<p>Tarde o temprano va a llegar un mensaje que te descoloque. Aquí cómo responder sin perder la calma.</p>
<div class="box"><b class="t">Si responde seco ("ok", "bien", "jaja")</b>No insistas ni preguntes "¿estás enojada?". Responde breve y cierra con amabilidad. Dale espacio.</div>
<div class="box"><b class="t">Si te reprocha algo del pasado</b>No te defiendas. Reconoce lo que sea justo: "Tienes razón en eso. Lo pensé mucho." Y no conviertas el reproche en una discusión.</div>
<div class="box"><b class="t">Si te pregunta "¿qué quieres?"</b>Sé honesto sin presionar: "Me gusta hablar contigo. Sin expectativas. Si en algún momento quieres tomar un café, me encantaría."</div>
<div class="box"><b class="t">Si menciona a otra persona</b>No reacciones con celos ni con preguntas. "Me alegra que estés bien." Y retírate un tiempo. Su vida es suya.</div>
<div class="box"><b class="t">Si te pide que no le escribas más</b>Respeta: "Entendido. Te deseo lo mejor." Y cumple. Sin excepciones.</div>` },
    { title: 'Plantillas por situación', body: `
<p>Usa estas plantillas como punto de partida. Cambia lo que está entre [corchetes] y ajusta el tono para que suene a ti.</p>
${Object.entries(M).map(([cat, list]) => `<h3>${cat}</h3>` + list.map(t => `<div class="msg">${C.esc(t)}</div>`).join('')).join('')}` },
    { title: 'Tu checklist antes de enviar', body: `
<p>Imprime esta página o tenla a mano. Antes de cada mensaje importante, revisa:</p>
<ul class="check">
<li>¿Es más corto que su último mensaje?</li>
<li>¿Tiene una sola idea?</li>
<li>¿Tiene como máximo una pregunta?</li>
<li>¿Evita las 6 Palabras Prohibidas del Protocolo?</li>
<li>¿Termina en un tono positivo?</li>
<li>¿Pasaron al menos 30 minutos desde que sentí el impulso?</li>
<li>¿Respeta lo que ella me pidió (espacio, tiempo, distancia)?</li>
<li>¿Lo mandaría un hombre tranquilo y seguro?</li>
</ul>
<p>Si marcaste todas, envíalo. Si dudaste en alguna, espera.</p>
<div class="box"><b class="t">Mi borrador</b>Escribe aquí el próximo mensaje que piensas enviar y revísalo con la lista.${L(5)}</div>` },
  ],
  outroTitle: 'Menos palabras, más presencia',
  outro: 'Los mejores mensajes son los que ella tiene ganas de responder. Sigue con tu Ruta de 15 Días y usa la pestaña Mensajes de la app cuando necesites una idea.'
};

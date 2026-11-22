const { lines: L } = require('../load.js');
module.exports = {
  slug: 'regalo-sorpresa-kit-de-emergencia-emocional',
  tag: 'REGALO SORPRESA', short: 'Regalo Sorpresa', openers: false,
  title: 'Kit de Emergencia Emocional',
  tagline: 'Herramientas para los momentos en que la ansiedad gana: de noche, después de ver una foto, cuando alguien la menciona.',
  intro: `
<p>Hay momentos en los que la cabeza no para. Son las 2 de la mañana, viste una foto, alguien la mencionó, y sientes que tienes que escribirle <b>ya</b>.</p>
<p>Este kit existe para esos momentos. No vas a encontrar teoría: vas a encontrar herramientas que se usan en minutos.</p>
<div class="tip">💡 Todo lo de este kit también está dentro de tu app, en el botón rojo 🆘 de la parte superior. Tenlo a mano.</div>`,
  chapters: [
    { title: 'La regla de oro: 30 minutos', body: `
<p><b>Nunca le escribas en los primeros 30 minutos</b> después de sentir un impulso fuerte.</p>
<p>Los impulsos emocionales suben como una ola y después bajan. Si actúas en la cresta, te arrepientes. Si esperas, en 30 minutos la intensidad suele bajar a la mitad, y puedes decidir con la cabeza fría.</p>
<h3>Qué hacer en esos 30 minutos</h3>
<ol>
<li>Abre el botón 🆘 de tu app.</li>
<li>Haz la respiración 4-6 (capítulo 2).</li>
<li>Escribe en el Diario lo que le dirías.</li>
<li>Haz algo con el cuerpo: camina, ducha, flexiones.</li>
<li>Si después de 30 minutos todavía quieres escribirle, revisa el mensaje con el checklist del capítulo 5.</li>
</ol>` },
    { title: 'Respiración 4-6', body: `
<p>Es la herramienta más rápida para bajar la ansiedad. Exhalar más largo de lo que inhalas le indica a tu cuerpo que está a salvo.</p>
<div class="box"><b class="t">Cómo hacerla</b><ol><li>Siéntate o acuéstate. Suelta los hombros.</li><li>Inhala por la nariz contando 4 segundos.</li><li>Exhala lento por la boca contando 6 segundos.</li><li>Repite 6 veces (un minuto).</li></ol></div>
<p>En tu app, dentro del botón 🆘, tienes un círculo animado que te guía el ritmo.</p>
<h3>Otras técnicas rápidas</h3>
<ul>
<li><b>5-4-3-2-1:</b> nombra 5 cosas que ves, 4 que tocas, 3 que oyes, 2 que hueles y 1 que saboreas. Te trae al presente.</li>
<li><b>Agua en la cara:</b> lavarte la cara con agua fresca ayuda a cortar el espiral.</li>
<li><b>Movimiento:</b> 20 sentadillas o una caminata rápida queman la adrenalina.</li>
</ul>` },
    { title: 'Escríbelo aquí, no a ella', body: `
<p>Lo que sientes necesita salir. El problema no es sentirlo: es mandárselo. Escribir sin enviar te da el alivio sin el costo.</p>
<div class="box"><b class="t">Lo que le diría ahora mismo es…</b>${L(7)}</div>
<div class="box"><b class="t">Lo que realmente necesito en este momento es…</b>(compañía, dormir, comer, hablar con alguien, distraerme)${L(2)}</div>
<p>En la app, todo lo que escribes en el botón 🆘 se guarda en tu Diario. Leerlo una semana después te va a mostrar cuánto avanzaste.</p>` },
    { title: 'Tus momentos de riesgo', body: `
<p>Los impulsos no aparecen al azar. Casi siempre tienen disparadores. Conocerlos te permite adelantarte.</p>
<ul class="check">
<li>De noche, antes de dormir</li>
<li>Con alcohol</li>
<li>Fines de semana sin planes</li>
<li>Después de revisar sus redes</li>
<li>Fechas especiales (aniversario, cumpleaños)</li>
<li>Cuando alguien la menciona</li>
<li>Al escuchar ciertas canciones</li>
</ul>
<div class="box"><b class="t">Mi plan para mis 3 momentos de mayor riesgo</b>${L(5)}</div>` },
    { title: 'Checklist antes de enviar', body: `
<p>Si pasaron 30 minutos y todavía quieres escribirle, revisa:</p>
<ul class="check">
<li>¿Ya pasaron 30 minutos desde que sentí el impulso?</li>
<li>¿Lo mandaría un hombre tranquilo y seguro?</li>
<li>¿Tiene alguna de las 6 Palabras Prohibidas?</li>
<li>¿Estoy en el momento correcto de la Ruta para escribirle?</li>
<li>¿Respeta lo que ella me pidió (espacio, bloqueo, distancia)?</li>
<li>¿Estoy sobrio y descansado?</li>
</ul>
<p>Si dudaste en alguna, la respuesta es <b>esperar</b>. Mañana lo vas a ver distinto.</p>
<div class="quote">"Cada impulso que no sigues te hace más fuerte que el anterior."</div>` },
    { title: 'Cuándo pedir ayuda', body: `
<p>Una ruptura duele, y está bien que duela. Pero a veces la tristeza se vuelve demasiado pesada.</p>
<p>Habla con alguien de confianza o con un profesional de salud mental si:</p>
<ul>
<li>Llevas semanas sin poder dormir, comer o trabajar con normalidad.</li>
<li>Sientes que no tiene sentido seguir adelante.</li>
<li>Estás usando alcohol u otras sustancias para aguantar.</li>
</ul>
<div class="tip">💛 Si alguna vez tienes pensamientos de hacerte daño, busca ayuda de inmediato: llama a una línea de crisis o a los servicios de emergencia de tu país, o habla con alguien cercano ahora mismo. No estás solo, y pedir ayuda es un acto de valentía.</div>` },
  ],
  outroTitle: 'Eres más fuerte que el impulso',
  outro: 'Guarda este kit cerca. Y recuerda que en tu app el botón 🆘 está siempre a un toque.'
};

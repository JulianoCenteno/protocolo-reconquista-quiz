const { lines: L } = require('../load.js');
module.exports = {
  slug: 'bono-3-como-leer-las-senales-de-interes',
  tag: 'BONO 3', short: 'Bono 3', openers: false,
  title: 'Cómo Leer las Señales de Interés',
  tagline: 'Aprende a distinguir cuándo avanzar, cuándo mantener el ritmo y cuándo dar espacio, sin adivinar y sin presionar.',
  intro: `
<p>Uno de los errores más comunes después de una ruptura es leer señales donde no las hay, o ignorar las que sí están. Un "jaja" se convierte en esperanza, un día sin respuesta se convierte en tragedia.</p>
<p>Esta guía te da un mapa simple: <b>verde, amarillo y rojo</b>. No para "descifrarla" ni manipularla, sino para respetar su ritmo y no arruinar una buena oportunidad por ansiedad.</p>
<div class="tip">⚠️ Ninguna señal aislada significa nada. Lo que importa es el <b>patrón</b> a lo largo de varias semanas.</div>`,
  chapters: [
    { title: 'El semáforo de las señales', body: `
<h3>🟢 Verde: puedes avanzar despacio</h3>
<ul>
<li>Inicia conversaciones por su cuenta.</li>
<li>Responde con preguntas y alarga la charla.</li>
<li>Usa el humor o los apodos que tenían.</li>
<li>Menciona recuerdos de ustedes, sin que tú los traigas.</li>
<li>Te cuenta cosas personales o te pide opinión.</li>
<li>Acepta o propone verse.</li>
</ul>
<h3>🟡 Amarillo: mantén el ritmo, sin presionar</h3>
<ul>
<li>Responde amable pero corto.</li>
<li>Tarda mucho en contestar, pero contesta.</li>
<li>Habla contigo, pero evita temas personales.</li>
<li>Reacciona a tus historias, pero no escribe.</li>
</ul>
<h3>🔴 Rojo: da espacio</h3>
<ul>
<li>No responde o responde con monosílabos de forma constante.</li>
<li>Te pide explícitamente que no le escribas.</li>
<li>Te bloquea.</li>
<li>Te dice que está con otra persona y no quiere confusiones.</li>
</ul>` },
    { title: 'Qué hacer en cada color', body: `
<table class="t"><tr><th>Color</th><th>Qué hacer</th><th>Qué NO hacer</th></tr>
<tr><td>🟢 Verde</td><td>Mantén conversaciones agradables. Después de varias interacciones buenas, propón un plan ligero (un café, un paseo).</td><td>Declararte, hablar de "volver" o acelerar todo de golpe.</td></tr>
<tr><td>🟡 Amarillo</td><td>Sigue con tu vida. Mensajes espaciados, ligeros, sin preguntas pesadas.</td><td>Preguntar "¿por qué estás así?" o aumentar la frecuencia para compensar.</td></tr>
<tr><td>🔴 Rojo</td><td>Retírate con respeto. Silencio. Trabaja en ti.</td><td>Buscar "la técnica para revertirla" o insistir por otros canales.</td></tr></table>
<div class="quote">"Si algo tiene que pasar, va a pasar desde la libertad, no desde la presión."</div>
<p>Avanzar en verde no significa correr. Significa dar <b>un paso más</b> y volver a observar.</p>` },
    { title: 'Señales en redes sociales', body: `
<p>Las redes confunden mucho. Antes de interpretar algo, recuerda: lo que ella publica es sobre su vida, no necesariamente sobre ti.</p>
<h3>Lo que puede significar algo (con patrón)</h3>
<ul>
<li>Ve tus historias de forma constante y rápida.</li>
<li>Reacciona o responde a tus publicaciones.</li>
<li>Vuelve a seguirte después de dejar de hacerlo.</li>
</ul>
<h3>Lo que casi nunca significa nada</h3>
<ul>
<li>Una canción triste en sus historias.</li>
<li>Una frase "indirecta".</li>
<li>Una foto con otra persona (o sin ella).</li>
</ul>
<div class="ex">✍️ <b>Regla práctica:</b> no revises su perfil más de una vez por día. Mejor aún: no lo revises. Cada revisión alimenta la ansiedad y te hace leer señales falsas.</div>` },
    { title: 'Las trampas de la interpretación', body: `
<p>Cuando quieres mucho que algo pase, la mente te engaña. Estas son las trampas más comunes:</p>
<div class="box"><b class="t">1. La esperanza inflada</b>Ella respondió amable y ya imaginas la reconciliación. Calma: una buena conversación es solo eso.</div>
<div class="box"><b class="t">2. La catástrofe</b>Tardó un día en responder y piensas que todo terminó. Ella tiene trabajo, amigos y una vida.</div>
<div class="box"><b class="t">3. Leerla como antes</b>Lo que significaba algo cuando estaban juntos ya no significa lo mismo. Ella también está cambiando.</div>
<div class="box"><b class="t">4. Buscar confirmación en terceros</b>Preguntar a sus amigas qué dijo de ti trae chismes y presión. Evítalo.</div>
<p>La solución para todas: <b>observa el patrón de semanas, no el mensaje de hoy</b>.</p>` },
    { title: 'Tu registro de señales', body: `
<p>Durante dos semanas, anota cada interacción. Al final, mira el patrón con frialdad.</p>
<table class="t"><tr><th style="width:18%">Fecha</th><th>Qué pasó</th><th style="width:16%">Color</th></tr>
${'<tr><td>&nbsp;</td><td></td><td></td></tr>'.repeat(10)}</table>
<div class="box"><b class="t">Mi conclusión después de 2 semanas</b>${L(3)}</div>` },
  ],
  outroTitle: 'Observa, respeta, avanza',
  outro: 'Leer bien las señales es respetar su ritmo. Cuando dudes, vuelve a la Ruta de 15 Días en tu app: ahí sabes exactamente qué hacer cada día.'
};

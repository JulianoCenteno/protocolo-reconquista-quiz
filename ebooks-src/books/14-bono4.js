const { lines: L } = require('../load.js');
const errs = [
  ['Romper el silencio antes de tiempo', 'Por ansiedad, se escribe al tercer día y se reinicia todo el proceso. El silencio inicial no es un castigo: es el tiempo que ella necesita para dejar de asociarte con el dolor del final.', 'Sigue la Ruta de 15 Días al pie de la letra. Cuando sientas el impulso, usa el botón 🆘 de la app.'],
  ['Hablar de la relación demasiado pronto', 'Las primeras conversaciones tienen un solo objetivo: que vuelva a ser agradable hablar contigo. Si a la segunda charla ya estás hablando de "lo nuestro", ella se cierra.', 'Habla de ella, de tu vida, de cosas ligeras. La relación se toca solo cuando ella la trae o cuando ya se vieron varias veces.'],
  ['Pedir perdón mil veces', 'Una disculpa sincera vale más que cien repetidas. Pedir perdón una y otra vez la obliga a consolarte y te muestra débil.', 'Usa la Disculpa Invisible del módulo 3: una vez, bien hecha, y después demuéstralo con hechos.'],
  ['Prometer cambios que no hiciste', 'Ella ya escuchó promesas. "Voy a cambiar" no convence a nadie. Lo que convence son cambios que ella puede ver sin que tú los anuncies.', 'No prometas. Cambia. Deja que ella lo note sola.'],
  ['Fingir que estás perfecto', 'Llenar las redes de fiestas y viajes para "darle celos" se nota, y transmite justo lo contrario: que estás pendiente de ella.', 'Vive una vida propia real. Publica poco y solo cuando tenga sentido para ti.'],
  ['Usar a terceros', 'Amigos y familia en el medio generan presión, chismes y la sensación de que la están rodeando.', 'Lo que tengas que decir, se lo dices tú, en el momento correcto. Y si no es el momento, no se dice.'],
  ['Hablar mal de ella', 'Desahogarte con amigos es normal. Hablar mal de ella con conocidos en común siempre llega a sus oídos, y destruye la confianza.', 'Desahógate en tu Diario o con una persona de total confianza, fuera de su círculo.'],
  ['Querer ganar la discusión', 'Si vuelven a hablar del pasado, escuchar es más importante que tener razón. Ganar la discusión es perder la reconquista.', 'Escucha hasta el final. Reconoce lo que sea justo. No te defiendas de cada punto.'],
  ['Asumir que volvieron después de un reencuentro', 'Un reencuentro íntimo o una noche especial no significa que los problemas se resolvieron. Muchas parejas recaen justo aquí.', 'Después de un reencuentro, hablen con calma de qué quieren y cómo lo van a hacer distinto.'],
  ['Volver sin cambiar nada', 'Si vuelven y todo sigue igual, la ruptura se repite, y la segunda vez suele ser definitiva.', 'Construyan acuerdos nuevos. Si tienes el Plan Anti-Recaída, ese es su manual.'],
];
module.exports = {
  slug: 'bono-4-errores-que-matan-la-reconquista',
  tag: 'BONO 4', short: 'Bono 4', openers: false,
  title: 'Errores que Matan la Reconquista',
  tagline: 'Los 10 errores más comunes que parecen inofensivos pero destruyen cualquier oportunidad, y qué hacer en su lugar.',
  intro: `
<p>La mayoría de las reconquistas no fracasan por falta de amor. Fracasan por errores repetidos, casi siempre cometidos desde la ansiedad, con la mejor intención.</p>
<p>En este bono vas a ver los 10 errores más comunes. Para cada uno: <b>qué es, por qué destruye la oportunidad y qué hacer en su lugar</b>.</p>
<div class="ex">✍️ Mientras lees, marca con honestidad los errores que ya cometiste. No es para culparte: es para no repetirlos.</div>`,
  chapters: [
    { title: 'Los errores del principio', body: errs.slice(0, 4).map((e, i) => `<div class="box"><b class="t">Error ${i + 1}: ${e[0]}</b><p style="margin-top:1mm">${e[1]}</p><p><b style="color:#15803d">En su lugar:</b> ${e[2]}</p><p style="font-size:8.5pt;color:#78716c">☐ Ya lo cometí &nbsp;&nbsp; ☐ No lo cometí</p></div>`).join('') },
    { title: 'Los errores del medio', body: errs.slice(4, 8).map((e, i) => `<div class="box"><b class="t">Error ${i + 5}: ${e[0]}</b><p style="margin-top:1mm">${e[1]}</p><p><b style="color:#15803d">En su lugar:</b> ${e[2]}</p><p style="font-size:8.5pt;color:#78716c">☐ Ya lo cometí &nbsp;&nbsp; ☐ No lo cometí</p></div>`).join('') },
    { title: 'Los errores del final', body: errs.slice(8).map((e, i) => `<div class="box"><b class="t">Error ${i + 9}: ${e[0]}</b><p style="margin-top:1mm">${e[1]}</p><p><b style="color:#15803d">En su lugar:</b> ${e[2]}</p><p style="font-size:8.5pt;color:#78716c">☐ Ya lo cometí &nbsp;&nbsp; ☐ No lo cometí</p></div>`).join('') + `
<div class="tip">💡 Los errores del final son los más peligrosos, porque ocurren cuando todo parece estar saliendo bien.</div>` },
    { title: 'Ya cometí errores. ¿Y ahora?', body: `
<p>Casi todos los hombres que llegan al Protocolo ya cometieron varios de estos errores. Eso no significa que todo esté perdido. Significa que hay que <b>dejar de cometerlos hoy</b>.</p>
<h3>Plan de reparación</h3>
<ol>
<li><b>Para.</b> Deja de hacer lo que estabas haciendo. No más mensajes, no más terceros, no más indirectas.</li>
<li><b>No expliques.</b> No mandes un mensaje justificando tus errores. Eso abre otra discusión.</li>
<li><b>Silencio.</b> Empieza (o reinicia) la Ruta de 15 Días desde el día 1.</li>
<li><b>Demuestra con el tiempo.</b> Semanas de calma y respeto reparan más que cualquier palabra.</li>
</ol>
<div class="quote">"No puedes borrar lo que hiciste. Pero puedes hacer que deje de ser lo último que ella recuerda de ti."</div>` },
    { title: 'Mi compromiso', body: `
<p>Elige los 3 errores que más te cuesta evitar y escribe qué vas a hacer cuando sientas la tentación.</p>
<div class="box"><b class="t">Error 1</b>Cuando sienta la tentación, voy a:${L(2)}</div>
<div class="box"><b class="t">Error 2</b>Cuando sienta la tentación, voy a:${L(2)}</div>
<div class="box"><b class="t">Error 3</b>Cuando sienta la tentación, voy a:${L(2)}</div>
<p style="margin-top:6mm">Firma: ______________________ &nbsp; Fecha: ___/___/______</p>` },
  ],
  outroTitle: 'Menos errores, más oportunidades',
  outro: 'Cada error que evitas es una puerta que se mantiene abierta. Vuelve a esta lista cada vez que dudes.'
};

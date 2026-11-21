/* =========================================================
   PRODUCTOS EXTRA
   bump1  = Pack de Mensajes para Cada Situación (order bump)
   bump2  = Plan Anti-Recaída (order bump)
   upsell = Hombre Inolvidable: Desafío de 30 Días (upsell / downsell)
   ========================================================= */

/* ---------- ORDER BUMP 1: PACK DE MENSAJES ---------- */
CONTENT.modules.push({
  id: "x1", product: "bump1", icon: "📲", title: "Pack de Mensajes para Cada Situación",
  desc: "+40 mensajes extra para las situaciones más difíciles. Están en la pestaña Mensajes.",
  lessons: [
  { id: "x1l1", title: "Cómo adaptar cualquier mensaje", min: 4, body: `
<p>Las plantillas son un punto de partida. Para que funcionen, tienen que sonar a ti.</p>
<ol>
<li><b>Cambia las palabras</b> a tu forma de hablar (si nunca dices "genial", no lo digas ahora).</li>
<li><b>Agrega un detalle real</b> de ustedes: un lugar, un nombre, una broma interna.</li>
<li><b>Acórtalo</b> si puedes. Casi siempre, menos es mejor.</li>
<li><b>Revisa las 6 Palabras Prohibidas</b> antes de enviar.</li>
</ol>
<div class="tip">💡 Los mensajes del Pack aparecen marcados con ⭐ en la pestaña <b>Mensajes</b>.</div>
` }
  ]
});
CONTENT.messages.push(
 { cat: "Fechas especiales", product: "bump1", text: "Feliz Navidad 🎄 Espero que la pases muy bien con tu familia." },
 { cat: "Fechas especiales", product: "bump1", text: "Feliz año nuevo 🎉 Que este año te traiga todo lo que buscas." },
 { cat: "Fechas especiales", product: "bump1", text: "Hoy es el cumple de tu mamá, ¿no? Mándale un saludo de mi parte si te parece bien." },
 { cat: "Fechas especiales", product: "bump1", text: "Mucha suerte mañana en [examen/entrevista/evento]. Seguro te va increíble." },
 { cat: "Fechas especiales", product: "bump1", text: "Felicidades por [logro]. Siempre supe que lo ibas a conseguir." },
 { cat: "Si ella escribe primero", product: "bump1", text: "¡Hola! Qué sorpresa bonita 😊 ¿Cómo estás?" },
 { cat: "Si ella escribe primero", product: "bump1", text: "Jaja justo pensaba en eso el otro día. ¿Qué tal todo por allá?" },
 { cat: "Si ella escribe primero", product: "bump1", text: "Me alegra mucho saber de ti. Cuéntame, ¿qué has hecho estos días?" },
 { cat: "Si ella escribe primero", product: "bump1", text: "¡Qué bueno leerte! Yo bien, con muchas cosas nuevas. ¿Y tú?" },
 { cat: "Si responde seco", product: "bump1", text: "Me alegra que estés bien. ¡Que tengas una linda semana!" },
 { cat: "Si responde seco", product: "bump1", text: "Perfecto 😊 Cuídate." },
 { cat: "Si responde seco", product: "bump1", text: "Entiendo, no te quito más tiempo. ¡Saludos!" },
 { cat: "Si está enojada", product: "bump1", text: "Entiendo que estés molesta y tienes razón en sentirte así. No quiero discutir, solo que sepas que lo escucho." },
 { cat: "Si está enojada", product: "bump1", text: "No te voy a pedir que no te enojes. Tienes motivos. Te doy el espacio que necesites." },
 { cat: "Si está enojada", product: "bump1", text: "Gracias por decírmelo tan claro. Me ayuda a entender. Lo siento de verdad." },
 { cat: "Si pregunta cómo estás", product: "bump1", text: "Bien, la verdad. Estuve enfocado en [actividad/proyecto] y me está haciendo muy bien. ¿Y tú?" },
 { cat: "Si pregunta cómo estás", product: "bump1", text: "Mejor de lo que esperaba 😊 Aprendí bastante estas semanas. ¿Tú qué tal?" },
 { cat: "Si pregunta cómo estás", product: "bump1", text: "Con días mejores que otros, pero bien. Retomé [hobby] y me está encantando." },
 { cat: "Si menciona a otra persona", product: "bump1", text: "Me alegra que estés bien. De verdad te deseo lo mejor." },
 { cat: "Si menciona a otra persona", product: "bump1", text: "Gracias por contármelo. Lo respeto. Cuídate mucho." },
 { cat: "Humor y complicidad", product: "bump1", text: "Acabo de ver un meme que es exactamente tú los lunes 😂 [meme]" },
 { cat: "Humor y complicidad", product: "bump1", text: "Sigo sin aprender a doblar las sábanas como me enseñaste jaja" },
 { cat: "Humor y complicidad", product: "bump1", text: "Pregunta seria: ¿cuál era el nombre de ese restaurante horrible al que fuimos aquella vez? 😂" },
 { cat: "Humor y complicidad", product: "bump1", text: "Hoy alguien dijo [frase típica suya] y casi me muero de risa." },
 { cat: "Reencuentro", product: "bump1", text: "Abrieron un lugar nuevo de [comida que le gusta] cerca de tu casa. Me acordé de ti. ¿Lo probamos un día?" },
 { cat: "Reencuentro", product: "bump1", text: "Este sábado voy a [evento/parque]. Si te apetece pasar, avísame 😊" },
 { cat: "Reencuentro", product: "bump1", text: "La pasé muy bien el otro día. Gracias por el rato." },
 { cat: "Reencuentro", product: "bump1", text: "¿Te parece si repetimos lo del otro día la semana que viene?" },
 { cat: "Hablar de la relación", product: "bump1", text: "Si algún día quieres hablar de lo que pasó, estoy dispuesto a escucharte. Sin presión, cuando tú quieras." },
 { cat: "Hablar de la relación", product: "bump1", text: "Estuve pensando en lo que me dijiste. Tenías razón en varias cosas y quería decírtelo." },
 { cat: "Hablar de la relación", product: "bump1", text: "No quiero que volvamos a lo de antes. Me gustaría que, si algún día pasa algo, sea algo nuevo y mejor." },
 { cat: "Hablar de la relación", product: "bump1", text: "Me gusta mucho cómo estamos hablando ahora. Sin presiones, solo quería decírtelo." },
 { cat: "Asuntos prácticos", product: "bump1", text: "Hola, te escribo solo por [tema práctico]. ¿Te queda bien [fecha/hora]?" },
 { cat: "Asuntos prácticos", product: "bump1", text: "Perfecto, quedamos así. ¡Gracias!" },
 { cat: "Asuntos prácticos", product: "bump1", text: "Te dejo [objeto] con [persona/lugar]. Avísame si llegó bien." },
 { cat: "Cierre con dignidad", product: "bump1", text: "Gracias por todo lo que vivimos. Me llevo lo bueno. Te deseo una vida muy feliz." },
 { cat: "Cierre con dignidad", product: "bump1", text: "Entiendo tu decisión. No te voy a escribir más para que tengas tu espacio. Cuídate." },
 { cat: "Cierre con dignidad", product: "bump1", text: "Fue importante para mí. Ojalá te vaya increíble en todo." },
 { cat: "Buenas noticias tuyas", product: "bump1", text: "No sé si te interesa, pero al final [logro tuyo]. Me acordé de que siempre me animabas con eso." },
 { cat: "Buenas noticias tuyas", product: "bump1", text: "Te cuento algo: empecé [actividad nueva]. Creo que te reirías si me vieras jaja" }
);

/* ---------- ORDER BUMP 2: PLAN ANTI-RECAÍDA ---------- */
CONTENT.modules.push({
  id: "x2", product: "bump2", icon: "🛡️", title: "Plan Anti-Recaída",
  desc: "Cómo construir una relación nueva y más fuerte cuando ella vuelva, para no repetir la ruptura.",
  lessons: [
  { id: "x2l1", title: "Volver no es el final: es el comienzo", min: 5, body: `
<p>Muchas parejas vuelven y, en 3 meses, se separan otra vez. ¿Por qué? Porque vuelven a la misma relación de antes, con los mismos problemas.</p>
<p>El objetivo de este plan es que no vuelvan a "lo de antes", sino que construyan <b>algo nuevo</b>.</p>
<h3>Las 3 primeras semanas</h3>
<ul>
<li>Vayan despacio. No hace falta decidir todo de golpe (mudanzas, planes grandes).</li>
<li>Hablen de qué falló, con calma, en un momento tranquilo, no en medio de una discusión.</li>
<li>Pacten 2 o 3 cosas concretas que cada uno va a hacer distinto.</li>
</ul>
` },
  { id: "x2l2", title: "La conversación de los acuerdos", min: 6, body: `
<p>Elijan un momento tranquilo, sin alcohol ni prisas. Cada uno responde:</p>
<ol>
<li>¿Qué fue lo que más te dolió de la relación anterior?</li>
<li>¿Qué necesitas para sentirte bien en esta nueva etapa?</li>
<li>¿Qué estás dispuesto a hacer distinto?</li>
</ol>
<p>Escuchen sin interrumpir ni defenderse. Al final, anoten 3 acuerdos concretos (no "vamos a comunicarnos mejor", sino "cuando algo nos moleste, lo hablamos ese mismo día").</p>
<div class="ex"><b>Ejercicio:</b> guarden los acuerdos y revísenlos juntos una vez al mes.</div>
` },
  { id: "x2l3", title: "Cómo discutir sin destruir", min: 6, body: `
<ul>
<li><b>Habla de ti, no de ella:</b> "Me sentí ignorado" en vez de "Tú siempre me ignoras".</li>
<li><b>Un tema por discusión:</b> no saques el pasado.</li>
<li><b>Pausa de 20 minutos:</b> si la discusión se calienta, paren y retomen cuando estén tranquilos.</li>
<li><b>Busquen solución, no culpable:</b> "¿Qué podemos hacer para que esto no pase de nuevo?"</li>
<li><b>Reparar rápido:</b> un abrazo, una broma, un "perdón, me pasé" valen oro.</li>
</ul>
` },
  { id: "x2l4", title: "Señales de alerta de una recaída", min: 5, body: `
<p>Presta atención si empiezan a aparecer estas señales:</p>
<ul class="no">
<li>Volvieron las mismas discusiones de antes.</li>
<li>Dejaron de hacer planes juntos.</li>
<li>Uno de los dos siente que da más que el otro.</li>
<li>Hay más críticas que gestos de cariño.</li>
</ul>
<p>Si las ves: hablen de inmediato usando la conversación de los acuerdos. Y si no logran salir solos, una terapia de pareja puede ayudar muchísimo. No es un fracaso, es una inversión.</p>
` },
  { id: "x2l5", title: "Rituales que mantienen viva la relación", min: 5, body: `
<ul>
<li><b>Cita semanal:</b> una noche por semana solo para ustedes, sin teléfonos.</li>
<li><b>Pregunta diaria:</b> "¿Qué fue lo mejor y lo peor de tu día?"</li>
<li><b>Gratitud:</b> agradece algo concreto cada día.</li>
<li><b>Novedad mensual:</b> una experiencia nueva juntos cada mes.</li>
<li><b>Espacio propio:</b> cada uno mantiene sus amigos y hobbies. La vida propia sigue siendo importante.</li>
</ul>
` }
  ]
});

/* ---------- UPSELL: HOMBRE INOLVIDABLE 30 DÍAS ---------- */
CONTENT.modules.push({
  id: "x3", product: "upsell", icon: "👑", title: "Hombre Inolvidable: Desafío de 30 Días",
  desc: "Un desafío diario para transformar tu confianza, tu cuerpo, tu mente y tu vida social.",
  lessons: [
  { id: "x3l1", title: "Cómo funciona el desafío", min: 4, body: `
<p>Durante 30 días vas a recibir un reto diario en la pestaña <b>Desafío 30</b>. Cada reto toma entre 10 y 40 minutos.</p>
<h3>Las 4 semanas</h3>
<ol>
<li><b>Semana 1 — Fundamentos:</b> hábitos, sueño, cuerpo.</li>
<li><b>Semana 2 — Confianza:</b> salir de la zona de confort.</li>
<li><b>Semana 3 — Vida social:</b> conexión con otras personas.</li>
<li><b>Semana 4 — Propósito:</b> objetivos y visión de futuro.</li>
</ol>
<div class="tip">💡 Si un día fallas, no pasa nada: retoma al día siguiente. Lo importante es no fallar dos días seguidos.</div>
` },
  { id: "x3l2", title: "La confianza se entrena", min: 6, body: `
<p>La confianza no es algo con lo que se nace: es el resultado de cumplirte a ti mismo. Cada vez que dices "voy a hacer X" y lo haces, tu cerebro registra que eres alguien confiable. Cada vez que no lo haces, se debilita.</p>
<p>Por eso el desafío empieza con cosas pequeñas. No porque sean fáciles, sino porque cumplirlas construye la base para lo grande.</p>
` },
  { id: "x3l3", title: "Tu visión a 1 año", min: 6, body: `
<p>Imagina que pasó un año y todo salió bien. Responde en el Diario:</p>
<ul>
<li>¿Cómo es tu cuerpo y tu salud?</li>
<li>¿En qué trabajas y cuánto ganas?</li>
<li>¿Quiénes son tus amigos? ¿Qué haces los fines de semana?</li>
<li>¿Cómo te sientes contigo mismo?</li>
</ul>
<p>Ahora escribe 3 cosas que puedes empezar esta semana para acercarte a esa versión.</p>
` }
  ]
});

CONTENT.challenges = [
 "Despiértate a la misma hora durante todo el desafío. Hoy, elige esa hora.",
 "Camina o entrena 30 minutos.",
 "Sin redes sociales hasta el mediodía.",
 "Duerme 7–8 horas. Deja el teléfono fuera de la habitación.",
 "Limpia y ordena tu cuarto o tu espacio.",
 "Cocina una comida saludable para ti.",
 "Revisión: escribe 3 victorias de esta semana.",
 "Habla con un desconocido (pregunta una dirección, comenta algo).",
 "Ve a un lugar nuevo solo (un café, un parque, un museo).",
 "Ducha fría de 1 minuto al final de tu ducha normal.",
 "Di que no a algo que no quieres hacer.",
 "Graba un audio de 1 minuto hablando de tus metas y escúchalo.",
 "Actualiza tu imagen: corte de pelo, ropa o algo que te haga sentir bien.",
 "Revisión: ¿qué reto te costó más y por qué?",
 "Llama a un amigo con el que no hablas hace tiempo.",
 "Organiza un plan con amigos (fútbol, cena, salida).",
 "Haz un cumplido sincero a 3 personas distintas.",
 "Ayuda a alguien sin esperar nada a cambio.",
 "Apúntate a una actividad grupal (clase, deporte, voluntariado).",
 "Escucha a alguien 10 minutos sin hablar de ti.",
 "Revisión: ¿qué personas te suman energía?",
 "Escribe tu visión a 1 año (lección 'Tu visión a 1 año').",
 "Define 1 meta concreta para los próximos 90 días.",
 "Dedica 1 hora a aprender una habilidad útil.",
 "Revisa tus finanzas: anota ingresos y gastos del mes.",
 "Lee 20 páginas de un libro.",
 "Elimina un mal hábito durante todo el día.",
 "Escribe una carta a tu yo del futuro.",
 "Planea tu próximo mes con 3 prioridades.",
 "Celebra: escribe en el Diario quién eras el Día 1 y quién eres hoy."
];

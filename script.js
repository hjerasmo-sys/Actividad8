/* ═══════════════════════════════════════════════════════
   Santa Ana Digital — Presentaciones Digitales
   script.js | Hugo Ortiz Betancur · I.E. Santa Ana G8°
   ═══════════════════════════════════════════════════════ */

// ───────────────────────────────────────────
//  IMÁGENES POR TEMA (relacionadas con el contenido)
// ───────────────────────────────────────────
const TOPIC_IMAGES = [
  "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=900&q=80",  // T1: persona frente a pantalla de presentación
  "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=900&q=80",  // T2: logos de apps / laptop con software
  "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=900&q=80",     // T3: diseño gráfico / colores
  "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=900&q=80",     // T4: estructura / esquema / post-its
  "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=900&q=80",  // T5: persona exponiendo en público
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=80"   // T6: estudiantes trabajando en equipo
];

// ───────────────────────────────────────────
//  DATOS DE LA LECCIÓN (PDF del docente)
// ───────────────────────────────────────────
const DEFAULT_TOPICS = [
  {
    id: 1,
    title: "Conceptos Básicos de las Presentaciones Digitales",
    img: TOPIC_IMAGES[0],
    content: `
      <div class="info-box">
        <strong>🎯 Objetivo:</strong> Desarrollar la capacidad de crear y exponer presentaciones digitales efectivas, aplicando buenas prácticas de diseño para comunicar ideas de forma clara, creativa y convincente. — <em>Hugo Ortiz Betancur</em>
      </div>
      <p>En el mundo actual, las <strong>presentaciones digitales</strong> son una herramienta fundamental para comunicar ideas de manera clara, creativa y efectiva. Nos permiten combinar <em>texto, imágenes, gráficos, sonidos y videos</em> para crear contenido visualmente atractivo y fácil de entender.</p>
      <h3>¿Qué es una presentación digital?</h3>
      <p>Un archivo creado con un programa de computador que organiza información en una secuencia de pantallas llamadas <strong>diapositivas</strong>. Se usa para exponer ideas ante un público de forma visual y ordenada.</p>
      <h3>¿Cuáles son los usos comunes?</h3>
      <ul>
        <li>Exposiciones y trabajos escolares</li>
        <li>Presentaciones empresariales y de negocios</li>
        <li>Capacitaciones y talleres educativos</li>
        <li>Demostraciones de productos o servicios</li>
        <li>Conferencias y eventos académicos</li>
      </ul>
      <h3>¿Qué es una diapositiva?</h3>
      <p>Cada una de las "páginas" o pantallas que forman la presentación. Es el espacio donde se coloca el contenido: textos, imágenes, gráficos y multimedia. Se muestran una a una, en secuencia, durante la exposición.</p>
      <h3>¿Qué es una animación?</h3>
      <p>Un efecto de movimiento aplicado a un elemento <em>dentro de una diapositiva</em> para que aparezca, desaparezca o se mueva. Sirve para resaltar información de forma dinámica.</p>
      <h3>¿Qué son las transiciones?</h3>
      <p>Efectos visuales que controlan cómo se <strong>pasa de una diapositiva a la siguiente</strong>. Ejemplos: fundido, cortina, zoom, giro. Deben usarse con moderación.</p>
      <h3>¿Qué es contenido multimedia?</h3>
      <p>La combinación de diferentes tipos de medios: <em>texto, imágenes, videos, audios y gráficos</em>. Su uso adecuado enriquece la presentación y facilita la comprensión del mensaje.</p>
    `,
    quiz: [
      { q: "¿Qué es una presentación digital?", opts: ["Un documento de Word con muchas páginas", "Un archivo que organiza información en diapositivas para exponer ante un público", "Una hoja de cálculo con gráficos", "Un correo electrónico con imágenes adjuntas"], correct: 1 },
      { q: "¿Cuál es la diferencia entre una ANIMACIÓN y una TRANSICIÓN?", opts: ["Son exactamente lo mismo", "La animación mueve elementos dentro de la diapositiva; la transición controla el paso entre diapositivas", "La transición es solo para textos y la animación solo para imágenes", "Las animaciones solo existen en PowerPoint"], correct: 1 },
      { q: "¿Qué es el contenido multimedia en una presentación?", opts: ["Solo los videos que se incluyen", "Únicamente las imágenes de fondo", "La combinación de texto, imágenes, videos, audios y otros medios digitales", "Los colores y fuentes utilizados"], correct: 2 }
    ]
  },
  {
    id: 2,
    title: "Programas para Crear Presentaciones Digitales",
    img: TOPIC_IMAGES[1],
    content: `
      <p>Existen varias herramientas especializadas para crear presentaciones digitales. Cada una tiene ventajas particulares. Aquí las más utilizadas en el ámbito académico y profesional:</p>
      <div class="tool-grid">
        <div class="tool-card"><span class="ti">📊</span><strong>Microsoft PowerPoint</strong><p>El programa más usado en el mundo. Parte del paquete <em>Microsoft Office</em>. Gran variedad de plantillas, animaciones y transiciones. Disponible instalado o en versión en línea.</p></div>
        <div class="tool-card"><span class="ti">🌐</span><strong>Google Slides</strong><p>Herramienta <em>gratuita</em> de Google, basada en la nube. Permite trabajo en equipo en tiempo real. No requiere instalación. Guarda automáticamente en Google Drive.</p></div>
        <div class="tool-card"><span class="ti">🎨</span><strong>Canva</strong><p>Plataforma de diseño gráfico con cientos de plantillas profesionales. Muy popular entre estudiantes por su facilidad y resultados visuales impresionantes. Versión gratuita disponible.</p></div>
        <div class="tool-card"><span class="ti">🌀</span><strong>Prezi</strong><p>Innovadora: usa un <em>lienzo infinito con zoom</em> en lugar de diapositivas. Crea presentaciones muy dinámicas y memorables. Ideal para exposiciones creativas.</p></div>
        <div class="tool-card"><span class="ti">🐧</span><strong>LibreOffice Impress</strong><p>Programa <em>gratuito y de código abierto</em>. Excelente alternativa a PowerPoint, compatible con archivos .ppt y .pptx. Ideal cuando no se tiene Microsoft Office.</p></div>
        <div class="tool-card"><span class="ti">🎞️</span><strong>Genially</strong><p>Plataforma en línea para presentaciones <em>interactivas y animadas</em>. Permite elementos clickeables y videos incrustados. Muy usada en educación.</p></div>
        <div class="tool-card"><span class="ti">🍎</span><strong>Apple Keynote</strong><p>Herramienta de Apple para Mac, iPhone e iPad. Destaca por sus <em>animaciones de alta calidad</em> y diseños elegantes.</p></div>
      </div>
      <div class="info-box"><strong>🏫 En clase usaremos:</strong> Principalmente <em>Google Slides</em> y <em>Microsoft PowerPoint</em>. Para la actividad práctica puedes usar la de tu preferencia.</div>
    `,
    quiz: [
      { q: "¿Cuál herramienta es gratuita, funciona en la nube y permite trabajo colaborativo en tiempo real?", opts: ["Microsoft PowerPoint", "Apple Keynote", "Google Slides", "LibreOffice Impress"], correct: 2 },
      { q: "¿Qué característica hace a Prezi diferente de las demás herramientas?", opts: ["Es la más económica del mercado", "Funciona sin internet", "Usa un lienzo infinito con zoom en lugar de diapositivas tradicionales", "Solo funciona en dispositivos Apple"], correct: 2 },
      { q: "¿Cuál es la ventaja principal de LibreOffice Impress frente a PowerPoint?", opts: ["Tiene más animaciones", "Es gratuito y de código abierto, sin costo de licencia", "Solo funciona en Mac", "No es compatible con archivos .pptx"], correct: 1 }
    ]
  },
  {
    id: 3,
    title: "Buenas Prácticas en el Diseño de Presentaciones",
    img: TOPIC_IMAGES[2],
    content: `
      <p>Diseñar bien una presentación no es solo que se vea bonita: se trata de que el mensaje llegue de forma <strong>clara, efectiva y memorable</strong>.</p>
      <h3>1. Claridad</h3>
      <ul>
        <li>Usa <strong>frases cortas y directas</strong>; evita párrafos largos en las diapositivas.</li>
        <li>Una <em>idea principal por diapositiva</em>.</li>
        <li>Usa títulos descriptivos en cada diapositiva.</li>
        <li>Evita el exceso de información ("muerte por PowerPoint").</li>
      </ul>
      <h3>2. Consistencia</h3>
      <ul>
        <li>Usa la misma <strong>paleta de colores</strong> en todas las diapositivas (máximo 3 colores).</li>
        <li>Mantén las mismas <strong>fuentes</strong> (máximo 2: una para títulos, otra para cuerpo).</li>
        <li>Usa <em>plantillas o temas</em> prediseñados para mantener coherencia visual.</li>
      </ul>
      <h3>3. Contraste</h3>
      <ul>
        <li>Usa texto oscuro sobre fondo claro, o texto claro sobre fondo oscuro.</li>
        <li>Evita combinaciones difíciles de leer: texto amarillo sobre blanco, verde sobre rojo.</li>
        <li>Usa el contraste para <em>jerarquizar</em>: lo más importante se ve más grande o más brillante.</li>
      </ul>
      <h3>4. Multimedia</h3>
      <ul>
        <li>Incorpora <strong>imágenes de calidad</strong> y relevantes al tema.</li>
        <li>Los <strong>videos cortos</strong> pueden explicar mejor que muchas palabras.</li>
        <li><em>Menos es más:</em> no sobrecargar diapositivas con demasiados elementos.</li>
      </ul>
      <h3>5. Animaciones</h3>
      <ul>
        <li>Úsalas con <strong>moderación y propósito</strong>: cada animación debe tener una razón.</li>
        <li>Prefiere animaciones <em>simples y rápidas</em> sobre efectos complejos.</li>
        <li>Mantén coherencia: no uses una animación diferente para cada elemento.</li>
      </ul>
      <div class="warn-box"><strong>💡 Regla de oro:</strong> Una buena presentación se lee en segundos. Si alguien necesita más de 5 segundos para entender una diapositiva, hay demasiada información.</div>
    `,
    quiz: [
      { q: "¿Cuántos colores se recomienda usar como máximo para mantener la consistencia visual?", opts: ["1 color", "3 colores", "6 colores", "Los que sean necesarios"], correct: 1 },
      { q: "¿Qué práctica de diseño garantiza que el texto sea legible sobre el fondo de la diapositiva?", opts: ["Consistencia", "Animaciones", "Contraste", "Multimedia"], correct: 2 },
      { q: "¿Cómo se deben usar las animaciones en una presentación?", opts: ["Con la mayor cantidad posible para hacerla llamativa", "Con moderación y propósito, prefiriendo efectos simples", "Solo en la primera diapositiva", "Nunca deben usarse"], correct: 1 }
    ]
  },
  {
    id: 4,
    title: "Estructura de una Presentación Efectiva",
    img: TOPIC_IMAGES[3],
    content: `
      <p>Toda presentación efectiva sigue una <strong>estructura lógica y ordenada</strong> que guía al público desde el inicio hasta el final.</p>
      <h3>1. Introducción</h3>
      <p>Primer contacto con el público. Su objetivo es <strong>captar la atención</strong> e informar qué se va a tratar:</p>
      <ul>
        <li>Presenta el <em>título y tema</em> de la presentación.</li>
        <li>Indica el <strong>objetivo</strong>: ¿qué aprenderá el público?</li>
        <li>Muestra un índice o tabla de contenidos.</li>
        <li>Incluye una pregunta, dato curioso o imagen impactante.</li>
      </ul>
      <div class="info-box"><strong>🎣 El gancho:</strong> Los primeros 30 segundos son cruciales. Comienza con algo que sorprenda para que el público quiera escucharte.</div>
      <h3>2. Desarrollo</h3>
      <p>Cuerpo central donde se expone <strong>toda la información principal</strong>:</p>
      <ul>
        <li>Divide el contenido en <em>secciones o subtemas</em> claramente identificados.</li>
        <li>Presenta las ideas de forma progresiva: de lo simple a lo complejo.</li>
        <li>Apoya cada punto con <strong>ejemplos, datos, imágenes o videos</strong>.</li>
        <li>Cada diapositiva debe conectar con la anterior y la siguiente.</li>
      </ul>
      <h3>3. Conclusión</h3>
      <p>Tan importante como la introducción. <strong>Fija el mensaje en la mente del público</strong>:</p>
      <ul>
        <li><em>Resume</em> los puntos más importantes del desarrollo.</li>
        <li>Retoma el objetivo y confirma si se logró.</li>
        <li>Incluye una <strong>reflexión final</strong> o llamado a la acción.</li>
        <li>Abre espacio para <em>preguntas del público</em>.</li>
      </ul>
      <div class="warn-box"><strong>📐 Estructura del taller (10 diapositivas mínimo):</strong><br/>
        <strong>Diap. 1:</strong> Portada &nbsp;·&nbsp; <strong>Diap. 2:</strong> Introducción &nbsp;·&nbsp;
        <strong>Diap. 3–8:</strong> Desarrollo &nbsp;·&nbsp; <strong>Diap. 9:</strong> Conclusión &nbsp;·&nbsp;
        <strong>Diap. 10:</strong> Referencias
      </div>
    `,
    quiz: [
      { q: "¿Cuál es el objetivo principal de la INTRODUCCIÓN en una presentación?", opts: ["Mostrar las conclusiones al principio", "Captar la atención del público e informar qué se va a tratar", "Agradecer al público por asistir", "Resumir el desarrollo del tema"], correct: 1 },
      { q: "¿Cómo debe estar organizado el DESARROLLO?", opts: ["De lo complejo a lo simple", "Con una sola diapositiva sin imágenes", "Dividido en secciones, de lo simple a lo complejo, apoyado con ejemplos e imágenes", "Solo con texto sin elementos visuales"], correct: 2 },
      { q: "¿Qué debe incluir la CONCLUSIÓN de una presentación efectiva?", opts: ["Información nueva no mencionada antes", "Solo el nombre del autor", "Un resumen de los puntos clave, reflexión final y espacio para preguntas", "La introducción repetida exactamente igual"], correct: 2 }
    ]
  },
  {
    id: 5,
    title: "Consejos para Exponer tu Presentación",
    img: TOPIC_IMAGES[4],
    content: `
      <p>Crear una buena presentación es solo la mitad del trabajo. La otra mitad es <strong>exponerla de manera efectiva</strong>.</p>
      <h3>Antes de la exposición</h3>
      <ul>
        <li>🔁 <strong>Practica antes:</strong> Ensaya en voz alta varias veces. Conocer bien el contenido te dará seguridad y fluidez.</li>
        <li>⏱️ <strong>Controla el tiempo:</strong> Practica cronometrando. Tienes <em>5 minutos</em> para este taller.</li>
        <li>💾 <strong>Copias de respaldo:</strong> Google Drive, correo electrónico y USB.</li>
        <li>🖥️ <strong>Verifica el equipo:</strong> Proyector, computador y sonido deben funcionar correctamente.</li>
        <li>🔍 <strong>Revisa la ortografía:</strong> Los errores de escritura restan seriedad.</li>
      </ul>
      <h3>Durante la exposición</h3>
      <ul>
        <li>👁️ <strong>Contacto visual:</strong> Mira a tu audiencia, no a la pantalla ni al computador.</li>
        <li>🗣️ <strong>Voz clara y adecuada:</strong> Habla lo suficientemente fuerte y a un ritmo apropiado.</li>
        <li>📵 <strong>No leas las diapositivas:</strong> Son apoyo visual para el público, no un guion para ti.</li>
        <li>🖐️ <strong>Gestos naturales:</strong> Acompaña con movimientos para enfatizar ideas.</li>
        <li>⏸️ <strong>Pausas estratégicas:</strong> Una pausa breve antes de un punto importante llama la atención.</li>
      </ul>
      <h3>Criterios de evaluación</h3>
      <div class="eval-grid">
        <div class="eval-card"><span class="ei">🎨</span><strong>Diseño</strong><p>Uso adecuado de colores, fuentes y elementos visuales.</p></div>
        <div class="eval-card"><span class="ei">📋</span><strong>Contenido</strong><p>Claridad y organización de la información.</p></div>
        <div class="eval-card"><span class="ei">🎤</span><strong>Exposición</strong><p>Fluidez, contacto visual y manejo del tiempo (5 min).</p></div>
      </div>
    `,
    quiz: [
      { q: "¿Por qué NO se debe leer directamente las diapositivas durante la exposición?", opts: ["Porque las diapositivas son apoyo visual para el público, no un guion para el expositor", "Porque está prohibido por el docente", "Porque el texto suele estar mal escrito", "Porque el público no sabe leer"], correct: 0 },
      { q: "¿Cuánto tiempo tiene cada estudiante para su exposición según el taller?", opts: ["2 minutos", "10 minutos", "5 minutos", "15 minutos"], correct: 2 },
      { q: "¿Cuáles son los tres criterios de evaluación de la actividad práctica?", opts: ["Ortografía, velocidad y creatividad", "Diseño, contenido y exposición", "Longitud, colores y animaciones", "Introducción, desarrollo y conclusión"], correct: 1 }
    ]
  },
  {
    id: 6,
    title: "Actividad Práctica: Creación y Exposición",
    img: TOPIC_IMAGES[5],
    content: `
      <p>¡Es momento de demostrar todo lo aprendido! Crearás tu propia presentación digital y la expondrás ante la clase.</p>
      <h3>Instrucciones</h3>
      <ol class="steps-list">
        <li>Usa <strong>Google Slides, PowerPoint</strong> o la herramienta de tu preferencia.</li>
        <li>Crea una presentación de <em>mínimo 10 diapositivas</em> sobre un tema de tu interés.</li>
        <li>Incluye <strong>título, introducción, desarrollo, conclusión</strong> y al menos una imagen o gráfico.</li>
        <li>Aplica las <em>buenas prácticas</em> de diseño: claridad, consistencia, contraste, multimedia y animaciones moderadas.</li>
        <li>Practica tu exposición hasta manejar el tiempo de <strong>5 minutos</strong> exactos.</li>
      </ol>
      <div class="info-box"><strong>💡 Ideas de temas:</strong> Medio ambiente · Tecnología · Deportes · Música · Ciencia · Cultura colombiana · Redes sociales · Inteligencia Artificial · Animales en extinción · ¡O el tema que más te apasione!</div>
      <h3>¡Recapitulando todo el taller!</h3>
      <ul>
        <li>✅ <strong>Conceptos básicos:</strong> presentación digital, diapositiva, animación, transición, multimedia.</li>
        <li>✅ <strong>Herramientas:</strong> PowerPoint, Google Slides, Canva, Prezi, LibreOffice y más.</li>
        <li>✅ <strong>Buenas prácticas:</strong> claridad, consistencia, contraste, multimedia, animaciones.</li>
        <li>✅ <strong>Estructura efectiva:</strong> introducción, desarrollo y conclusión.</li>
        <li>✅ <strong>Consejos para exponer:</strong> contacto visual, voz clara, no leer las diapositivas, practicar.</li>
      </ul>
    `,
    quiz: [
      { q: "¿Cuántas diapositivas mínimo debe tener la presentación de la actividad práctica?", opts: ["5 diapositivas", "8 diapositivas", "10 diapositivas", "15 diapositivas"], correct: 2 },
      { q: "¿Cuál de estos elementos es OBLIGATORIO incluir en la presentación?", opts: ["Videos de YouTube en cada diapositiva", "Al menos una imagen o gráfico, además de título, introducción, desarrollo y conclusión", "Animaciones en todas las diapositivas", "Mínimo 3 colores diferentes por diapositiva"], correct: 1 },
      { q: "¿Cuál afirmación resume mejor lo aprendido en el taller?", opts: ["Las presentaciones digitales solo sirven para el trabajo", "Lo más importante es que tenga muchas animaciones", "Una buena presentación combina diseño claro, contenido organizado y una exposición fluida", "No importa el diseño, solo el contenido escrito"], correct: 2 }
    ]
  }
];

const DEFAULT_USERS = [
  { username: "docente",      password: "santa2024", role: "teacher", name: "Hugo Ortiz" },
  { username: "estudiante01", password: "abc123",    role: "student", name: "Estudiante 01" },
  { username: "estudiante02", password: "abc123",    role: "student", name: "Estudiante 02" }
];

// ───────────────────────────────────────────
//  STORAGE
// ───────────────────────────────────────────
const LS = {
  get: (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set: (k, v) => localStorage.setItem(k, JSON.stringify(v))
};
const getTopics   = ()  => LS.get('edu_topics',   DEFAULT_TOPICS);
const saveTopics  = t   => LS.set('edu_topics',   t);
const getUsers    = ()  => LS.get('edu_users',    DEFAULT_USERS);
const saveUsers   = u   => LS.set('edu_users',    u);
const getProgress = ()  => LS.get('edu_progress', {});
const saveProgress = p  => LS.set('edu_progress', p);

function getStudentProg(username) {
  const all = getProgress();
  return all[username] || { completed: [], quizResults: {} };
}

// Guarda resultado DETALLADO (para el docente) y marca tema como completado
function saveQuizResult(username, topicId, results) {
  const all = getProgress();
  if (!all[username]) all[username] = { completed: [], quizResults: {} };
  if (!all[username].quizResults) all[username].quizResults = {};
  all[username].quizResults[topicId] = results;
  if (!all[username].completed.includes(topicId)) all[username].completed.push(topicId);
  saveProgress(all);
}

// Resetea completamente el avance de un estudiante
function resetStudentProgress(username) {
  const all = getProgress();
  delete all[username];
  saveProgress(all);
}

// ───────────────────────────────────────────
//  CALIFICACIÓN 1–5 colombiana
// ───────────────────────────────────────────
function calcNota(correct, total) {
  if (total === 0) return 1.0;
  const pct = correct / total;
  // Escala: 0%→1.0, 60%→3.0, 100%→5.0
  if (pct >= 1)   return 5.0;
  if (pct >= 0.9) return 4.8;
  if (pct >= 0.8) return 4.5;
  if (pct >= 0.7) return 4.0;
  if (pct >= 0.6) return 3.5;
  if (pct >= 0.5) return 3.0;
  if (pct >= 0.4) return 2.5;
  if (pct >= 0.3) return 2.0;
  if (pct >= 0.2) return 1.5;
  return 1.0;
}

function notaEmoji(nota) {
  if (nota >= 4.5) return '🏆';
  if (nota >= 4.0) return '🎉';
  if (nota >= 3.5) return '😊';
  if (nota >= 3.0) return '👍';
  return '📚';
}
function notaMsg(nota) {
  if (nota >= 4.5) return '¡Sobresaliente! Dominaste el tema perfectamente.';
  if (nota >= 4.0) return '¡Muy bien! Tienes un gran dominio del tema.';
  if (nota >= 3.5) return 'Buen trabajo. Sigue así y lo lograrás aún mejor.';
  if (nota >= 3.0) return 'Aprobado. Repasa el contenido para reforzar lo aprendido.';
  return 'Continúa revisando el tema. ¡Con práctica mejorarás! 💪';
}
function notaColor(nota) {
  if (nota >= 4.0) return 'var(--accent)';
  if (nota >= 3.0) return 'var(--accent3)';
  return 'var(--accent2)';
}

// ───────────────────────────────────────────
//  ESTADO GLOBAL
// ───────────────────────────────────────────
let currentUser    = null;
let activeTopicId  = null;
let editingTopicId = null;
let resetUsername  = null; // para el modal de reset

// ───────────────────────────────────────────
//  PANTALLAS
// ───────────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// ───────────────────────────────────────────
//  LOGIN
// ───────────────────────────────────────────
document.getElementById('form-login').addEventListener('submit', e => {
  e.preventDefault();
  const user = document.getElementById('inp-user').value.trim();
  const pass = document.getElementById('inp-pass').value;
  const found = getUsers().find(u => u.username === user && u.password === pass);
  const err = document.getElementById('login-error');
  if (!found) { err.classList.remove('hidden'); return; }
  err.classList.add('hidden');
  currentUser = found;
  if (found.role === 'teacher') { showScreen('screen-teacher'); initTeacher(); }
  else { showScreen('screen-student'); initStudent(); }
});

// ───────────────────────────────────────────
//  LOGOUT
// ───────────────────────────────────────────
['btn-out-std', 'btn-out-teacher'].forEach(id =>
  document.getElementById(id).addEventListener('click', logout));

function logout() {
  currentUser = null; activeTopicId = null;
  document.getElementById('inp-user').value = '';
  document.getElementById('inp-pass').value = '';
  showScreen('screen-login');
}

// ───────────────────────────────────────────
//  BOTONES DE INICIO (estudiante)
// ───────────────────────────────────────────
function goHome() {
  activeTopicId = null;
  renderSidebar();
  document.getElementById('state-topic').classList.add('hidden');
  document.getElementById('state-finished').classList.add('hidden');
  document.getElementById('state-welcome').classList.remove('hidden');
  document.getElementById('s-main').scrollTo(0, 0);
  renderWelcomePreview();
}

document.getElementById('btn-home-header').addEventListener('click', goHome);
document.getElementById('btn-sidebar-home').addEventListener('click', () => {
  document.getElementById('s-sidebar').classList.remove('open');
  goHome();
});
document.getElementById('btn-gohome').addEventListener('click', goHome);

// Sidebar toggle (mobile)
document.getElementById('sidebar-toggle').addEventListener('click', () =>
  document.getElementById('s-sidebar').classList.toggle('open'));
document.getElementById('s-main').addEventListener('click', () =>
  document.getElementById('s-sidebar').classList.remove('open'));

// ───────────────────────────────────────────
//  INIT ESTUDIANTE
// ───────────────────────────────────────────
function initStudent() {
  document.getElementById('std-name').textContent = currentUser.name;
  document.getElementById('std-av').textContent   = currentUser.name[0].toUpperCase();
  renderSidebar();
  renderWelcomePreview();
  // Mostrar bienvenida
  document.getElementById('state-welcome').classList.remove('hidden');
  document.getElementById('state-topic').classList.add('hidden');
  document.getElementById('state-finished').classList.add('hidden');
}

// Preview de los 6 temas en la pantalla de bienvenida
function renderWelcomePreview() {
  const topics = getTopics();
  const prog   = getStudentProg(currentUser.username);
  const wrap   = document.getElementById('welcome-topics-preview');
  wrap.innerHTML = '';
  topics.forEach((t, idx) => {
    const isDone     = prog.completed.includes(t.id);
    const isFirst    = idx === 0;
    const prevDone   = idx === 0 || prog.completed.includes(topics[idx-1].id);
    const isUnlocked = isFirst || prevDone;

    const card = document.createElement('div');
    card.className = `wtp-card${!isUnlocked ? ' wtp-locked' : ''}`;
    card.innerHTML = `
      <img class="wtp-img" src="${t.img || ''}" alt="${t.title}" loading="lazy"/>
      <div class="wtp-info">
        <div class="wtp-num">TEMA ${idx+1}</div>
        <div class="wtp-name">${t.title}</div>
      </div>
      <div class="wtp-status">${isDone ? '✅' : isUnlocked ? '📖' : '🔒'}</div>`;
    if (isUnlocked) card.addEventListener('click', () => openTopic(t.id));
    wrap.appendChild(card);
  });
}

document.getElementById('btn-start').addEventListener('click', () => {
  const topics = getTopics();
  if (topics.length > 0) openTopic(topics[0].id);
});
document.getElementById('btn-review').addEventListener('click', () => {
  const topics = getTopics();
  if (topics.length > 0) openTopic(topics[0].id);
});

// ───────────────────────────────────────────
//  SIDEBAR
// ───────────────────────────────────────────
function renderSidebar() {
  const topics = getTopics();
  const prog   = getStudentProg(currentUser.username);
  const list   = document.getElementById('topic-list');
  list.innerHTML = '';
  const icons = ['📖','🛠️','🎨','🏗️','🎤','🚀'];

  topics.forEach((topic, idx) => {
    const isDone     = prog.completed.includes(topic.id);
    const isUnlocked = idx === 0 || prog.completed.includes(topics[idx-1].id);
    const isActive   = topic.id === activeTopicId;

    const item = document.createElement('div');
    item.className = `t-item${isDone?' t-done':''}${!isUnlocked?' t-locked':''}${isActive?' t-active':''}`;
    item.innerHTML = `
      <div class="t-icon">${isDone ? '✅' : isUnlocked ? (icons[idx]||'📄') : '🔒'}</div>
      <div class="t-info">
        <div class="t-num">Tema ${idx+1}</div>
        <div class="t-name">${topic.title}</div>
      </div>`;
    if (isUnlocked) item.addEventListener('click', () => {
      document.getElementById('s-sidebar').classList.remove('open');
      openTopic(topic.id);
    });
    list.appendChild(item);
  });

  // XP bar
  const total = topics.length;
  const done  = prog.completed.filter(id => topics.find(t => t.id === id)).length;
  const pct   = total > 0 ? Math.round((done/total)*100) : 0;
  document.getElementById('xp-fill').style.width = pct + '%';
  document.getElementById('xp-label').textContent = `${done} / ${total} temas`;

  // Estrellas
  const starsRow = document.getElementById('stars-row');
  starsRow.innerHTML = '';
  for (let i = 0; i < total; i++) {
    const s = document.createElement('span');
    s.className = `star${prog.completed.includes(topics[i]?.id) ? ' lit' : ''}`;
    s.textContent = '⭐';
    starsRow.appendChild(s);
  }
  document.getElementById('stars-msg').textContent =
    done === 0 ? '¡Completa los temas!' :
    done === total ? '¡Lección completada! 🎉' : `${done} de ${total} completados`;
}

// ───────────────────────────────────────────
//  ABRIR TEMA
// ───────────────────────────────────────────
function openTopic(topicId) {
  const topics = getTopics();
  const topic  = topics.find(t => t.id === topicId);
  if (!topic) return;
  activeTopicId = topicId;
  renderSidebar();

  document.getElementById('state-welcome').classList.add('hidden');
  document.getElementById('state-finished').classList.add('hidden');
  const stateEl = document.getElementById('state-topic');
  stateEl.classList.remove('hidden');
  document.getElementById('s-main').scrollTo(0, 0);

  const topicIdx = topics.findIndex(t => t.id === topicId);
  document.getElementById('topic-num-badge').textContent = `Tema ${topicIdx+1} de ${topics.length}`;
  document.getElementById('topic-title').textContent     = topic.title;
  document.getElementById('topic-hero-img').src          = topic.img || '';

  document.getElementById('topic-body').innerHTML = topic.content;

  const prog   = getStudentProg(currentUser.username);
  const isDone = prog.completed.includes(topicId);

  const quizWrap    = document.getElementById('quiz-wrap');
  const resultScreen = document.getElementById('quiz-result-screen');
  const doneMsgEl   = document.getElementById('quiz-done-msg');

  quizWrap.classList.add('hidden');
  resultScreen.classList.add('hidden');
  doneMsgEl.classList.add('hidden');

  if (isDone) {
    // Tema ya completado: mostrar resumen de nota y navegación
    doneMsgEl.classList.remove('hidden');
    renderDoneSummary(topic, topicIdx, topics, prog);
    setupDoneNav(topicIdx, topics);
  } else {
    // Tema pendiente: mostrar quiz
    quizWrap.classList.remove('hidden');
    renderQuiz(topic, topicIdx, topics);
  }
}

// ───────────────────────────────────────────
//  RENDER QUIZ
// ───────────────────────────────────────────
function renderQuiz(topic, topicIdx, topics) {
  const container = document.getElementById('quiz-questions-list');
  const submitBtn = document.getElementById('btn-submit-quiz');
  const introMsg  = document.getElementById('quiz-intro-msg');
  container.innerHTML = '';
  submitBtn.disabled  = false;
  submitBtn.innerHTML = '<span>Enviar respuestas</span> 🚀';

  const isLast = topicIdx === topics.length - 1;
  introMsg.innerHTML = isLast
    ? '¡Último tema! Responde y completa la lección. <strong>¡Tú puedes lograrlo! 💪</strong>'
    : 'Responde todas las preguntas y presiona <strong>Enviar</strong>. Recibirás tu calificación al finalizar.';

  topic.quiz.forEach((q, qi) => {
    const card = document.createElement('div');
    card.className = 'q-card';
    card.innerHTML = `
      <div class="q-text"><div class="q-num">${qi+1}</div><span>${q.q}</span></div>
      <div class="q-options">
        ${q.opts.map((opt, oi) => `
          <label class="q-opt" data-qi="${qi}" data-oi="${oi}">
            <input type="radio" name="q_${qi}" value="${oi}"/>
            <div class="q-radio"></div>
            ${opt}
          </label>`).join('')}
      </div>`;
    container.appendChild(card);
  });

  // Custom radio highlight
  container.querySelectorAll('.q-opt').forEach(opt => {
    opt.addEventListener('click', () => {
      const qi = opt.dataset.qi;
      container.querySelectorAll(`[data-qi="${qi}"]`).forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      opt.querySelector('input').checked = true;
    });
  });
}

// ───────────────────────────────────────────
//  ENVIAR QUIZ
// ───────────────────────────────────────────
document.getElementById('btn-submit-quiz').addEventListener('click', () => {
  const topics   = getTopics();
  const topic    = topics.find(t => t.id === activeTopicId);
  if (!topic) return;
  const topicIdx = topics.findIndex(t => t.id === activeTopicId);
  const container = document.getElementById('quiz-questions-list');

  // Verificar que todas están respondidas
  let allAnswered = true;
  topic.quiz.forEach((q, qi) => {
    if (!container.querySelector(`input[name="q_${qi}"]:checked`)) allAnswered = false;
  });
  if (!allAnswered) {
    // Resaltar preguntas sin responder
    topic.quiz.forEach((q, qi) => {
      const card = container.children[qi];
      if (!container.querySelector(`input[name="q_${qi}"]:checked`)) {
        card.style.borderColor = 'var(--accent2)';
        setTimeout(() => card.style.borderColor = '', 2000);
      }
    });
    return;
  }

  // Recopilar resultados (guardados solo para el docente)
  const results = topic.quiz.map((q, qi) => {
    const sel = container.querySelector(`input[name="q_${qi}"]:checked`);
    const selected = sel ? parseInt(sel.value) : -1;
    return { q: q.q, opts: q.opts, correct: q.correct, selected, isCorrect: selected === q.correct };
  });

  const correctCount = results.filter(r => r.isCorrect).length;
  const total        = results.length;
  const nota         = calcNota(correctCount, total);

  // Guardar (para docente)
  saveQuizResult(currentUser.username, activeTopicId, results);

  // Deshabilitar quiz
  container.querySelectorAll('input').forEach(i => i.disabled = true);
  document.getElementById('btn-submit-quiz').disabled = true;

  // Mostrar pantalla de resultado AL ESTUDIANTE
  document.getElementById('quiz-wrap').classList.add('hidden');
  showQuizResult(correctCount, total, nota, topicIdx, topics);

  renderSidebar();
});

// ───────────────────────────────────────────
//  PANTALLA DE RESULTADO (estudiante)
// ───────────────────────────────────────────
function showQuizResult(correctCount, total, nota, topicIdx, topics) {
  const rs = document.getElementById('quiz-result-screen');
  rs.classList.remove('hidden');
  rs.scrollIntoView({ behavior: 'smooth', block: 'center' });

  // Emoji y título
  document.getElementById('qrs-emoji').textContent  = notaEmoji(nota);
  document.getElementById('qrs-title').textContent  = nota >= 4 ? '¡Excelente trabajo!' : nota >= 3 ? 'Buen trabajo 👍' : '¡Sigue practicando! 💪';
  document.getElementById('qrs-correct').textContent = correctCount;
  document.getElementById('qrs-wrong').textContent   = total - correctCount;

  // Nota con color
  const notaEl = document.getElementById('qrs-nota');
  notaEl.textContent = nota.toFixed(1);
  notaEl.style.background = `linear-gradient(135deg, ${notaColor(nota)}, var(--accent3))`;
  notaEl.style['-webkit-background-clip'] = 'text';
  notaEl.style['-webkit-text-fill-color'] = 'transparent';
  notaEl.style['background-clip'] = 'text';

  // Estrellas de calificación (5 estrellas)
  const starsEl  = document.getElementById('qrs-stars');
  const starsFull = Math.round(nota);
  starsEl.innerHTML = '';
  for (let i = 1; i <= 5; i++) {
    const s = document.createElement('span');
    s.className = i <= starsFull ? 'qrs-star-full' : 'qrs-star-empty';
    s.style.animationDelay = `${(i-1)*0.12}s`;
    s.textContent = '⭐';
    starsEl.appendChild(s);
  }

  document.getElementById('qrs-msg').textContent = notaMsg(nota);

  // Navegación
  setupResultNav(topicIdx, topics, 'qrs-btn-prev', 'qrs-btn-home', 'qrs-btn-next');
}

function setupResultNav(topicIdx, topics, prevId, homeId, nextId) {
  const prevBtn = document.getElementById(prevId);
  const nextBtn = document.getElementById(nextId);
  const homeBtn = document.getElementById(homeId);

  // Anterior
  if (topicIdx > 0) {
    prevBtn.disabled = false;
    prevBtn.onclick = () => openTopic(topics[topicIdx-1].id);
  } else {
    prevBtn.disabled = true;
  }

  // Inicio
  homeBtn.onclick = goHome;

  // Siguiente
  const nextTopic = topics[topicIdx+1];
  if (nextTopic) {
    const prog = getStudentProg(currentUser.username);
    const isNextUnlocked = prog.completed.includes(topics[topicIdx].id);
    nextBtn.disabled = !isNextUnlocked;
    nextBtn.textContent = 'Siguiente →';
    nextBtn.onclick = () => openTopic(nextTopic.id);
  } else {
    // Último tema completado → ir a pantalla final
    nextBtn.textContent = '🏆 Ver mis logros';
    nextBtn.disabled = false;
    nextBtn.onclick = () => {
      document.getElementById('state-topic').classList.add('hidden');
      document.getElementById('state-finished').classList.remove('hidden');
      document.getElementById('s-main').scrollTo(0, 0);
    };
  }
}

// ───────────────────────────────────────────
//  RESUMEN CUANDO EL TEMA YA FUE COMPLETADO
// ───────────────────────────────────────────
function renderDoneSummary(topic, topicIdx, topics, prog) {
  const qResults = (prog.quizResults || {})[topic.id];
  const summaryEl = document.getElementById('done-summary');

  if (qResults) {
    const correct  = qResults.filter(r => r.isCorrect).length;
    const total    = qResults.length;
    const nota     = calcNota(correct, total);
    const starsFull = Math.round(nota);
    const starsHTML = Array.from({length:5}, (_,i) =>
      `<span style="font-size:20px;${i < starsFull ? '' : 'filter:grayscale(1) opacity(0.3)'}">⭐</span>`
    ).join('');
    summaryEl.innerHTML = `
      <strong>Tu resultado en este tema:</strong><br/>
      <span style="font-size:13px">Respuestas correctas: <strong>${correct} de ${total}</strong></span><br/>
      <span class="done-nota">${nota.toFixed(1)}</span> <span style="font-size:13px;color:var(--muted)">/ 5.0</span>
      <div style="margin-top:8px">${starsHTML}</div>`;
  } else {
    summaryEl.innerHTML = '<span style="font-size:13px;color:var(--muted)">Tema completado. Puedes repasar el contenido libremente.</span>';
  }
}

function setupDoneNav(topicIdx, topics) {
  setupResultNav(topicIdx, topics, 'done-btn-prev', 'done-btn-home', 'done-btn-next');
}

// ───────────────────────────────────────────
//  DOCENTE
// ───────────────────────────────────────────
function initTeacher() {
  renderProgress();
  renderTopicsAdmin();
  renderStudentsList();
  switchTab('progress');
}

document.querySelectorAll('.t-tab').forEach(btn =>
  btn.addEventListener('click', () => switchTab(btn.dataset.tab)));

function switchTab(tab) {
  document.querySelectorAll('.t-tab').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.t-panel').forEach(p => { p.classList.remove('active'); p.classList.add('hidden'); });
  document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
  const panel = document.getElementById(`panel-${tab}`);
  panel.classList.remove('hidden'); panel.classList.add('active');
}

// ─ PROGRESO (docente ve TODO: aciertos, fallos, nota por tema) ─
function renderProgress() {
  const students = getUsers().filter(u => u.role === 'student');
  const topics   = getTopics();
  const allProg  = getProgress();
  const container = document.getElementById('progress-content');

  if (students.length === 0) {
    container.innerHTML = '<p style="color:var(--muted);padding:20px">No hay estudiantes registrados aún.</p>';
    return;
  }
  container.innerHTML = '';

  students.forEach(student => {
    const prog   = allProg[student.username] || { completed: [], quizResults: {} };
    const done   = prog.completed.filter(id => topics.find(t => t.id === id)).length;
    const pct    = topics.length > 0 ? Math.round((done/topics.length)*100) : 0;
    const bClass = pct===100 ? 'badge-done' : pct>0 ? 'badge-prog' : 'badge-pend';
    const bText  = pct===100 ? '✅ Completo' : pct>0 ? '🔄 En progreso' : '⏳ Sin iniciar';

    const card = document.createElement('div');
    card.className = 'student-progress-card';

    // Header
    const hd = document.createElement('div');
    hd.className = 'spc-header';
    hd.innerHTML = `
      <div class="spc-av">${student.name[0].toUpperCase()}</div>
      <div class="spc-info">
        <div class="spc-name">${student.name}</div>
        <div class="spc-user">@${student.username}</div>
      </div>
      <div class="spc-bar-wrap">
        <div class="spc-bar"><div class="spc-bar-fill" style="width:${pct}%"></div></div>
        <div class="spc-pct">${done}/${topics.length} temas · ${pct}%</div>
      </div>
      <span class="spc-badge ${bClass}">${bText}</span>
      <button class="btn-reset-student" onclick="openResetModal('${student.username}','${student.name}')">🔄 Resetear</button>
      <span class="spc-toggle" id="tgl-${student.username}">▼</span>`;

    // Detalle expandible
    const detail = document.createElement('div');
    detail.className = 'spc-detail';
    detail.id = `detail-${student.username}`;
    detail.style.display = 'none';

    if (done === 0) {
      detail.innerHTML = '<p style="color:var(--dim);font-size:13px;padding-top:12px">Este estudiante aún no ha completado ningún tema.</p>';
    } else {
      let html = '<span class="spc-detail-title">Detalle de resultados por tema</span>';
      topics.forEach(topic => {
        const qr = (prog.quizResults||{})[topic.id];
        if (!qr) return;
        const correct   = qr.filter(r => r.isCorrect).length;
        const total     = qr.length;
        const nota      = calcNota(correct, total);
        const nClass    = nota >= 4 ? 'nota-5' : nota >= 3 ? 'nota-3-4' : 'nota-baja';
        html += `<div class="topic-quiz-row">
          <div class="tqr-head">
            <span class="tqr-topic">${topic.title}</span>
            <span class="tqr-nota ${nClass}">${correct}/${total} correctas · Nota: ${nota.toFixed(1)}</span>
          </div>`;
        qr.forEach((r, ri) => {
          const icon         = r.isCorrect ? '✅' : '❌';
          const selectedLbl  = r.selected >= 0 ? r.opts[r.selected] : '(sin responder)';
          const correctLbl   = r.opts[r.correct];
          html += `<div class="q-detail-row">
            <span class="q-detail-icon">${icon}</span>
            <div class="q-detail-text">
              <div>${ri+1}. ${r.q}</div>
              <div class="q-detail-ans">
                Respondió: <span class="${r.isCorrect?'ans-correct':'ans-wrong'}">${selectedLbl}</span>
                ${!r.isCorrect ? ` · Respuesta correcta: <span class="ans-correct">${correctLbl}</span>` : ''}
              </div>
            </div>
          </div>`;
        });
        html += '</div>';
      });
      detail.innerHTML = html;
    }

    hd.addEventListener('click', e => {
      if (e.target.classList.contains('btn-reset-student')) return;
      const isOpen = detail.style.display !== 'none';
      detail.style.display = isOpen ? 'none' : 'block';
      document.getElementById(`tgl-${student.username}`)?.classList.toggle('open', !isOpen);
    });

    card.appendChild(hd);
    card.appendChild(detail);
    container.appendChild(card);
  });
}

// ─ RESET MODAL ─
window.openResetModal = function(username, name) {
  resetUsername = username;
  document.getElementById('reset-student-name').textContent = name;
  document.getElementById('modal-reset').classList.remove('hidden');
};

['modal-reset-x','modal-reset-cancel'].forEach(id =>
  document.getElementById(id).addEventListener('click', () => {
    document.getElementById('modal-reset').classList.add('hidden');
    resetUsername = null;
  }));

document.getElementById('btn-reset-confirm').addEventListener('click', () => {
  if (!resetUsername) return;
  resetStudentProgress(resetUsername);
  document.getElementById('modal-reset').classList.add('hidden');
  resetUsername = null;
  renderProgress();
  renderStudentsList();
});

// ─ TOPICS ADMIN ─
function renderTopicsAdmin() {
  const topics    = getTopics();
  const container = document.getElementById('topics-admin');
  container.innerHTML = '';
  topics.forEach((t, idx) => {
    const item = document.createElement('div');
    item.className = 'topic-admin-item';
    item.innerHTML = `
      <div class="ta-num">${idx+1}</div>
      <div class="ta-name">${t.title}</div>
      <div class="ta-actions">
        <button class="btn-edit-t" onclick="openEditTopic(${t.id})">✏️ Editar</button>
        <button class="btn-del-t" onclick="deleteTopic(${t.id})">🗑️ Eliminar</button>
      </div>`;
    container.appendChild(item);
  });
}

document.getElementById('btn-add-topic').addEventListener('click', () => {
  editingTopicId = null;
  document.getElementById('modal-title').textContent = 'Nuevo Tema';
  ['m-title','m-img','m-content','m-quiz'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('modal').classList.remove('hidden');
});

window.openEditTopic = function(id) {
  const topic = getTopics().find(t => t.id === id);
  if (!topic) return;
  editingTopicId = id;
  document.getElementById('modal-title').textContent = 'Editar Tema';
  document.getElementById('m-title').value   = topic.title;
  document.getElementById('m-img').value     = topic.img || '';
  document.getElementById('m-content').value = topic.content;
  const quizText = (topic.quiz||[]).map(q =>
    `${q.q} | ${q.opts.join(' | ')} | ${String.fromCharCode(65+q.correct)}`).join('\n');
  document.getElementById('m-quiz').value = quizText;
  document.getElementById('modal').classList.remove('hidden');
};

window.deleteTopic = function(id) {
  if (!confirm('¿Eliminar este tema?')) return;
  saveTopics(getTopics().filter(t => t.id !== id));
  renderTopicsAdmin(); renderProgress();
};

document.getElementById('modal-save').addEventListener('click', () => {
  const title   = document.getElementById('m-title').value.trim();
  const img     = document.getElementById('m-img').value.trim();
  const content = document.getElementById('m-content').value.trim();
  const quizRaw = document.getElementById('m-quiz').value.trim();
  if (!title || !content) { alert('El título y el contenido son obligatorios.'); return; }

  const quiz = [];
  if (quizRaw) quizRaw.split('\n').forEach(line => {
    const parts = line.split('|').map(p => p.trim());
    if (parts.length < 4) return;
    const q = parts[0];
    const opts = parts.slice(1, parts.length-1);
    const correct = parts[parts.length-1].toUpperCase().charCodeAt(0) - 65;
    if (correct >= 0 && correct < opts.length) quiz.push({ q, opts, correct });
  });

  const topics = getTopics();
  if (editingTopicId) {
    const idx = topics.findIndex(t => t.id === editingTopicId);
    if (idx > -1) topics[idx] = { ...topics[idx], title, img, content, quiz };
  } else {
    topics.push({ id: Date.now(), title, img, content, quiz });
  }
  saveTopics(topics);
  renderTopicsAdmin(); renderProgress();
  document.getElementById('modal').classList.add('hidden');
});

['modal-x','modal-cancel'].forEach(id =>
  document.getElementById(id).addEventListener('click', () =>
    document.getElementById('modal').classList.add('hidden')));

// ─ STUDENTS ─
function renderStudentsList() {
  const students  = getUsers().filter(u => u.role === 'student');
  const topics    = getTopics();
  const allProg   = getProgress();
  const container = document.getElementById('students-list');
  container.innerHTML = '';

  if (students.length === 0) {
    container.innerHTML = '<p style="color:var(--muted)">No hay estudiantes registrados.</p>';
    return;
  }
  students.forEach(u => {
    const prog = allProg[u.username] || { completed: [] };
    const done = prog.completed.filter(id => topics.find(t => t.id === id)).length;
    const row  = document.createElement('div');
    row.className = 'student-row';
    row.innerHTML = `
      <div class="sr-av">${u.name[0].toUpperCase()}</div>
      <div class="sr-info">
        <div class="sr-name">${u.name}</div>
        <div class="sr-user">@${u.username} · contraseña: ${u.password} · ${done}/${topics.length} temas completados</div>
      </div>
      <button class="btn-del-s" onclick="deleteStudent('${u.username}')" title="Eliminar">×</button>`;
    container.appendChild(row);
  });
}

document.getElementById('btn-reg-student').addEventListener('click', () => {
  const name = document.getElementById('ns-name').value.trim();
  const user = document.getElementById('ns-user').value.trim();
  const pass = document.getElementById('ns-pass').value.trim();
  const msg  = document.getElementById('reg-msg');
  if (!name || !user || !pass) { alert('Completa todos los campos.'); return; }
  const users = getUsers();
  if (users.find(u => u.username === user)) { alert('Ese usuario ya existe.'); return; }
  users.push({ username: user, password: pass, role: 'student', name });
  saveUsers(users);
  ['ns-name','ns-user','ns-pass'].forEach(id => document.getElementById(id).value = '');
  msg.textContent = `✅ "${name}" registrado correctamente.`;
  msg.classList.remove('hidden');
  setTimeout(() => msg.classList.add('hidden'), 3000);
  renderStudentsList(); renderProgress();
});

window.deleteStudent = function(username) {
  if (!confirm(`¿Eliminar al estudiante @${username}? Su progreso también se eliminará.`)) return;
  saveUsers(getUsers().filter(u => u.username !== username));
  const p = getProgress(); delete p[username]; saveProgress(p);
  renderStudentsList(); renderProgress();
};

// ───────────────────────────────────────────
//  PARTÍCULAS LOGIN
// ───────────────────────────────────────────
(function() {
  const c = document.getElementById('particles');
  if (!c) return;
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('div');
    const s = Math.random()*4+2;
    p.style.cssText = `position:absolute;width:${s}px;height:${s}px;border-radius:50%;background:rgba(0,212,170,${Math.random()*0.3+0.05});left:${Math.random()*100}%;top:${Math.random()*100}%;animation:floatP ${Math.random()*8+6}s ease-in-out infinite;animation-delay:-${Math.random()*8}s;`;
    c.appendChild(p);
  }
  const st = document.createElement('style');
  st.textContent = `@keyframes floatP{0%,100%{transform:translateY(0) translateX(0);opacity:0.5;}33%{transform:translateY(-30px) translateX(15px);opacity:0.8;}66%{transform:translateY(-15px) translateX(-20px);opacity:0.3;}}`;
  document.head.appendChild(st);
})();

// ───────────────────────────────────────────
//  INIT
// ───────────────────────────────────────────
if (!localStorage.getItem('edu_topics')) saveTopics(DEFAULT_TOPICS);
if (!localStorage.getItem('edu_users'))  saveUsers(DEFAULT_USERS);
showScreen('screen-login');

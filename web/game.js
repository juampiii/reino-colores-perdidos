// Pure rules shared by the browser and the regression tests.
export const STORAGE_KEY = 'reino-colores-v1';
export const hueDistance = (a,b) => Math.min(Math.abs(a-b),360-Math.abs(a-b));
export function luminance(hex) {
  const c = hex.replace('#','').match(/.{2}/g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
  return .2126*c[0]+.7152*c[1]+.0722*c[2];
}
export function contrast(a,b) { const x=luminance(a),y=luminance(b); return (Math.max(x,y)+.05)/(Math.min(x,y)+.05); }
export function hslHex(h,s,l) {
  s/=100;l/=100;const a=s*Math.min(l,1-l);
  const f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0');};
  return '#'+f(0)+f(8)+f(4);
}
export const chapters = [
  {title:'La disputa de las hadas',world:'El bosque dormido',concept:'Colores complementarios',level:'Primeros pasos',color:'#e8a2c1',icon:'fairy',
   quote:'«¡Rosa!» «¡Azul!» Si seguimos así, Aurora va a necesitar ocho vestidos y un Excel.',
   story:'Flora ha encendido una luz naranja. Primavera necesita el color que más contraste con ella en la rueda cromática. Ayúdalas a ponerse de acuerdo. Por una vez.',
   task:'Haz que la luz naranja destaque con el mayor contraste de matiz posible. Elige un compañero en la rueda.',initial:{hue:null},
   hints:['Los complementarios están enfrentados en la rueda cromática.','Busca al otro lado del círculo: media vuelta son 180°.','30° + 180° = 210°. Elige el azul.'],
   explanation:'En esta rueda de matices, naranja (30°) y azul (210°) son complementarios: están a 180°. Juntos crean tensión y contraste de color. Eso no garantiza que un texto sea legible: para eso también importa la luminancia.',
   link:['Explorar la rueda cromática','https://color.adobe.com/es/create/color-wheel']},
  {title:'El mensaje del emperador',world:'Mulán',concept:'Colores análogos',level:'Primeros pasos',color:'#b8c88d',icon:'fan',
   quote:'«La flor que crece en la adversidad…» Sí, sí. Pero primero hay que abrir este pergamino.',
   story:'El emperador ha sellado un mensaje con una rama de jade. Para abrirlo necesitas tres verdes vecinos de la rueda, de menor a mayor ángulo. Aquí la armonía gana a la fuerza.',
   task:'Abre el sello con tres matices vecinos de la familia del jade. Ordénalos desde el más amarillento al más azulado.',initial:{sequence:[]},
   hints:['Los análogos son vecinos; no están enfrentados.','Empieza por el verde que se acerca al amarillo y termina por el que se acerca al azul.','Pulsa verde lima (90°), verde jade (120°) y verde menta (150°).'],
   explanation:'90°, 120° y 150° son matices cercanos: una armonía análoga. Suele dar continuidad visual. Para evitar que todo parezca igual, puedes variar la luminosidad o reservar un color para el punto de atención.',
   link:['Ver armonías cromáticas','https://color.adobe.com/es/create/color-wheel']},
  {title:'El verano imposible del muñeco de nieve',world:'El reino de hielo',concept:'Matiz, saturación y luminosidad',level:'Exploración',color:'#8cd7de',icon:'sun',
   quote:'«¿Un muñeco de nieve vendiendo vacaciones al sol? No veo ningún fallo en este briefing».',
   story:'El muñeco de nieve ha preparado una campaña veraniega. Pero parece un anuncio de congeladores. Dale un tono cálido, suficiente intensidad y luz sin dejar el cartel lavado.',
   task:'Crea un fondo cálido entre naranja y miel, vivo pero sin aspecto neón, y con cuerpo: ni oscuro ni lavado. Después explica qué control cambia cada cosa.',initial:{h:210,s:30,l:80},
   hints:['Cambia una sola variable cada vez. Primero busca una familia cálida; luego observa intensidad y claridad por separado.','Si el tono ya es cálido pero parece gris, revisa saturación. Si parece casi blanco, revisa luminosidad.','Una solución posible es matiz 35°, saturación 75% y luminosidad 55%. Matiz elige la familia, saturación la intensidad y luminosidad la claridad.'],
   explanation:'Has movido tres variables distintas: el matiz aporta un naranja cálido, la saturación evita un tono apagado y la luminosidad conserva cuerpo. «Cálido» describe una relación visual, no una temperatura física ni una emoción universal.',
   link:['Experimentar con HSL','https://developer.mozilla.org/es/docs/Web/CSS/color_value/hsl']},
  {title:'La letra pequeña de la bruja del mar',world:'El mar profundo',concept:'Contraste accesible',level:'Criterio de diseño',color:'#bb9cde',icon:'shell',
   quote:'«La voz, un pequeño detalle sin importancia… ¿Has leído las condiciones?»',
   story:'La bruja del mar no esconde la cláusula: simplemente la ha compuesto fatal. Cambia la tinta hasta lograr un contraste de al menos 4,5:1 sobre el pergamino. El cálculo se actualiza de verdad.',
   task:'Consigue una relación de contraste mínima de 4,5:1 para texto normal.',initial:{ink:'#bd93bc'},
   hints:['La diferencia de luminosidad cuenta mucho más que usar dos matices distintos.','El fondo es claro. Oscurecer la tinta aumenta el contraste.','El violeta oscuro #42234f funciona. También puedes usar otra tinta con al menos 4,5:1.'],
   explanation:'La relación usa la luminancia relativa de ambos colores. El umbral de 4,5:1 corresponde a texto normal en WCAG AA. No es una medida de «belleza» ni garantiza toda la accesibilidad de una página, pero sí evita muchas letras pequeñas ilegibles.',
   link:['Investigar el contraste','https://webaim.org/resources/contrastchecker/']},
  {title:'Antes del último pétalo',world:'El castillo encantado',concept:'Jerarquía y proporción',level:'Criterio de diseño',color:'#dd8792',icon:'rose',
   quote:'El candelabro ha pedido «un toque de rojo». El dueño del castillo ha pintado todas las paredes. Hay que hablar de proporciones.',
   story:'La rosa debe atraer la mirada sin teñir todo el salón de rojo. Necesitas jerarquía, no memorizar una receta. Puedes resolver el encargo con varias proporciones.',
   task:'Reparte el 100%: el azul debe ocupar más de la mitad; el marfil, al menos el doble que el rojo; y la rosa debe conservar un acento entre 5% y 15%. Explica por qué no necesita dominar la superficie.',initial:{base:35,secondary:30,accent:35},
   hints:['Distingue superficie de protagonismo: algo pequeño puede atraer mucho la mirada por su contraste.','Primero reduce el rojo, después da la mayor superficie al azul y usa marfil como apoyo. Comprueba la suma.','60% azul, 30% marfil y 10% rojo es una solución. También funcionan otras reparticiones que respeten el encargo.'],
   explanation:'La superficie y el peso visual no son lo mismo. Un rojo pequeño puede concentrar la atención por su contraste con el entorno. Has creado una base dominante, un apoyo y un acento. 60–30–10 es una posible guía de composición, no la única respuesta ni una ley.',
   link:['Leer sobre el uso del color','https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_colors/Applying_color']},
  {title:'La noche de las linternas',world:'Enredados',concept:'Relación figura–fondo',level:'Criterio de diseño',color:'#f1c271',icon:'lantern',
   quote:'«Y por fin ya veo la luz». Bueno, ahora mismo no. El cielo y las linternas tienen casi la misma luminosidad.',
   story:'Hay demasiada luz en el cielo. Ajusta los dos planos para que las linternas destaquen, sin perder la noche. El color dorado por sí solo no crea profundidad.',
   task:'Conserva un cielo de noche y unas linternas claras. Sepáralos hasta lograr al menos 7:1 de contraste; después identifica qué crea esa separación.',initial:{sky:55,light:60},
   hints:['Observa la escena en términos de claro y oscuro, no solo de azul y dorado.','Reduce luz en el fondo y aumenta luz en las figuras. Cambia un control cada vez y compara el contador.','Cielo 15% y linternas 80% funcionan. La separación de luminancias, no el simple cambio de matiz, crea el foco.'],
   explanation:'Al separar luminancias, las linternas se convierten en figura y el cielo retrocede. El umbral de 7:1 es parte de este reto visual; no significa que todas las ilustraciones deban cumplirlo. Has creado foco sin añadir más elementos.',
   link:['Revisar luminancia y contraste','https://webaim.org/resources/contrastchecker/']},
  {title:'Una emoción, tres encargos',world:'Del Revés',concept:'Color, contexto y mensaje',level:'Dirección de arte',color:'#e3b6ce',icon:'emotion',
   quote:'Alegría ha propuesto amarillo para todo. Tristeza pide un segundo concepto. Marketing pide que fuera para ayer.',
   story:'No existe una tabla mágica que asigne una emoción universal a cada color. Trabaja con estos encargos concretos y con los códigos ya fijados por la marca.',
   task:'Asigna una paleta a cada campaña. Respeta las pistas del briefing, no una asociación universal.',initial:{answers:['','','']},
   hints:['Lee las restricciones de cada marca: son más útiles que memorizar «rojo significa…».','La app nocturna necesita una base oscura; la marca infantil conserva sus colores vivos; el estudio editorial pide poca saturación.','Descanso → azul noche. Festival → coral y amarillo. Editorial → salvia y marfil.'],
   explanation:'El color adquiere significado por contexto, cultura, producto y experiencia previa. Aquí la elección se justifica por las restricciones del encargo. Probarla con el público sería el siguiente paso; una paleta no garantiza por sí sola una emoción.',
   link:['El color en los sistemas de diseño','https://m3.material.io/styles/color/overview']},
  {title:'El juicio del Olimpo',world:'La antigua Grecia',concept:'El briefing final',level:'La última chispa',color:'#e6cf89',icon:'temple',
   quote:'El villano: «Tengo un logo más grande». Tú: «Yo tengo un sistema visual».',
   story:'El Olimpo necesita una identidad para su portal nocturno. El encargo pide una atmósfera de cielo profundo y una llamada a la acción cálida. El villano exige que lo bonito también se lea. Esta vez tiene razón.',
   task:'Compón una identidad nocturna: base fría y oscura, texto con contraste ≥4,5:1 y acento cálido con contraste ≥3:1. Hay varias paletas válidas. Justifica el criterio de lectura.',initial:{bg:'#e9dec5',text:'#bca0ca',accent:'#7385bc'},
   hints:['Resuelve las relaciones por separado: atmósfera de fondo, lectura del texto y visibilidad del acento.','Puedes usar una base azul o violeta oscura y un acento oro o coral. Comprueba cada pareja con el contador.','Medianoche, marfil y oro funcionan; también tinta violeta, lavanda clara y coral. La luminancia explica la legibilidad.'],
   explanation:'Has combinado intención visual y requisitos medibles: una base nocturna, lectura clara y un acento cálido que destaca. No hay un color «correcto» aislado: funciona la relación entre colores, proporción y propósito. El Olimpo recupera su identidad. El villano pide el archivo editable.',
   link:['Consultar criterios de contraste','https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html']}
];
export const teaching = [
  {summary:'El matiz es la familia del color. En una rueda, los vecinos se parecen; al separarlos aparecen relaciones más contrastadas. Este reto compara matices, no la legibilidad de un texto.',transfer:'En un cartel, una relación complementaria puede dirigir la mirada. Antes de usarla en texto pequeño, comprueba además el contraste de luminancia.'},
  {summary:'Una armonía análoga reúne matices próximos: permite pasar de uno a otro sin un salto brusco. No significa usar exactamente el mismo color tres veces.',transfer:'Prueba una familia análoga para un fondo continuo y cambia luminosidad para separar sus planos. Si todo tiene el mismo peso, la armonía por sí sola no crea jerarquía.'},
  {summary:'HSL separa tres decisiones. Matiz: de qué familia es el color. Saturación: cuánto se aleja del gris. Luminosidad: cuánto se acerca al negro o al blanco. Un color cálido puede ser apagado, oscuro o casi blanco: cambiar una variable no arregla las otras.',transfer:'Si un cliente dice «está apagado», prueba primero la saturación. Si dice «parece lavado», revisa también luminosidad. Compara una variable cada vez y conserva el resto.',
   question:'Si cambias solo la saturación, ¿qué estás modificando?',answer:'intensity',options:[['clarity','La claridad: el color se acerca necesariamente al blanco'],['intensity','La intensidad: la familia se mantiene, pero gana o pierde viveza'],['temperature','La temperatura: el matiz pasa de frío a cálido']]},
  {summary:'Dos colores pueden tener matices muy distintos y aun así resultar difíciles de leer juntos. El contraste de texto se calcula con su luminancia relativa. Para texto normal, WCAG AA pide al menos 4,5:1; importa la pareja completa, no un color aislado.',transfer:'Revisa textos, enlaces y estados desactivados sobre su fondo real. Cambiar de azul a rojo no garantiza mejorar la lectura si ambos tienen luminancias parecidas.'},
  {summary:'La base ocupa la mayor superficie, el secundario organiza y el acento dirige la mirada. Un acento puede ser pequeño y tener mucho peso visual gracias a su contraste, posición o saturación. Repartir todo por igual suele hacer que compita.',transfer:'Antes de aumentar el tamaño de un botón, comprueba si ya destaca por contraste y espacio alrededor. Las proporciones son una herramienta; 60–30–10 no es una receta obligatoria.',
   question:'¿Por qué la rosa puede ser protagonista ocupando poca superficie?',answer:'attention',options:[['area','Porque el color que más superficie ocupa siempre domina la mirada'],['attention','Porque el contraste y la posición también dan peso visual'],['equal','Porque todos los colores deben ocupar la misma superficie']]},
  {summary:'Figura–fondo es la relación entre lo que miras y lo que lo rodea. Separar claro y oscuro ayuda a distinguir planos. La luminosidad HSL sirve aquí para editar la escena; la relación del contador usa luminancia calculada, que es una medida distinta.',transfer:'Si una ilustración se aplana, mírala en escala de grises: ¿siguen separándose los planos? Añadir más colores no siempre resuelve la falta de contraste.',
   question:'No has cambiado azul ni dorado. ¿Qué ha hecho destacar las linternas?',answer:'luminance',options:[['hue','La aparición de un nuevo par de matices complementarios'],['saturation','Un aumento de saturación, aunque ese control no se ha tocado'],['luminance','Una mayor separación entre la luminancia de la figura y la del fondo']]},
  {summary:'Una paleta no tiene una emoción universal pegada a cada color. El soporte, la cultura, la marca y el público cambian su lectura. Un briefing útil describe condiciones de uso; tu trabajo consiste en traducirlas a decisiones visuales.',transfer:'Justifica una propuesta con necesidades concretas del producto. «Es azul, así que genera confianza» es una hipótesis que necesita contexto y pruebas, no una garantía.'},
  {summary:'La última prueba combina atmósfera, contraste y jerarquía. Un fondo puede cumplir el concepto nocturno y fallar en lectura. Comprueba texto y acento por separado: una pareja que funciona no valida automáticamente las demás.',transfer:'Documenta las parejas permitidas en un sistema de diseño. Elegir una paleta de marca no garantiza que todas las combinaciones entre sus colores sean accesibles.',
   question:'Si el texto se lee mal aunque su matiz contraste con el fondo, ¿qué revisarías?',answer:'relative-light',options:[['opposite','Solo que los dos matices estén a 180°'],['relative-light','La luminancia relativa de la pareja y su relación de contraste'],['brand','Solo que ambos colores pertenezcan a la marca']]}
];

export function describeHsl(s) {
  const h=((s.h%360)+360)%360;
  const family=h>=15&&h<=55?'naranja y miel':h>55&&h<=75?'amarillos':h>75&&h<170?'verdes':h>=170&&h<=260?'azules':h>260&&h<335?'violetas y rosas':'rojos';
  return {family,intensity:s.s<55?'apagado':s.s>90?'muy intenso':'vivo',clarity:s.l<40?'oscuro':s.l>65?'muy claro':'con cuerpo'};
}

export function assessChapter(i,s) {
  const checks=[];
  const add=(key,ok,message)=>checks.push({key,ok:Boolean(ok),message});
  if(i===0){const distance=s.hue===null?null:hueDistance(30,s.hue);add('relationship',distance===180,distance===null?'Elige un matiz para comparar su posición con el naranja.':distance===180?'Los matices están separados por media vuelta: es una relación complementaria.':`Tu pareja está a ${distance}°. ${distance===0?'Repetir el naranja no crea contraste de matiz.':distance<=60?'Has elegido un vecino: aporta continuidad más que oposición.':'Hay diferencia de matiz, pero aún no es la máxima separación de la rueda.'}`);}
  if(i===1){add('length',s.sequence.length===3,s.sequence.length===3?'El sello tiene sus tres piezas.':'Necesitas tres matices para crear la transición.');add('neighbors',s.sequence.length===3&&s.sequence.every(n=>[90,120,150].includes(n)),'Una transición análoga al jade necesita vecinos de esa familia; naranja y azul rompen el recorrido.');add('order',JSON.stringify(s.sequence)==='[90,120,150]','La transición debe ir del verde más amarillento al más azulado, sin repetir piezas.');}
  if(i===2){const d=describeHsl(s);add('warm',s.h>=15&&s.h<=55,`Matiz ${s.h}°: estás en la familia de ${d.family}. ${s.h>=15&&s.h<=55?'Encaja con el naranja/miel del encargo.':'Mover saturación o luminosidad no cambia esa familia: para el encargo necesitas revisar el matiz.'}`);add('intensity',s.s>=55&&s.s<=90,`Saturación ${s.s}%: el color se ve ${d.intensity}. ${s.s<55?'Todavía se acerca al gris: gana viveza aumentando saturación.':s.s>90?'El encargo pide viveza contenida, no el extremo más intenso.':'La intensidad encaja con el cartel.'}`);add('clarity',s.l>=40&&s.l<=65,`Luminosidad ${s.l}%: el fondo está ${d.clarity}. ${s.l>65?'Parece lavado porque se acerca al blanco; no se arregla solo con saturación.':s.l<40?'El tono pierde la claridad del cartel veraniego; revisa luminosidad.':'Conserva cuerpo sin hundirse en la oscuridad.'}`);}
  if(i===3){const r=contrast(s.ink,'#f4e4c6');add('text-contrast',r>=4.5,`Tu tinta alcanza ${r.toFixed(2)}:1 sobre el pergamino. ${r>=4.5?'Supera el umbral para texto normal.':'El fondo es claro: una tinta con menor luminancia puede separarse mejor. Un matiz distinto, por sí solo, no basta.'}`);}
  if(i===4){add('total',s.base+s.secondary+s.accent===100,`La suma es ${s.base+s.secondary+s.accent}%. Estás repartiendo una superficie completa: debe ser 100%.`);add('base',s.base>50,'La base tiene que ocupar más de la mitad para dominar la superficie.');add('support',s.secondary>=s.accent*2,'El marfil debe tener al menos el doble de superficie que el acento para seguir siendo un apoyo reconocible.');add('accent',s.accent>=5&&s.accent<=15,`El rojo ocupa ${s.accent}%. El encargo admite un acento entre 5% y 15%; más superficie empezaría a competir con la base.`);}
  if(i===5){const r=contrast(hslHex(230,45,s.sky),hslHex(42,95,s.light));add('night',s.sky<=25,`El cielo tiene ${s.sky}% de luminosidad HSL. ${s.sky<=25?'Conserva la profundidad nocturna.':'Sigue demasiado claro para esta escena de noche; revisa el fondo.'}`);add('figure',s.light>=65,`Las linternas tienen ${s.light}% de luminosidad HSL. ${s.light>=65?'Son figuras claras.':'Aún les falta claridad para funcionar como luces.'}`);add('separation',r>=7,`La separación calculada es ${r.toFixed(2)}:1. ${r>=7?'Supera el objetivo visual de 7:1.':'Aunque haya azul y dorado, necesitas más separación de luminancia para superar 7:1.'}`);}
  if(i===6){const expected=['night','party','sage'];const messages=['Descanso: el uso nocturno pide una gran superficie oscura y un acento suave. Una paleta muy clara aumenta el resplandor de pantalla.','Festival: el cartel necesita viveza y visibilidad en un entorno lleno de estímulos, sin adoptar una estética editorial apagada.','Editorial: el soporte es papel cálido y el encargo pide baja saturación. Una paleta intensa o de pantalla nocturna no responde a esas condiciones.'];expected.forEach((v,j)=>add('brief-'+j,s.answers[j]===v,messages[j]));}
  if(i===7){const t=contrast(s.bg,s.text),a=contrast(s.bg,s.accent);add('atmosphere',['#172641','#28213f'].includes(s.bg),'La base debe sugerir un cielo profundo: azul o violeta oscuro. El pergamino rompe ese concepto y el granate cambia su temperatura.');add('reading',t>=4.5,`Texto/base: ${t.toFixed(2)}:1. ${t>=4.5?'La lectura supera 4,5:1.':'Falta separación de luminancia; pertenecer a una familia distinta no garantiza legibilidad.'}`);add('warm-accent',['#e8b95a','#ed9470'].includes(s.accent),'La llamada a la acción debe aportar un acento cálido: hay más de una familia que puede cumplirlo.');add('action',a>=3,`Acento/base: ${a.toFixed(2)}:1. ${a>=3?'El acento supera 3:1.':'La llamada a la acción aún no se separa lo suficiente del fondo.'}`);}
  const lesson=teaching[i];
  if(lesson.question){const selected=lesson.options.find(([value])=>value===s.reason);add('understanding',s.reason===lesson.answer,!selected?'Falta explicar tu decisión. Elige una idea en «Defiende tu hechizo».':s.reason===lesson.answer?'Tu explicación identifica la relación que has trabajado.':`Has elegido «${selected[1]}». Revisa el apunte de taller y compáralo con lo que cambió realmente en la escena.`);}
  return {passed:checks.every(c=>c.ok),checks};
}
chapters.forEach((c,i)=>{if(teaching[i].question)c.initial.reason='';c.win=s=>assessChapter(i,s).passed;});

export function sanitizeProgress(raw) {
  const completed=[];
  if(raw&&Array.isArray(raw.completed)) for(let i=0;i<8;i++){if(raw.completed.includes(i))completed.push(i);else break;}
  const drafts={};
  for(const [i,c] of chapters.entries()) {
    const d=raw?.drafts?.[i];if(!d||typeof d!=='object')continue;
    const value=structuredClone(c.initial);
    for(const key of Object.keys(value)) {
      const v=d[key];
      if(typeof value[key]==='number'&&Number.isFinite(v))value[key]=Math.max(0,Math.min(key==='h'?360:100,v));
      else if(key==='hue'&&[30,90,150,210,270,330].includes(v))value[key]=v;
      else if(['ink','bg','text','accent'].includes(key)&&typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v))value[key]=v;
      else if(key==='sequence'&&Array.isArray(v))value[key]=v.filter(n=>[30,90,120,150,240].includes(n)).slice(0,3);
      else if(key==='answers'&&Array.isArray(v))value[key]=Array.from({length:3},(_,j)=>['night','party','sage'].includes(v[j])?v[j]:'');
      else if(key==='reason'&&teaching[i].options?.some(([allowed])=>allowed===v))value[key]=v;
    }
    drafts[i]=value;
  }
  const hints={};for(let i=0;i<8;i++)hints[i]=Math.min(3,Math.max(0,Number.isInteger(raw?.hints?.[i])?raw.hints[i]:0));
  return {completed,drafts,hints};
}

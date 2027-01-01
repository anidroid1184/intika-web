// Catálogo de ejemplo. Para agregar un producto, copia un bloque y cambia los datos.
// f: forma del empaque · m: motivo · c: [fondo, dibujo] · ruido: 0 (no aplica) a 5
const CATS = ['Todo', 'Juguetes', 'Lubricantes', 'Protección', 'Afirmación de género', 'Cuidado y regalos'];

const NECESIDADES = {
  primera: ['Es mi primera vez', 'Suaves, pequeños y fáciles de usar'],
  trans: ['Afirmar mi género', 'Binders, packers y prendas para personas trans y no binarias'],
  manos: ['Poca fuerza o movilidad en las manos', 'Mangos largos, botones grandes, manos libres'],
  sensible: ['Piel sensible o alergia al látex', 'Sin perfume, sin látex o con silicona médica'],
  distancia: ['Pareja a distancia', 'Control por celular y juegos para una videollamada'],
  cambios: ['Posparto, menopausia o tratamientos', 'Para la resequedad y para volver a tu ritmo'],
};

const PRODUCTOS = [
  { id: 'ola', n: 'Ola', t: 'Vibrador externo pequeño', cat: 'Juguetes', p: 189000, f: 'caja', m: 'olas', c: ['#e3126f', '#ffc1da'], ruido: 1, con: ['solas', 'compania'], tags: ['primera', 'sensible'],
    d: 'Cabe en la palma y se apoya sobre la piel, en la zona que quieras. Cinco intensidades, desde un cosquilleo muy suave.', mat: 'Silicona médica', info: ['Se sumerge en agua', 'Carga USB-C, 90 minutos de uso', 'Mide 9 cm'], uso: 'Úsalo con lubricante a base de agua.' },
  { id: 'agua', n: 'Agua', t: 'Lubricante a base de agua', cat: 'Lubricantes', p: 38000, f: 'botella', m: 'gotas', c: ['#ffe3ee', '#e3126f'], con: ['solas', 'compania'], tags: ['primera', 'sensible', 'cambios'],
    d: 'El que sirve para todo: condones, juguetes de cualquier material y piel. Sin perfume ni glicerina.', mat: 'Base de agua', info: ['120 ml', 'Se lava solo con agua', 'Se seca antes que el de silicona: vuelve a aplicar'], uso: 'Compatible con látex, poliisopreno y silicona.' },
  { id: 'firme', n: 'Firme', t: 'Binder de medio torso', cat: 'Afirmación de género', p: 129000, f: 'bolsa', m: 'rayas', c: ['#4a0526', '#ff8fbe'], con: ['solas'], tags: ['trans'], tallas: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'],
    d: 'Compresión pareja al frente y tela flexible en la espalda para respirar mejor. Se siente como una camiseta corta.', mat: 'Nailon y elastano', info: ['Tallas de XS a 5XL', 'Tres tonos de piel y negro', 'Lavar a mano'], uso: 'Máximo 8 horas al día. No duermas ni hagas ejercicio con él, y quítatelo si duele o te cuesta respirar.' },
  { id: 'nudo', n: 'Nudo', t: 'Masajeador de mango largo', cat: 'Juguetes', p: 279000, f: 'caja', m: 'circulos', c: ['#ff4a2b', '#ffc1da'], ruido: 3, con: ['solas', 'compania'], tags: ['manos', 'cambios'],
    d: 'Mango de 30 cm, liviano y con agarre de goma. Llega sin doblar la muñeca y tiene dos botones grandes que se sienten al tacto.', mat: 'Silicona y ABS', info: ['Pesa 280 g', 'Resiste salpicaduras', 'Sirve también para espalda y hombros'], uso: 'Úsalo por fuera del cuerpo.' },
  { id: 'eco', n: 'Eco', t: 'Estimulador de ondas de aire', cat: 'Juguetes', p: 249000, f: 'caja', m: 'arcos', c: ['#ffb3d1', '#e3126f'], ruido: 2, con: ['solas', 'compania'], tags: ['cambios'],
    d: 'Pulsos de aire sobre el clítoris, casi sin contacto directo. También se usa en clítoris crecidos por testosterona, con la boquilla grande.', mat: 'Silicona médica', info: ['Dos boquillas', 'Se sumerge en agua', 'Se enciende solo al acercarlo a la piel'], uso: 'Empieza en el nivel más bajo.' },
  { id: 'nube', n: 'Nube', t: 'Condones sin látex, 12 unidades', cat: 'Protección', p: 48000, f: 'lata', m: 'olas', c: ['#ffd3e4', '#4a0526'], con: ['compania'], tags: ['sensible'],
    d: 'De poliisopreno, suaves y elásticos, para quienes tienen alergia al látex.', mat: 'Poliisopreno', info: ['12 unidades', 'Ancho nominal de 54 mm', 'Sin perfume'], uso: 'Nunca con aceite. Revisa la fecha y usa uno nuevo cada vez.' },
  { id: 'duo', n: 'Dúo', t: 'Vibrador con control a distancia', cat: 'Juguetes', p: 329000, f: 'caja', m: 'dos', c: ['#4a0526', '#ff4a2b'], ruido: 2, con: ['compania'], tags: ['distancia', 'manos'],
    d: 'Se acomoda y queda manos libres. Lo mueves tú o tu pareja desde el celular, en la misma cama o en otra ciudad.', mat: 'Silicona médica', info: ['Control por celular', 'Se sumerge en agua', '2 horas de uso por carga'], uso: 'Acuerden antes una palabra o señal para parar.' },
  { id: 'faro', n: 'Faro', t: 'Plug anal para empezar', cat: 'Juguetes', p: 95000, f: 'caja', m: 'arcos', c: ['#ffe3ee', '#ff4a2b'], ruido: 0, con: ['solas', 'compania'], tags: ['primera', 'sensible'],
    d: 'Pequeño, flexible y de punta redondeada. La base ancha lo mantiene en su lugar.', mat: 'Silicona médica', info: ['Diámetro máximo de 2,5 cm', 'Base ancha de seguridad', 'Se puede hervir 3 minutos'], uso: 'Mucho lubricante a base de agua y sin prisa.' },
  { id: 'liso', n: 'Liso', t: 'Panty para tucking', cat: 'Afirmación de género', p: 84000, f: 'bolsa', m: 'olas', c: ['#ff8fbe', '#4a0526'], con: ['solas'], tags: ['trans', 'sensible'], tallas: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL'],
    d: 'Panel frontal firme que da una silueta plana sin cinta adhesiva. Forro de algodón.', mat: 'Algodón y elastano', info: ['Tallas de XS a 4XL', 'Costuras planas', 'Lavar a máquina en frío'], uso: 'Descansa cada pocas horas y quítatelo si hay dolor o adormecimiento.' },
  { id: 'seda', n: 'Seda', t: 'Lubricante de silicona', cat: 'Lubricantes', p: 62000, f: 'botella', m: 'olas', c: ['#4a0526', '#ff8fbe'], con: ['solas', 'compania'], tags: ['cambios'],
    d: 'Dura mucho más que el de agua y funciona en la ducha. Unas gotas alcanzan.', mat: 'Base de silicona', info: ['60 ml', 'No se seca', 'Se quita con agua y jabón'], uso: 'Sirve con condones. No lo uses con juguetes de silicona porque puede dañarlos.' },
  { id: 'brio', n: 'Brío', t: 'Anillo vibrador', cat: 'Juguetes', p: 79000, f: 'lata', m: 'circulos', c: ['#e3126f', '#ffe3ee'], ruido: 2, con: ['compania', 'solas'], tags: [],
    d: 'Anillo elástico con motor pequeño que vibra para las dos personas. También se usa sobre un dildo.', mat: 'Silicona médica', info: ['Se estira hasta 6 cm', 'Carga USB-C', 'Resiste salpicaduras'], uso: 'Máximo 20 minutos seguidos. Quítalo si hay dolor, frío o adormecimiento.' },
  { id: 'paso', n: 'Paso', t: 'Set de dilatadores, 5 tamaños', cat: 'Afirmación de género', p: 159000, f: 'caja', m: 'dos', c: ['#ff8fbe', '#ffe3ee'], ruido: 0, con: ['solas'], tags: ['trans', 'cambios', 'sensible'],
    d: 'Cinco tamaños graduales y suaves para dolor en la penetración, tratamientos médicos o cuidado después de una vaginoplastia.', mat: 'Silicona médica', info: ['De 1,5 a 3,5 cm de diámetro', 'Incluye bolsa de algodón', 'Se pueden hervir 3 minutos'], uso: 'Sigue el plan que te dé tu profesional de salud.' },
  { id: 'fino', n: 'Fino', t: 'Condones de látex, 12 unidades', cat: 'Protección', p: 32000, f: 'lata', m: 'rayas', c: ['#ff4a2b', '#ffe3ee'], con: ['compania'], tags: ['primera'],
    d: 'Delgados y lubricados. Protegen del embarazo y reducen el riesgo de infecciones de transmisión sexual.', mat: 'Látex', info: ['12 unidades', 'Ancho nominal de 53 mm', 'También para cubrir juguetes'], uso: 'Nunca con aceite ni vaselina. Uno nuevo cada vez.' },
  { id: 'velo', n: 'Velo', t: 'Barreras para sexo oral, 5 unidades', cat: 'Protección', p: 24000, f: 'lata', m: 'arcos', c: ['#ffb3d1', '#4a0526'], con: ['compania'], tags: ['primera'],
    d: 'Láminas delgadas para sexo oral en vulva o ano. Reducen el contacto con fluidos y el riesgo de infecciones.', mat: 'Látex', info: ['5 láminas de 15 × 25 cm', 'Sin sabor', 'De un solo uso'], uso: 'Usa siempre el mismo lado y no la reutilices.' },
  { id: 'bulto', n: 'Bulto', t: 'Packer suave', cat: 'Afirmación de género', p: 99000, f: 'bolsa', m: 'circulos', c: ['#e3126f', '#4a0526'], con: ['solas'], tags: ['trans'], tallas: ['Pequeño', 'Mediano', 'Grande'],
    d: 'Da volumen natural bajo la ropa todos los días. Liviano y suave al tacto.', mat: 'Silicona', info: ['Tres tamaños', 'Cuatro tonos de piel', 'Para bóxer con bolsillo o arnés'], uso: 'Lávalo a diario con jabón neutro y sécalo bien.' },
  { id: 'manga', n: 'Manga', t: 'Manga suave y abierta', cat: 'Juguetes', p: 119000, f: 'caja', m: 'rayas', c: ['#ffd3e4', '#e3126f'], ruido: 0, con: ['solas', 'compania'], tags: ['manos', 'primera'],
    d: 'Funda flexible para pene, abierta por los dos lados y con correa para la mano. No hace falta apretar.', mat: 'Silicona', info: ['Correa ajustable', 'Se voltea para lavarla', 'Mide 12 cm'], uso: 'Úsala con lubricante a base de agua y sécala antes de guardarla.' },
  { id: 'cuarzo', n: 'Cuarzo', t: 'Dildo de vidrio', cat: 'Juguetes', p: 139000, f: 'caja', m: 'gotas', c: ['#ffffff', '#ff8fbe'], ruido: 0, con: ['solas', 'compania'], tags: ['sensible'],
    d: 'Liso, firme y sin poros. Se puede enfriar o entibiar en agua para cambiar la sensación.', mat: 'Vidrio borosilicato', info: ['Diámetro de 3 cm', 'Va con cualquier lubricante', 'Viene en estuche acolchado'], uso: 'Prueba la temperatura en la muñeca. No lo uses si tiene golpes o grietas.' },
  { id: 'calma', n: 'Calma', t: 'Aceite de masaje', cat: 'Lubricantes', p: 45000, f: 'botella', m: 'arcos', c: ['#ff4a2b', '#4a0526'], con: ['compania'], tags: ['cambios'],
    d: 'Aceite de almendras para masaje en todo el cuerpo. Deja la piel suave y no pesa.', mat: 'Base de aceite', info: ['100 ml', 'Contiene frutos secos', 'Puede manchar la tela'], uso: 'Rompe los condones de látex y poliisopreno: no los combines.' },
  { id: 'limpio', n: 'Limpio', t: 'Limpiador de juguetes', cat: 'Cuidado y regalos', p: 29000, f: 'botella', m: 'circulos', c: ['#ffffff', '#ff4a2b'], con: ['solas', 'compania'], tags: ['sensible'],
    d: 'Espuma sin perfume ni alcohol para lavar juguetes de cualquier material.', mat: 'Base de agua', info: ['150 ml', 'Sin alcohol', 'Con enjuague'], uso: 'Lava antes y después de cada uso, y seca al aire.' },
  { id: 'baul', n: 'Baúl', t: 'Estuche con clave', cat: 'Cuidado y regalos', p: 58000, f: 'caja', m: 'rayas', c: ['#4a0526', '#e3126f'], con: ['solas', 'compania'], tags: [],
    d: 'Parece un estuche de maquillaje. Clave de tres números, forro lavable y divisiones.', mat: 'Lona y algodón', info: ['26 × 16 × 9 cm', 'Clave de tres números', 'Sin logo por fuera'], uso: 'Guarda los juguetes secos y separados entre sí.' },
  { id: 'charla', n: 'Charla', t: 'Cartas para conversar en pareja', cat: 'Cuidado y regalos', p: 52000, f: 'caja', m: 'dos', c: ['#ff8fbe', '#ff4a2b'], con: ['compania'], tags: ['distancia', 'primera'],
    d: 'Sesenta preguntas sobre deseos, límites y curiosidades. Sin suponer género ni cuántas personas juegan.', mat: 'Papel', info: ['60 cartas', 'De 2 a 5 personas', 'Buen regalo'], uso: 'Cualquiera puede pasar una carta sin dar razones.' },
];

// Compatibilidad: [respuesta, explicación]
const LUBS = { agua: 'Agua', silicona: 'Silicona', aceite: 'Aceite' };
const MATS = { latex: 'Condón de látex', poli: 'Condón de poliisopreno', silicona: 'Juguete de silicona', vidrio: 'Juguete de vidrio o metal' };
const REGLAS = {
  agua: { latex: ['si', 'Combinación segura. Vuelve a aplicar si se seca.'], poli: ['si', 'Combinación segura. Vuelve a aplicar si se seca.'], silicona: ['si', 'Es la mejor opción para cuidar la silicona.'], vidrio: ['si', 'Sin problema. Se lava muy fácil.'] },
  silicona: { latex: ['si', 'Combinación segura, y dura más que el de agua.'], poli: ['si', 'Combinación segura, y dura más que el de agua.'], silicona: ['no', 'Puede ablandar o agrietar el juguete. Cúbrelo con un condón o usa lubricante de agua.'], vidrio: ['si', 'Sin problema. Lávalo después con agua y jabón.'] },
  aceite: { latex: ['no', 'El aceite debilita el látex en minutos y el condón se puede romper.'], poli: ['no', 'El aceite también debilita el poliisopreno y se puede romper.'], silicona: ['ojo', 'No suele dañar la silicona, pero cuesta lavarlo. Dentro de la vagina puede favorecer infecciones.'], vidrio: ['ojo', 'No daña el vidrio ni el metal, pero queda resbaloso. Dentro de la vagina puede favorecer infecciones.'] },
};

const TEST = [
  { k: 'busca', q: '¿Qué estás buscando?', o: { Juguetes: 'Explorar con un juguete', Lubricantes: 'Más comodidad', 'Protección': 'Protegerme', 'Afirmación de género': 'Afirmar mi género' } },
  { k: 'con', q: '¿Con quién lo usarías?', o: { solas: 'A solas', compania: 'En compañía', '': 'Las dos, o no sé' } },
  { k: 'importa', q: '¿Qué te importa más?', o: { primera: 'Que sea fácil para empezar', silencio: 'Que no haga ruido', manos: 'Que sea fácil de sostener', sensible: 'Que cuide mi piel', '': 'Nada en especial' } },
];

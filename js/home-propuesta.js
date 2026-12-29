/* ========================================================
   PROPUESTA DE HOME Y COLECCIÓN — solo se carga desde home-propuesta.html.
   Reutiliza PRODUCTS, renderProductCards, parseRoute y openEva de js/app.js.
   No modifica js/app.js ni el index.html vigente.
   Las fotos de categoría son provisionales.
   ======================================================== */

/* ---------- Categorías (tipo de joya). Cada una: slug de URL, nombre y foto del Home. ---------- */
var HOME_CATEGORIES = [
  { name: 'Anillos de mujer', slug: 'anillos-de-mujer', img: 'assets/images/home-propuesta/categorias/anillos-mujer.webp' },
  { name: 'Anillos de hombre', slug: 'anillos-de-hombre', img: 'assets/images/home-propuesta/categorias/anillos-hombre.webp' },
  { name: 'Argollas', slug: 'argollas', img: 'assets/images/home-propuesta/categorias/argollas.webp' },
  { name: 'Topos', slug: 'topos', img: 'assets/images/home-propuesta/categorias/topos.webp' },
  { name: 'Aretes y Candongas', slug: 'aretes-y-aros', img: 'assets/images/home-propuesta/categorias/aretes-candongas-v2.webp' },
  { name: 'Dijes y cadenas', slug: 'dijes-y-cadenas', img: 'assets/images/home-propuesta/categorias/dijes-cadenas.webp' },
  { name: 'Pulseras', slug: 'pulseras', img: 'assets/images/home-propuesta/categorias/pulseras.webp' }
];

/* Vitrina de plata (ids de PRODUCTS), paralela a GOLD_IDS. */
var SILVER_SHOWCASE_IDS = ['promesa-plata', 'armonia-plata', 'destello-plata', 'solenne-plata'];

/* Vitrina de oro de la propuesta: 4 piezas (la vigente en index.html conserva GOLD_IDS de app.js). */
var GOLD_SHOWCASE_IDS = ['victoria', 'magnifique', 'signature', 'anillo-oro-18'];

/* ---------- Dijes (primera tanda de 6). Textos del cliente con ortografía corregida.
   Precios PENDIENTES ('Consultar precio'); a "infinito" y "mariposa-encanto" les falta confirmar disponibilidad. ---------- */
function dijeGallery(slug, label, shots, kind) {
  var alts = { 'portada': 'vista frontal', 'angulo-1': 'primer ángulo', 'angulo-2': 'segundo ángulo', 'angulo-3': 'tercer ángulo', 'modelo': 'lucido por una modelo', 'set': 'set completo con aretes' };
  return shots.map(function (s) {
    return { src: 'assets/images/products/' + slug + '/' + slug + '-' + s + '.png', alt: (kind || 'Dije') + ' ' + label + ', ' + alts[s] };
  });
}
[
  { id: 'evora-dije', slug: 'evora', name: 'Evora', category: 'Alta Joyería', price: 'Consultar precio',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Elegante dije de estilo halo elaborado en platino 900, protagonizado por un zafiro azul natural de talla ovalada y color profundo. La gema central está enmarcada por una delicada orla de diez piedras brillantes que aportan luminosidad y un acabado floral clásico. Rematado con un pasante de diseño atemporal, es una pieza de alta joyería duradera y sofisticada.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Platino 900'], ['Piedra central', 'Zafiro azul natural, talla ovalada'], ['Longitud', '11 mm'], ['Ancho', '7 mm']] },
  { id: 'latido-dije', slug: 'latido', name: 'Latido', category: 'Joyería en Oro', price: 'Consultar precio',
    shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'],
    desc: 'Dije de diseño clásico y atemporal con un topacio azul natural de corte ovalado, montado en oro blanco de 18 quilates. Una pieza sofisticada y llena de luz, ideal para cualquier ocasión.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Oro blanco de 18k'], ['Piedra', 'Topacio azul natural, corte ovalado'], ['Longitud', '18 mm'], ['Ancho', '11 mm']] },
  { id: 'infinito-dije', slug: 'infinito', name: 'Infinito', category: 'Joyería en Plata', price: 'Consultar precio',
    shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'],
    desc: 'Dije de diseño clásico y atemporal elaborado en plata ley 925, con una esmeralda natural colombiana de corte cuadrado (4 × 4 mm). Una pieza delicada y elegante, perfecta para lucir en cualquier ocasión.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata ley 925'], ['Piedra', 'Esmeralda natural colombiana, corte cuadrado'], ['Dimensiones de la piedra', '4 × 4 mm']] },
  { id: 'mariposa-encanto-dije', slug: 'mariposa-encanto', name: 'Mariposa Encanto', category: 'Joyería en Plata', price: 'Consultar precio',
    shots: ['portada', 'angulo-1', 'set', 'modelo'],
    availability: 'Disponible en inventario',
    desc: 'Delicado dije con silueta de mariposa elaborado en plata de ley 925, coronado en el centro por una vibrante esmeralda natural colombiana de corte redondo. Una pieza femenina, luminosa y llena de vida que resalta por su diseño sutil y el color único de la gema.',
    specs: [['Material', 'Plata de ley 925'], ['Piedra', 'Esmeralda natural colombiana, corte redondo'], ['Dimensiones', '7 × 7 mm aprox.'], ['Esmeralda', '2,1 mm'], ['Set completo', 'Dije y aretes de mariposa. Consúltalo por WhatsApp']] },
  { id: 'destello-de-amor-dije', slug: 'destello-de-amor', name: 'Destello de Amor', category: 'Joyería en Plata', price: 'Consultar precio',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Elegante dije de diseño minimalista en forma de gota abierta, elaborado en plata ley 925 de acabado pulido. En su base luce engastada una auténtica esmeralda natural colombiana tallada en cabujón forma lágrima, destacando por su intenso color verde y brillo natural.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata ley 925, acabado pulido'], ['Piedra', 'Esmeralda natural colombiana, cabujón forma lágrima'], ['Longitud', '3,0 cm'], ['Ancho', '10 mm']] },
  { id: 'arbol-de-la-vida-dije', slug: 'arbol-de-la-vida', name: 'Árbol de la Vida', category: 'Joyería en Plata', price: 'Consultar precio',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Elegante dije en plata de ley 925 que resalta la belleza de dos esmeraldas naturales colombianas. Su diseño clásico y delicado combina una piedra principal de corte oval coronada por una sutil esmeralda redonda en engaste de garras, creando una pieza atemporal con el brillo intenso y auténtico de las gemas de Colombia.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata de ley 925'], ['Piedras', 'Dos esmeraldas naturales colombianas: oval y redonda'], ['Longitud', '2,1 cm'], ['Ancho', '7,4 mm']] },

  /* ---------- Hilera 2 (5 dijes). Nombres PROVISIONALES: reemplazar cuando el cliente los defina. ---------- */
  { id: 'dije-esmeralda-rectangular', slug: 'dije-esmeralda-rectangular', label: 'Luna', name: 'Luna', category: 'Joyería en Plata', price: 'Consultar precio',
    shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'],
    desc: 'Elegante dije con una esmeralda natural colombiana de corte rectangular y vibrante color verde. Montado en plata de ley 925 con un engaste minimalista de cuatro garras, fusiona un diseño clásico y atemporal con un toque moderno, ideal para destacar en cualquier ocasión.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata de ley 925'], ['Piedra', 'Esmeralda natural colombiana, corte rectangular'], ['Engaste', 'Cuatro garras'], ['Longitud', '11 mm'], ['Ancho', '4,7 mm']] },
  { id: 'dije-filigrana', slug: 'dije-filigrana', label: 'Brilla', name: 'Brilla', category: 'Joyería en Plata', price: 'Consultar precio',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Dije elaborado en plata ley 925 de acabado brillante. Su diseño artístico presenta una delicada estructura calada con ondas suaves y pequeños detalles alrededor de la gema, evocando una estética orgánica y artesanal única. En el centro luce una auténtica esmeralda natural colombiana redonda en talla cabujón (corte liso y pulido sin facetas que resalta la profundidad, el color verde intenso y la textura natural de la piedra).',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata ley 925, acabado brillante'], ['Piedra', 'Esmeralda natural colombiana, redonda, talla cabujón'], ['Longitud', '3,0 cm'], ['Ancho', '1,8 cm']] },
  { id: 'dije-geometrico', slug: 'dije-geometrico', label: 'Imperial', name: 'Imperial', category: 'Joyería en Plata', price: 'Consultar precio',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Elegante dije de diseño moderno con silueta triangular estilizada y bordes suavizados. Elaborado en auténtica plata ley 925 con un acabado pulido tipo espejo que realza su brillo natural. En su interior calado, una piedra verde de corte redondo (esmeralda) es la protagonista, coronada delicadamente por un pequeño balín de plata que aporta equilibrio y distinción. Su asa integrada en la parte superior permite deslizar la cadena de forma limpia y fluida.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata ley 925, acabado pulido tipo espejo'], ['Piedra', 'Piedra verde de corte redondo (esmeralda)'], ['Dimensiones', '9 × 10 mm']] },
  { id: 'dije-cruz', slug: 'dije-cruz', label: 'Cruz de Luz', name: 'Cruz de Luz', category: 'Joyería en Plata', price: 'Consultar precio',
    shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'],
    desc: 'Elegancia atemporal y fe se unen en este exclusivo dije de cruz, una pieza diseñada para destacar por su sobriedad y distinción. Elaborado artesanalmente en plata de ley 925 con un impecable acabado liso y pulido por manos de expertos joyeros, su diseño contemporáneo de líneas limpias enmarca con maestría el punto focal de la joya. En el centro de la cruz reposa una esmeralda natural colombiana de talla rectangular (baguette), seleccionada por su profundo color verde intenso y su brillo excepcional. Engastada con precisión al ras del metal para garantizar seguridad y comodidad, esta gema aporta un toque de lujo auténtico y sofisticación.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata de ley 925, acabado liso y pulido'], ['Piedra', 'Esmeralda natural colombiana, talla rectangular (baguette)'], ['Dimensiones', '5,0 × 2,0 cm'], ['Elaboración', 'Artesanal, por expertos joyeros']] },
  { id: 'dije-triangulo', slug: 'dije-triangulo', label: 'Destino', name: 'Destino', category: 'Joyería en Plata', price: 'Consultar precio',
    shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'],
    desc: 'Geometría y elegancia en una sola pieza. Este dije de diseño minimalista en forma de triángulo está elaborado en plata ley 925 de acabado brillante, enmarcando una auténtica esmeralda natural colombiana de corte redondo suspendida en su interior. Una joya versátil y contemporánea, perfecta para darle un toque de color sutil y sofisticado a tu día a día.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata ley 925, acabado brillante'], ['Piedra', 'Esmeralda natural colombiana, corte redondo'], ['Dimensiones', '10 × 10 mm']] },

  /* ---------- Hilera 3 (4 dijes; Divina se eliminó por repetida) ---------- */
  { id: 'elegancia-dije', slug: 'elegancia', name: 'Elegancia', category: 'Joyería en Plata', price: '$350.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Destaca tu estilo con la elegancia atemporal de esta pieza única. Elaborado en auténtica plata ley 925 con acabado brillante, este dije de diseño vertical y estilizado tiene como protagonista una esmeralda natural colombiana de 4 mm, reconocida mundialmente por su tono verde intenso y profundo. La gema central está escoltada en ambos extremos por destellantes circonitas suizas de corte redondo que aportan un brillo excepcional y enmarcan la pureza del verde. Una joya versátil y refinada.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata ley 925, acabado brillante'], ['Piedras', 'Esmeralda natural colombiana de 4 mm y circonitas suizas de corte redondo'], ['Dimensiones', '23 mm x 0,4 mm']] },
  { id: 'cruz-de-amor-dije', slug: 'cruz-de-amor', name: 'Cruz de Amor', category: 'Joyería en Plata', price: '$400.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Lleva contigo el brillo inconfundible de la gema más emblemática de Colombia. Este delicado dije en forma de cruz combina esmeraldas naturales en cortes variados —cuadrado, redondo y baguette— meticulosamente engastadas a mano en plata de ley 925 de acabado pulido. Una pieza atemporal elaborada por maestros joyeros que une fe, tradición y alta artesanía en cada detalle.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata ley 925, acabado pulido'], ['Piedras', 'Esmeraldas naturales colombianas en cortes cuadrado, redondo y baguette'], ['Dimensiones', '23 x 12 mm']] },
  { id: 'trebol-de-amor-dije', slug: 'trebol-de-amor', name: 'Trébol de Amor', category: 'Joyería en Oro', price: '$650.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Delicado dije de diseño orgánico inspirado en tres pétalos estilizados, elaborado en oro blanco de 18 quilates con acabado brillante. En su centro destaca una vibrante esmeralda natural de corte redondo de 2 mm, engastada con cuatro garras que maximizan su luminosidad y color. Una pieza sutil, atemporal y versátil, perfecta para llevar a diario o como un regalo significativo.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Oro blanco de 18k, acabado brillante'], ['Piedra', 'Esmeralda natural, corte redondo de 2 mm'], ['Engaste', 'Cuatro garras']] },
  { id: 'serena-dije', slug: 'serena', name: 'Dalia', category: 'Joyería en Plata', price: '$650.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Descubre la sofisticación clásica con este exclusivo dije elaborado en plata de ley 925, protagonizado por una auténtica esmeralda natural colombiana. Su intensa tonalidad verde, característica de las mejores gemas de Colombia, resalta gracias a su corte rectangular (talla esmeralda) y un delicado marco exterior de microcircones que aportan un brillo sutil y elegante. El engaste de cuatro garras garantiza la máxima seguridad de la piedra, mientras que su pasacadenas pulido de tamaño cómodo permite adaptarlo fácilmente a diferentes estilos y grosores de cadena. Una joya versátil y atemporal, ideal como regalo especial o para añadir un toque de distinción a tu colección personal.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata ley 925'], ['Piedra', 'Esmeralda natural colombiana, corte rectangular (talla esmeralda), con marco de microcircones'], ['Engaste', 'Cuatro garras'], ['Dimensiones', '15 x 6,0 mm']] },

  /* ---------- Hilera 4 (5 dijes) ---------- */
  { id: 'tortuga-encanto-dije', slug: 'tortuga-encanto', name: 'Tortuga Encanto', category: 'Joyería en Plata', price: '$110.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Añade un toque de distinción, elegancia y simbolismo a tu colección con este exclusivo dije de tortuga. Una joya que destaca por su minucioso trabajo artesanal y un brillo inigualable, ideal para lucir a diario o en ocasiones especiales. Elaborado en plata ley 925 de alta calidad con acabado pulido espejo que realza su luminosidad. Su caparazón esculpido luce un delicado patrón hexagonal en relieve que aporta textura y profundidad, y está engastado con circonitas blancas de alto brillo en cada celda, complementadas por dos sutiles piedras en tono rubí que dan vida a los ojos. Incluye una argolla superior amplia y resistente, perfecta para adaptarse a cadenas de distintos grosores.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata ley 925, acabado pulido espejo'], ['Piedras', 'Circonitas blancas de alto brillo y dos piedras en tono rubí'], ['Dimensiones', '2,0 x 2,5 cm']] },
  { id: 'destello-filigrana-dije', slug: 'destello-filigrana', name: 'Destello', category: 'Joyería en Plata', price: '$250.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Una pieza única que fusiona la tradición artesanal con un diseño contemporáneo. Este dije está elaborado a mano en plata ley 925 mediante la técnica ancestral de la filigrana, entrelazando finos hilos de plata en una estructura triangular geométrica y estilizada. En su centro destaca una esmeralda natural colombiana de talla rectangular, cuyo verde intenso contrasta con el brillo del metal. Su diseño se completa con cinco delicados flecos rígidos en cascada que aportan movimiento y sofisticación a cada paso.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata ley 925, técnica de filigrana elaborada a mano'], ['Piedra', 'Esmeralda natural colombiana, talla rectangular'], ['Dimensiones', '5,5 x 1,0 cm']] },
  { id: 'blue-amore-dije', slug: 'blue-amore', name: 'Blue Amore', category: 'Joyería en Plata', price: '$480.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Realza tu estilo con la elegancia atemporal de este exclusivo dije, una pieza de alta joyería elaborada a mano por expertos joyeros. Su diseño moderno de líneas fluidas y envolventes abraza un zafiro natural certificado de corte ovalado (6x5 mm), destacando su profundo y sofisticado tono azul. Los bordes curvos están delicadamente adornados con micro-engastes brillantes que aportan un destello sutil y equilibrado sin restar protagonismo a la gema central. Fabricado en plata de ley 925, cuenta con un fino baño de rodio que no solo le otorga el acabado luminoso y distinguido del oro blanco, sino que también protege la joya contra el desgaste y el oscurecimiento, garantizando su brillo por mucho más tiempo.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata de ley 925 con baño de rodio'], ['Piedra', 'Zafiro natural certificado, corte ovalado de 6 x 5 mm'], ['Dimensiones', '2,5 x 1,0 cm']] },
  { id: 'princesa-dije', slug: 'princesa', name: 'Princesa', category: 'Joyería en Plata', price: '$185.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Lleva contigo el encanto y la buena fortuna con este delicado dije en forma de gatito, una pieza única elaborada por expertos joyeros. Su diseño minimalista y tierno enmarca en el centro una auténtica esmeralda natural colombiana de corte redondo, destacando su vibrante y característico tono verde. Con detalles sutiles en sus orejas y bigotes, esta joya combina la ternura de una pieza temática con la distinción de una de las gemas más preciadas del mundo. Fabricado en plata de ley 925 de alta calidad con un acabado brillante y pulido, es el accesorio ideal para el uso diario o el regalo perfecto para los amantes de los gatos y la joyería fina.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata de ley 925, acabado brillante y pulido'], ['Piedra', 'Esmeralda natural colombiana, corte redondo'], ['Dimensiones', '15 x 10 mm']] },
  { id: 'aurora-dije', slug: 'aurora', name: 'Aurora', category: 'Joyería en Plata', price: '$220.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Un toque de sofisticación minimalista. Este delicado dije en plata ley 925 con baño de rodio ofrece el brillo y la apariencia del oro blanco. Su diseño fluido en forma de lágrima estilizada resalta una auténtica esmeralda natural de corte redondo en la base, complementada con un sutil detalle brillante en la parte superior. Perfecto para llevar a diario o como un regalo inolvidable.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata ley 925 con baño de rodio'], ['Piedra', 'Esmeralda natural, corte redondo'], ['Dimensiones', '2,0 cm x 0,8 mm']] },

  /* ---------- Hilera 5 (3 dijes) ---------- */
  { id: 'alegria-dije', slug: 'alegria', name: 'Alegría', category: 'Joyería en Plata', price: '$180.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Lleva contigo la historia y la riqueza de nuestra tierra. Este dije de diseño precolombino, elaborado artesanalmente en plata de ley 925, rinde homenaje al arte ancestral colombiano. En su centro destaca una auténtica esmeralda natural colombiana en corte gota (lágrima), aportando un brillo único y vibrante. Una joya cargada de identidad, tradición y elegancia.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata de ley 925, elaboración artesanal'], ['Piedra', 'Esmeralda natural colombiana, corte gota (lágrima)'], ['Dimensiones', '3,0 x 1,0 cm']] },
  { id: 'redencion-dije', slug: 'redencion', name: 'Redención', category: 'Joyería en Plata', price: '$210.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Un símbolo clásico con un toque de color vibrante y distinción. Este delicado dije de cruz está elaborado en plata de ley 925 con baño de rodio, lo que le brinda un brillo impecable y mayor protección. En su centro destaca un rubí natural oscuro y brillante de corte redondo, rodeado por cinco circonitas talla marquesa que estilizan su silueta y maximizan su destello. Una pieza sofisticada y llena de significado, ideal para regalar o lucir a diario.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata de ley 925 con baño de rodio'], ['Piedras', 'Rubí natural de 3,0 mm, corte redondo, y cinco circonitas talla marquesa'], ['Dimensiones', '2,5 x 1,0 cm']] },
  { id: 'amor-azul-dije', slug: 'amor-azul', name: 'Amor Azul', category: 'Joyería en Plata', price: '$1.200.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Sofisticación atemporal en una pieza de alta joyería. Este fino dije clásico tipo rosetón está elaborado en plata de ley 925 con baño de rodio (efecto oro blanco), un acabado de lujo que aporta un brillo espejo duradero y protege la joya contra el deslustre. Su diseño enmarcado en un halo luminoso de piedras blancas resalta un imponente zafiro natural de buen tamaño y corte ovalado, de un tono azul profundo y enigmático. Una joya clásica, distinguida y llena de presencia, ideal para ocasiones especiales o para elevar cualquier atuendo elegante.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata de ley 925 con baño de rodio'], ['Piedra', 'Zafiro natural, corte ovalado de 6,5 x 9,3 mm, con halo de piedras blancas'], ['Dimensiones', '2,0 x 1,0 cm']] }
].forEach(function (d) {
  var label = d.label || d.name;
  PRODUCTS.push({
    id: d.id, name: d.name, category: d.category, price: d.price, desc: d.desc,
    img: 'assets/images/products/' + d.slug + '/' + d.slug + '-portada.png',
    gallery: dijeGallery(d.slug, label, d.shots), availability: d.availability, specs: d.specs
  });
});

/* ---------- Aretes en plata, tramo 1 (6 piezas). Textos del cliente con ortografía corregida. ---------- */
[
  { id: 'ilusion-aretes', slug: 'ilusion-aretes', name: 'Brisa Plateada', category: 'Joyería en Plata', price: '$650.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Aretes colgantes de halo en plata 925, con gancho de hilera de brillos y un dije móvil en forma de gota. En su centro lucen una esmeralda natural colombiana rodeada de microcirconitas blancas. Cierre de bisagra seguro.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata 925'], ['Piedra', 'Esmeralda natural colombiana de 4,0 x 5,5 mm, con microcirconitas blancas'], ['Largo', '2,8 cm'], ['Ancho', '0,8 cm']] },
  { id: 'dulce-encanto-aretes', slug: 'dulce-encanto-aretes', name: 'Luz de Aurora', category: 'Joyería en Plata', price: '$650.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Eleva tu estilo con la profundidad y elegancia de estos aretes protagonizados por imponentes ágatas naturales de color verde intenso en corte lágrima. Cada gema central está enmarcada por un luminoso halo de microcirconitas blancas en engaste pavé, que aporta un destello sofisticado y ilumina el rostro. Fabricados en plata de ley 925 con un fino baño de rodio efecto oro blanco, ofrecen un acabado brillante, duradero y de estética clásica, ideal para eventos especiales o para elevar tu look diario.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata de ley 925 con baño de rodio'], ['Piedra', 'Ágata verde natural, corte lágrima, con halo de microcirconitas blancas'], ['Dimensiones', '2,0 x 1,0 cm']] },
  { id: 'luz-de-luna-aretes', slug: 'luz-de-luna-aretes', name: 'Encanto Lunar', category: 'Joyería en Plata', price: '$120.000',
    shots: ['portada', 'modelo'],
    desc: 'Aretes en plata de ley 925 con halo de circonitas y piedra central en forma de lágrima. Destacan por su estilo elegante y sofisticado.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata de ley 925'], ['Piedra', 'Piedra central en forma de lágrima, con halo de circonitas']] },
  { id: 'eterna-belleza-aretes', slug: 'eterna-belleza-aretes', name: 'Destello Verde', category: 'Joyería en Plata', price: '$2.600.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Exclusivos y finos aretes en plata de ley con esmeraldas naturales colombianas de gran tamaño en forma de lágrima, acompañadas en su parte inferior por un triángulo de esmeraldas de adorno. Piedras de buen color y brillo, elaboradas por manos de joyeros expertos que se lucieron en la creación de esta fina joya.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata de ley'], ['Piedras', 'Esmeraldas naturales colombianas, 3,33 ct en total'], ['Dimensiones', '3,5 cm de largo x 0,9 cm de ancho']] },
  { id: 'sofia-aretes', slug: 'sofia-aretes', name: 'Alma Serena', category: 'Joyería en Plata', price: '$695.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Aretes cortos de gancho con sistema de clip, en plata 925 con esmeraldas colombianas de excelente color y brillo, de forma ovalada y rodeadas por un halo de brillantes circonitas. Su tamaño y estilo los hacen ideales tanto para la oficina como para un cóctel.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata 925'], ['Piedras', 'Esmeraldas colombianas ovaladas, 0,50 ct, con halo de circonitas'], ['Dimensiones', '1,5 cm x 0,6 mm']] },
  { id: 'victoria-aretes', slug: 'victoria-aretes', name: 'Estrella de Cristal', category: 'Joyería en Plata', price: '$180.000',
    shots: ['portada', 'angulo-1'],
    desc: 'Candongas de plata ley 925 con baño de rodio, efecto oro blanco, y sistema de seguridad en su agarre. Están engastadas con circonitas en su frontal y posterior. Diseño ágil y elegante.',
    specs: [['Material', 'Plata ley 925 con baño de rodio'], ['Piedras', 'Circonitas en el frente y la parte posterior'], ['Dimensiones', '3,0 cm x 0,25 mm']] }
].forEach(function (d) {
  PRODUCTS.push({
    id: d.id, name: d.name, category: d.category, price: d.price, desc: d.desc,
    img: 'assets/images/products/' + d.slug + '/' + d.slug + '-portada.png',
    gallery: dijeGallery(d.slug, d.name, d.shots, 'Aretes'), availability: d.availability, specs: d.specs
  });
});

/* ---------- Aretes en plata, tramo 2 (6 piezas). Textos del cliente con ortografía corregida. ---------- */
[
  { id: 'primavera-aretes', slug: 'primavera-aretes', name: 'Brillo de Luna', category: 'Joyería en Plata', price: '$110.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Finos aretes en plata de ley 925 con circonitas suizas de alta calidad y brillo, y baño de rodio efecto oro blanco para realzar la finura del metal. Su diseño moderno y atemporal une lágrimas encontradas de diferente tamaño, circundadas por halos de circonitas. Su tamaño los hace muy versátiles: se pueden llevar a diario o en ocasiones especiales.',
    specs: [['Material', 'Plata de ley 925 con baño de rodio'], ['Piedras', 'Circonitas suizas de alta calidad'], ['Dimensiones', '2,0 cm x 0,8 mm']] },
  { id: 'glamour-aretes', slug: 'glamour-aretes', name: 'Flor de Nácar', category: 'Joyería en Plata', price: '$1.100.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Aretes largos y elegantes de sutil diseño, con zafiros naturales azules de talla marquesa (1,10 ct), de color profundo y certificados, lo que les da mucha exclusividad. Elaborados con especial esmero por nuestros joyeros especializados.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata'], ['Piedras', 'Zafiros naturales certificados, talla marquesa, 1,10 ct'], ['Dimensiones', '4,0 x 1,0 cm']] },
  { id: 'angel-aretes', slug: 'angel-aretes', name: 'Perla Celestial', category: 'Joyería en Plata', price: '$350.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Aretes de perla natural con sistema de omega, lo que les da un toque de elegancia y personalidad. Un halo entorchado de apariencia envejecida rodea las perlas y le da carácter al estilo. Las piedras naturales de nuestras joyas son escogidas con particular esmero y dedicación para inspirar nuestros diseños.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata'], ['Piedra', 'Perla natural, con cierre tipo omega'], ['Dimensiones', '14 mm']] },
  { id: 'brisa-aretes', slug: 'brisa-aretes', name: 'Armonía Plateada', category: 'Joyería en Plata', price: '$490.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Aretes de halo con esmeraldas naturales colombianas redondas de bonito color y brillo (3,5 mm), con sistema de huggies. Destacan por su sencillez y por la belleza natural de sus piedras.',
    specs: [['Material', 'Plata'], ['Piedras', 'Esmeraldas naturales colombianas redondas de 3,5 mm, con halo'], ['Dimensiones', '7,5 mm x 12,0 mm']] },
  { id: 'delicadeza-aretes', slug: 'delicadeza-aretes', name: 'Sueño de Plata', category: 'Joyería en Plata', price: '$1.500.000',
    shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'],
    desc: 'Este par de aretes destaca por sus esmeraldas naturales de color verde intenso y forma ovalada, con sistema de seguridad huggies que los hace muy prácticos de llevar. Las piedras son certificadas y las de adorno que las acompañan son circonitas suizas de excelente calidad y brillo.',
    specs: [['Material', 'Plata'], ['Piedras', 'Esmeraldas naturales certificadas de 5 x 3 mm, ovaladas, con circonitas suizas'], ['Dimensiones', '16 mm x 0,3 mm']] },
  { id: 'silver-glow-aretes', slug: 'silver-glow-aretes', name: 'Aura Divina', category: 'Joyería en Plata', price: '$480.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Aretes largos con cuatro esmeraldas naturales colombianas redondas que acompañan este diseño estilizado y elegante, lleno de detalles que lo hacen una joya única. Elegantes y sobrios, una joya que debe estar en tu joyero personal. Piedras naturales certificadas.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata'], ['Piedras', 'Cuatro esmeraldas naturales colombianas redondas, certificadas'], ['Dimensiones', '4,0 x 1,0 cm']] }
].forEach(function (d) {
  PRODUCTS.push({
    id: d.id, name: d.name, category: d.category, price: d.price, desc: d.desc,
    img: 'assets/images/products/' + d.slug + '/' + d.slug + '-portada.png',
    gallery: dijeGallery(d.slug, d.name, d.shots, 'Aretes'), availability: d.availability, specs: d.specs
  });
});

/* ---------- Aretes en plata, tramo 3 (2 piezas confirmadas). Textos del cliente con ortografía corregida. ---------- */
[
  { id: 'alma-aretes', slug: 'alma-aretes', name: 'Alma', category: 'Joyería en Oro', price: '$2.100.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Candongas clásicas de tamaño medianamente pequeño, muy discretas y elegantes por el tono blanco del metal y el liso pulido brillante de su superficie. Ideales para cualquier ocasión.',
    specs: [['Material', 'Oro blanco de 18k'], ['Cierre', 'Sistema de seguridad de aguja'], ['Dimensiones', '1,1 cm x 0,4 mm']] },
  { id: 'perla-de-luz-aretes', slug: 'perla-de-luz-aretes', name: 'Belleza Eterna', category: 'Joyería en Plata', price: '$430.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Aretes de plata de ley 925 con baño de rodio efecto oro blanco, de diseño de ramas con engaste de circonitas. Sus piedras principales son perlas naturales en forma de pera, de muy bonito brillo y color. Este diseño muestra la creatividad de nuestros joyeros y la exclusividad de estas perlas, únicas en su forma e identidad. Todas las piedras naturales de nuestras joyas van respaldadas por su certificado de originalidad y garantía por escrito de la originalidad de todos los materiales.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata de ley 925 con baño de rodio'], ['Piedras', 'Perlas naturales en forma de pera, con circonitas'], ['Dimensiones', '3,0 x 1,0 cm'], ['Perlas', '1,2 cm x 0,9 mm']] }
].forEach(function (d) {
  PRODUCTS.push({
    id: d.id, name: d.name, category: d.category, price: d.price, desc: d.desc,
    img: 'assets/images/products/' + d.slug + '/' + d.slug + '-portada.png',
    gallery: dijeGallery(d.slug, d.name, d.shots, 'Aretes'), availability: d.availability, specs: d.specs
  });
});

/* ---------- Aretes en plata, hilera 3 (piezas 5 y 6). Textos del cliente con ortografía corregida. ---------- */
[
  { id: 'lluvia-de-estrellas-aretes', slug: 'lluvia-de-estrellas-aretes', name: 'Lluvia de Estrellas', category: 'Joyería en Plata', price: '$150.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Hermosas candongas en plata de ley 925 con baño de rodio efecto oro blanco, con detalle de piedra en forma de corazón de color azul zafiro. Este color, junto al blanco del metal, les da un toque de elegancia y sobriedad. Las piedras de adorno son circonitas que imitan diamantes.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata de ley 925 con baño de rodio'], ['Piedras', 'Corazón azul zafiro, con circonitas'], ['Dimensiones', '2,0 cm']] },
  { id: 'encanto-imperial-aretes', slug: 'encanto-imperial-aretes', name: 'Encanto Imperial', category: 'Joyería en Plata', price: '$1.580.000',
    shots: ['portada', 'modelo'],
    desc: 'Finas candongas en plata de ley 925 con baño de rodio efecto oro blanco, con piedras de esmeralda natural colombiana intercaladas con circonitas blancas. Esta combinación de tonalidades les imprime mucha identidad y estilo. Es una pieza única que debería hacer parte de tu joyero.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata de ley 925 con baño de rodio'], ['Piedras', 'Esmeralda natural colombiana (0,44 ct), con circonitas blancas'], ['Dimensiones', '2,5 cm x 1,7']] }
].forEach(function (d) {
  PRODUCTS.push({
    id: d.id, name: d.name, category: d.category, price: d.price, desc: d.desc,
    img: 'assets/images/products/' + d.slug + '/' + d.slug + '-portada.png',
    gallery: dijeGallery(d.slug, d.name, d.shots, 'Aretes'), availability: d.availability, specs: d.specs
  });
});

/* ---------- Aretes, tramo 4: topos en oro blanco 18k (1 pieza). ---------- */
[
  { id: 'cristal-aretes', slug: 'cristal-aretes', name: 'Cristal de Luna', category: 'Joyería en Plata', price: '$3.460.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Aretes cortos tipo topo en plata 925. Sus piedras son topacios naturales de color azul vivo, intenso y brillante. Su tamaño es medio: no pasarán desapercibidos y darán fuerza a tus outfits. Esta fina y exclusiva joya te hará ver fenomenal en un ambiente de fiesta o cóctel. Certificado de originalidad respaldado con el nombre del almacén.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata 925'], ['Piedras', 'Topacios naturales azules'], ['Dimensiones', '13 x 10 mm']] }
].forEach(function (d) {
  PRODUCTS.push({
    id: d.id, name: d.name, category: d.category, price: d.price, desc: d.desc,
    img: 'assets/images/products/' + d.slug + '/' + d.slug + '-portada.png',
    gallery: dijeGallery(d.slug, d.name, d.shots, 'Aretes'), availability: d.availability, specs: d.specs
  });
});

/* ---------- Topos en plata (2 piezas). Textos del cliente con ortografía corregida. ---------- */
[
  { id: 'primavera-topos', slug: 'primavera-topos', name: 'Magnolia Real', category: 'Joyería en Plata', price: '$980.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Elegancia atemporal y diseño minimalista se unen en este par de topos elaborados en plata ley 925 de alto brillo. Cada pieza destaca por una auténtica esmeralda natural colombiana de talla redonda y 4 mm de diámetro, reconocida mundialmente por su intenso y vibrante color verde. Gracias a su engaste al bisel (borde liso de plata que rodea completamente la gema), la piedra queda protegida contra los golpes cotidianos y no se engancha en la ropa ni en el cabello, lo que los convierte en el accesorio ideal para el uso diario o para dar un toque sofisticado a cualquier ocasión.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata ley 925 de alto brillo'], ['Piedra', 'Esmeralda natural colombiana, talla redonda de 4 mm'], ['Engaste', 'Al bisel']] },
  { id: 'glamour-topos', slug: 'glamour-topos', name: 'Elegancia Natural', category: 'Joyería en Plata', price: '$250.000',
    shots: ['portada', 'modelo'],
    desc: 'Luce la elegancia atemporal de la auténtica esmeralda colombiana con estos sofisticados topos. Su diseño minimalista resalta el verde vibrante y profundo de cada gema, con inclusiones que dejan a la vista su naturalidad e identidad, lo que los convierte en el accesorio ideal tanto para el uso diario como para ocasiones especiales.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Plata ley 925'], ['Piedra', 'Esmeralda natural colombiana de 3,0 mm'], ['Cierre', 'Sistema de topo']] }
].forEach(function (d) {
  PRODUCTS.push({
    id: d.id, name: d.name, category: d.category, price: d.price, desc: d.desc,
    img: 'assets/images/products/' + d.slug + '/' + d.slug + '-portada.png',
    gallery: dijeGallery(d.slug, d.name, d.shots, 'Topos'), availability: d.availability, specs: d.specs
  });
});

/* ---------- Aretes en plata, hilera 4 (3 piezas). Fichas provisionales: nombre, precio y textos por confirmar con el cliente. ---------- */
[
  { id: 'corona-esmeralda-topos', slug: 'corona-esmeralda-topos', name: 'Topos Corona con Esmeralda (provisional)', kind: 'Topos', shots: ['portada', 'angulo-1', 'modelo'] },
  { id: 'oval-halo-topos', slug: 'oval-halo-topos', name: 'Topos Ovalados con Halo (provisional)', kind: 'Topos', shots: ['portada', 'modelo'] },
  { id: 'medallon-esmeralda-topos', slug: 'medallon-esmeralda-topos', name: 'Topos Medallón con Esmeralda (provisional)', kind: 'Topos', shots: ['portada', 'modelo'] }
].forEach(function (d) {
  PRODUCTS.push({
    id: d.id, name: d.name, category: 'Joyería en Plata', price: 'Consultar precio',
    desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
    img: 'assets/images/products/' + d.slug + '/' + d.slug + '-portada.png',
    gallery: dijeGallery(d.slug, d.name, d.shots, d.kind),
    specs: [['Material', 'Plata']]
  });
});

/* ---------- Dijes en oro (9 piezas). Hileras 1 a 3 con textos del cliente; Amatista Lavanda sigue provisional. ---------- */
[
  { id: 'cruz-esmeraldas-dije-oro', slug: 'cruz-esmeraldas-dije-oro', name: 'Símbolo de Amor', price: '$4.500.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Eleva tu estilo con esta exclusiva cruz de diseño redondeado, elaborada en oro amarillo de 18 quilates, una joya que fusiona sutileza y máxima elegancia. Su estructura destaca por seis esmeraldas naturales colombianas certificadas de corte redondo, cada una rodeada por un luminoso halo de circonitas que realza el profundo verdor y la pureza de cada gema. Su tamaño mediano le da el protagonismo ideal para capturar miradas en cualquier ocasión, siempre con un aire refinado. Forjada a mano por maestros joyeros, cada detalle refleja perfección y esmero: una auténtica obra de arte pensada para perdurar. Incluye certificado de autenticidad que avala el origen natural de sus esmeraldas colombianas y la ley del oro.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Oro amarillo de 18k'], ['Piedras', 'Esmeraldas colombianas naturales certificadas, 3,0 mm, con halos de circonitas'], ['Dimensiones', '3,7 x 2,0 cm']] },
  { id: 'cruz-lisa-dije-oro', slug: 'cruz-lisa-dije-oro', name: 'Encanto Divino', price: '$450.000',
    shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'],
    desc: 'Un símbolo atemporal de fe y elegancia minimalista. Este delicado dije de cruz, elaborado en auténtico oro amarillo de 18 quilates, destaca por sus líneas suaves y redondeadas y su diseño de volumen sutil, con un ligero realce en el centro. Su acabado liso, pulido y brillante refleja la luz con intensidad y aporta un destello cálido y sofisticado. Gracias a su tamaño pequeño y su reasa amplia, es una pieza versátil y ligera, ideal para llevar a diario con cadenas finas o para combinar en capas (layering) con otros collares. Un obsequio significativo y duradero para bautizos, primeras comuniones o cumpleaños.',
    specs: [['Material', 'Oro amarillo de 18k'], ['Acabado', 'Liso, pulido espejo de alto brillo'], ['Diseño', 'Silueta clásica con bordes suaves y relieve central'], ['Tamaño', 'Pequeño y discreto (ideal para uso diario o infantil/juvenil)'], ['Dimensiones', '1,7 x 0,9 cm']] },
  { id: 'estrella-david-dije-oro', slug: 'estrella-david-dije-oro', name: 'Nobleza Dorada', price: '$1.100.000',
    shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'],
    desc: 'Lleva contigo un símbolo clásico de identidad y protección con este delicado dije de Estrella de David, elaborado en auténtico oro amarillo de 18 quilates. Su diseño calado destaca por un fino acabado de superficie lisa, pulida y brillante, un detalle artesanal que captura y refleja la luz en cada movimiento y aporta un brillo y una luminosidad únicos al metal. Incorpora un pasacadena amplio y resistente, pensado para deslizarse con facilidad en cadenas de distintos grosores.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Oro amarillo de 18k'], ['Acabado', 'Calado, superficie lisa pulida y brillante'], ['Dimensiones', '2,5 x 1,5 cm']] },
  { id: 'amatista-ovalada-dije-oro', slug: 'amatista-ovalada-dije-oro', name: 'Estrella Imperial', price: '$2.200.000',
    shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'],
    desc: 'Con un diseño simple y atemporal, este dije destaca por el intenso color y brillo de su amatista natural certificada de corte ovalado, la verdadera protagonista de la pieza. Su delicada montura en oro de 18k aporta un toque de minimalismo y sofisticación, y lo convierte en una joya versátil, ideal para cualquier ocasión.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Oro de 18k'], ['Piedra', 'Amatista natural certificada, corte ovalado'], ['Dimensiones', '2,2 x 1,0 cm']] },
  /* Hilera 2 (3 dijes) */
  { id: 'zafiro-ovalado-dije-oro', slug: 'zafiro-ovalado-dije-oro', name: 'Ángel de Amor', price: '$1.800.000',
    shots: ['portada', 'modelo'],
    desc: 'Una pieza esencial de alta joyería, diseñada para destacar sin esfuerzo. Este mini dije tiene como protagonista un zafiro natural certificado de corte ovalado y tono azul profundo, asegurado en una montura minimalista de cuatro uñas en oro amarillo de 18k. Su estructura limpia maximiza el paso de la luz y logra un brillo intenso en un formato sutil y atemporal, perfecto para llevar a diario o combinar en capas.',
    specs: [['Gema', 'Zafiro natural certificado, talla ovalada'], ['Material', 'Oro amarillo sólido de 18k (ley 750)'], ['Acabado', 'Pulido espejo con reasa clásica'], ['Dimensiones', '1,0 x 0,4 cm']] },
  { id: 'zafiro-azul-dije-oro', slug: 'zafiro-azul-dije-oro', name: 'Perla Solar', price: '$1.100.000',
    shots: ['portada', 'modelo'],
    desc: 'Un clásico atemporal indispensable en cualquier joyero. Esta pieza destaca por su zafiro natural de corte redondo y tono azul profundo lleno de brillo, cuidadosamente montado en oro amarillo de 18 quilates. Su estructura compacta y sólida de cuatro uñas protege la gema y realza su luz. Minimalista, contundente y con mucha personalidad, es perfecto para llevar a diario o combinar con otras cadenas.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Oro amarillo de 18k'], ['Gema', 'Zafiro natural, corte redondo'], ['Diseño', 'Montura compacta de cuatro uñas'], ['Dimensiones', '0,9 x 0,4 cm']] },
  { id: 'corazon-dije-oro', slug: 'corazon-dije-oro', name: 'Elegancia Real', price: '$490.000',
    shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'],
    desc: 'Dije de corazón calado de diseño minimalista, elaborado en oro amarillo de 18k, que le aporta distinción y un tono cálido inconfundible. Su perfil en media caña con acabado pulido espejo realza su brillo y suavidad, y crea una pieza armoniosa y atemporal para llevar todos los días.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Oro amarillo de 18k'], ['Diseño', 'Corazón calado, perfil en media caña'], ['Acabado', 'Pulido espejo'], ['Dimensiones', '12 x 10 mm']] },
  /* Hilera 3 */
  { id: 'rubi-ovalado-dije-oro', slug: 'rubi-ovalado-dije-oro', name: 'Magia Eterna', price: '$1.450.000',
    shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'],
    desc: 'Un toque de color vibrante y elegancia atemporal. Este dije minimalista destaca por su hermoso rubí natural de talla ovalada, cuyo tono rojo intenso y brillante captura la luz desde cualquier ángulo. Engastado de forma segura en una clásica montura de cuatro garras en oro amarillo de 18 quilates, su diseño limpio y audaz demuestra que las piezas delicadas tienen el mayor impacto. Aunque es de dimensiones discretas, la fuerza y pureza del color de la piedra lo convierten en el protagonista absoluto de cualquier look, ya sea solo o combinado con otras cadenas.',
    availability: 'Disponible en inventario',
    specs: [['Material', 'Oro amarillo de 18k'], ['Gema', 'Rubí natural, talla ovalada'], ['Engaste', 'Montura clásica de 4 garras con asa superior amplia para cadena'], ['Estilo', 'Minimalista, versátil y sofisticado'], ['Dimensiones', '0,9 x 0,35 cm']] },
  /* Sigue provisional */
  { id: 'amatista-lavanda-dije-oro', slug: 'amatista-lavanda-dije-oro', name: 'Dije Amatista Lavanda (provisional)', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'] }
].forEach(function (d) {
  PRODUCTS.push({
    id: d.id, name: d.name, category: 'Joyería en Oro', price: d.price || 'Consultar precio',
    desc: d.desc || 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
    img: 'assets/images/products/' + d.slug + '/' + d.slug + '-portada.png',
    gallery: dijeGallery(d.slug, d.name, d.shots, 'Dije'),
    availability: d.availability,
    specs: d.specs || [['Material', 'Oro']]
  });
});

/* ---------- Oro Blanco 18k (aretes). Fichas provisionales: nombre, precio y textos por confirmar con el cliente. ---------- */
[
  { id: 'huggies-pave-aretes', slug: 'huggies-pave-aretes', name: 'Huggies Pavé (provisional)', shots: ['portada', 'angulo-1', 'modelo'] },
  { id: 'aros-esmeraldas-aretes', slug: 'aros-esmeraldas-aretes', name: 'Aros con Esmeraldas (provisional)', shots: ['portada', 'angulo-1', 'modelo'] },
  { id: 'huggie-ancho-aretes', slug: 'huggie-ancho-aretes', name: 'Huggie Ancho Pavé (provisional)', shots: ['portada', 'angulo-1', 'modelo'] }
].forEach(function (d) {
  PRODUCTS.push({
    id: d.id, name: d.name, category: 'Joyería en Oro', price: 'Consultar precio',
    desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
    img: 'assets/images/products/' + d.slug + '/' + d.slug + '-portada.png',
    gallery: dijeGallery(d.slug, d.name, d.shots, 'Aretes'),
    specs: [['Material', 'Oro blanco de 18k']]
  });
});

/* ---------- Oro Blanco 18k, segunda tanda (5 piezas; Huggie de Diamantes se quitó por repetida, 2026-12-03). Fichas provisionales: nombre, precio y textos por confirmar. ---------- */
[
  { id: 'topos-lagrima-oro-blanco', slug: 'topos-lagrima-oro-blanco', plata: true, name: 'Topos Lágrima con Esmeralda y Halo (provisional)', kind: 'Topos', shots: ['portada', 'angulo-1', 'modelo'] },
  { id: 'aros-esmeralda-central-aretes', slug: 'aros-esmeralda-central-aretes', plata: true, name: 'Aros con Esmeralda Central (provisional)', kind: 'Aretes', shots: ['portada', 'modelo'] },
  { id: 'aros-zafiros-corazon-aretes', slug: 'aros-zafiros-corazon-aretes', plata: true, name: 'Aros con Zafiros en Corazón (provisional)', kind: 'Aretes', shots: ['portada', 'angulo-1', 'modelo'] },
  { id: 'dije-halo-esmeralda-oro-blanco', slug: 'dije-halo-esmeralda-oro-blanco', name: 'Dije Halo con Esmeralda Ovalada (provisional)', kind: 'Dije', shots: ['portada', 'modelo'] }
].forEach(function (d) {
  PRODUCTS.push({
    id: d.id, name: d.name, category: d.plata ? 'Joyería en Plata' : 'Joyería en Oro', price: 'Consultar precio',
    desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
    img: 'assets/images/products/' + d.slug + '/' + d.slug + '-portada.png',
    gallery: dijeGallery(d.slug, d.name, d.shots, d.kind),
    specs: [['Material', d.plata ? 'Plata 925' : 'Oro blanco de 18k']]
  });
});

/* ---------- Topos en oro (30 piezas). Nombres del cliente (asignados al azar); precio y textos por confirmar con el cliente. ---------- */
[
  { id: 'topos-oro-01', slug: 'topos-oro-01', name: 'Valentina', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-2', 'modelo'],
    price: '$540.000', availability: 'Disponible en inventario',
    desc: 'Un clásico minimalista que nunca falla. Descubre nuestros delicados topos en forma de trébol elaborados en oro de 18k. Su diseño de tres esferas con volumen y superficie lisa, pulida y ultrabrillante aporta un toque de luz sutil y sofisticado para usar todos los días.',
    specs: [['Material', 'Oro amarillo de 18k'], ['Medidas', '5 x 5 mm (el tamaño perfecto para el lóbulo o segundo hueco)'], ['Seguridad', 'Cierre con sistema de rosca, cómodo incluso para dormir con ellos']] },
  { id: 'topos-oro-02', slug: 'topos-oro-02', name: 'Arabella', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'],
    price: '$1.600.000', availability: 'Disponible en inventario',
    desc: 'Descubre nuestros nuevos topos de rubí natural, seleccionados por su color rojo intenso y brillo incomparable. Una pieza clásica y atemporal diseñada para iluminar tu rostro todos los días. El detalle perfecto para regalar o darte un gusto que durará para toda la vida.',
    specs: [['Piedra', 'Rubí natural (3 mm) de tonalidad vibrante'], ['Material', 'Oro amarillo de 18k'], ['Diseño', 'Montura minimalista de 4 garras que deja entrar la luz por completo'], ['Comodidad', 'Sistema de seguridad para llevarlos con total confianza']] },
  { id: 'topos-oro-03', slug: 'topos-oro-03', name: 'Mini Gatos', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'modelo'],
    price: '$540.000', availability: 'Disponible en inventario',
    desc: 'Topos de gato minimalistas en oro amarillo de 18k. Lleva un detalle tierno y sofisticado a tu día a día con estos delicados topos en forma de silueta de gatito. Su diseño calado y minimalista captura la esencia felina con líneas limpias y un acabado pulido brillante que resalta en cualquier ocasión. Una joya versátil, ligera y llena de encanto, perfecta para regalar a los amantes de los gatos o para sumar un toque sutil a tu colección personal.',
    specs: [['Material', 'Oro amarillo macizo de 18 quilates, hipoalergénico y resistente al uso diario'], ['Diseño', 'Silueta minimalista de gato sentado, bordes suaves y tamaño discreto; ideal para adultos, niñas o segundos agujeros'], ['Cierre', 'De rosca (tuerca trasera enroscable), para evitar que se enganchen, lastimen al dormir o se pierdan'], ['Dimensiones', '5,0 x 3,5 mm']] },
  { id: 'topos-oro-04', slug: 'topos-oro-04', name: 'Estrella Real', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-2', 'modelo'] },
  { id: 'topos-oro-06', slug: 'topos-oro-06', name: 'Doralia', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'],
    price: '$630.000', availability: 'Disponible en inventario',
    desc: 'Un detalle sutil que guarda un gran significado. Estos delicados topos en forma de trébol están elaborados en oro amarillo de 18k y cuentan con una hermosa ágata natural verde en el centro. Con su tamaño compacto de 5x5 mm, son la pieza perfecta para darle un toque de color, elegancia y buena suerte a tu día a día sin perder la discreción. Ideales para usar solos, combinar con otros aretes o regalar a alguien especial.',
    specs: [['Medida', '5 x 5 mm'], ['Material', 'Oro amarillo de 18k y ágata natural'], ['Estilo', 'Discreto, ligero y súper versátil']] },
  { id: 'topos-oro-07', slug: 'topos-oro-07', name: 'Brillo Eterno', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'],
    price: '$550.000', availability: 'Disponible en inventario',
    desc: 'Un clásico que nunca pierde su encanto. ✨\n\nEstos delicados topos tipo balín, elaborados en Oro Amarillo de 18K, destacan por su superficie lisa, pulida y de brillo radiante, que aporta un toque de elegancia y distinción a cualquier ocasión.\n\nSu diseño atemporal de 3.5 mm ofrece una belleza sutil y versátil, mientras que su práctico sistema de cierre tipo rosca brinda mayor seguridad y comodidad al llevarlos.\n\nLos pequeños detalles hacen la diferencia. Una joya esencial para lucir todos los días o regalar con un significado especial. 💛\n\nLos Andes Joyería | Elegancia que perdura.',
    specs: [['Material', 'Oro amarillo de 18K'], ['Diseño', 'Balín clásico'], ['Acabado', 'Liso, pulido y brillante'], ['Diámetro', '3.5 mm'], ['Cierre', 'Sistema de seguridad tipo rosca']] },
  { id: 'topos-oro-08', slug: 'topos-oro-08', name: 'Celeste', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'],
    price: '$580.000', availability: 'Disponible en inventario',
    desc: 'Descubre la elegancia atemporal de nuestros topos en forma de lágrima. Elaborados en oro de 18k mediante técnica de electroformado, combinan un diseño voluminoso con una ligereza increíble que los hace súper cómodos para llevar todo el día. Su acabado pulido y minimalista los convierte en ese básico imprescindible: lo suficientemente delicados para tu rutina diaria y con el brillo perfecto para destacar en una ocasión especial.',
    specs: [['Material', 'Oro de 18 quilates'], ['Técnica', 'Electroformado (mayor volumen y ligereza)'], ['Estilo', 'Minimalista, versátil y elegante'], ['Dimensiones', '8 x 4 mm']] },
  { id: 'topos-oro-09', slug: 'topos-oro-09', name: 'Oriana', material: 'Oro blanco de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'],
    price: '$3.300.000', availability: 'Disponible en inventario',
    desc: 'El brillo eterno de los diamantes naturales. Los diamantes siempre te harán quedar bien en cualquier ocasión. Su discreción y serenidad aportan carácter y sofisticación instantánea a todos tus outfits, convirtiéndolos en la pieza definitiva para elevar tu estilo diario o complementar un look de gala. Un clásico infaltable, versátil y hecho para durar toda la vida.',
    specs: [['Gemas', 'Diamantes de mina'], ['Peso y medida', '0,36 ct en total en el par (4 mm cada topo)'], ['Montura', 'Oro blanco macizo de 18 quilates (100% garantizado), diseñada para resaltar al máximo la luz de cada piedra']] },
  { id: 'topos-oro-10', slug: 'topos-oro-10', name: 'Zafira', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'angulo-3', 'modelo'],
    price: '$1.800.000', availability: 'Disponible en inventario',
    desc: 'La belleza de las esmeraldas colombianas se expresa en estos delicados topos solitarios, protagonistas de un diseño clásico y lleno de distinción. Sus esmeraldas naturales de 2.0 mm cautivan con su hermoso tono verde brillante, realzado por un engaste tipo chatón de cuatro garras en oro de 18k. Su sistema de cierre de seguridad en rosca ofrece mayor tranquilidad y comodidad. Una joya sutil y refinada que aporta un destello de elegancia en cada ocasión.',
    specs: [['Piedra', 'Esmeraldas naturales colombianas'], ['Dimensiones', '2,0 mm cada una'], ['Material', 'Oro de 18k'], ['Engaste', 'Chatón de cuatro garras'], ['Cierre', 'Sistema de seguridad en rosca']] },
  { id: 'topos-oro-12', slug: 'topos-oro-12', name: 'Isadora', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'modelo'],
    price: '$2.450.000',
    desc: 'Un clásico que nunca falla: topos minimalistas en oro amarillo de 18k con esmeraldas naturales colombianas de 4 mm. Su color verde intenso y brillo inigualable resaltan en una montura atemporal, ideal para darle un toque de elegancia sutil a tu día a día o complementar un look especial.',
    specs: [['Piedra', 'Esmeraldas naturales colombianas (4 mm)'], ['Material', 'Oro amarillo de 18k'], ['Estilo', 'Clásico, minimalista y versátil']] },
  { id: 'topos-oro-13', slug: 'topos-oro-13', name: 'Tesoro Dorado', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'] },
  { id: 'topos-oro-14', slug: 'topos-oro-14', name: 'Aurora', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'],
    price: '$1.900.000', availability: 'Disponible en inventario',
    desc: 'Nuestros topos de rubí natural destacan por su tono intenso y brillo cautivador. Su delicado corte ovalado está montado en un diseño clásico de oro amarillo de 18k con engaste de cuatro garras, logrando el equilibrio perfecto entre sofisticación y comodidad. Una joya atemporal que nunca pasa de moda.',
    specs: [['Piedra', 'Rubí natural (corte oval)'], ['Material', 'Oro amarillo de 18k'], ['Engaste', 'Clásico en cuatro garras'], ['Dimensiones', '4,0 x 3,0 mm']] },
  { id: 'topos-oro-15', slug: 'topos-oro-15', name: 'Encanto Real', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'modelo'] },
  { id: 'topos-oro-16', slug: 'topos-oro-16', name: 'Sol Dorado', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'modelo'] },
  { id: 'topos-oro-17', slug: 'topos-oro-17', name: 'Aurora Mini', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'] },
  { id: 'topos-oro-18', slug: 'topos-oro-18', name: 'Luna Brillante', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'] },
  { id: 'topos-oro-19', slug: 'topos-oro-19', name: 'Dulce Esencia', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2'] },
  { id: 'topos-oro-20', slug: 'topos-oro-20', name: 'Luz Divina', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'] },
  { id: 'topos-oro-21', slug: 'topos-oro-21', name: 'Esencia Solar', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'modelo'] },
  { id: 'topos-oro-22', slug: 'topos-oro-22', name: 'Círculo Perfecto', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'] },
  { id: 'topos-oro-23', slug: 'topos-oro-23', name: 'Elegancia Mini', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2'] },
  { id: 'topos-oro-24', slug: 'topos-oro-24', name: 'Perla de Oro', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2'] },
  { id: 'topos-oro-25', slug: 'topos-oro-25', name: 'Mariposa Real', material: 'Oro tricolor de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'] },
  { id: 'topos-oro-26', slug: 'topos-oro-26', name: 'Rayo de Sol', material: 'Oro tricolor de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'] },
  { id: 'topos-oro-27', slug: 'topos-oro-27', name: 'Flor Imperial', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'],
    price: '$2.500.000', availability: 'Disponible en inventario',
    desc: 'Estos elegantes aretes de amatista natural cautivan con su intenso tono violeta y su belleza llena de personalidad. Su tamaño de 14 x 12 mm realza la presencia de la piedra, mientras que el delicado montaje en oro amarillo de 18k aporta un toque de distinción y sofisticación. Una joya que refleja elegancia, carácter y encanto atemporal, ideal para quienes desean destacar con un estilo único.',
    specs: [['Piedra', 'Amatista natural'], ['Material', 'Oro amarillo de 18k'], ['Dimensiones', '14 x 12 mm'], ['Incluye', 'Certificado de autenticidad']] },
  { id: 'topos-oro-28', slug: 'topos-oro-28', name: 'Destello Imperial', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'] },
  { id: 'topos-oro-30', slug: 'topos-oro-30', name: 'Alessia', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'angulo-3', 'modelo'],
    price: '$560.000', availability: 'Disponible en inventario',
    desc: 'La elegancia también se encuentra en la sencillez. Estos delicados topos tipo botón, elaborados en oro amarillo de 18k, destacan por su diseño clásico y atemporal, que aporta un brillo cálido y discreto. Su estilo versátil los convierte en el complemento perfecto para cualquier ocasión, desde los momentos cotidianos hasta los más especiales. Una joya esencial que refleja buen gusto y sofisticación sin esfuerzo.',
    specs: [['Diseño', 'Topos tipo botón'], ['Material', 'Oro amarillo de 18k']] }
].forEach(function (d) {
  PRODUCTS.push({
    id: d.id, name: d.name, category: 'Joyería en Oro', price: d.price || 'Consultar precio', availability: d.availability,
    desc: d.desc || 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
    img: 'assets/images/products/' + d.slug + '/' + d.slug + '-portada.png',
    gallery: dijeGallery(d.slug, d.name, d.shots, 'Topos'),
    specs: d.specs || [['Material', d.material]]
  });
});

/* ---------- Anillos de mujer en oro (12 piezas). Nombres del cliente (al azar); precio y textos por confirmar con el cliente. ---------- */
[
  { id: 'anillo-oro-05', slug: 'anillo-oro-05', name: 'Monaco', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'] },
  { id: 'anillo-oro-07', slug: 'anillo-oro-07', name: 'Gabrielle', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'] },
  { id: 'anillo-oro-08', slug: 'anillo-oro-08', name: 'Toscana Elite', material: 'Oro blanco de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'] },
  { id: 'anillo-oro-09', slug: 'anillo-oro-09', name: 'Emperatriz', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'] },
  { id: 'anillo-oro-10', slug: 'anillo-oro-10', name: 'Cleopatra', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'] },
  { id: 'anillo-oro-11', slug: 'anillo-oro-11', name: 'Arabella', material: 'Oro tricolor de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'] },
  { id: 'anillo-oro-12', slug: 'anillo-oro-12', name: 'Catalina', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'] },
  { id: 'anillo-oro-13', slug: 'anillo-oro-13', name: 'Brillo Imperial', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-2', 'modelo'] },
  { id: 'anillo-oro-14', slug: 'anillo-oro-14', name: 'Firenze Royal', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'] },
  { id: 'anillo-oro-15', slug: 'anillo-oro-15', name: 'Amalia', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'] },
  { id: 'anillo-oro-16', slug: 'anillo-oro-16', name: 'Capri', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'] },
  { id: 'anillo-oro-18', slug: 'anillo-oro-18', name: 'París Dorado', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'] },
  { id: 'anillo-oro-19', slug: 'anillo-oro-19', name: 'Anillo Esmeralda y Diamante', material: 'Oro amarillo de 18k', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'] }
].forEach(function (d) {
  PRODUCTS.push({
    id: d.id, name: d.name, category: 'Joyería en Oro', price: 'Consultar precio',
    desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
    img: 'assets/images/products/' + d.slug + '/' + d.slug + '-portada.png',
    gallery: dijeGallery(d.slug, d.name, d.shots, 'Anillo'),
    specs: [['Material', d.material]]
  });
});

/* ---------- Anillos de hombre en plata (2 piezas). Fichas provisionales: nombre, precio y textos por confirmar con el cliente. ---------- */
[
  { id: 'anillo-hombre-esmeralda-plata', slug: 'anillo-hombre-esmeralda-plata', name: 'Anillo Hombre con Esmeralda (provisional)', material: 'Plata 925', shots: ['portada', 'angulo-1', 'modelo'] },
  { id: 'anillo-hombre-zafiro-plata', slug: 'anillo-hombre-zafiro-plata', name: 'Anillo Hombre con Zafiro Azul (provisional)', material: 'Plata', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'] },
  { id: 'anillo-hombre-rectangular-plata', slug: 'anillo-hombre-rectangular-plata', name: 'Anillo Hombre con Esmeralda Rectangular (provisional)', material: 'Plata', shots: ['portada', 'modelo'] },
  { id: 'anillo-hombre-ovalo-plata', slug: 'anillo-hombre-ovalo-plata', name: 'Anillo Hombre con Esmeralda Ovalada (provisional)', material: 'Plata 925', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'] },
  { id: 'anillo-hombre-baguette-plata', slug: 'anillo-hombre-baguette-plata', name: 'Anillo Hombre con Esmeralda Baguette (provisional)', material: 'Plata 925', shots: ['portada', 'angulo-2', 'angulo-3', 'modelo'] },
  { id: 'anillo-hombre-diamante-plata', slug: 'anillo-hombre-diamante-plata', name: 'Anillo Hombre con Diamante (provisional)', material: 'Plata 925', shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'] }
].forEach(function (d) {
  PRODUCTS.push({
    id: d.id, name: d.name, category: 'Joyería en Plata', price: 'Consultar precio',
    desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
    img: 'assets/images/products/' + d.slug + '/' + d.slug + '-portada.png',
    gallery: dijeGallery(d.slug, d.name, d.shots, 'Anillo'),
    specs: [['Material', d.material]]
  });
});

/* ---------- Pulseras en plata (7 piezas; las 4 últimas, 2026-12-03, solo con foto de producto). Fichas provisionales: nombre, precio y textos por confirmar con el cliente. ---------- */
[
  { id: 'pulsera-halos-esmeraldas', slug: 'pulsera-halos-esmeraldas', name: 'Pulsera Halos con Esmeraldas (provisional)', shots: ['portada', 'angulo-1', 'modelo'] },
  { id: 'pulsera-flor-esmeralda', slug: 'pulsera-flor-esmeralda', name: 'Pulsera Flor con Esmeralda (provisional)', shots: ['portada', 'modelo'] },
  { id: 'pulsera-gota-esmeralda', slug: 'pulsera-gota-esmeralda', name: 'Pulsera Gota con Esmeralda (provisional)', shots: ['portada', 'modelo'] },
  { id: 'pulsera-ovalo-halo-esmeralda', slug: 'pulsera-ovalo-halo-esmeralda', name: 'Pulsera Óvalo con Halo (provisional)', shots: ['portada'] },
  { id: 'pulsera-estrella-esmeralda', slug: 'pulsera-estrella-esmeralda', name: 'Pulsera Estrella con Esmeralda (provisional)', shots: ['portada'] },
  { id: 'pulsera-pera-halo-esmeralda', slug: 'pulsera-pera-halo-esmeralda', name: 'Pulsera Pera con Halo (provisional)', shots: ['portada'] },
  { id: 'pulsera-flor-verde-esmeralda', slug: 'pulsera-flor-verde-esmeralda', name: 'Pulsera Flor Verde (provisional)', shots: ['portada'] }
].forEach(function (d) {
  PRODUCTS.push({
    id: d.id, name: d.name, category: 'Joyería en Plata', price: 'Consultar precio',
    desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
    img: 'assets/images/products/' + d.slug + '/' + d.slug + '-portada.png',
    gallery: dijeGallery(d.slug, d.name, d.shots, 'Pulsera'),
    specs: [['Material', 'Plata']]
  });
});

/* ---------- Cadenas de oro 18k (2 piezas nuevas, 2026-12-03; nombres y textos provisionales hasta recibir los del cliente).
   Usar ids que empiecen por 'cadena-oro-' para que caigan en la sección Cadenas. ---------- */
[
  { id: 'cadena-oro-rombos-borla', slug: 'cadena-oro-rombos-borla', name: 'Cadena Rombos con Borla (provisional)', shots: ['portada', 'angulo-1'] },
  { id: 'cadena-oro-flores', slug: 'cadena-oro-flores', name: 'Cadena de Flores (provisional)', shots: ['portada', 'angulo-1', 'angulo-2'] }
].forEach(function (d) {
  PRODUCTS.push({
    id: d.id, name: d.name, category: 'Joyería en Oro', price: 'Consultar precio',
    desc: 'Ficha en preparación: descripción comercial, largo, grosor y disponibilidad por confirmar.',
    img: 'assets/images/products/' + d.slug + '/' + d.slug + '-portada.png',
    gallery: dijeGallery(d.slug, d.name, d.shots, 'Cadena'),
    specs: [['Material', 'Oro de 18k']]
  });
});

/* ---------- Candongas en oro amarillo de 18k (hilera 1, 5 piezas). Textos del cliente con ortografía corregida. ---------- */
[
  { id: 'primavera-candongas', slug: 'primavera-candongas', name: 'Primavera', price: '$2.420.000',
    shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'],
    desc: 'Candongas lisas de pulido brillante, clásicas, atemporales y versátiles, en oro amarillo de 18k. Su tamaño mediano y robusto las convierte en una joya con mucho carácter. Lucen bien en toda ocasión: un infaltable que debe estar sí o sí en tu joyero. Todas nuestras joyas salen con garantía de por vida, por escrito y con el nombre del almacén.',
    specs: [['Material', 'Oro amarillo de 18k'], ['Dimensiones', '2,0 cm x 0,35 cm']] },
  { id: 'glamour-candongas', slug: 'glamour-candongas', name: 'Glamour', price: '$2.180.000',
    shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'],
    desc: 'Candongas lisas de pulido brillante, clásicas, atemporales y versátiles, en oro amarillo de 18k. Su tamaño es medianamente grande. Muy versátiles: puedes llevarlas en toda ocasión y quedarán bien con todos tus outfits. Todas nuestras joyas salen con garantía de por vida, por escrito y con el nombre del almacén.',
    specs: [['Material', 'Oro amarillo de 18k'], ['Dimensiones', '3,2 cm x 0,25 cm']] },
  { id: 'angel-candongas', slug: 'angel-candongas', name: 'Ángel', price: '$2.050.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Eleva tu estilo diario con el brillo atemporal de estas sofisticadas candongas entorchadas en oro amarillo de 18 quilates. Su diseño destaca por una silueta en espiral fluida (estilo melcocha) que captura y refleja la luz desde cada ángulo, aportando movimiento y un toque moderno a un clásico de la joyería. Todas nuestras joyas cuentan con certificado de originalidad por los materiales en que están fabricadas.',
    specs: [['Material', 'Oro amarillo de 18k'], ['Diseño', 'Entorchado en espiral (estilo melcocha)'], ['Dimensiones', '2,5 cm x 0,3 cm']] },
  { id: 'brisa-candongas', slug: 'brisa-candongas', name: 'Brisa', price: '$1.480.000',
    shots: ['portada', 'modelo'],
    desc: 'Eleva tu estilo diario con estas elegantes candongas (argollas) elaboradas en auténtico oro amarillo de 18 quilates. Su diseño tubular de perfil redondo y acabado liso con brillo espejo aporta una luminosidad atemporal que combina fácilmente con cualquier atuendo, desde looks casuales hasta ocasiones formales. Cuentan con un práctico cierre de palanca articulado que asegura un ajuste firme, cómodo y seguro durante todo el día, facilitando su postura sin perder continuidad en la silueta circular del aro.',
    specs: [['Material', 'Oro amarillo de 18k'], ['Cierre', 'Palanca articulado'], ['Dimensiones', '2,5 cm x 1,60 cm']] },
  { id: 'delicadeza-candongas', slug: 'delicadeza-candongas', name: 'Delicadeza', price: '$1.750.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Elegantes y atemporales, estas candongas destacan por su diseño tubular con relieve en espiral (estilo melcocha o entorchado) y un acabado liso altamente pulido que refleja la luz con cada movimiento. Fabricadas en auténtico oro amarillo de 18 quilates, cuentan con un práctico y seguro broche de bisagra (cierre italiano o leverback) que facilita su postura y garantiza comodidad durante todo el día. Su estructura hueca las hace sumamente ligeras, convirtiéndolas en el accesorio ideal tanto para elevar un atuendo diario como para complementar una ocasión especial.',
    specs: [['Material', 'Oro amarillo de 18k'], ['Cierre', 'Broche de bisagra (cierre italiano o leverback)'], ['Dimensiones', '2,0 cm x 0,3 cm']] },
  { id: 'brillo-eterno-candongas', slug: 'brillo-eterno-candongas', name: 'Brillo Eterno', price: 'Consultar precio',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Eleva tu estilo diario con estas mini candongas tipo huggie en oro amarillo de 18k. Su estructura compacta cuenta con un engaste de garras que sostiene una fila de circonitas blancas de corte redondo, maximizando su luminosidad desde cualquier ángulo. Versátiles: ideales para usar solas o combinar en múltiples perforaciones (ear stack).',
    specs: [['Material', 'Oro amarillo de 18k con acabado pulido espejo'], ['Piedras', 'Circonitas cúbicas (cubic zirconia) blancas de alto brillo'], ['Cierre', 'Bisagra oculta con broche a presión (clic)'], ['Dimensiones', '1,4 cm x 1,4 mm']] },
  { id: 'estrella-polar-candongas', slug: 'estrella-polar-candongas', name: 'Estrella Polar', price: '$1.450.000',
    shots: ['portada', 'angulo-1', 'modelo'],
    desc: 'Eleva tu estilo diario con la sofisticación atemporal de estas delicadas candongas tipo huggie, meticulosamente elaboradas en oro amarillo macizo de 18 quilates. Cada pieza destaca por una vibrante esmeralda natural colombiana de talla redonda engastada en garras, acompañada de sutiles diamantes naturales que aportan un destello extra de luminosidad. Su cierre de clic integrado garantiza un ajuste cómodo, seguro y continuo alrededor del lóbulo, convirtiéndolas en una joya versátil tanto para lucir sola como en combinaciones (ear stacking).',
    specs: [['Material', 'Oro amarillo macizo de 18k'], ['Piedra principal', 'Esmeralda natural colombiana, talla redonda de 1,4 mm'], ['Diamantes', 'Naturales de 1,2 mm'], ['Cierre', 'Clic integrado'], ['Diámetro', '1,1 cm']] },
  { id: 'ilusion-candongas', slug: 'ilusion-candongas', name: 'Ilusión', price: '$1.390.000',
    shots: ['portada', 'angulo-1', 'angulo-2', 'modelo'],
    desc: 'Minicandongas tipo huggie en oro amarillo de 18 quilates con cierre de clic. Cuentan con esmeraldas naturales colombianas de talla redonda engastadas en 4 uñas. Una joya versátil, cómoda y con el brillo auténtico de nuestras gemas.',
    specs: [['Material', 'Oro amarillo de 18k'], ['Piedra', 'Esmeralda natural colombiana, talla redonda de 2,0 mm'], ['Engaste', '4 uñas'], ['Cierre', 'Clic'], ['Diámetro', '1,1 cm']] }
].forEach(function (d) {
  PRODUCTS.push({
    id: d.id, name: d.name, category: 'Joyería en Oro', price: d.price, desc: d.desc,
    img: 'assets/images/products/' + d.slug + '/' + d.slug + '-portada.png',
    gallery: dijeGallery(d.slug, d.name, d.shots, 'Candongas'), availability: 'Disponible en inventario', specs: d.specs
  });
});

/* Anillos de mujer en plata 925. Elara: por ahora solo hay foto con modelo. */
PRODUCTS.push({
  id: 'elara-plata', name: 'Elara', category: 'Anillos de Mujer en Plata', price: '$550.000',
  desc: 'La sencillez se transforma en elegancia en este delicado anillo solitario, protagonizado por una hermosa esmeralda de 5 × 5 mm. Su engaste tipo bisel enmarca cuidadosamente la piedra, realzando su presencia y creando una silueta de líneas limpias y sofisticadas. Elaborado en plata ley 925, es una joya que combina diseño contemporáneo y encanto atemporal, ideal para quienes aprecian la belleza de los detalles sutiles.',
  img: 'assets/images/products/elara-plata/elara-plata-portada.png',
  gallery: dijeGallery('elara-plata', 'Elara', ['portada', 'modelo'], 'Anillo'), availability: 'Disponible en inventario',
  specs: [['Piedra', 'Esmeralda'], ['Dimensiones', '5 × 5 mm'], ['Material', 'Plata ley 925'], ['Engaste', 'Tipo bisel'], ['Diseño', 'Anillo solitario']]
});
PRODUCTS.push({
  id: 'dafne-plata', name: 'Dafne', category: 'Anillos de Mujer en Plata', price: '$550.000',
  desc: 'Una joya delicada que destaca por la belleza y luminosidad de siete esmeraldas naturales, cuidadosamente dispuestas en una elegante silueta tipo churumbela. Sus pequeños destellos verdes crean una composición armoniosa y llena de encanto, ideal para quienes aprecian los diseños sutiles con un significado especial. Una pieza versátil que aporta un toque de distinción y elegancia a cualquier momento.',
  img: 'assets/images/products/dafne-plata/dafne-plata-portada.png',
  gallery: [
    { src: 'assets/images/products/dafne-plata/dafne-plata-portada.png', alt: 'Anillo Dafne, vista frontal' },
    { src: 'assets/images/products/dafne-plata/dafne-plata-angulo.png', alt: 'Anillo Dafne, vista en ángulo' },
    { src: 'assets/images/products/dafne-plata/dafne-plata-modelo.png', alt: 'Anillo Dafne lucido por la modelo' }
  ], availability: 'Disponible en inventario',
  specs: [['Piedra', 'Esmeraldas naturales'], ['Cantidad', 'Siete esmeraldas'], ['Tamaño de cada piedra', '1,1 mm'], ['Material', 'Plata ley 925'], ['Diseño', 'Tipo churumbela']]
});
PRODUCTS.push({
  id: 'siena-plata', name: 'Siena', category: 'Anillos de Mujer en Plata', price: '$250.000',
  desc: 'Un diseño que combina el encanto de las piedras preciosas con el brillo delicado de los detalles. Este anillo presenta una esmeralda natural de 2.0 mm, acompañada de circonitas que aportan destellos de luz y realzan la belleza de su composición. Su diseño armonioso transmite elegancia y feminidad, convirtiéndolo en una joya especial para quienes disfrutan de los detalles que hacen la diferencia.',
  img: 'assets/images/products/siena-plata/siena-plata-portada.png',
  gallery: [
    { src: 'assets/images/products/siena-plata/siena-plata-portada.png', alt: 'Anillo Siena, vista frontal' },
    { src: 'assets/images/products/siena-plata/siena-plata-angulo.png', alt: 'Anillo Siena, vista superior' },
    { src: 'assets/images/products/siena-plata/siena-plata-modelo-v2.png', alt: 'Anillo Siena lucido por la modelo' }
  ], availability: 'Disponible en inventario',
  specs: [['Piedra central', 'Esmeralda natural'], ['Tamaño de la esmeralda', '2,0 mm'], ['Acompañamiento', 'Circonitas'], ['Material', 'Plata ley 925']]
});
PRODUCTS.push({
  id: 'aurel-plata', name: 'Aurel', category: 'Anillos de Mujer en Plata', price: '$290.000',
  desc: 'Una joya de diseño contemporáneo que destaca por su delicadeza y originalidad. Este anillo abierto incorpora una hermosa esmeralda natural de 4 mm, cuyo cautivador tono verde aporta un toque de frescura y distinción. Su diseño abierto crea una silueta moderna y ligera, ideal para quienes buscan expresar su estilo con elegancia y personalidad. Una pieza versátil que convierte cada detalle en un motivo para brillar.',
  img: 'assets/images/products/aurel-plata/aurel-plata-portada.png',
  gallery: [
    { src: 'assets/images/products/aurel-plata/aurel-plata-portada.png', alt: 'Anillo Aurel, vista frontal' },
    { src: 'assets/images/products/aurel-plata/aurel-plata-angulo.png', alt: 'Anillo Aurel, vista en ángulo' },
    { src: 'assets/images/products/aurel-plata/aurel-plata-modelo.png', alt: 'Anillo Aurel lucido por la modelo' }
  ], availability: 'Disponible en inventario',
  specs: [['Piedra', 'Esmeralda natural'], ['Dimensiones de la piedra', '4 mm'], ['Material', 'Plata ley 925'], ['Diseño', 'Anillo abierto']]
});
PRODUCTS.push({
  id: 'fiorella-plata', name: 'Fiorella', category: 'Anillos de Mujer en Plata', price: '$270.000',
  desc: 'La delicadeza de la naturaleza se convierte en joya en este encantador anillo inspirado en la belleza de una flor. Su diseño incorpora una esmeralda natural de 2 mm, acompañada de circonitas que aportan destellos luminosos y realzan los detalles de su composición floral. Una pieza romántica y femenina que transmite frescura, encanto y elegancia, perfecta para quienes encuentran en las pequeñas cosas la belleza más especial.',
  img: 'assets/images/products/fiorella-plata/fiorella-plata-portada.png',
  gallery: [
    { src: 'assets/images/products/fiorella-plata/fiorella-plata-portada.png', alt: 'Anillo Fiorella, vista frontal' },
    { src: 'assets/images/products/fiorella-plata/fiorella-plata-angulo.png', alt: 'Anillo Fiorella, vista en ángulo' },
    { src: 'assets/images/products/fiorella-plata/fiorella-plata-modelo.png', alt: 'Anillo Fiorella lucido por la modelo' }
  ], availability: 'Disponible en inventario',
  specs: [['Piedra central', 'Esmeralda natural'], ['Dimensiones de la esmeralda', '2 mm'], ['Adornos', 'Circonitas'], ['Material', 'Plata ley 925'], ['Diseño', 'Inspiración floral']]
});
PRODUCTS.push({
  id: 'nacar-plata', name: 'Nácar', category: 'Anillos de Mujer en Plata', price: '$320.000',
  desc: 'La elegancia de las formas clásicas se encuentra con la belleza natural de esta delicada esmeralda rectangular. Su corte de 5 x 3.5 mm permite apreciar la profundidad de su cautivador tono verde, convirtiéndola en el centro de atención de un diseño sobrio y sofisticado. Montada en plata ley 925, esta pieza refleja distinción y buen gusto. Una joya especial para quienes prefieren la elegancia que perdura más allá de las tendencias.',
  img: 'assets/images/products/nacar-plata/nacar-plata-portada.png',
  gallery: [
    { src: 'assets/images/products/nacar-plata/nacar-plata-portada.png', alt: 'Anillo Nácar, vista frontal' },
    { src: 'assets/images/products/nacar-plata/nacar-plata-angulo.png', alt: 'Anillo Nácar, vista en ángulo' },
    { src: 'assets/images/products/nacar-plata/nacar-plata-modelo.png', alt: 'Anillo Nácar lucido por la modelo' }
  ], availability: 'Disponible en inventario',
  specs: [['Piedra', 'Esmeralda natural'], ['Corte', 'Rectangular'], ['Dimensiones', '5 x 3,5 mm'], ['Material', 'Plata ley 925']]
});
PRODUCTS.push({
  id: 'azahara-plata', name: 'Azahara', category: 'Anillos de Mujer en Plata', price: '$330.000',
  desc: 'Un símbolo de amor y conexión que cobra vida en una joya llena de significado. Este delicado anillo presenta una esmeralda natural colombiana de forma ovalada, de 4 mm, integrada en un diseño infinito que representa los vínculos eternos y los momentos que permanecen en el corazón. Elaborado en plata ley 925, combina simbolismo, belleza y elegancia en una pieza especial para llevar siempre cerca.',
  img: 'assets/images/products/azahara-plata/azahara-plata-portada-v2.png',
  gallery: [
    { src: 'assets/images/products/azahara-plata/azahara-plata-portada-v2.png', alt: 'Anillo Azahara' },
    { src: 'assets/images/products/azahara-plata/azahara-plata-frontal.png', alt: 'Anillo Azahara, vista frontal' },
    { src: 'assets/images/products/azahara-plata/azahara-plata-modelo-v2.png', alt: 'Anillo Azahara lucido por la modelo' }
  ], availability: 'Disponible en inventario',
  specs: [['Piedra', 'Esmeralda natural colombiana'], ['Forma', 'Ovalada'], ['Dimensiones de la piedra', '4 mm'], ['Material', 'Plata ley 925'], ['Diseño', 'Símbolo de infinito']]
});
PRODUCTS.push({
  id: 'liora-plata', name: 'Liora', category: 'Anillos de Mujer en Plata', price: '$580.000',
  desc: 'Una composición delicada donde el color y la luz se unen en perfecta armonía. Este anillo tipo churumbela combina tres esmeraldas naturales de 1.8 mm con circonitas blancas intercaladas, creando un juego de destellos que realza la belleza de cada piedra. Su acabado con baño de rodio en efecto oro blanco aporta una apariencia refinada y luminosa. Una joya elegante y versátil, ideal para celebrar momentos especiales o añadir un toque de distinción a cada día.',
  img: 'assets/images/products/liora-plata/liora-plata-portada.png',
  gallery: [
    { src: 'assets/images/products/liora-plata/liora-plata-portada.png', alt: 'Anillo Liora, vista frontal' },
    { src: 'assets/images/products/liora-plata/liora-plata-angulo.png', alt: 'Anillo Liora, vista en ángulo' },
    { src: 'assets/images/products/liora-plata/liora-plata-modelo.png', alt: 'Anillo Liora lucido por la modelo' }
  ], availability: 'Disponible en inventario',
  specs: [['Piedras principales', 'Tres esmeraldas naturales'], ['Dimensiones', '1,8 mm cada una'], ['Piedras complementarias', 'Circonitas blancas'], ['Material', 'Plata ley 925'], ['Acabado', 'Baño de rodio, efecto oro blanco'], ['Diseño', 'Tipo churumbela']]
});
PRODUCTS.push({
  id: 'calista-plata', name: 'Calista', category: 'Anillos de Mujer en Plata', price: '$290.000',
  desc: 'Tres momentos, un solo sentimiento. Este elegante anillo de tres piedras tiene como protagonista una hermosa esmeralda natural de corte redondo de 4.5 mm, acompañada por un diseño que aporta equilibrio y armonía a la pieza. Su composición evoca la conexión entre pasado, presente y futuro, convirtiéndolo en una joya cargada de simbolismo y belleza. Elaborado en plata ley 925, es una expresión delicada de elegancia y distinción.',
  img: 'assets/images/products/calista-plata/calista-plata-portada.png',
  gallery: [
    { src: 'assets/images/products/calista-plata/calista-plata-portada.png', alt: 'Anillo Calista, vista frontal' },
    { src: 'assets/images/products/calista-plata/calista-plata-angulo.png', alt: 'Anillo Calista, vista en ángulo' },
    { src: 'assets/images/products/calista-plata/calista-plata-modelo.png', alt: 'Anillo Calista lucido por la modelo' }
  ], availability: 'Disponible en inventario',
  specs: [['Piedra', 'Esmeralda natural'], ['Forma', 'Redonda'], ['Dimensiones', '4,5 mm'], ['Material', 'Plata ley 925'], ['Diseño', 'Tres piedras']]
});
PRODUCTS.push({
  id: 'serena-plata', name: 'Serena', category: 'Anillos de Mujer en Plata', price: 'Consultar precio',
  desc: 'Una joya que expresa la belleza de los sentimientos a través de un diseño lleno de encanto. Este delicado anillo en forma de corazón incorpora una esmeralda natural colombiana de corte redondo de 4 mm, cuyo cautivador tono verde aporta frescura y luminosidad a la pieza. Elaborado en plata ley 925, combina romanticismo y sofisticación en un diseño especial que simboliza el amor, la conexión y los recuerdos que perduran.',
  img: 'assets/images/products/serena-plata/serena-plata-portada.png',
  gallery: [
    { src: 'assets/images/products/serena-plata/serena-plata-portada.png', alt: 'Anillo Serena, vista frontal' },
    { src: 'assets/images/products/serena-plata/serena-plata-angulo.png', alt: 'Anillo Serena, vista en ángulo' },
    { src: 'assets/images/products/serena-plata/serena-plata-modelo.png', alt: 'Anillo Serena lucido por la modelo' }
  ], availability: 'Disponible en inventario',
  specs: [['Piedra', 'Esmeralda natural colombiana'], ['Forma', 'Redonda'], ['Dimensiones', '4 mm'], ['Material', 'Plata ley 925'], ['Diseño', 'Corazón']]
});
PRODUCTS.push({
  id: 'nerea-plata', name: 'Nerea', category: 'Anillos de Mujer en Plata', price: '$190.000',
  desc: 'Anillo doble halo con esmeralda central de 3 mm, en plata ley 925.',
  img: 'assets/images/products/nerea-plata/nerea-plata-portada.png',
  gallery: [
    { src: 'assets/images/products/nerea-plata/nerea-plata-portada.png', alt: 'Anillo Nerea, vista frontal' },
    { src: 'assets/images/products/nerea-plata/nerea-plata-angulo.png', alt: 'Anillo Nerea, vista en ángulo' },
    { src: 'assets/images/products/nerea-plata/nerea-plata-modelo.png', alt: 'Anillo Nerea lucido por la modelo' }
  ],
  specs: [['Diseño', 'Doble halo'], ['Esmeralda central', '3 mm'], ['Material', 'Plata ley 925']]
});
PRODUCTS.push({
  id: 'kiara-plata', name: 'Kiara', category: 'Anillos de Mujer en Plata', price: '$250.000',
  desc: 'La delicadeza de una flor y el brillo de las piedras se unen en este encantador diseño de cuatro pétalos. Su composición está adornada con circonitas que aportan luminosidad, mientras que una esmeralda central de 1.5 mm añade un delicado toque de color y distinción. Elaborado en plata ley 925, es una joya de inspiración floral que transmite feminidad, frescura y elegancia. Un pequeño detalle capaz de hacer especial cualquier ocasión.',
  img: 'assets/images/products/kiara-plata/kiara-plata-portada.png',
  gallery: [
    { src: 'assets/images/products/kiara-plata/kiara-plata-portada.png', alt: 'Anillo Kiara, vista frontal' },
    { src: 'assets/images/products/kiara-plata/kiara-plata-angulo.png', alt: 'Anillo Kiara, vista en ángulo' },
    { src: 'assets/images/products/kiara-plata/kiara-plata-modelo.png', alt: 'Anillo Kiara lucido por la modelo' }
  ], availability: 'Disponible en inventario',
  specs: [['Piedra central', 'Esmeralda'], ['Dimensiones de la esmeralda', '1,5 mm'], ['Adornos', 'Circonitas'], ['Diseño', 'Flor de cuatro pétalos'], ['Material', 'Plata ley 925']]
});

/* Piezas sin precio publicado: el botón de WhatsApp de la ficha pide el precio en vez de citar "Consultar precio". */
(function () {
  var originalPopulate = populateProduct;
  populateProduct = function (id) {
    originalPopulate(id);
    var p = PRODUCTS.find(function (x) { return x.id === id; });
    if (p && /^consultar/i.test(p.price)) {
      var text = encodeURIComponent('Hola, quisiera conocer el precio y la disponibilidad de la pieza "' + p.name + '". ¿Me pueden ayudar?');
      document.getElementById('pd-whatsapp').href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + text;
    }
  };
})();

/* ---------- Fase 1: tipo y material por pieza ----------
   Solo las piezas con datos reales entran a la página Colección. Los productos provisionales
   del prototipo original (sin tipo) no se listan. 'material' puede ser un arreglo (pieza mixta). */
var CATALOG_META = {};
function tagProducts(ids, tipo, material) {
  ids.forEach(function (id) { CATALOG_META[id] = { tipo: tipo, material: material }; });
}
tagProducts(['isabella-plata', 'destello-plata', 'silueta-plata', 'esencia-plata', 'armonia-plata',
  'ondina-plata', 'velisse-plata', 'solenne-plata', 'prestige-plata', 'amoria-plata', 'promesa-plata'],
  'anillos-de-mujer', 'plata');
/* Texto ampliado de DESTELLO (la ficha base vive en app.js, compartido con index: aquí solo se sobrescribe en la propuesta). */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'destello-plata'; });
  if (!p) return;
  p.desc = 'La elegancia de las formas geométricas se expresa en este delicado anillo solitario, protagonizado por una esmeralda natural colombiana de corte rectangular. Su profundo tono verde aporta carácter y distinción, mientras que su diseño permite apreciar la belleza de la gema en toda su expresión. Elaborado en plata ley 925, es una joya de estilo clásico y sofisticado, ideal para quienes aprecian la belleza natural y la elegancia atemporal.';
  p.availability = 'Disponible en inventario';
  p.specs = [['Piedra central', 'Esmeralda natural colombiana'], ['Forma', 'Rectangular'], ['Color', 'Verde profundo'], ['Dimensiones', '4,1 × 6,2 mm'], ['Material', 'Plata ley 925'], ['Diseño', 'Anillo solitario']];
})();
/* Texto ampliado de PROMESA (mismo criterio que DESTELLO). */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'promesa-plata'; });
  if (!p) return;
  p.desc = 'La delicadeza y el encanto de las esmeraldas colombianas se unen en un diseño de exquisita inspiración. Este anillo destaca por su elaboración tridimensional, fina y delicada, con una esmeralda central de 4,7 × 5,6 mm acompañada de esmeraldas laterales de 2,4 mm. La armonía de sus piedras crea una composición luminosa y sofisticada que realza la belleza natural de cada gema. Una joya que expresa distinción, feminidad y elegancia en cada detalle.';
  p.specs = [['Piedras', 'Esmeraldas naturales colombianas'], ['Esmeralda central', '4,7 × 5,6 mm'], ['Esmeraldas laterales', '2,4 mm'], ['Material', 'Plata ley 925'], ['Diseño', 'Fino y delicado, con elaboración 3D']];
})();
/* Texto ampliado de ARMONÍA. Las dimensiones vienen de la ficha anterior. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'armonia-plata'; });
  if (!p) return;
  p.desc = 'El romanticismo y la belleza natural se encuentran en este encantador anillo tipo clúster, protagonizado por una esmeralda natural colombiana de talla cuadrada, rodeada por un halo de diamantes. Su profundo tono verde transmite elegancia y personalidad, mientras que su diseño crea una composición delicada que resalta la presencia y el encanto de la piedra central. Una joya que simboliza el amor, la autenticidad y la belleza de los detalles, ideal para quienes desean llevar una pieza con significado propio.';
  /* Fotos nuevas (Anillos de Mujer 7): solo portada y modelo; los ángulos anteriores ya no se muestran. */
  ARMONIA_GALLERY.splice(1, 2);
  p.price = '$500.000';
  p.availability = 'Disponible en inventario';
  p.specs = [['Piedra central', 'Esmeralda natural colombiana'], ['Forma', 'Cuadrada, con halo de diamantes'], ['Color', 'Verde profundo'], ['Material', 'Plata ley 925'], ['Diseño', 'Anillo tipo clúster']];
})();
/* Texto ampliado de SOLENNE. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'solenne-plata'; });
  if (!p) return;
  p.desc = 'Un anillo que representa la belleza de los compromisos y la fuerza de los sentimientos que perduran. Su diseño solitario está protagonizado por una esmeralda de 6,0 × 6,0 mm, cuyo verde brillante aporta luminosidad y distinción. El delicado detalle doble en sus agarres realza la piedra central, mientras que su aro de diseño robusto aporta carácter y elegancia clásica. Una joya de estilo atemporal, ideal para simbolizar un compromiso, celebrar una boda o conmemorar un aniversario inolvidable.';
  p.specs = [['Piedra central', 'Esmeralda'], ['Color', 'Verde brillante'], ['Dimensiones', '6,0 × 6,0 mm'], ['Material', 'Plata ley 925'], ['Diseño', 'Solitario con doble detalle en sus agarres'], ['Aro', 'Robusto, clásico y atemporal'], ['Ideal para', 'Compromiso, boda o aniversario']];
})();
/* Texto ampliado de ISABELLA. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'isabella-plata'; });
  if (!p) return;
  p.desc = 'La elegancia del azul se transforma en una joya llena de encanto y distinción. Este delicado diseño presenta un zafiro natural azul en forma de lágrima, cuya tonalidad profunda y cautivadora aporta un toque de sofisticación y personalidad. Su acabado brillante realza la belleza de la piedra y crea una pieza armoniosa, ideal para quienes aprecian las gemas naturales y los diseños de elegancia atemporal.';
  p.availability = 'Elaboración sobre pedido';  /* vendido del inventario */
  p.specs = [['Piedra', 'Zafiro natural azul'], ['Forma', 'Lágrima'], ['Dimensiones', '5,1 × 5,2 mm'], ['Material', 'Plata ley 925'], ['Acabado', 'Brillante']];
})();
/* Texto ampliado de SILUETA. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'silueta-plata'; });
  if (!p) return;
  p.desc = 'Una joya que cautiva con la serenidad y luminosidad de los tonos azules. Este anillo de diseño tipo clúster presenta una piedra central de laboratorio en un delicado tono azul aguamarina, rodeada por un halo de circonitas blancas que aportan destellos de luz y realzan su belleza. Su composición armoniosa crea una pieza de gran presencia visual, donde el brillo y la elegancia se unen para expresar un estilo sofisticado y femenino.';
  p.availability = 'Disponible en inventario';
  p.specs = [['Piedra central', 'Piedra de laboratorio azul aguamarina'], ['Halo', 'Circonitas blancas'], ['Diseño', 'Anillo tipo clúster'], ['Amplitud del halo', '11,6 mm'], ['Material', 'Plata ley 925']];
})();
/* Texto ampliado de ESENCIA. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'esencia-plata'; });
  if (!p) return;
  p.desc = 'La belleza de las esmeraldas colombianas encuentra su máxima expresión en este elegante anillo de montura clásica. Su piedra central, de forma rectangular y dimensiones de 5,45 × 7,32 mm, cautiva con su presencia y encanto natural. Las circonitas laterales aportan delicados destellos de luz que realzan la belleza de la gema central y crean una composición equilibrada y sofisticada. Una joya que combina tradición, distinción y elegancia atemporal, ideal para quienes aprecian el valor de los diseños clásicos.';
  p.availability = 'Disponible en inventario';
  p.specs = [['Piedra central', 'Esmeralda natural colombiana'], ['Forma', 'Rectangular'], ['Dimensiones', '5,45 × 7,32 mm'], ['Piedras laterales', 'Circonitas'], ['Material', 'Plata ley 925'], ['Diseño', 'Montura clásica']];
})();
/* Texto ampliado de ONDINA. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'ondina-plata'; });
  if (!p) return;
  p.desc = 'La belleza de una esmeralda colombiana se convierte en protagonista de este elegante anillo solitario. Su piedra central de corte oval, dispuesta en una delicada orientación diagonal, aporta dinamismo y personalidad al diseño, mientras que la sutil hendidura superficial del aro añade un detalle distintivo y refinado. Elaborado en plata ley 925 y trabajado por manos expertas de joyeros, esta pieza combina tradición artesanal, elegancia y carácter. Una joya especial para quienes valoran la belleza de los detalles y la autenticidad de las piedras naturales.';
  p.availability = 'Disponible en inventario';
  p.specs = [['Piedra central', 'Esmeralda natural colombiana'], ['Forma', 'Oval'], ['Orientación', 'Diagonal'], ['Dimensiones', '4,3 × 6,5 mm'], ['Material', 'Plata ley 925'], ['Diseño', 'Solitario con hendidura superficial en el aro'], ['Elaboración', 'Trabajada por manos expertas de joyeros']];
})();
/* Texto ampliado de VELISSE. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'velisse-plata'; });
  if (!p) return;
  p.desc = 'La belleza natural de una esmeralda se convierte en protagonista de esta pieza de elaboración artesanal. Su piedra central, de forma semicuadrada y dimensiones de 7,30 × 6,80 mm, destaca por su presencia y personalidad, aportando un encanto especial al diseño. Elaborado en plata ley 925 por manos expertas de joyeros, este anillo refleja el valor del trabajo artesanal y la elegancia de las piedras naturales. Una joya con carácter propio, pensada para quienes aprecian la exclusividad en cada detalle.';
  p.availability = 'Disponible en inventario';
  p.specs = [['Piedra central', 'Esmeralda'], ['Forma', 'Semicuadrada'], ['Dimensiones', '7,30 × 6,80 mm'], ['Material', 'Plata ley 925'], ['Elaboración', 'Artesanal, por expertos joyeros']];
})();
/* Texto ampliado de PRESTIGE. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'prestige-plata'; });
  if (!p) return;
  p.gallery = p.gallery.map(function (g) {
    return /prestige-modelo/.test(g.src) ? { src: 'assets/images/products/prestige/prestige-modelo-v2.png', alt: g.alt } : g;
  });
  p.desc = 'Un diseño que combina la belleza de las piedras naturales con el encanto de una composición inspirada en las estrellas. Este elegante anillo presenta una esmeralda natural colombiana en forma de lágrima, de 7,0 × 5,5 mm, cuyo tono verde oscuro aporta profundidad y personalidad. Su delicado halo en forma de estrella realza la presencia de la piedra central, creando una joya de carácter distintivo y brillo cautivador. Una pieza especial para quienes buscan elegancia con un toque de originalidad.';
  p.availability = 'Disponible en inventario';
  p.specs = [['Piedra central', 'Esmeralda natural colombiana'], ['Forma', 'Lágrima'], ['Color', 'Verde oscuro'], ['Dimensiones', '7,0 × 5,5 mm'], ['Diseño', 'Halo en estrella'], ['Material', 'Plata ley 925']];
})();
/* Texto ampliado de AMORIA. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'amoria-plata'; });
  if (!p) return;
  p.desc = 'La elegancia cobra movimiento en este exclusivo diseño de líneas onduladas, donde la belleza natural de una esmeralda colombiana se convierte en protagonista. Su piedra central de corte ovalado, de 7,0 × 6,0 mm, destaca por su encanto y presencia, mientras que la estructura ondulada aporta dinamismo y personalidad a la pieza. Elaborado con una estructura de metal plata-paladio y acabado en rodio, este anillo ofrece un brillo refinado y una estética sofisticada. Una joya de diseño especial para quienes buscan distinguirse con elegancia y originalidad.';
  p.availability = 'Disponible en inventario';
  p.specs = [['Piedra central', 'Esmeralda natural colombiana'], ['Forma', 'Ovalada'], ['Dimensiones', '7,0 × 6,0 mm'], ['Material', 'Estructura en metal de plata-paladio'], ['Acabado', 'Rodio para realzar el brillo del metal'], ['Diseño', 'Exclusivo estilo ondulado']];
})();
/* Dijes en plata sin datos comerciales: nombres PROVISIONALES. */
PRODUCTS.push({
  id: 'dije-barra-curva-plata', name: 'Dije Barra Curva con Esmeralda (provisional)', category: 'Joyería en Plata', price: 'Consultar precio',
  desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
  img: 'assets/images/products/dije-barra-curva-plata/dije-barra-curva-plata-portada.png',
  gallery: dijeGallery('dije-barra-curva-plata', 'Dije Barra Curva con Esmeralda (provisional)', ['portada', 'angulo-1', 'angulo-2', 'modelo']),
  specs: [['Material', 'Plata']]
});
PRODUCTS.push({
  id: 'dije-angel-esmeralda-plata', name: 'Dije Ángel con Esmeralda (provisional)', category: 'Joyería en Plata', price: 'Consultar precio',
  desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
  img: 'assets/images/products/dije-angel-esmeralda-plata/dije-angel-esmeralda-plata-portada.png',
  gallery: dijeGallery('dije-angel-esmeralda-plata', 'Dije Ángel con Esmeralda (provisional)', ['portada', 'angulo-1']),
  specs: [['Material', 'Plata']]
});
PRODUCTS.push({
  id: 'dije-gota-flor-plata', name: 'Dije Gota con Flor y Esmeralda (provisional)', category: 'Joyería en Plata', price: 'Consultar precio',
  desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
  img: 'assets/images/products/dije-gota-flor-plata/dije-gota-flor-plata-portada.png',
  gallery: dijeGallery('dije-gota-flor-plata', 'Dije Gota con Flor y Esmeralda (provisional)', ['portada', 'angulo-1', 'modelo']),
  specs: [['Material', 'Plata']]
});
tagProducts(['dije-barra-curva-plata', 'dije-angel-esmeralda-plata', 'dije-gota-flor-plata'], 'dijes-y-cadenas', 'plata');
/* Topos delfín: sin datos comerciales, nombre PROVISIONAL. */
PRODUCTS.push({
  id: 'topos-delfin-plata', name: 'Topos Delfín con Esmeralda (provisional)', category: 'Joyería en Plata', price: 'Consultar precio',
  desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
  img: 'assets/images/products/topos-delfin-plata/topos-delfin-plata-portada.png',
  gallery: dijeGallery('topos-delfin-plata', 'Delfín', ['portada', 'modelo'], 'Topos'),
  specs: [['Material', 'Plata']]
});
tagProducts(['topos-delfin-plata'], 'topos', 'plata');
/* Aretes en plata sin datos comerciales: nombres PROVISIONALES. */
PRODUCTS.push({
  id: 'aretes-argolla-esmeralda-central-plata', name: 'Aretes Argolla con Esmeralda Central (provisional)', category: 'Joyería en Plata', price: 'Consultar precio',
  desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
  img: 'assets/images/products/aretes-argolla-esmeralda-central-plata/aretes-argolla-esmeralda-central-plata-portada.png',
  gallery: dijeGallery('aretes-argolla-esmeralda-central-plata', 'Argolla Esmeralda Central', ['portada', 'angulo-1', 'angulo-2', 'modelo'], 'Aretes'),
  specs: [['Material', 'Plata']]
});
tagProducts(['aretes-argolla-esmeralda-central-plata'], 'aretes-y-aros', 'plata');
PRODUCTS.push({
  id: 'aretes-barras-esmeraldas-plata', name: 'Aretes Colgantes de Barras con Esmeraldas (provisional)', category: 'Joyería en Plata', price: 'Consultar precio',
  desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
  img: 'assets/images/products/aretes-barras-esmeraldas-plata/aretes-barras-esmeraldas-plata-portada.png',
  gallery: dijeGallery('aretes-barras-esmeraldas-plata', 'Barras con Esmeraldas', ['portada', 'angulo-1', 'angulo-2', 'modelo'], 'Aretes'),
  specs: [['Material', 'Plata']]
});
tagProducts(['aretes-barras-esmeraldas-plata'], 'aretes-y-aros', 'plata');
PRODUCTS.push({
  id: 'topos-triple-esmeralda-plata', name: 'Topos Triple Esmeralda (provisional)', category: 'Joyería en Plata', price: 'Consultar precio',
  desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
  img: 'assets/images/products/topos-triple-esmeralda-plata/topos-triple-esmeralda-plata-portada.png',
  gallery: dijeGallery('topos-triple-esmeralda-plata', 'Triple Esmeralda', ['portada', 'angulo-1', 'angulo-2', 'modelo'], 'Topos'),
  specs: [['Material', 'Plata']]
});
tagProducts(['topos-triple-esmeralda-plata'], 'topos', 'plata');
/* Anillo halo con esmeralda: sin datos comerciales, nombre PROVISIONAL. */
PRODUCTS.push({
  id: 'anillo-halo-esmeralda-plata', name: 'Anillo Halo con Esmeralda (provisional)', category: 'Joyería en Plata', price: 'Consultar precio',
  desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
  img: 'assets/images/products/anillo-halo-esmeralda-plata/anillo-halo-esmeralda-plata-portada.png',
  gallery: dijeGallery('anillo-halo-esmeralda-plata', 'Halo con Esmeralda', ['portada'], 'Anillo'),
  specs: [['Material', 'Plata']]
});
tagProducts(['anillo-halo-esmeralda-plata'], 'anillos-de-mujer', 'plata');
/* El cliente indica que el anillo de halo no aplica: se retira de la propuesta. Para recuperarlo, borrar esta línea. */
PRODUCTS.splice(PRODUCTS.findIndex(function (x) { return x.id === 'anillo-halo-esmeralda-plata'; }), 1);
/* Piezas de DICIEMBRE 2 y Anillos de Mujer 5: sin datos comerciales, nombres PROVISIONALES. */
PRODUCTS.push({
  id: 'topos-cruzados-esmeralda-oro', name: 'Topos Cruzados con Esmeralda (provisional)', category: 'Joyería en Oro', price: 'Consultar precio',
  desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
  img: 'assets/images/products/topos-cruzados-esmeralda-oro/topos-cruzados-esmeralda-oro-portada.png',
  gallery: dijeGallery('topos-cruzados-esmeralda-oro', 'Cruzados con Esmeralda', ['portada'], 'Topos'),
  specs: [['Material', 'Oro amarillo']]
});
tagProducts(['topos-cruzados-esmeralda-oro'], 'topos', 'oro');
PRODUCTS.push({
  id: 'topos-corona-esmeralda-oro', name: 'Topos Esmeralda en Engaste Corona (provisional)', category: 'Joyería en Oro', price: 'Consultar precio',
  desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
  img: 'assets/images/products/topos-corona-esmeralda-oro/topos-corona-esmeralda-oro-portada.png',
  gallery: dijeGallery('topos-corona-esmeralda-oro', 'Engaste Corona', ['portada', 'modelo'], 'Topos'),
  specs: [['Material', 'Oro amarillo']]
});
tagProducts(['topos-corona-esmeralda-oro'], 'topos', 'oro');
PRODUCTS.push({
  id: 'topos-trio-diamantes-oro', name: 'Topos Esmeralda con Trío de Brillantes (provisional)', category: 'Joyería en Oro', price: 'Consultar precio',
  desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
  img: 'assets/images/products/topos-trio-diamantes-oro/topos-trio-diamantes-oro-portada.png',
  gallery: dijeGallery('topos-trio-diamantes-oro', 'Esmeralda con Trío', ['portada', 'modelo'], 'Topos'),
  specs: [['Material', 'Oro amarillo']]
});
tagProducts(['topos-trio-diamantes-oro'], 'topos', 'oro');
PRODUCTS.push({
  id: 'topos-brillante-bisel', name: 'Topos Brillante en Bisel (provisional)', category: 'Joyería en Oro', price: 'Consultar precio',
  desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
  img: 'assets/images/products/topos-brillante-bisel/topos-brillante-bisel-portada.png',
  gallery: dijeGallery('topos-brillante-bisel', 'Brillante en Bisel', ['portada', 'modelo'], 'Topos'),
  specs: [['Material', 'Por confirmar']]
});
tagProducts(['topos-brillante-bisel'], 'topos', 'oro');
PRODUCTS.push({
  id: 'topos-esmeralda-cuadrada-mini-oro', name: 'Topos Esmeralda Cuadrada Mini (provisional)', category: 'Joyería en Oro', price: 'Consultar precio',
  desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
  img: 'assets/images/products/topos-esmeralda-cuadrada-mini-oro/topos-esmeralda-cuadrada-mini-oro-portada.png',
  gallery: dijeGallery('topos-esmeralda-cuadrada-mini-oro', 'Esmeralda Cuadrada Mini', ['portada', 'modelo'], 'Topos'),
  specs: [['Material', 'Oro amarillo']]
});
tagProducts(['topos-esmeralda-cuadrada-mini-oro'], 'topos', 'oro');
PRODUCTS.push({
  id: 'topos-esmeralda-oval-bisel-oro', name: 'Topos Esmeralda Ovalada en Bisel (provisional)', category: 'Joyería en Oro', price: 'Consultar precio',
  desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
  img: 'assets/images/products/topos-esmeralda-oval-bisel-oro/topos-esmeralda-oval-bisel-oro-portada.png',
  gallery: dijeGallery('topos-esmeralda-oval-bisel-oro', 'Esmeralda Ovalada', ['portada', 'modelo'], 'Topos'),
  specs: [['Material', 'Oro amarillo']]
});
tagProducts(['topos-esmeralda-oval-bisel-oro'], 'topos', 'oro');
PRODUCTS.push({
  id: 'topos-esmeralda-cuadrada-oro', name: 'Topos Esmeralda Cuadrada (provisional)', category: 'Joyería en Oro', price: 'Consultar precio',
  desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
  img: 'assets/images/products/topos-esmeralda-cuadrada-oro/topos-esmeralda-cuadrada-oro-portada.png',
  gallery: dijeGallery('topos-esmeralda-cuadrada-oro', 'Esmeralda Cuadrada', ['portada'], 'Topos'),
  specs: [['Material', 'Oro amarillo']]
});
tagProducts(['topos-esmeralda-cuadrada-oro'], 'topos', 'oro');
PRODUCTS.push({
  id: 'topos-disco-tallado-oro', name: 'Topos Disco Tallado (provisional)', category: 'Joyería en Oro', price: 'Consultar precio',
  desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
  img: 'assets/images/products/topos-disco-tallado-oro/topos-disco-tallado-oro-portada.png',
  gallery: dijeGallery('topos-disco-tallado-oro', 'Disco Tallado', ['portada', 'modelo'], 'Topos'),
  specs: [['Material', 'Oro amarillo']]
});
tagProducts(['topos-disco-tallado-oro'], 'topos', 'oro');
PRODUCTS.push({
  id: 'aretes-cuatro-aros-oro', name: 'Aretes Cuatro Aros (provisional)', category: 'Joyería en Oro', price: 'Consultar precio',
  desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
  img: 'assets/images/products/aretes-cuatro-aros-oro/aretes-cuatro-aros-oro-portada.png',
  gallery: dijeGallery('aretes-cuatro-aros-oro', 'Cuatro Aros', ['portada'], 'Aretes'),
  specs: [['Material', 'Oro amarillo']]
});
tagProducts(['aretes-cuatro-aros-oro'], 'aretes-y-aros', 'oro');
PRODUCTS.push({
  id: 'anillo-solitario-esmeralda-oval-plata', name: 'Anillo Solitario Esmeralda Ovalada (provisional)', category: 'Joyería en Plata', price: 'Consultar precio',
  desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
  img: 'assets/images/products/anillo-solitario-esmeralda-oval-plata/anillo-solitario-esmeralda-oval-plata-portada.png',
  gallery: dijeGallery('anillo-solitario-esmeralda-oval-plata', 'Solitario Ovalado', ['portada', 'modelo'], 'Anillo'),
  specs: [['Material', 'Plata']]
});
tagProducts(['anillo-solitario-esmeralda-oval-plata'], 'anillos-de-mujer', 'plata');
PRODUCTS.push({
  id: 'anillo-solitario-esmeralda-gota-plata', name: 'Anillo Solitario Esmeralda en Gota (provisional)', category: 'Joyería en Plata', price: 'Consultar precio',
  desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
  img: 'assets/images/products/anillo-solitario-esmeralda-gota-plata/anillo-solitario-esmeralda-gota-plata-portada.png',
  gallery: dijeGallery('anillo-solitario-esmeralda-gota-plata', 'Solitario en Gota', ['portada', 'modelo'], 'Anillo'),
  specs: [['Material', 'Plata']]
});
tagProducts(['anillo-solitario-esmeralda-gota-plata'], 'anillos-de-mujer', 'plata');
PRODUCTS.push({
  id: 'anillo-esmeralda-rectangular-pave-plata', name: 'Anillo Esmeralda Rectangular con Pavé (provisional)', category: 'Joyería en Plata', price: 'Consultar precio',
  desc: 'Ficha en preparación: descripción comercial, medidas y disponibilidad por confirmar.',
  img: 'assets/images/products/anillo-esmeralda-rectangular-pave-plata/anillo-esmeralda-rectangular-pave-plata-portada.png',
  gallery: dijeGallery('anillo-esmeralda-rectangular-pave-plata', 'Esmeralda Rectangular con Pavé', ['portada'], 'Anillo'),
  specs: [['Material', 'Plata']]
});
tagProducts(['anillo-esmeralda-rectangular-pave-plata'], 'anillos-de-mujer', 'plata');
/* Anillo solitario «Alborada» (carpeta COLECCIONES EN PLATA ANILLOS MUJER). Precio por confirmar. */
PRODUCTS.push({
  id: 'anillo-solitario-unica', name: 'Alborada', category: 'Joyería en Plata', price: 'Consultar precio',
  desc: 'La luz de una esmeralda en su forma más pura. Este solitario en plata 925 realza una esmeralda de talla redonda, sostenida por garras dobles que la elevan sobre una banda lisa y pulida. Su diseño limpio y elegante lo hace ideal para un compromiso, una fecha especial o para llevar cada día.',
  img: 'assets/images/products/anillo-solitario-unica/portada.png',
  gallery: ['portada', 'angulo-1', 'modelo'].map(function (n) { return { src: 'assets/images/products/anillo-solitario-unica/' + n + '.png', alt: 'Anillo Alborada' }; }),
  specs: [['Material', 'Plata 925'], ['Piedra', 'Esmeralda, talla redonda'], ['Diseño', 'Anillo solitario de garras']]
});
tagProducts(['anillo-solitario-unica'], 'anillos-de-mujer', 'plata');
/* Topos y argollas en plata de la carpeta ARETES EN PLATA. Precios por confirmar. */
[
  ['topos-remolino-plata', 'Remolino', 'topos', ["portada", "angulo-1", "angulo-2", "angulo-3"], 'Plata 925 que gira sobre sí misma y abraza en el centro una esmeralda redonda. Un diseño con movimiento, elegante y fácil de llevar.', [["Material", "Plata 925"], ["Piedra", "Esmeralda, talla redonda"], ["Diseño", "Nudo"]]],
  ['topos-orquidea-plata', 'Orquídea', 'topos', ["portada", "angulo-1"], 'Una flor de líneas caladas en plata 925, con una esmeralda en el corazón y una hoja iluminada con piedras blancas. Delicados y femeninos.', [["Material", "Plata 925"], ["Piedra", "Esmeralda redonda y piedras blancas"], ["Diseño", "Flor calada con hoja"]]],
  ['topos-lucero-plata', 'Lucero', 'topos', ["portada", "angulo-1", "angulo-2"], 'Una estrella de ocho puntas en plata 925: piedras blancas que rodean una esmeralda redonda y la llenan de luz.', [["Material", "Plata 925"], ["Piedra", "Esmeralda redonda con halo de piedras blancas"], ["Diseño", "Estrella de ocho puntas"]]],
  ['topos-camelia-plata', 'Camelia', 'topos', ["portada", "angulo-1"], 'Una esmeralda ovalada florece entre pétalos de piedras blancas, montada en plata 925. Para ocasiones que piden brillo.', [["Material", "Plata 925"], ["Piedra", "Esmeralda ovalada con halo de piedras blancas"], ["Diseño", "Flor"]]],
  ['topos-estela-plata', 'Estela', 'topos', ["portada"], 'La forma alargada de la esmeralda talla marquesa, rodeada por una corona de piedras blancas en plata 925. Estilizan el rostro con distinción.', [["Material", "Plata 925"], ["Piedra", "Esmeralda talla marquesa con halo de piedras blancas"], ["Diseño", "Halo en punta"]]],
  ['topos-dueto-plata', 'Dueto', 'topos', ["portada", "angulo-1"], 'Dos piedras, dos tonos de verde: una pequeña e intensa sobre otra más clara y luminosa, montadas en plata 925.', [["Material", "Plata 925"], ["Piedras", "Dos piedras verdes en dos tonos"], ["Diseño", "Dos piedras en línea vertical"]]],
  ['topos-escarcha-plata', 'Escarcha', 'topos', ["portada"], 'Una esmeralda de talla rectangular enmarcada por pequeñas piedras blancas en plata 925. Geometría limpia con un brillo sutil.', [["Material", "Plata 925"], ["Piedra", "Esmeralda talla rectangular con piedras blancas"], ["Diseño", "Halo rectangular"]]],
  ['topos-pureza-plata', 'Pureza', 'topos', ["portada", "angulo-1", "angulo-2"], 'El solitario en su forma más limpia: una esmeralda redonda elevada por seis garras en plata 925, para que la luz entre por todos lados.', [["Material", "Plata 925"], ["Piedra", "Esmeralda, talla redonda"], ["Diseño", "Solitario de seis garras"]]],
  ['topos-primor-plata', 'Primor', 'topos', ["portada", "angulo-1"], 'Una flor de cinco pétalos en tono dorado, sobre plata 925, con una esmeralda al centro y un borde de piedras blancas.', [["Material", "Plata 925"], ["Acabado", "Dorado"], ["Piedra", "Esmeralda redonda con halo de piedras blancas"], ["Diseño", "Flor"]]],
  ['aretes-vaiven-plata', 'Vaivén', 'aretes-y-aros', ["portada", "angulo-1", "angulo-2"], 'Media argolla en plata 925 donde se alternan esmeraldas y piedras blancas. Un brillo continuo que acompaña cada movimiento.', [["Material", "Plata 925"], ["Piedras", "Esmeraldas y piedras blancas"], ["Diseño", "Media argolla"]]],
  ['aretes-abrazo-plata', 'Abrazo', 'aretes-y-aros', ["portada", "angulo-1"], 'Una argolla lisa en plata 925 que se ciñe al lóbulo, con una sola esmeralda como protagonista. Discreta y elegante para cada día.', [["Material", "Plata 925"], ["Piedra", "Esmeralda, talla redonda"], ["Diseño", "Argolla"]]],
  ['aretes-arcoiris-plata', 'Arcoíris', 'aretes-y-aros', ["portada"], 'Todos los colores en un solo gesto. Aretes huggie en plata 925 con doble hilera de piedras que recorren el verde, el amarillo, el blanco, el naranja, el fucsia, el violeta y el azul. Alegres, ceñidos al lóbulo y fáciles de combinar.', [["Material", "Plata 925"], ["Piedras", "Piedras multicolor en doble hilera"], ["Diseño", "Huggie"]]],
].forEach(function (d) {
  PRODUCTS.push({ id: d[0], name: d[1], category: 'Joyería en Plata', price: 'Consultar precio', desc: d[4],
    img: 'assets/images/products/' + d[0] + '/' + d[0] + '-portada.png',
    gallery: dijeGallery(d[0], d[1], d[3], d[2] === 'topos' ? 'Topos' : 'Aretes'), specs: d[5] });
  tagProducts([d[0]], d[2], 'plata');
});
/* Majestic: la portada es la vista de frente (app.js no se toca, la comparte index.html). */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'queen'; });
  var src = 'assets/images/products/majestic/majestic-portada.png';
  if (!p) return;
  p.img = src;
  p.cardImg = src;
  MAJESTIC_GALLERY[0].alt = 'Anillo Majestic, tercer ángulo';
  MAJESTIC_GALLERY.unshift({ src: src, alt: 'Anillo Majestic, vista frontal' });
})();
tagProducts(['elara-plata', 'dafne-plata', 'siena-plata', 'aurel-plata', 'fiorella-plata', 'nacar-plata', 'azahara-plata', 'liora-plata', 'calista-plata', 'serena-plata', 'nerea-plata', 'kiara-plata'], 'anillos-de-mujer', 'plata');
tagProducts(['victoria', 'magnifique', 'signature', 'queen'], 'anillos-de-mujer', 'oro');
tagProducts(['pulsera-halos-esmeraldas', 'pulsera-flor-esmeralda', 'pulsera-gota-esmeralda', 'pulsera-ovalo-halo-esmeralda', 'pulsera-estrella-esmeralda', 'pulsera-pera-halo-esmeralda', 'pulsera-flor-verde-esmeralda'], 'pulseras', 'plata');
tagProducts(['anillo-hombre-esmeralda-plata', 'anillo-hombre-zafiro-plata', 'anillo-hombre-rectangular-plata', 'anillo-hombre-ovalo-plata', 'anillo-hombre-baguette-plata', 'anillo-hombre-diamante-plata'], 'anillos-de-hombre', 'plata');
tagProducts(['anillo-oro-05', 'anillo-oro-07', 'anillo-oro-08', 'anillo-oro-09', 'anillo-oro-10', 'anillo-oro-11', 'anillo-oro-12', 'anillo-oro-13', 'anillo-oro-14', 'anillo-oro-15', 'anillo-oro-16', 'anillo-oro-18', 'anillo-oro-19'], 'anillos-de-mujer', 'oro');
tagProducts(['eternidad-plata'], 'argollas', ['oro', 'plata']);
tagProducts(['evora-dije'], 'dijes-y-cadenas', 'platino');
tagProducts(['latido-dije'], 'dijes-y-cadenas', 'oro');
tagProducts(['trebol-de-amor-dije'], 'dijes-y-cadenas', 'oro');  /* oro blanco 18k (antes estaba en Plata) */
tagProducts(['cruz-esmeraldas-dije-oro', 'cruz-lisa-dije-oro', 'estrella-david-dije-oro', 'amatista-ovalada-dije-oro', 'rubi-ovalado-dije-oro', 'amatista-lavanda-dije-oro', 'zafiro-azul-dije-oro', 'corazon-dije-oro', 'zafiro-ovalado-dije-oro'], 'dijes-y-cadenas', 'oro');
tagProducts(['infinito-dije', 'mariposa-encanto-dije', 'destello-de-amor-dije', 'arbol-de-la-vida-dije',
  'dije-esmeralda-rectangular', 'dije-filigrana', 'dije-geometrico', 'dije-cruz', 'dije-triangulo',
  'elegancia-dije', 'cruz-de-amor-dije', 'serena-dije',
  'tortuga-encanto-dije', 'destello-filigrana-dije', 'blue-amore-dije', 'princesa-dije', 'aurora-dije',
  'alegria-dije', 'redencion-dije', 'amor-azul-dije'], 'dijes-y-cadenas', 'plata');
tagProducts(['ilusion-aretes', 'dulce-encanto-aretes', 'luz-de-luna-aretes', 'eterna-belleza-aretes',
  'sofia-aretes', 'victoria-aretes',
  'primavera-aretes', 'glamour-aretes', 'angel-aretes', 'brisa-aretes', 'delicadeza-aretes', 'silver-glow-aretes',
  'perla-de-luz-aretes', 'lluvia-de-estrellas-aretes', 'encanto-imperial-aretes'], 'aretes-y-aros', 'plata');
tagProducts(['alma-aretes', 'huggies-pave-aretes', 'aros-esmeraldas-aretes', 'huggie-ancho-aretes'], 'aretes-y-aros', 'oro');
tagProducts(['topos-oro-01', 'topos-oro-02', 'topos-oro-03', 'topos-oro-04', 'topos-oro-06', 'topos-oro-07', 'topos-oro-08', 'topos-oro-09', 'topos-oro-10', 'topos-oro-12', 'topos-oro-13', 'topos-oro-14', 'topos-oro-15', 'topos-oro-16', 'topos-oro-17', 'topos-oro-18', 'topos-oro-19', 'topos-oro-20', 'topos-oro-21', 'topos-oro-22', 'topos-oro-23', 'topos-oro-24', 'topos-oro-25', 'topos-oro-26', 'topos-oro-27', 'topos-oro-28', 'topos-oro-30'], 'topos', 'oro');
tagProducts(['aros-esmeralda-central-aretes', 'aros-zafiros-corazon-aretes'], 'aretes-y-aros', 'plata');  /* antes en Oro Blanco (2026-12-16) */
tagProducts(['topos-lagrima-oro-blanco'], 'topos', 'plata');  /* antes en Oro Blanco (2026-12-16) */
tagProducts(['dije-halo-esmeralda-oro-blanco'], 'dijes-y-cadenas', 'oro');
tagProducts(['primavera-candongas', 'glamour-candongas', 'angel-candongas', 'brisa-candongas', 'delicadeza-candongas', 'brillo-eterno-candongas', 'estrella-polar-candongas', 'ilusion-candongas'], 'aretes-y-aros', 'oro');
tagProducts(['cadena-oro-rombos-borla', 'cadena-oro-flores'], 'dijes-y-cadenas', 'oro');
tagProducts(['cristal-aretes'], 'aretes-y-aros', 'oro');  /* oro blanco 18k (antes estaba en Plata) */
tagProducts(['primavera-topos', 'glamour-topos', 'corona-esmeralda-topos', 'oval-halo-topos', 'medallon-esmeralda-topos'], 'topos', 'plata');
/* Colecciones dentro de un material: se muestran como sección propia (con su banner) en la página de ese material. */
var COLLECTION_IDS = { 'oro-blanco': ['trebol-de-amor-dije', 'alma-aretes', 'huggies-pave-aretes', 'huggie-ancho-aretes', 'dije-halo-esmeralda-oro-blanco', 'cristal-aretes'], 'hombre': ['dije-cruz'] };

/* Material unificado: toda pieza de plata muestra "Plata 925". Lo que acompañaba al material
   (baño de rodio, acabado, técnica) pasa a su propia línea. Excepción: Amoria (plata-paladio). Eternidad no usa la línea "Material" (oro y plata). */
(function () {
  var SKIP = { 'amoria-plata': 1 };
  function cap(t) { t = t.trim(); return t.charAt(0).toUpperCase() + t.slice(1); }
  PRODUCTS.forEach(function (p) {
    var meta = CATALOG_META[p.id];
    if (!meta || meta.material !== 'plata' || SKIP[p.id] || !p.specs) return;
    var i = -1;
    p.specs.forEach(function (s, k) { if (s[0] === 'Material') i = k; });
    if (i < 0) return;
    var v = p.specs[i][1], extra = [];
    var has = function (key) { return p.specs.some(function (s) { return s[0] === key; }); };
    if (/ba[ñn]o de rodio/i.test(v) && !has('Baño')) extra.push(['Baño', 'Rodio (efecto oro blanco)']);
    var m = v.match(/acabado ([^,]+)/i) || v.match(/de (alto brillo)/i);
    if (m && !has('Acabado')) extra.push(['Acabado', cap(m[1])]);
    m = v.match(/técnica de ([^,]+)/i);
    if (m && !has('Técnica')) extra.push(['Técnica', cap(m[1])]);
    if (/elaboraci[óo]n artesanal|manos de expertos joyeros/i.test(v) && !has('Elaboración')) extra.push(['Elaboración', 'Artesanal, por expertos joyeros']);
    p.specs = p.specs.slice(0, i).concat([['Material', 'Plata 925']], extra, p.specs.slice(i + 1));
  });
})();
var COLLECTION_HERO = {
  'hombre': { material: 'plata', title: 'Colección Hombre' },
  'oro-blanco': {
    material: 'oro',
    banner: 'assets/images/home-propuesta/banner-oro-blanco.jpg',
    alt: 'Colección de Oro Blanco de 18k de Joyería Los Andes',
    title: 'Oro Blanco 18k',
    text: ''
  }
};
/* Esmeraldas Colombianas (EVA y Home): reúne todas las piezas del catálogo que llevan esmeralda.
   Una pieza cuenta si su nombre, descripción o ficha técnica menciona la esmeralda; las fichas provisionales
   aún sin texto se listan aquí según la foto (esmeralda visible). Al completar una ficha con "esmeralda" ya no hace falta listarla. */
var EMERALD_EXTRA_IDS = ['oval-halo-topos',
  'anillo-oro-05', 'anillo-oro-07', 'anillo-oro-08', 'anillo-oro-09', 'anillo-oro-10', 'anillo-oro-11',
  'anillo-oro-12', 'anillo-oro-13', 'anillo-oro-14', 'anillo-oro-15', 'anillo-oro-16', 'anillo-oro-18', 'anillo-oro-19',
  'topos-oro-10', 'topos-oro-12', 'topos-oro-13', 'topos-oro-16',
  'topos-oro-17', 'topos-oro-20', 'topos-oro-21', 'topos-oro-22', 'topos-oro-23'];
function hasEmerald(p) {
  if (EMERALD_EXTRA_IDS.indexOf(p.id) !== -1) return true;
  var text = [p.name, p.desc].concat((p.specs || []).map(function (s) { return s.join(' '); })).join(' ');
  return /esmeralda/i.test(text);
}
var EMERALD_HERO = {
  eyebrow: 'Colección', title: 'Esmeraldas Colombianas',
  alt: 'Esmeraldas Colombianas de Joyería Los Andes',
  text: 'La belleza incomparable de las esmeraldas colombianas convertidas en joyas únicas. Aquí reunimos todas las piezas de nuestras colecciones que llevan esmeralda natural.'
};

PRODUCTS.forEach(function (p) {
  var m = CATALOG_META[p.id];
  if (m) { p.tipo = m.tipo; p.material = m.material; }
  if (p.id === 'eternidad-plata') p.tambien = 'anillos-de-mujer';  /* argolla que el cliente también muestra en Anillos de mujer */
  Object.keys(COLLECTION_IDS).forEach(function (k) { if (COLLECTION_IDS[k].indexOf(p.id) > -1) p.coleccion = k; });
  if (m && m.tipo === 'dijes-y-cadenas') p.subtipo = 'dije'; /* subtipo: 'dije' o 'cadena' */
  if (p.id.indexOf('cadena-oro-') === 0) p.subtipo = 'cadena';
  /* Evora y Latido: fuera de las páginas de Plata y Oro por decisión del cliente (siguen en la vista de categoría). */
  if (p.id === 'evora-dije' || p.id === 'latido-dije') p.excludeFromMaterialPages = true;
  p.esmeralda = hasEmerald(p);
});

/* Fotos de VICTORIA (primer y segundo ángulo) actualizadas. Solo en la propuesta: index.html sigue usando los archivos
   viejos desde js/app.js, por eso las nuevas van en archivos aparte (-v2). */
(function () {
  /* La ficha de Victoria dibuja su galería desde VICTORIA_GALLERY (js/app.js); aquí, solo en esta página, se cambian las dos rutas. */
  if (typeof VICTORIA_GALLERY === 'undefined') return;
  VICTORIA_GALLERY.forEach(function (g) {
    g.src = g.src.replace(/victoria-(angulo-[12])\.png$/, 'victoria-$1-v2.png');
  });
})();

/* Foto de modelo de MAGNIFIQUE actualizada (la anterior mostraba otro anillo). Solo en la propuesta: el archivo viejo
   lo sigue usando index.html (js/app.js), por eso la foto nueva va en un archivo aparte (-v2). */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'magnifique'; });
  if (!p) return;
  /* Fotos nuevas, con el oro más intenso: portada, primer y segundo ángulo y modelo (archivos -v2). */
  var fix = function (s) { return s.replace(/magnifique-(portada|angulo-1|angulo-2)\.png$/, 'magnifique-$1-v2.png').replace(/magnifique-modelo\.png$/, 'magnifique-modelo-v2.png'); };
  if (p.gallery) p.gallery = p.gallery.map(function (g) { return { src: fix(g.src), alt: g.alt }; });
  p.img = fix(p.img);
  /* Portada nueva (anillo de pie). La vista frontal pasa a segunda y se retira el ángulo que el cliente quitó de la carpeta. */
  var dir = 'assets/images/products/magnifique/magnifique-';
  p.img = dir + 'portada-v3.png';
  if (p.gallery) p.gallery = [
    { src: p.img, alt: 'Anillo MAGNIFIQUE, portada' },
    { src: dir + 'portada-v2.png', alt: 'Anillo MAGNIFIQUE, vista frontal' },
    { src: dir + 'angulo-2-v2.png', alt: 'Anillo MAGNIFIQUE, vista lateral' },
    { src: dir + 'modelo-v2.png', alt: 'Anillo MAGNIFIQUE en la mano de una modelo' }
  ];
})();

/* Descripción y datos de VICTORIA actualizados con el texto del cliente. Solo en la propuesta (js/app.js no se toca). */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'victoria'; });
  if (!p) return;
  p.desc = [
    'Anillo Esmeralda Colombiana 5 × 5 mm en Oro Amarillo 18K',
    'Una joya que celebra la belleza y el carácter incomparable de la esmeralda colombiana. Su piedra central natural, de talla cuadrada de 5 × 5 mm, destaca por su excelente brillo y tonalidad verde, convirtiéndose en el centro de todas las miradas.',
    'Su diseño se complementa con diamantes naturales de talla baguette, dispuestos lateralmente en elegante degradé, creando una composición armoniosa que realza la luminosidad de la esmeralda.',
    'Elaborado en oro amarillo de 18 quilates, este anillo combina sofisticación, distinción y una estética atemporal. Una pieza especial para quienes aprecian la autenticidad de las piedras preciosas y la excelencia en la joyería fina.'
  ].join('\n\n');
  p.availability = 'Disponible en inventario';
  p.specs = [
    ['Material', 'Oro amarillo de 18 quilates (18K)'],
    ['Piedra central', 'Esmeralda natural colombiana'],
    ['Forma', 'Cuadrada'],
    ['Dimensiones de la esmeralda', '5 × 5 mm'],
    ['Piedras laterales', 'Diamantes naturales talla baguette'],
    ['Engaste', 'Diseño con composición lateral en degradé'],
    ['Garantía', 'Garantía de la joya']
  ];
})();

/* Descripción y datos de MAGNIFIQUE actualizados con el texto del cliente. Solo en la propuesta. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'magnifique'; });
  if (!p) return;
  p.desc = [
    'Anillo Solitario Esmeralda Colombiana en Oro Amarillo 18K',
    'Una joya que simboliza el amor, el compromiso y las promesas para toda la vida.',
    'Este elegante anillo tipo solitario luce una hermosa esmeralda natural colombiana de forma redonda, con un tamaño de 5,5 mm, reconocida por su excelente brillo y su profundo e intenso tono verde. Su diseño permite que la piedra central sea la protagonista, resaltando su belleza natural y su luminosidad.',
    'Elaborado en oro amarillo de 18 quilates, presenta una montura especial de estilo solitario, ideal para quienes buscan una pieza sofisticada, delicada y llena de significado.',
    'Una elección especial para una pedida de mano, compromiso o aniversario, donde cada detalle representa un sentimiento que perdura en el tiempo.',
    'Los Andes Joyería | El comienzo de una historia merece una joya extraordinaria.'
  ].join('\n\n');
  p.availability = 'Pieza disponible en inventario';
  p.specs = [
    ['Tipo', 'Anillo solitario'],
    ['Material', 'Oro amarillo de 18 quilates (18K)'],
    ['Piedra central', 'Esmeralda natural colombiana'],
    ['Forma', 'Redonda'],
    ['Dimensiones de la piedra', '5,5 mm'],
    ['Tonalidad', 'Verde profundo'],
    ['Brillo', 'Excelente brillo y luminosidad'],
    ['Garantía', 'Garantía de la joya'],
    ['Especial para', 'Pedida de mano, compromiso o aniversario']
  ];
})();

/* Descripción y datos de SIGNATURE actualizados con el texto del cliente. Solo en la propuesta. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'signature'; });
  if (!p) return;
  p.desc = [
    'Anillo Halo de Esmeralda Colombiana y Diamantes en Oro Amarillo 18K',
    'Una joya donde el brillo y la elegancia se encuentran en perfecta armonía.',
    'Este sofisticado anillo luce una hermosa esmeralda natural colombiana de forma cuadrada, de 5,5 mm, seleccionada por la excelente calidad de su brillo y su cautivadora tonalidad verde. La piedra central está rodeada por un delicado halo de diamantes de adorno, que realzan su luminosidad y aportan un resplandor adicional al diseño.',
    'Su montura en oro amarillo de 18 quilates, con superficie lisa, pulida y de acabado brillante, refleja la elegancia de la joyería fina.',
    'Cada detalle de esta pieza evidencia la destreza y maestría de nuestros expertos joyeros, quienes combinan precisión, dedicación y tradición artesanal para crear una joya de distinción.',
    'Una pieza especial para quienes aprecian la belleza auténtica de las piedras preciosas y el arte de la alta joyería.',
    'LOS ANDES JOYERÍA | El arte de crear joyas extraordinarias.'
  ].join('\n\n');
  p.availability = 'Pieza disponible en inventario';
  p.specs = [
    ['Tipo', 'Anillo con halo de diamantes'],
    ['Material', 'Oro amarillo de 18 quilates (18K)'],
    ['Piedra central', 'Esmeralda natural colombiana'],
    ['Forma', 'Cuadrada'],
    ['Dimensiones de la piedra central', '5,5 mm'],
    ['Halo', 'Diamantes de adorno'],
    ['Acabado', 'Superficie lisa, pulida y brillante'],
    ['Garantía', 'Garantía de la joya']
  ];
})();

/* Descripción, datos y precio de PARÍS DORADO (anillo-oro-18) con el texto del cliente. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'anillo-oro-18'; });
  if (!p) return;
  p.price = '$5.800.000';
  p.desc = [
    'Anillo Esmeralda Colombiana con Diamantes Laterales en Oro Amarillo 18K',
    'La belleza de una esmeralda excepcional, protagonista de un diseño elegante y armonioso.',
    'Este refinado anillo luce una esmeralda natural colombiana de forma rectangular, de 5 × 6 mm, que destaca por su presencia y belleza en el centro de la composición. A cada lado, dos diamantes naturales de 5 puntos cada uno aportan destellos de luz y sofisticación, complementando delicadamente la piedra central sin restarle protagonismo.',
    'Su montura en oro amarillo de 18 quilates presenta líneas limpias y equilibradas, logradas mediante un proceso de diseño 3D que permitió desarrollar una estructura precisa, sencilla y armónica.',
    'Una pieza que combina tecnología, creatividad y maestría joyera, demostrando que la verdadera elegancia está en la belleza de los detalles.',
    'LOS ANDES JOYERÍA | La belleza de lo excepcional, creada con maestría.'
  ].join('\n\n');
  p.availability = 'Pieza disponible en inventario';
  p.specs = [
    ['Tipo', 'Anillo con esmeralda y diamantes laterales'],
    ['Material', 'Oro amarillo de 18 quilates (18K)'],
    ['Piedra central', 'Esmeralda natural colombiana'],
    ['Forma', 'Rectangular'],
    ['Dimensiones de la esmeralda', '5 × 6 mm'],
    ['Piedras laterales', 'Diamantes naturales'],
    ['Peso de los diamantes', '5 puntos cada uno'],
    ['Diseño', 'Desarrollo mediante tecnología 3D'],
    ['Estilo', 'Elegante, minimalista y armónico']
  ];
})();

/* Descripción de MAJESTIC (id 'queen') con el texto del cliente. Solo en la propuesta. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'queen'; });
  if (!p) return;
  p.category = 'Joyería en Oro';
  p.desc = [
    'Anillo Churumbela de Diamantes en Oro Blanco 18K',
    'La elegancia de la sencillez hecha joya.',
    'Este delicado anillo tipo churumbela destaca por su diseño minimalista y atemporal, compuesto por una hilera continua de 16 diamantes naturales, cuidadosamente dispuestos para aportar destellos de luz y brillo en perfecta armonía.',
    'Elaborado en oro blanco de 18 quilates, su diseño de líneas limpias realza la luminosidad de cada diamante y ofrece una estética refinada, ideal para quienes prefieren la belleza discreta y la sofisticación sin excesos.',
    'Una joya versátil y llena de significado, perfecta para celebrar un compromiso, acompañar una alianza de matrimonio o conmemorar un aniversario especial.',
    'LOS ANDES JOYERÍA | La belleza de los detalles que acompañan toda una vida.'
  ].join('\n\n');
  p.specs = [
    ['Tipo', 'Anillo churumbela'],
    ['Material', 'Oro blanco de 18 quilates (18K)'],
    ['Piedras', '16 diamantes naturales'],
    ['Tamaño de cada diamante', '1,43 mm'],
    ['Diseño', 'Hilera de diamantes de estilo minimalista'],
    ['Acabado', 'Elegante y refinado'],
    ['Ideal para', 'Compromiso, boda o aniversario']
  ];
})();

/* Descripción y datos de MONACO (anillo-oro-05) con el texto del cliente. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'anillo-oro-05'; });
  if (!p) return;
  p.price = '$2.500.000';
  p.desc = [
    'Anillo Esmeralda Colombiana en Oro Amarillo 18K – Diseño de Pipos',
    'La elegancia de la sencillez se convierte en una joya de sofisticación y distinción.',
    'Este delicado anillo está elaborado en oro amarillo de 18 quilates y luce una hermosa esmeralda natural colombiana de forma redonda, protagonista de un diseño de pipos que aporta carácter, delicadeza y personalidad a la pieza.',
    'Su estética limpia y equilibrada resalta la belleza natural de la esmeralda y la calidez del oro amarillo, creando una combinación atemporal para quienes aprecian la joyería fina y los diseños sutiles, sin excesos.',
    'Una joya que demuestra que la verdadera sofisticación está en la sencillez de cada detalle.',
    'LOS ANDES JOYERÍA | Elegancia auténtica en cada detalle.'
  ].join('\n\n');
  p.specs = [
    ['Tipo', 'Anillo de esmeralda'],
    ['Material', 'Oro amarillo de 18 quilates (18K)'],
    ['Piedra central', 'Esmeralda natural colombiana'],
    ['Forma', 'Redonda'],
    ['Diseño', 'Montura tipo pipos'],
    ['Estilo', 'Minimalista, elegante y sofisticado']
  ];
})();

/* Descripción, datos y precio de GABRIELLE (anillo-oro-07). El cliente confirmó: un diamante baguette a cada lado. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'anillo-oro-07'; });
  if (!p) return;
  p.price = '$10.500.000';
  p.desc = [
    'Anillo Esmeralda Colombiana con Diamantes Baguette en Oro Amarillo 18K',
    'El encanto del verde colombiano convertido en una joya de distinción.',
    'Este elegante anillo luce una hermosa esmeralda natural colombiana de 5,5 × 5,5 mm, cuyo profundo tono verde evoca la riqueza y exuberancia de la naturaleza colombiana. Su belleza y presencia hacen de esta piedra el centro absoluto de atención.',
    'A cada lado de la esmeralda se dispone un diamante natural talla baguette, que aporta destellos de luz y sofisticación, creando un equilibrio perfecto entre las piedras preciosas.',
    'Su montura en oro amarillo de 18 quilates, elaborada por expertos joyeros, refleja la destreza artesanal y la precisión necesarias para lograr un diseño armonioso que realza la belleza de su piedra central.',
    'Una pieza de joyería fina donde la elegancia, la tradición y la belleza natural se unen en perfecta armonía.',
    'Este anillo está disponible para fabricación por encargo y podemos fabricarlo en la tonalidad que prefieras: oro rosado, amarillo o blanco.',
    'LOS ANDES JOYERÍA | La esencia de Colombia, plasmada en joyas extraordinarias.'
  ].join('\n\n');
  p.specs = [
    ['Tipo', 'Anillo con esmeralda y diamantes laterales'],
    ['Material', 'Oro amarillo de 18 quilates (18K)'],
    ['Piedra central', 'Esmeralda natural colombiana'],
    ['Dimensiones', '5,5 × 5,5 mm'],
    ['Tonalidad', 'Verde profundo'],
    ['Piedras laterales', 'Dos diamantes naturales talla baguette (uno a cada lado)'],
    ['Diseño', 'Montura de elaboración artesanal por expertos joyeros']
  ];
})();

/* Descripción, datos y precio de TOSCANA ELITE (anillo-oro-08), en oro blanco, con el texto del cliente. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'anillo-oro-08'; });
  if (!p) return;
  p.price = '$4.200.000';
  p.desc = [
    'Anillo Solitario con Esmeralda Colombiana en Oro Blanco 18K',
    'La belleza de lo esencial, expresada en una joya de elegancia atemporal.',
    'Este delicado anillo tipo solitario luce una esmeralda natural colombiana de 5 mm, seleccionada por su hermoso color verde y su atractivo brillo natural. La piedra central se convierte en la protagonista absoluta de la pieza, destacando sobre la pureza y luminosidad del oro blanco.',
    'Elaborado en oro blanco de 18 quilates, su diseño se distingue por la sencillez de sus líneas y la sobriedad de su montura. El tono frío y refinado del metal crea un contraste armonioso que permite apreciar aún más la intensidad del verde de la esmeralda.',
    'Una joya de estilo minimalista y sofisticado, ideal para quienes encuentran en la elegancia discreta la máxima expresión del buen gusto.',
    'LOS ANDES JOYERÍA | La belleza de una esmeralda, la elegancia de lo esencial.'
  ].join('\n\n');
  p.specs = [
    ['Tipo', 'Anillo solitario'],
    ['Material', 'Oro blanco de 18 quilates (18K)'],
    ['Piedra central', 'Esmeralda natural colombiana'],
    ['Dimensiones', '5 mm'],
    ['Color', 'Verde natural'],
    ['Estilo', 'Minimalista, sobrio y atemporal'],
    ['Especial para', 'Pedida de mano, boda o aniversario']
  ];
})();

/* Descripción y datos de EMPERATRIZ (anillo-oro-09) con el texto del cliente. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'anillo-oro-09'; });
  if (!p) return;
  p.price = '$4.780.000';
  p.desc = [
    'Anillo Solitario con Diamantes Laterales en Oro Amarillo 18K',
    'La elegancia de la sencillez y el encanto de las piedras preciosas se unen en esta distinguida pieza de joyería fina.',
    'Este anillo tipo solitario destaca por su diseño sobrio y armonioso, protagonizado por una hermosa esmeralda natural colombiana, cuyo intenso color verde y atractivo brillo capturan todas las miradas.',
    'A ambos lados de la piedra central, una delicada hilera de diamantes naturales aporta destellos de luz y sofisticación, realzando la belleza de la esmeralda sin restarle protagonismo.',
    'Su montura en oro amarillo de 18 quilates aporta calidez y luminosidad al conjunto, creando un contraste elegante con el verde de la piedra central y el brillo de los diamantes.',
    'Una joya de diseño atemporal, ideal para quienes aprecian la sofisticación discreta y la belleza de los detalles.',
    'LOS ANDES JOYERÍA | El arte de convertir la belleza natural en joyas extraordinarias.'
  ].join('\n\n');
  p.specs = [
    ['Tipo', 'Anillo solitario con diamantes laterales'],
    ['Material', 'Oro amarillo de 18 quilates (18K)'],
    ['Piedra central', 'Esmeralda natural colombiana'],
    ['Piedras complementarias', 'Diamantes naturales laterales'],
    ['Estilo', 'Elegante, sobrio y atemporal']
  ];
})();

/* Descripción, datos y precio de CLEOPATRA (anillo-oro-10). El cliente corrigió: las piedras del halo son circonitas. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'anillo-oro-10'; });
  if (!p) return;
  p.price = '$4.500.000';
  p.desc = [
    'Anillo de Oro con Esmeralda Colombiana y Halo de Circonitas en Oro Amarillo 18K',
    'Una joya que combina la intensidad del verde colombiano con el brillo y la sofisticación de las circonitas.',
    'Este elegante anillo luce una hermosa esmeralda natural colombiana de forma rectangular, protagonista de una montura diseñada para destacar su color, luminosidad y belleza natural.',
    'Alrededor de la piedra central, un delicado halo de circonitas enmarca la esmeralda, creando un contraste luminoso que realza su presencia y aporta un brillo extraordinario al conjunto.',
    'Su montura en oro amarillo de 18 quilates complementa la intensidad del verde, aportando calidez y distinción. Cada detalle de su diseño busca una composición equilibrada, donde la piedra central y el resplandor de las circonitas se integran en perfecta armonía.',
    'Una pieza de joyería fina para quienes aprecian la elegancia clásica, la belleza de las gemas naturales y los diseños que trascienden las tendencias.',
    'LOS ANDES JOYERÍA | El esplendor de las piedras preciosas, convertido en arte.'
  ].join('\n\n');
  p.specs = [
    ['Tipo', 'Anillo con halo de circonitas'],
    ['Material', 'Oro amarillo de 18 quilates (18K)'],
    ['Piedra central', 'Esmeralda natural colombiana'],
    ['Forma', 'Rectangular'],
    ['Piedras complementarias', 'Circonitas'],
    ['Diseño', 'Halo de circonitas alrededor de la esmeralda'],
    ['Estilo', 'Clásico, elegante y sofisticado']
  ];
})();

/* Descripción y datos de ARABELLA (anillo-oro-11) con el texto del cliente. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'anillo-oro-11'; });
  if (!p) return;
  p.price = '$3.400.000';
  p.desc = [
    'Anillo Tricolor con Esmeralda Colombiana en Oro Amarillo, Blanco y Rosado 18K',
    'La elegancia del diseño contemporáneo se encuentra con la belleza natural de la esmeralda colombiana.',
    'Este exclusivo anillo destaca por su hermosa esmeralda natural colombiana, protagonista de una montura que combina armoniosamente oro amarillo, oro blanco y oro rosado de 18 quilates.',
    'Su diseño se distingue por el entrecruzamiento de sus bandas, que generan un atractivo juego de líneas y volúmenes. La combinación de los tres tonos de oro aporta contraste, dinamismo y sofisticación, mientras que la esmeralda central añade un intenso acento de color y luminosidad.',
    'Una pieza de diseño distintivo, elaborada para quienes aprecian la creatividad en la joyería fina y buscan una joya diferente, elegante y con personalidad.',
    'LOS ANDES JOYERÍA | Tres tonalidades de oro, una sola expresión de elegancia.'
  ].join('\n\n');
  p.specs = [
    ['Tipo', 'Anillo tricolor con esmeralda'],
    ['Material', 'Oro amarillo, blanco y rosado de 18 quilates (18K)'],
    ['Piedra central', 'Esmeralda natural colombiana'],
    ['Engaste', 'Montura de uñas'],
    ['Diseño', 'Bandas entrecruzadas en tres tonos de oro'],
    ['Estilo', 'Contemporáneo, elegante y sofisticado']
  ];
})();

/* Descripción y datos de CATALINA (anillo-oro-12) con el texto del cliente. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'anillo-oro-12'; });
  if (!p) return;
  p.price = '$3.360.000';
  p.desc = [
    'Anillo Esmeralda Colombiana con Diseño Entrelazado en Oro Amarillo 18K',
    'Una expresión de elegancia y carácter, donde la belleza natural de la esmeralda se une a un diseño de inspiración artesanal.',
    'Este distinguido anillo luce una esmeralda natural colombiana de forma ovalada, cuya tonalidad verde aporta profundidad, luminosidad y un atractivo especial a la pieza.',
    'Su montura en oro amarillo de 18 quilates presenta un diseño de hombros entrelazados, con volúmenes suaves y formas orgánicas que enmarcan delicadamente la piedra central. Los detalles de su estructura aportan movimiento y personalidad, creando una composición equilibrada y sofisticada.',
    'Una joya que combina la riqueza de las piedras preciosas con la calidez del oro y la creatividad de la alta joyería. Ideal para quienes buscan un diseño diferente, elegante y con identidad propia.',
    'LOS ANDES JOYERÍA | La belleza natural de las gemas, convertida en arte.'
  ].join('\n\n');
  p.specs = [
    ['Tipo', 'Anillo con esmeralda'],
    ['Material', 'Oro amarillo de 18 quilates (18K)'],
    ['Piedra central', 'Esmeralda natural colombiana'],
    ['Forma de la piedra', 'Ovalada'],
    ['Diseño de montura', 'Hombros entrelazados con volúmenes orgánicos'],
    ['Estilo', 'Contemporáneo, ornamental y sofisticado']
  ];
})();

/* Descripción y datos de BRILLO IMPERIAL (anillo-oro-13) con el texto del cliente. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'anillo-oro-13'; });
  if (!p) return;
  p.price = '$5.280.000';
  p.desc = [
    'Anillo Esmeralda y Diamante – Diseño Geométrico en Oro Amarillo 18K',
    'Una joya de diseño contemporáneo que rompe con las formas tradicionales y convierte la elegancia en una expresión de originalidad.',
    'Este exclusivo anillo presenta una esmeralda central de forma cuadrada, cuidadosamente enmarcada en una montura de oro amarillo que realza su intenso color verde y su belleza natural. Como detalle complementario, incorpora un diamante natural en uno de sus extremos, aportando un delicado punto de luz y sofisticación.',
    'Su diseño se distingue por una estructura geométrica asimétrica, con líneas angulares y espacios abiertos que generan un interesante juego visual de formas y volúmenes.',
    'Elaborado en oro amarillo de 18 quilates, es una pieza que refleja creatividad, precisión y maestría joyera. Una propuesta diferente para quienes aprecian la joyería contemporánea y buscan diseños con personalidad propia.',
    'LOS ANDES JOYERÍA | Diseños extraordinarios para personalidades únicas.'
  ].join('\n\n');
  p.specs = [
    ['Tipo', 'Anillo de diseño geométrico'],
    ['Material', 'Oro amarillo de 18 quilates (18K)'],
    ['Piedra central', 'Esmeralda'],
    ['Forma', 'Cuadrada'],
    ['Piedra complementaria', 'Diamante'],
    ['Diseño', 'Montura geométrica asimétrica con espacios abiertos'],
    ['Estilo', 'Contemporáneo, arquitectónico y sofisticado']
  ];
})();

/* Descripción y datos de FIRENZE ROYAL (anillo-oro-14) con el texto del cliente. "Estilo" llegó cortado. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'anillo-oro-14'; });
  if (!p) return;
  p.price = '$6.000.000';
  p.desc = [
    'Anillo Esmeralda con Doble Hilera de Diamantes en Oro Amarillo 18K',
    'Una joya de extraordinaria elegancia, donde el intenso verde de la esmeralda se encuentra con el brillo luminoso de los diamantes.',
    'Este sofisticado anillo tiene como protagonista una hermosa esmeralda central de forma redonda, sostenida por una delicada montura de cuatro uñas que permite apreciar su color y luminosidad.',
    'A ambos lados de la piedra central, dos hileras paralelas de diamantes naturales recorren los hombros del anillo, creando un efecto de brillo continuo que realza la presencia de la esmeralda y aporta una exquisita riqueza visual al diseño.',
    'Su montura en oro amarillo de 18 quilates aporta calidez y distinción, logrando una combinación armoniosa entre el verde de la piedra preciosa y el resplandor de los diamantes.',
    'Una pieza de joyería fina que representa sofisticación, delicadeza y elegancia atemporal, ideal para celebrar momentos especiales o convertirse en una joya protagonista de cualquier colección.'
  ].join('\n\n');
  p.specs = [
    ['Tipo', 'Anillo solitario con diamantes laterales'],
    ['Material', 'Oro amarillo de 18 quilates (18K)'],
    ['Piedra central', 'Esmeralda'],
    ['Forma', 'Redonda'],
    ['Piedras complementarias', 'Diamantes naturales'],
    ['Diseño', 'Doble hilera de diamantes en ambos hombros'],
    ['Engaste central', 'Cuatro uñas']
  ];
})();

/* Descripción y datos de AMALIA (anillo-oro-15) con el texto del cliente. La frase de cierre llegó cortada. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'anillo-oro-15'; });
  if (!p) return;
  p.price = '$2.600.000';
  p.desc = [
    'Anillo Esmeralda con Halo de Diamantes en Oro Amarillo 18K',
    'La elegancia clásica y el encanto de las piedras preciosas se encuentran en esta delicada creación de joyería fina.',
    'Este hermoso anillo tiene como protagonista una esmeralda central de forma redonda, cuyo intenso tono verde aporta profundidad, color y personalidad a la pieza.',
    'Alrededor de la piedra central, un delicado halo de diamantes naturales crea un marco luminoso que realza la belleza de la esmeralda y multiplica sus destellos. La disposición circular de los diamantes aporta equilibrio, delicadeza y una apariencia refinada.',
    'Su montura en oro amarillo de 18 quilates complementa armoniosamente el verde de la piedra central y el brillo de los diamantes, dando como resultado una joya de estética femenina, sofisticada y atemporal.',
    'Una pieza ideal para quienes aprecian los diseños clásicos de alta joyería y buscan una joya especial para celebrar momentos inolvidables.'
  ].join('\n\n');
  p.specs = [
    ['Tipo', 'Anillo con halo de diamantes'],
    ['Material', 'Oro amarillo de 18 quilates (18K)'],
    ['Piedra central', 'Esmeralda'],
    ['Forma', 'Redonda'],
    ['Piedras complementarias', 'Diamantes naturales'],
    ['Diseño', 'Halo circular de diamantes alrededor de la esmeralda'],
    ['Estilo', 'Clásico, delicado y sofisticado']
  ];
})();

/* Descripción y datos de CAPRI (anillo-oro-16) con el texto del cliente. "Acabado" llegó cortado. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'anillo-oro-16'; });
  if (!p) return;
  p.price = '$3.390.000';
  p.desc = [
    'Anillo Entrelazado con Esmeraldas en Oro Amarillo 18K',
    'Una joya de diseño contemporáneo donde las formas orgánicas del oro abrazan la belleza natural de las esmeraldas.',
    'Este elegante anillo destaca por su composición de esmeraldas naturales de tonalidad verde, dispuestas en el centro de la pieza y enmarcadas por una montura de líneas envolventes que generan un atractivo juego de volúmenes y movimiento.',
    'Elaborado en oro amarillo de 18 quilates, su diseño presenta bandas curvas que se entrelazan delicadamente alrededor de las piedras, creando una estructura fluida y armoniosa. El acabado pulido y brillante del oro aporta luminosidad y resalta el contraste con el intenso verde de las esmeraldas.',
    'Una pieza de personalidad propia, que combina creatividad, elegancia y sofisticación, ideal para quienes buscan una joya diferente, con un diseño que se aleja de las formas tradicionales.'
  ].join('\n\n');
  p.specs = [
    ['Tipo', 'Anillo de diseño entrelazado'],
    ['Material', 'Oro amarillo de 18 quilates (18K)'],
    ['Piedras', 'Esmeraldas'],
    ['Color', 'Verde'],
    ['Diseño', 'Bandas envolventes y líneas orgánicas'],
    ['Acabado', 'Oro pulido']
  ];
})();

/* Descripción, datos y precio del anillo de la COLECCIÓN 19 (anillo-oro-19), con el texto del cliente. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'anillo-oro-19'; });
  if (!p) return;
  p.price = '$4.990.000';
  p.desc = [
    'Anillo Esmeralda y Diamante – Diseño de Líneas Curvas en Oro Amarillo 18K',
    'Una joya de diseño contemporáneo que rompe con las formas tradicionales y convierte la elegancia en una expresión de originalidad.',
    'Este exclusivo anillo presenta una esmeralda central de forma octogonal, cuidadosamente enmarcada en una montura de oro amarillo que realza su intenso color verde y su belleza natural. Como detalle complementario, incorpora un diamante natural en uno de sus extremos, aportando un delicado punto de luz y sofisticación.',
    'Su diseño se distingue por una estructura asimétrica, con líneas curvas y espacios abiertos que generan un interesante juego visual de formas y volúmenes.',
    'Elaborado en oro amarillo de 18 quilates, es una pieza que refleja creatividad, precisión y maestría joyera. Una propuesta diferente para quienes aprecian la joyería contemporánea y buscan diseños con personalidad propia.',
    'LOS ANDES JOYERÍA | Diseños extraordinarios para personalidades únicas.'
  ].join('\n\n');
  p.specs = [
    ['Tipo', 'Anillo de diseño de líneas curvas'],
    ['Material', 'Oro amarillo de 18 quilates (18K)'],
    ['Piedra central', 'Esmeralda'],
    ['Forma', 'Octogonal'],
    ['Piedra complementaria', 'Diamante'],
    ['Diseño', 'Montura asimétrica de líneas curvas con espacios abiertos'],
    ['Estilo', 'Contemporáneo, arquitectónico y sofisticado']
  ];
})();

/* PROMESA: nueva toma frontal del cliente para la portada (archivo nuevo; index conserva la suya). */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'promesa-plata'; });
  if (!p || !p.gallery) return;
  var base = 'assets/images/products/promesa/';
  p.gallery = p.gallery.map(function (g) {
    return g.src === base + 'promesa-angulo-1.png' ? Object.assign({}, g, { src: base + 'promesa-frontal.png' }) : g;
  });
})();

/* Portada de frente. Estas piezas también aparecen en index.html (con las mismas fotos), así que sus archivos
   no se tocan: aquí, solo en la propuesta, la tarjeta y la primera foto de la ficha pasan a la toma frontal. */
[['victoria', 'victoria-gallery/victoria-principal.png'],
 ['destello-plata', 'destello/destello-angulo-1.png'],
 ['eternidad-plata', 'eternidad/eternidad-angulo-2.png'],
 ['promesa-plata', 'promesa/promesa-frontal.png'],
 ['silueta-plata', 'silueta/silueta-angulo-1.png']
].forEach(function (f) {
  var p = PRODUCTS.find(function (x) { return x.id === f[0]; });
  if (!p) return;
  var src = 'assets/images/products/' + f[1];
  var g = p.gallery;
  if (g && g.length) {
    var k = g.findIndex(function (x) { return x.src === src; });
    if (k > 0) {
      /* se intercambian solo las fotos (no los textos), para que la primera siga diciendo "vista frontal" */
      p.gallery = g.map(function (x) { return { src: x.src, alt: x.alt }; });
      var first = p.gallery[0].src;
      p.gallery[0].src = src;
      p.gallery[k].src = first;
    }
  }
  p.img = src;
});

/* MAJESTIC: primera foto = majestic-1 con 18K grabado por dentro (pedido del cliente); las demás le siguen.
   La ficha usa MAJESTIC_GALLERY (app.js), así que se reordena esa lista, solo en la propuesta. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'queen'; });
  var base = 'assets/images/products/majestic/';
  var i = MAJESTIC_GALLERY.findIndex(function (x) { return x.src === base + 'majestic-1.png'; });
  if (!p || i < 0) return;
  MAJESTIC_GALLERY.splice(i, 1);
  MAJESTIC_GALLERY.unshift({ src: base + 'majestic-1-marca.png', alt: 'Anillo Majestic, vista lateral con marca 18K' });
  p.img = base + 'majestic-1-marca.png';
})();

/* ARMONÍA: toma frontal nueva del cliente como primera foto (archivo nuevo; index conserva la suya). */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'armonia-plata'; });
  if (!p || !p.gallery) return;
  var src = 'assets/images/products/armonia/armonia-frontal.png';
  p.gallery = [{ src: src, alt: 'Anillo ARMONÍA, vista frontal' }].concat(p.gallery.map(function (g, i) {
    return i ? g : { src: g.src, alt: 'Anillo ARMONÍA, vista en ángulo' };
  }));
  p.img = src;
})();

/* Descripciones por pieza (2026-12-20): texto propio de cada joya, tono distinto por colección. Sin precio ni medidas (por confirmar con el cliente).
   Solo se aplican a piezas que aún decían "Ficha en preparación"; conservan el Material que ya tenían. La firma se agrega abajo. */
(function () {
  var FICHAS = {
  "corona-esmeralda-topos": { desc: "Cuando la elegancia pide un poco más de brillo. Una esmeralda de talle redondo se alza en el centro de un halo de circonitas que se abre como una pequeña corona de flores, y el conjunto parece sostener la luz entre sus pétalos. Son topos para el día en que quieres que tu mirada se vea más viva, con un diseño clásico y femenino que no necesita nada más para destacar.", specs: [["Estilo", "Clásico y romántico"], ["Diseño", "Esmeralda central con halo floral de circonitas"]] },
  "oval-halo-topos": { desc: "Un gesto de realeza para las noches que importan. La esmeralda ovalada, intensa y profunda, está rodeada por un halo de circonitas y flanqueada por dos baguettes que enmarcan su color como un joyero de otra época. Son topos de presencia, pensados para brindis, ceremonias y celebraciones en las que cada detalle cuenta.", specs: [["Estilo", "Gala y ceremonia"], ["Diseño", "Esmeralda ovalada con halo y baguettes laterales"]] },
  "medallon-esmeralda-topos": { desc: "Un aire de otra época, en una forma que sorprende. Su calado geométrico, de inspiración art déco, enmarca una pequeña esmeralda central entre destellos de circonitas, como un medallón en miniatura. Para quienes aman los detalles trabajados y las piezas con carácter, que se notan sin necesidad de ser grandes.", specs: [["Estilo", "Art déco, de filigrana"], ["Diseño", "Medallón calado con esmeralda central y circonitas"]] },
  "amatista-lavanda-dije-oro": { desc: "Un instante de lavanda, enmarcado en oro. La piedra ovalada de color amatista, de tono suave y translúcido, se sostiene con garras finas que dejan pasar la luz a su alrededor. Un dije sencillo y lleno de color, que acompaña con delicadeza y transmite calma.", specs: [["Estilo", "Suave y sereno"], ["Diseño", "Piedra ovalada lavanda en engaste de garras"]] },
  "huggies-pave-aretes": { desc: "El básico que se convierte en joya. Su aro compacto, cubierto de pequeñas piedras brillantes en línea, se ajusta cómodamente a la oreja y atrapa la luz desde cualquier ángulo. Se pueden llevar de día con un look sencillo y de noche con algo especial.", specs: [["Estilo", "Esencial y brillante"], ["Diseño", "Aro tipo huggie con pavé de piedras"]] },
  "aros-esmeraldas-aretes": { desc: "Una línea de color que enmarca tu rostro. Estos aros abiertos alternan pequeñas esmeraldas y piedras claras a lo largo de su recorrido, como una guirnalda de luz y bosque. Ligeros, modernos y con mucha personalidad, son perfectos para quienes quieren un detalle verde que no pase desapercibido.", specs: [["Estilo", "Moderno y colorido"], ["Diseño", "Aros abiertos con esmeraldas y piedras claras"]] },
  "huggie-ancho-aretes": { desc: "Una pieza con presencia, pensada para las noches. Su cuerpo ancho está trabajado con un calado de piedras que se entrelazan como un encaje, y deja ver destellos desde cualquier ángulo. Son aretes de gala para quienes disfrutan de la joyería con carácter y volumen.", specs: [["Estilo", "Gala y sofisticación"], ["Diseño", "Huggie ancho con pavé calado"]] },
  "topos-lagrima-oro-blanco": { desc: "Tienen la forma de una gota de rocío en el primer rayo de sol. La esmeralda tallada en pera descansa dentro de un doble halo de circonitas, y una pequeña flor en su extremo les da un toque tierno y delicado. Son topos para quien busca romanticismo en cada detalle, de esos que se heredan, se regalan y se recuerdan.", specs: [["Estilo", "Romántico y delicado"], ["Diseño", "Esmeralda en pera con halo de circonitas y detalle floral"]] },
  "aros-esmeralda-central-aretes": { desc: "Una esmeralda como corazón. Entre dos líneas de piedras blancas, el verde se sitúa en el centro del aro y se convierte en el punto de color de toda la pieza. Son aretes ligeros y finos, que le dan frescura a cualquier atuendo.", specs: [["Estilo", "Fresco y delicado"], ["Diseño", "Aro con esmeralda central y piedras claras"]] },
  "aros-zafiros-corazon-aretes": { desc: "Un corazón azul que late en tu oreja. Dos piedras con forma de corazón, en un azul profundo, se enlazan con la fina línea de circonitas de cada aro y crean un detalle tierno y elegante. Para regalar a alguien especial o para regalarte a ti.", specs: [["Estilo", "Romántico y elegante"], ["Diseño", "Aros con corazones azules y circonitas"]] },
  "dije-halo-esmeralda-oro-blanco": { desc: "Una esmeralda que parece tener luz propia. Su forma ovalada, rodeada por un halo de piedras claras en forma de sol, la convierte en el centro de atención del dije. Es una pieza de aire clásico, ideal para llevar con una cadena fina y dejar que el verde lo diga todo.", specs: [["Estilo", "Clásico y luminoso"], ["Diseño", "Esmeralda ovalada con halo de piedras claras"]] },
  "topos-oro-04": { desc: "Una pequeña esfera que guarda un secreto de luz. Su superficie acanalada nace desde el centro y se abre hacia afuera con destellos que recuerdan los rayos de una estrella. Son topos discretos y de acabado cuidado, perfectos como primera joya o como detalle diario que acompaña sin hacer ruido.", specs: [["Estilo", "Discreto y luminoso"], ["Diseño", "Esfera con acabado acanalado radial"]] },
  "topos-oro-13": { desc: "El verde más puro, sin adornos que le quiten protagonismo. Una esmeralda redonda, sostenida por cuatro garras de oro, deja que la gema lo diga todo con su color profundo y su brillo natural. Un solitario clásico que combina con cualquier look y que nunca pasa de moda.", specs: [["Estilo", "Solitario clásico"], ["Diseño", "Esmeralda redonda en engaste de cuatro garras"]] },
  "topos-oro-15": { desc: "Una media esfera de oro, tallada como una concha que se abre al sol. Sus líneas acanaladas parten del centro y capturan la luz desde cada ángulo, dándole movimiento a una forma muy sencilla. Tienen presencia y calidez, y se sienten tan cómodos como elegantes.", specs: [["Estilo", "Cálido y escultórico"], ["Diseño", "Cúpula acanalada tipo concha"]] },
  "topos-oro-16": { desc: "Un solitario que sonríe. La esmeralda redonda descansa en su engaste de garras, y a su lado un pequeño cubo guarda un diamante que le agrega un destello inesperado. Un detalle sutil que convierte unos topos clásicos en una joya con historia propia.", specs: [["Estilo", "Clásico con detalle sorpresa"], ["Diseño", "Esmeralda redonda con pequeño acento de brillante"]] },
  "topos-oro-17": { desc: "Un trébol de la suerte que cabe en la palma de la mano. Cada hoja de oro lleva diminutas piedras verdes que brillan como gotas de rocío, para llevar la fortuna siempre cerca. Son topos alegres y llenos de simbolismo, ideales para regalar con un buen deseo.", specs: [["Estilo", "Alegre y simbólico"], ["Diseño", "Trébol de cuatro hojas con piedras verdes"]] },
  "topos-oro-18": { desc: "El rojo intenso que enciende un look sencillo. Una piedra ovalada de color rubí, sostenida por cuatro garras de oro, le da a estos topos una fuerza elegante que se nota desde lejos. Para quienes se atreven al color y quieren que su joya tenga carácter.", specs: [["Estilo", "Intenso y sofisticado"], ["Diseño", "Piedra ovalada roja en engaste de garras"]] },
  "topos-oro-19": { desc: "Brillo sereno para las tardes largas. Una piedra clara y facetada se asoma en la parte frontal, mientras su respaldo de rosca, de acabado acanalado, completa una pieza cuidada hasta por detrás. Son topos suaves y luminosos, de esos que se usan todos los días sin pensar.", specs: [["Estilo", "Sereno y cotidiano"], ["Diseño", "Piedra clara facetada con respaldo de rosca acanalado"]] },
  "topos-oro-20": { desc: "Una esmeralda redonda, abrazada por un bisel liso de oro. Sin garras ni adornos: solo el color verde y una línea limpia que lo rodea, como un pequeño espejo de bosque. Son topos modernos, sobrios y muy fáciles de combinar.", specs: [["Estilo", "Moderno y sobrio"], ["Diseño", "Esmeralda redonda en engaste de bisel"]] },
  "topos-oro-21": { desc: "Un círculo de oro que se curva como una luna creciente y deja escapar una esmeralda diminuta. Su diseño calado y fluido juega con la luz y con el movimiento del rostro. Para quien disfruta de las formas suaves y los detalles que se descubren poco a poco.", specs: [["Estilo", "Fluido y poético"], ["Diseño", "Círculo calado con esmeralda"]] },
  "topos-oro-22": { desc: "Lo más pequeño también puede ser inolvidable. Una esmeralda diminuta, engastada con cuatro garras, brilla sobre un tallo de oro con tope de silicona para mayor comodidad. Son topos tiernos y delicados, perfectos para quienes prefieren la joyería sutil.", specs: [["Estilo", "Sutil y delicado"], ["Diseño", "Esmeralda mini con tope de silicona"]] },
  "topos-oro-23": { desc: "Un destello verde para empezar el día con buen ánimo. Su pequeña piedra redonda, sostenida por garras, se asoma con discreción y le da color al rostro sin pesar nada. Son topos mínimos y de uso diario, con un cierre de mariposa tradicional.", specs: [["Estilo", "Mini y de uso diario"], ["Diseño", "Piedra verde en engaste de garras"]] },
  "topos-oro-24": { desc: "Una perla de oro tallada, de brillo cálido y aire clásico. Los surcos que recorren su cúpula parecen líneas de luz que nacen en el centro y se abren hacia los bordes. Son topos con volumen, ideales para quienes buscan una joya de carácter, pero cómoda.", specs: [["Estilo", "Clásico con volumen"], ["Diseño", "Cúpula tallada con respaldo de rosca"]] },
  "topos-oro-25": { desc: "Alas de oro en tres tonos, listas para volar. Sus medias argollas combinan oro amarillo, rosado y blanco en curvas que se superponen, creando un juego de luces entre lo cálido y lo plateado. Una joya moderna y versátil, que cambia de matiz según la luz.", specs: [["Estilo", "Moderno y versátil"], ["Diseño", "Medias argollas en oro tricolor"]] },
  "topos-oro-26": { desc: "Tres aros, tres tonos, un solo nudo. Oro amarillo, rosado y blanco se entrelazan como en un abrazo, formando un diseño que simboliza unión y buena energía. Son topos llenos de sentido, ideales para regalar a quien se quiere de verdad.", specs: [["Estilo", "Simbólico y entrelazado"], ["Diseño", "Nudo tricolor de tres aros"]] },
  "topos-oro-28": { desc: "Un azul profundo con porte de nobleza. La piedra redonda de color zafiro, sostenida por cuatro garras de oro, contrasta con el amarillo del metal y crea una combinación de mucha elegancia. Son topos que se notan sin exagerar, para quienes aman los colores con historia.", specs: [["Estilo", "Elegante y de color"], ["Diseño", "Piedra azul redonda en engaste de garras"]] },
  "anillo-hombre-esmeralda-plata": { desc: "Sobrio, firme y con un destello de color. Una esmeralda cuadrada ocupa el centro de la banda y está flanqueada por dos pequeñas piedras que acompañan sin robarle protagonismo. Un anillo de líneas limpias para el hombre que prefiere la elegancia discreta.", specs: [["Estilo", "Sobrio y discreto"], ["Diseño", "Banda con esmeralda cuadrada y dos acentos laterales"]] },
  "anillo-hombre-zafiro-plata": { desc: "Un azul profundo, con aire de autoridad. El zafiro redondo se asienta en un marco geométrico, y a cada lado unas ranuras horizontales le dan un carácter masculino y arquitectónico. Un anillo que impone respeto y combina con todo.", specs: [["Estilo", "Masculino y arquitectónico"], ["Diseño", "Zafiro redondo en marco cuadrado con ranuras laterales"]] },
  "anillo-hombre-rectangular-plata": { desc: "La pureza de una línea recta, y un verde que domina la escena. La esmeralda rectangular se enmarca en una banda ancha y pulida, de acabado limpio y moderno. Una pieza contundente, para el hombre que no necesita más que un buen diseño.", specs: [["Estilo", "Contundente y moderno"], ["Diseño", "Banda ancha con esmeralda rectangular"]] },
  "anillo-hombre-ovalo-plata": { desc: "Un reloj de pulso hecho anillo. La banda de eslabones articulados, con aire de pulsera clásica, envuelve una esmeralda ovalada de color intenso. Es un anillo con historia visual, para quien disfruta de la joyería con un toque de relojería.", specs: [["Estilo", "Clásico y mecánico"], ["Diseño", "Banda de eslabones con esmeralda ovalada"]] },
  "anillo-hombre-baguette-plata": { desc: "Una esmeralda baguette, recostada entre líneas rectas. Dos barras pulidas la acompañan como los renglones de una página, y dejan una ventana abierta por donde pasa la luz. Un anillo de diseño atrevido y arquitectónico, hecho para quien se anima a la geometría.", specs: [["Estilo", "Atrevido y arquitectónico"], ["Diseño", "Esmeralda baguette entre barras pulidas"]] },
  "anillo-hombre-diamante-plata": { desc: "Un brillo limpio, con carácter decidido. La piedra clara se asienta en un marco cuadrado con ángulos marcados, y la banda se ensancha hacia sus hombros para darle fuerza a toda la pieza. Un anillo de gala o de uso diario para quien busca distinción.", specs: [["Estilo", "Distinguido y decidido"], ["Diseño", "Piedra clara en marco cuadrado con banda ancha"]] },
  "pulsera-halos-esmeraldas": { desc: "Una constelación de esmeraldas que rodea tu muñeca. Cada piedra verde queda enmarcada en su pequeño halo de brillo, y todas se suceden en una línea continua de luz que crece hacia el centro. Una pulsera de gala, hecha para ocasiones donde se busca la elegancia sin medida.", specs: [["Estilo", "Gala y lujo"], ["Diseño", "Pulsera continua de esmeraldas con halos"]] },
  "pulsera-flor-esmeralda": { desc: "Una flor de luz sobre una cadena de líneas puras. Los eslabones alargados avanzan con elegancia hacia una pequeña esmeralda central, rodeada de pétalos brillantes. Es una pulsera delicada y moderna, para quien aprecia lo sutil.", specs: [["Estilo", "Delicado y moderno"], ["Diseño", "Eslabones alargados con flor de esmeralda"]] },
  "pulsera-gota-esmeralda": { desc: "Una gota verde, sostenida por una cadena de hilos finos. La esmeralda en pera, enmarcada por un halo luminoso, se queda en el centro de la muñeca como un pequeño tesoro. Para llevarla todos los días y sentir que siempre tienes contigo algo especial.", specs: [["Estilo", "Sutil y de uso diario"], ["Diseño", "Cadena fina con esmeralda en pera y halo"]] },
  "pulsera-ovalo-halo-esmeralda": { desc: "Un óvalo de luz sobre la muñeca. La esmeralda ovalada, rodeada por un halo de piedras claras, se une a una cadena de eslabones finos que se ajusta con suavidad. Una pulsera clásica, ligera y elegante, ideal para regalar.", specs: [["Estilo", "Clásico y ligero"], ["Diseño", "Esmeralda ovalada con halo sobre cadena fina"]] },
  "pulsera-estrella-esmeralda": { desc: "Una estrella que guía tu estilo. La esmeralda central se rodea de puntas luminosas, y a cada lado una hilera de esferas pulidas aporta ritmo y movimiento. Es una pulsera con un aire moderno y simbólico, para quien quiere un brillo con significado.", specs: [["Estilo", "Moderno y simbólico"], ["Diseño", "Estrella con esmeralda y esferas pulidas"]] },
  "pulsera-pera-halo-esmeralda": { desc: "La forma de un almendro en flor, sobre tu muñeca. La esmeralda en forma de almendra, rodeada de un fino halo de brillo, se acompaña de una cadena delicada que le da ligereza. Una pulsera sutil y femenina, para llevar con todo.", specs: [["Estilo", "Femenino y sutil"], ["Diseño", "Esmeralda alargada con halo sobre cadena"]] },
  "pulsera-flor-verde-esmeralda": { desc: "Una flor de pétalos pulidos que se abre en tu muñeca. Su centro verde guarda una pequeña esmeralda, y la cadena que la acompaña se ajusta con comodidad. Una pulsera tierna y juvenil, ideal para regalar o para estrenar en primavera.", specs: [["Estilo", "Tierno y juvenil"], ["Diseño", "Flor de pétalos pulidos con esmeralda central"]] },
  "cadena-oro-rombos-borla": { desc: "Movimiento en cada paso. Esta cadena fina en forma de Y concentra tres pequeños rombos de oro, que terminan en una borla delicada y ligera que se mece con suavidad. Una pieza elegante y muy actual, ideal para escotes abiertos y looks de ocasión.", specs: [["Estilo", "Elegante y en movimiento"], ["Diseño", "Cadena en Y con rombos y borla"]] },
  "cadena-oro-flores": { desc: "Un jardín que se lleva al cuello. Sobre una cadena fina de oro se reparten pequeñas flores pulidas, separadas entre sí, como si cada una hubiera brotado en un lugar distinto. Una joya fresca, alegre y femenina, para llevar sola o combinada con otras cadenas.", specs: [["Estilo", "Fresco y alegre"], ["Diseño", "Cadena con flores de oro repartidas"]] },
  "dije-barra-curva-plata": { desc: "Una línea que abraza. La barra curva sostiene, en orden, piedras claras y una esmeralda ovalada en el centro, para formar un dije estilizado y moderno. Cae con elegancia sobre el cuello y combina tanto con looks de oficina como de noche.", specs: [["Estilo", "Estilizado y moderno"], ["Diseño", "Barra curva con esmeralda ovalada y piedras claras"]] },
  "dije-angel-esmeralda-plata": { desc: "Un pequeño ángel que cuida tus pasos. Con las alas abiertas y una esmeralda en el corazón, este dije guarda un significado de protección que se lleva junto a la piel. Una joya tierna y simbólica, ideal para regalar en un bautizo, un cumpleaños o cualquier momento de cariño.", specs: [["Estilo", "Tierno y simbólico"], ["Diseño", "Ángel con alas y esmeralda"]] },
  "dije-gota-flor-plata": { desc: "La gracia de una gota, con una flor en la punta. La esmeralda en forma de pera queda rodeada por un halo de circonitas, y una pequeña flor corona el dije como un lazo. Una pieza femenina y romántica, para quienes disfrutan de los detalles delicados.", specs: [["Estilo", "Femenino y romántico"], ["Diseño", "Esmeralda en pera con halo y flor"]] },
  "topos-delfin-plata": { desc: "Un guiño juguetón que trae el mar a tu día. Dos delfines en pleno salto, con una pequeña esmeralda como gota de agua y destellos de circonitas, hacen de estos topos una pieza alegre y diferente. Perfectos para quien disfruta de la joyería con personalidad y un toque de ternura.", specs: [["Estilo", "Divertido y con personalidad"], ["Diseño", "Delfines con esmeralda y circonitas"]] },
  "aretes-argolla-esmeralda-central-plata": { desc: "Geometría moderna para un estilo con carácter. Su forma en U se cierra con un clic seguro, y sobre ella se alinea una fila de circonitas con una esmeralda en el centro, como una pequeña pasarela de luz. Una pieza actual, ágil y fácil de combinar.", specs: [["Estilo", "Actual y geométrico"], ["Diseño", "Argolla en U con circonitas y esmeralda central"]] },
  "aretes-barras-esmeraldas-plata": { desc: "Líneas verdes que caen con gracia. Dos barras finas, engastadas de pequeñas piedras de color esmeralda, cuelgan de un soporte pulido y se mueven suavemente con cada gesto. Son aretes de aire contemporáneo, para quien quiere un toque de color con movimiento.", specs: [["Estilo", "Contemporáneo y ligero"], ["Diseño", "Aretes colgantes de doble barra con piedras verdes"]] },
  "topos-triple-esmeralda-plata": { desc: "Tres destellos verdes, una sola declaración. Las esmeraldas se agrupan en forma de triángulo, cada una sostenida por sus garras, para que la luz entre por todos los lados. Es un diseño moderno y limpio, ideal para todos los días y para esas ocasiones en las que el color verde dice más que cualquier adorno.", specs: [["Estilo", "Moderno y minimalista"], ["Diseño", "Trío de esmeraldas en engaste de garras"]] },
  "topos-cruzados-esmeralda-oro": { desc: "Dos trazos de oro que se cruzan, y debajo una esmeralda redonda como punto final. Un diseño contemporáneo, gráfico y muy fresco, que juega con la forma de una equis para sellar un detalle de color. Para quien prefiere la joyería con ideas.", specs: [["Estilo", "Contemporáneo y gráfico"], ["Diseño", "Cruce de oro con esmeralda redonda en bisel"]] },
  "topos-corona-esmeralda-oro": { desc: "La esmeralda, coronada. Un engaste de pequeñas puntas de oro rodea la gema como los pétalos de una flor que se abre, y le da un brillo que parece desbordarse. Son topos de aire clásico y ceremonioso, perfectos para los días especiales.", specs: [["Estilo", "Clásico y ceremonioso"], ["Diseño", "Esmeralda redonda en engaste tipo corona"]] },
  "topos-trio-diamantes-oro": { desc: "Una gran esmeralda, y sobre ella tres chispas de luz. El trío de piedras claras corona la gema verde como estrellas sobre un campo de color, para dar a estos topos un aire de gala. Son una joya con presencia, hecha para destacar en los momentos más memorables.", specs: [["Estilo", "Gala y celebración"], ["Diseño", "Esmeralda redonda con trío de piedras brillantes"]] },
  "topos-brillante-bisel": { desc: "Luz pura, en una forma muy limpia. Una piedra clara de talle brillante, abrazada por un bisel liso, refleja el entorno como un pequeño cristal. Son topos minimalistas y atemporales, para quienes buscan la elegancia en su versión más esencial.", specs: [["Estilo", "Minimalista y atemporal"], ["Diseño", "Piedra clara de talle brillante en engaste de bisel"]] },
  "topos-esmeralda-cuadrada-mini-oro": { desc: "Un cuadrado verde, pequeño y perfecto. La esmeralda de talle esmeralda se sujeta con garras redondeadas que terminan en pequeñas esferas, para darle un acabado delicado y pulido. Son topos de líneas rectas y espíritu moderno, ideales para uso diario.", specs: [["Estilo", "Geométrico y discreto"], ["Diseño", "Esmeralda cuadrada con garras de esfera"]] },
  "topos-esmeralda-oval-bisel-oro": { desc: "Un óvalo de bosque enmarcado en oro. La esmeralda, de forma ovalada y color intenso, queda protegida por un bisel liso que realza su profundidad. Son topos de aire retro y presencia tranquila, para quienes aman el verde en grande.", specs: [["Estilo", "Retro y elegante"], ["Diseño", "Esmeralda ovalada en engaste de bisel"]] },
  "topos-esmeralda-cuadrada-oro": { desc: "El verde más sereno, en una geometría perfecta. La esmeralda cuadrada se sostiene con cuatro garras y pequeñas esferas de oro en las esquinas, para dejar ver toda su transparencia. Son topos de línea clásica, con el encanto de lo bien hecho.", specs: [["Estilo", "Clásico y geométrico"], ["Diseño", "Esmeralda cuadrada con garras de esfera"]] },
  "topos-disco-tallado-oro": { desc: "Un disco de oro que brilla como un pequeño sol. La superficie está tallada con rayos finos que parten del centro y reflejan la luz en múltiples direcciones, sin ninguna piedra, solo metal y destello. Son topos puros y alegres, de los que se ponen sin pensarlo.", specs: [["Estilo", "Alegre y luminoso"], ["Diseño", "Disco con tallado de rayos"]] },
  "aretes-cuatro-aros-oro": { desc: "Cuatro curvas que se funden en una sola silueta. Los aros de oro, pulidos y de brillo cálido, se superponen como pliegues de luz y forman un volumen escultórico, suave y elegante. Son aretes de gran presencia, ideales para quienes aman las piezas de oro con carácter.", specs: [["Estilo", "Escultórico y cálido"], ["Diseño", "Cuatro aros superpuestos de oro pulido"]] },
  "anillo-solitario-esmeralda-oval-plata": { desc: "Un solitario que no necesita compañía. La esmeralda ovalada, sostenida por cuatro garras, se eleva sobre una banda fina que la deja respirar y mostrar todo su color. Es una declaración sencilla de elegancia, para llevar a diario o para un momento inolvidable.", specs: [["Estilo", "Solitario clásico"], ["Diseño", "Esmeralda ovalada en engaste de garras sobre banda fina"]] },
  "anillo-solitario-esmeralda-gota-plata": { desc: "La forma de una lágrima de felicidad. La esmeralda en pera se alza con tres garras y se inclina con gracia, mientras la banda se afina para dejar todo el protagonismo a la gema. Un anillo con aire romántico y mucha personalidad.", specs: [["Estilo", "Romántico y expresivo"], ["Diseño", "Esmeralda en pera en engaste de garras"]] },
  "anillo-esmeralda-rectangular-pave-plata": { desc: "Una esmeralda rectangular, y un camino de brillo que la acompaña. Sus hombros están cubiertos por pequeñas circonitas que van acentuando la gema, para darle elegancia y fuerza a una silueta clásica. Un anillo con presencia, ideal para celebraciones y ocasiones de gala.", specs: [["Estilo", "Elegante y de gala"], ["Diseño", "Esmeralda rectangular con hombros de pavé"]] }
  };
  PRODUCTS.forEach(function (p) {
    var f = FICHAS[p.id];
    if (!f) return;
    if (p.desc && !/Ficha en preparaci/.test(p.desc)) return;
    var mat = (p.specs || []).filter(function (s) { return s[0] === 'Material'; });
    p.desc = f.desc;
    p.specs = mat.concat(f.specs);
  });
})();

/* Precios y medidas enviados por el cliente sobre las fotos (2026-12-21). Solo lo que se leía con claridad;
   pendientes: medidas de Mariposa/Cruzados/Ángel, precio de Aros con Esmeraldas y material "915" de las barras. */
(function () {
  /* id: [precio en miles ('' = sin precio), [[etiqueta, valor], ...]] */
  var DATOS = {
    'topos-oro-04': [540, [['Medidas', '3,5 mm']]],
    'topos-esmeralda-oval-bisel-oro': [4900, [['Esmeralda', '1,38 ct']]],
    'topos-esmeralda-cuadrada-mini-oro': [2450, [['Medidas', '5,5 × 4,5 mm']]],
    'topos-oro-26': [1230, []],
    'topos-trio-diamantes-oro': [4400, [['Medidas', '4 mm'], ['Esmeralda', '0,70 ct'], ['Diamantes', '0,04 ct']]],
    'topos-oro-25': [2820, []],
    'topos-oro-16': [1820, [['Medidas', '3 mm']]],
    'topos-oro-13': [3400, [['Medidas', '3,8 mm']]],
    'topos-cruzados-esmeralda-oro': [980, []],
    'topos-oro-20': [4050, [['Medidas', '6 mm'], ['Esmeralda', '0,80 ct']]],
    'topos-oro-28': [800, [['Medidas', '3 mm']]],
    'topos-oro-21': [1800, [['Medidas', '9 mm']]],
    'topos-oro-22': [780, [['Medidas', '2 mm']]],
    'topos-corona-esmeralda-oro': [1740, [['Medidas', '2,5 mm']]],
    'topos-oro-17': [990, [['Medidas', '8 × 5 mm'], ['Piedra', 'Circones verdes']]],
    'topos-oro-18': [2990, [['Medidas', '4 × 3 mm'], ['Piedra', 'Rubí natural']]],
    'topos-brillante-bisel': ['', [['Medidas', '4 mm'], ['Diamantes', '0,36 ct']]],
    'aretes-cuatro-aros-oro': [2820, [['Medidas', '10 × 12 mm']]],
    'huggies-pave-aretes': [1500, [['Piedra', 'Circones']]],
    'aros-esmeraldas-aretes': ['', [['Piedra', 'Esmeralda y circón']]],
    'huggie-ancho-aretes': [9200, [['Medidas', '2,0 cm × 15 mm'], ['Piedra', '120 diamantes']]],
    'aros-zafiros-corazon-aretes': [170, [['Piedra', 'Circones']]],
    'aros-esmeralda-central-aretes': ['', [['Medidas', '14 mm'], ['Esmeralda', '2 mm']]],
    'aretes-barras-esmeraldas-plata': [350, [['Medidas', '2,5 mm'], ['Piedra', 'Canutillos de esmeralda']]],
    'dije-barra-curva-plata': [280, [['Esmeralda', '4,5 mm']]],
    'dije-angel-esmeralda-plata': [180, []],
    'cadena-oro-flores': [4750, [['Largo', '45 a 50 cm']]],
    'cadena-oro-rombos-borla': [2800, [['Largo', '45 cm']]],
    'pulsera-flor-esmeralda': [560, [['Esmeralda', '3,5 mm']]],
    'pulsera-gota-esmeralda': [480, [['Medidas', '6 × 4 mm']]],
    'pulsera-estrella-esmeralda': [1280, [['Medidas', '5 mm']]],
    'pulsera-ovalo-halo-esmeralda': [650, [['Medidas', '6 × 4 mm']]],
    'pulsera-flor-verde-esmeralda': [250, [['Medidas', '2,8 mm']]],
    'pulsera-halos-esmeraldas': [2880, []],
    'anillo-solitario-esmeralda-gota-plata': [650, [['Medidas', '10 × 8 mm']]],
    'anillo-esmeralda-rectangular-pave-plata': [590, [['Medidas', '9 × 5 mm']]],
    'anillo-hombre-esmeralda-plata': [450, [['Esmeralda', '4 mm']]],
    'anillo-hombre-zafiro-plata': [270, [['Piedra', 'Circón azul']]],
    'anillo-hombre-rectangular-plata': [2200, [['Medidas', '10 × 5 mm']]],
    'anillo-hombre-ovalo-plata': [2000, [['Medidas', '12 mm']]],
    'anillo-hombre-baguette-plata': [650, [['Medidas', '6 × 4 mm']]],
    'anillo-hombre-diamante-plata': [270, [['Piedra', 'Circón']]]
  };
  /* La piedra es circón (no zafiro ni diamante): nombre y texto corregidos. */
  var CORRIGE = {
    'aros-zafiros-corazon-aretes': ['Aros con Circones Azules en Corazón', 'Aros con corazones azules y circones', 'Un corazón azul que late en tu oreja. Dos circones con forma de corazón, en un azul profundo, se enlazan con la fina línea de circones de cada aro y crean un detalle tierno y elegante. Para regalar a alguien especial o para regalarte a ti.'],
    'anillo-hombre-zafiro-plata': ['Anillo Hombre con Circón Azul', 'Circón azul redondo en marco cuadrado con ranuras laterales', 'Un azul profundo, con aire de autoridad. El circón azul redondo se asienta en un marco geométrico, y a cada lado unas ranuras horizontales le dan un carácter masculino y arquitectónico. Un anillo que impone respeto y combina con todo.'],
    'anillo-hombre-diamante-plata': ['Anillo Hombre con Circón', 'Circón en marco cuadrado con banda ancha', 'Un brillo limpio, con carácter decidido. El circón se asienta en un marco cuadrado con ángulos marcados, y la banda se ensancha hacia sus hombros para darle fuerza a toda la pieza. Un anillo de gala o de uso diario para quien busca distinción.']
  };
  /* Marcadas con X por el cliente, y el topo cuadrado repetido: fuera del catálogo de la propuesta (las fotos se conservan). */
  var FUERA = ['topos-oro-15', 'topos-disco-tallado-oro', 'amatista-lavanda-dije-oro', 'dije-halo-esmeralda-oro-blanco',
    'dije-gota-flor-plata', 'aretes-argolla-esmeralda-central-plata', 'pulsera-pera-halo-esmeralda',
    'anillo-solitario-esmeralda-oval-plata', 'topos-esmeralda-cuadrada-oro', 'topos-oro-23', 'topos-oro-10', 'topos-oro-19',
    'aros-esmeraldas-aretes', 'aros-zafiros-corazon-aretes',  /* repetidas (2026-12-24) */
    'topos-oro-24'];  /* Perla de Oro: el cliente la retira (2026-12-28) */
  FUERA.forEach(function (id) {
    var i = PRODUCTS.findIndex(function (x) { return x.id === id; });
    if (i > -1) PRODUCTS.splice(i, 1);
    delete CATALOG_META[id];
  });
  function setSpec(p, key, value) {
    var i = (p.specs || []).findIndex(function (s) { return s[0] === key; });
    p.specs = (p.specs || []).slice();
    if (i > -1) p.specs[i] = [key, value]; else p.specs.push([key, value]);
  }
  PRODUCTS.forEach(function (p) {
    var d = DATOS[p.id];
    if (d) {
      if (d[0] !== '') p.price = '$' + String(d[0] * 1000).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
      d[1].forEach(function (s) { setSpec(p, s[0], s[1]); });
    }
    var c = CORRIGE[p.id];
    if (c) {
      (p.gallery || []).forEach(function (g) { if (g.alt) g.alt = g.alt.split(p.name).join(c[0]); });
      p.name = c[0];
      p.desc = c[2];
      setSpec(p, 'Diseño', c[1]);
    }
  });
  /* El cliente anota 925 en los Aros con Esmeraldas (antes figuraban como oro blanco). */
  var aros = PRODUCTS.find(function (x) { return x.id === 'aros-esmeraldas-aretes'; });
  if (aros) {
    CATALOG_META[aros.id] = { tipo: 'aretes-y-aros', material: 'plata' };
    aros.material = 'plata';
    delete aros.coleccion;
    setSpec(aros, 'Material', 'Plata 925');
  }
  var brillante = PRODUCTS.find(function (x) { return x.id === 'topos-brillante-bisel'; });
  if (brillante) setSpec(brillante, 'Material', 'Oro de 18k');
  if (brillante) brillante.gallery[1].src = 'assets/images/products/topos-brillante-bisel/topos-brillante-bisel-modelo-v2.png';
  var trio = PRODUCTS.find(function (x) { return x.id === 'topos-trio-diamantes-oro'; });
  if (trio) trio.gallery.forEach(function (g) { g.src = g.src.replace('topos-trio-diamantes-oro-modelo.png', 'topos-trio-diamantes-oro-modelo-v2.png'); });
  var nudo = PRODUCTS.find(function (x) { return x.id === 'topos-oro-26'; });
  if (nudo) nudo.gallery.forEach(function (g) { g.src = g.src.replace('topos-oro-26-modelo.png', 'topos-oro-26-modelo-v3.png'); });
  PRODUCTS.forEach(function (x) { if (x.gallery) x.gallery.forEach(function (g) { g.src = g.src.replace('angel-candongas-modelo.png', 'angel-candongas-modelo-v2.png'); }); });
  var elara = PRODUCTS.find(function (x) { return x.id === 'elara-plata'; });
  if (elara) elara.gallery.forEach(function (g) { g.src = g.src.replace('elara-plata-modelo.png', 'elara-plata-modelo-v2.png'); });
  var halo = PRODUCTS.find(function (x) { return x.id === 'oval-halo-topos'; });
  if (halo) halo.gallery.forEach(function (g) { g.src = g.src.replace('oval-halo-topos-modelo.png', 'oval-halo-topos-modelo-v2.png'); });
  var triple = PRODUCTS.find(function (x) { return x.id === 'topos-triple-esmeralda-plata'; });
  if (triple) triple.gallery.forEach(function (g) { g.src = g.src.replace('topos-triple-esmeralda-plata-modelo.png', 'topos-triple-esmeralda-plata-modelo-v2.png'); });
  var firmaOro = PRODUCTS.find(function (x) { return x.id === 'signature'; });
  if (firmaOro) firmaOro.gallery = firmaOro.gallery.map(function (g) { return { src: g.src.replace('signature-modelo.png', 'signature-modelo-v2.png'), alt: g.alt }; });
  var gabrielle = PRODUCTS.find(function (x) { return x.id === 'anillo-oro-07'; });
  if (gabrielle) gabrielle.gallery.forEach(function (g) { g.src = g.src.replace('anillo-oro-07-modelo.png', 'anillo-oro-07-modelo-v2.png'); });
  var cruzados = PRODUCTS.find(function (x) { return x.id === 'topos-cruzados-esmeralda-oro'; });
  if (cruzados) cruzados.gallery = dijeGallery('topos-cruzados-esmeralda-oro', 'Cruzados con Esmeralda', ['portada', 'angulo-1', 'modelo'], 'Topos');
  var florImperial = PRODUCTS.find(function (x) { return x.id === 'topos-oro-27'; });
  if (florImperial) florImperial.gallery.forEach(function (g) { g.src = g.src.replace('topos-oro-27-modelo.png', 'topos-oro-27-modelo-v2.png'); });
})();

/* Nombres nuevos de los anillos de mujer en plata (lista del cliente, repartida al azar).
   ISABELLA y SILUETA no llevan esmeralda y conservan su nombre. */
(function () {
  var nuevos = {
    'dafne-plata': 'Esencia Andina',
    'liora-plata': 'Brillo Esmeralda',
    'azahara-plata': 'Alma Verde',
    'ondina-plata': 'Tesoro de los Andes',
    'anillo-esmeralda-rectangular-pave-plata': 'Luz de Montaña',
    'nerea-plata': 'Encanto Imperial',
    'armonia-plata': 'Destello Andino',
    'elara-plata': 'Verde Celestial',
    'solenne-plata': 'Armonía Natural',
    'serena-plata': 'Aura Esmeralda',
    'siena-plata': 'Aurora Verde',
    'calista-plata': 'Dulce Esmeralda',
    'prestige-plata': 'Belleza Eterna',
    'esencia-plata': 'Elegancia Real',
    'destello-plata': 'Encanto de Luna',
    'velisse-plata': 'Sueño Esmeralda',
    'kiara-plata': 'Brisa de Primavera',
    'anillo-solitario-esmeralda-gota-plata': 'Nobleza Verde',
    'nacar-plata': 'Luz de Aurora',
    'amoria-plata': 'Delicadeza Andina'
  };
  PRODUCTS.forEach(function (p) {
    var n = nuevos[p.id];
    if (!n) return;
    var antes = p.name.replace(' (provisional)', '');
    p.name = n;
    if (p.desc) p.desc = p.desc.split(antes.toUpperCase()).join(n.toUpperCase());
    if (p.gallery) p.gallery = p.gallery.map(function (g) { return { src: g.src, alt: String(g.alt || '').split(antes).join(n) }; });
  });
})();

/* Frase de firma del cliente en todas las piezas de oro y plata: cierra la descripción, justo antes de "Disponible en inventario". */
PRODUCTS.forEach(function (p) {
  var m = CATALOG_META[p.id];
  if (!m || !/oro|plata/.test(String(m.material))) return;
  if (p.id === 'topos-oro-07') return;  /* su texto trae la firma propia del cliente */
  var firma = 'LOS ANDES JOYERÍA | Elegancia auténtica en cada detalle.';
  if (String(p.desc || '').indexOf(firma) < 0) p.desc = p.desc ? p.desc + '\n\n' + firma : firma;
});

/* Marca 18K / S925 (pedido del cliente): en un solo foto por anillo se usa la copia "-marca".
   Las fotos originales y app.js (compartido con index) no se tocan. Para quitar una marca, borrar su línea. */
(function () {
  var base = 'assets/images/products/';
  var marcadas = [
    'anillo-oro-08/anillo-oro-08-portada.png',
    'victoria-gallery/victoria-principal.png',
    'signature/signature-angulo-2.png',
    'armonia/armonia-portada.png',
    'anillo-hombre-zafiro-plata/anillo-hombre-zafiro-plata-angulo-1.png',
    'anillo-hombre-ovalo-plata/anillo-hombre-ovalo-plata-angulo-1.png',
    'elara-plata/elara-plata-portada.png',
    'fiorella-plata/fiorella-plata-portada.png',
    'anillo-solitario-esmeralda-oval-plata/anillo-solitario-esmeralda-oval-plata-portada.png',
    'anillo-solitario-esmeralda-gota-plata/anillo-solitario-esmeralda-gota-plata-portada.png',
    'anillo-esmeralda-rectangular-pave-plata/anillo-esmeralda-rectangular-pave-plata-portada.png',
    'anillo-oro-07/anillo-oro-07-angulo-2.png',
    'anillo-oro-09/anillo-oro-09-angulo-2.png',
    'anillo-oro-10/anillo-oro-10-angulo-1.png',
    'anillo-oro-12/anillo-oro-12-portada.png',
    'anillo-oro-13/anillo-oro-13-portada.png',
    'anillo-oro-14/anillo-oro-14-portada.png',
    'anillo-oro-15/anillo-oro-15-portada.png',
    'anillo-oro-16/anillo-oro-16-angulo-2.png',
    'anillo-oro-18/anillo-oro-18-angulo-2.png',
    'anillo-oro-19/anillo-oro-19-portada.png'
  ];
  var mapa = {};
  /* Foto de modelo nueva de SILUETA (copia -v2: la original la usa también index.html). */
  mapa[base + 'silueta/silueta-modelo.png'] = base + 'silueta/silueta-modelo-v2.png';
  marcadas.forEach(function (f) { mapa[base + f] = base + f.replace(/\.png$/, '-marca.png'); });
  /* Plata: S925 grabado al interior, abajo y centrado, en la portada (copias "-s925"). */
  [
    'isabella/isabella-principal.png',
    'destello/destello-angulo-1.png',
    'silueta/silueta-angulo-1.png',
    'esencia/esencia-portada.png',
    'ondina/ondina-portada.png',
    'velisse/velisse-portada.png',
    'solenne/solenne-portada.png',
    'amoria/amoria-portada.png',
    'promesa/promesa-frontal.png',
    'anillo-hombre-rectangular-plata/anillo-hombre-rectangular-plata-portada.png',
    'anillo-hombre-baguette-plata/anillo-hombre-baguette-plata-portada.png',
    'dafne-plata/dafne-plata-portada.png',
    'siena-plata/siena-plata-portada.png',
    'nacar-plata/nacar-plata-portada.png',
    'liora-plata/liora-plata-portada.png',
    'calista-plata/calista-plata-portada.png',
    'serena-plata/serena-plata-portada.png',
    'nerea-plata/nerea-plata-portada.png'
  ].forEach(function (f) { mapa[base + f] = base + f.replace(/\.png$/, '-s925.png'); });
  PRODUCTS.forEach(function (p) {
    if (mapa[p.img]) p.img = mapa[p.img];
    if (p.gallery) p.gallery = p.gallery.map(function (g) {
      return mapa[g.src] ? Object.assign({}, g, { src: mapa[g.src] }) : g;
    });
  });
})();

/* ISABELLA: foto de modelo nueva. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'isabella-plata'; });
  if (p) p.gallery = p.gallery.filter(function (g) { return !/isabella-angulo-2/.test(g.src); }).map(function (g) { return { src: g.src.replace('isabella-modelo.png', 'isabella-modelo-v2.png'), alt: g.alt }; }).concat({ src: 'assets/images/products/isabella/isabella-perfil.png', alt: 'Anillo ISABELLA, vista de perfil' }).sort(function (a, b) { return /modelo/.test(a.src) - /modelo/.test(b.src); });
})();

/* SILUETA: foto de modelo nueva. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'silueta-plata'; });
  if (p) p.gallery = p.gallery.map(function (g) { return { src: g.src.replace(/silueta-modelo(-v2)?\.png/, 'silueta-modelo-v3.png'), alt: g.alt }; });
})();

/* Elegancia Real (antes ESENCIA): precio nuevo indicado por el cliente (antes $1.000.000). */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'esencia-plata'; });
  if (p) p.price = '$550.000';
})();

/* Sueño Esmeralda (antes VELISSE): tercera foto corregida (la anterior no tenía las piedras negras del aro). */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'velisse-plata'; });
  if (p) p.gallery = p.gallery.map(function (g) { return { src: g.src.replace('velisse-angulo-2.png', 'velisse-angulo-2-v2.png').replace('velisse-modelo.png', 'velisse-modelo-v3.png'), alt: g.alt }; });
})();

/* Esencia Andina (antes Dafne): las tres fotos nuevas del cliente. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'dafne-plata'; });
  if (!p) return;
  var base = 'assets/images/products/dafne-plata/dafne-plata-';
  p.img = base + 'portada-v2.png';
  p.gallery = [
    { src: p.img, alt: 'Anillo Esencia Andina, vista frontal' },
    { src: base + 'angulo-v2.png', alt: 'Anillo Esencia Andina, otro ángulo' },
    { src: base + 'modelo-v2.png', alt: 'Anillo Esencia Andina en la mano de una modelo' }
  ];
})();

/* Aurel: portada y ángulo nuevos del cliente (la modelo se conserva, de último). */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'aurel-plata'; });
  if (!p) return;
  var base = 'assets/images/products/aurel-plata/aurel-plata-';
  p.img = base + 'portada-v2.png';
  p.gallery = [
    { src: p.img, alt: 'Anillo Aurel, vista frontal' },
    { src: base + 'angulo-v2.png', alt: 'Anillo Aurel, otro ángulo' },
    { src: base + 'modelo.png', alt: 'Anillo Aurel en la mano de una modelo' }
  ];
})();

/* Precios de los dos aros en plata, indicados por el cliente. */
(function () {
  var precios = { 'aros-esmeraldas-aretes': '$1.300.000', 'aros-esmeralda-central-aretes': '$250.000' };
  PRODUCTS.forEach(function (p) { if (precios[p.id]) p.price = precios[p.id]; });
})();

/* Cruz de Luz: foto con modelo hombre, de último (Colección Hombre). */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'dije-cruz'; });
  if (p && p.gallery) p.gallery = p.gallery.filter(function (g) { return !/dije-cruz-modelo\.png$/.test(g.src); }).concat({ src: 'assets/images/products/dije-cruz/dije-cruz-modelo-hombre.png', alt: 'Cruz de Luz en un modelo' });
})();

/* ETERNIDAD: foto en la mano de un modelo hombre, de último. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'eternidad-plata'; });
  if (p && p.gallery) p.gallery = p.gallery.filter(function (g) { return !/eternidad-modelo\.png$/.test(g.src); }).concat({ src: 'assets/images/products/eternidad/eternidad-modelo-hombre.png', alt: 'Anillo ETERNIDAD en la mano de un modelo' });
})();

/* ETERNIDAD pasa de Argollas a Anillos de hombre (sigue también en Anillos de mujer). */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'eternidad-plata'; });
  if (p) p.tipo = 'anillos-de-hombre';
})();

/* Aretes Silver Glow: foto de modelo nueva. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'silver-glow-aretes'; });
  if (p && p.gallery) p.gallery = p.gallery.map(function (g) { return { src: g.src.replace('silver-glow-aretes-modelo.png', 'silver-glow-aretes-modelo-v2.png'), alt: g.alt }; });
})();

/* Aretes Luz de Aurora: foto de modelo nueva. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'dulce-encanto-aretes'; });
  if (p && p.gallery) p.gallery = p.gallery.map(function (g) { return { src: g.src.replace('dulce-encanto-aretes-modelo.png', 'dulce-encanto-aretes-modelo-v2.png'), alt: g.alt }; });
})();

/* Aretes Perla Celestial: foto de modelo nueva. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'angel-aretes'; });
  if (p && p.gallery) p.gallery = p.gallery.map(function (g) { return { src: g.src.replace('angel-aretes-modelo.png', 'angel-aretes-modelo-v2.png'), alt: g.alt }; });
})();

/* Aretes Estrella de Cristal: portada nueva y foto de modelo. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'victoria-aretes'; });
  if (!p || !p.gallery) return;
  var d = 'assets/images/products/victoria-aretes/victoria-aretes-';
  p.img = d + 'portada-v2.png';
  p.price = '$280.000';
  p.gallery = p.gallery.filter(function (g) { return g.src.indexOf('-modelo') < 0; }).map(function (g) { return { src: g.src.replace('victoria-aretes-portada.png', 'victoria-aretes-portada-v2.png'), alt: g.alt }; });
  p.gallery.push({ src: d + 'modelo.png', alt: p.name + ' en modelo' });
})();

/* Aretes, candongas y topos (oro y plata): disponibles en inventario. */
PRODUCTS.forEach(function (p) {
  if ((p.tipo === 'aretes-y-aros' || p.tipo === 'topos') && !p.availability) p.availability = 'Disponible en inventario';
});

/* Aretes Belleza Eterna: precio nuevo y bajo pedido. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'perla-de-luz-aretes'; });
  if (!p) return;
  p.price = '$600.000';
  p.availability = 'Disponibilidad bajo pedido';
})();

/* Brillo de Luna: precio nuevo. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'primavera-aretes'; });
  if (p) p.price = '$150.000';
})();

/* Lluvia de Estrellas: precio nuevo y bajo pedido. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'lluvia-de-estrellas-aretes'; });
  if (!p) return;
  p.price = '$350.000';
  p.availability = 'Disponibilidad bajo pedido';
})();

/* Cristal de Luna es de oro blanco 18k, no de plata. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'cristal-aretes'; });
  if (!p) return;
  p.category = 'Joyería en Oro';
  p.material = 'oro';
  p.desc = p.desc.replace('en plata 925', 'en oro blanco de 18 quilates');
  p.specs = p.specs.map(function (x) { return x[0] === 'Material' ? ['Material', 'Oro blanco de 18k'] : x; });
  p.gallery = p.gallery.map(function (g) { return { src: g.src.replace('cristal-aretes-modelo.png', 'cristal-aretes-modelo-v2.png'), alt: g.alt }; });
})();

/* Aretes de barras: se quita la tercera foto (pieza incompleta). */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'aretes-barras-esmeraldas-plata'; });
  if (p && p.gallery) p.gallery = p.gallery.filter(function (g) { return g.src.indexOf('-angulo-2.png') < 0; });
})();

/* Encanto Lunar: precio nuevo. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'luz-de-luna-aretes'; });
  if (p) p.price = '$170.000';
})();

/* Dije Infinito: precio confirmado. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'infinito-dije'; });
  if (!p) return;
  p.price = '$370.000';
  p.availability = 'Disponible en inventario';
})();

/* Mariposa Encanto: precio y sin la foto del juego. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'mariposa-encanto-dije'; });
  if (!p) return;
  p.price = '$270.000';
  p.gallery = p.gallery.filter(function (g) { return g.src.indexOf('-set.png') < 0; });
})();

/* Dije Luna: precio y medidas corregidas. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'dije-esmeralda-rectangular'; });
  if (!p) return;
  p.price = '$590.000';
  p.gallery = p.gallery.map(function (g) { return { src: g.src.replace('dije-esmeralda-rectangular-modelo.png', 'dije-esmeralda-rectangular-modelo-v2.png'), alt: g.alt }; });
  p.specs = p.specs.filter(function (x) { return x[0] !== 'Ancho'; }).map(function (x) { return x[0] === 'Longitud' ? ['Longitud', '6 x 4 mm'] : x; });
})();

/* Aretes Étoile (antes Mariposa Real): nombre y fotos nuevas. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'topos-oro-25'; });
  if (!p) return;
  p.desc = (p.desc || '').split(p.name).join('Étoile');
  p.name = 'Étoile';
  var d = 'assets/images/products/topos-oro-25/topos-oro-25-';
  p.img = d + 'portada-v2.png';
  p.gallery = ['portada-v2', 'angulo-1-v2', 'angulo-2-v2', 'modelo-v2'].map(function (n) { return { src: d + n + '.png', alt: 'Aretes Étoile' }; });
})();

/* Dije Destello de Amor: precio confirmado. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'destello-de-amor-dije'; });
  if (p) p.price = '$350.000';
})();

/* Dije Árbol de la Vida: precio confirmado. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'arbol-de-la-vida-dije'; });
  if (p) p.price = '$1.700.000';
})();

/* Brilla: precio confirmado. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'dije-filigrana'; });
  if (p) p.price = '$350.000';
})();

/* Dije geométrico: precio y foto de modelo nueva. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'dije-geometrico'; });
  if (!p) return;
  p.price = '$299.000';
  p.gallery = p.gallery.map(function (g) { return { src: g.src.replace('dije-geometrico-modelo.png', 'dije-geometrico-modelo-v2.png'), alt: g.alt }; });
})();

/* Dije triángulo: precio y foto de modelo nueva. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'dije-triangulo'; });
  if (!p) return;
  p.price = '$299.000';
  p.gallery = p.gallery.map(function (g) { return { src: g.src.replace('dije-triangulo-modelo.png', 'dije-triangulo-modelo-v2.png'), alt: g.alt }; });
})();

/* Dije Elegancia: precio actualizado. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'elegancia-dije'; });
  if (p) p.price = '$390.000';
})();

/* Cruz de Amor: precio actualizado. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'cruz-de-amor-dije'; });
  if (p) p.price = '$560.000';
})();

/* Dalia: precio actualizado. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'serena-dije'; });
  if (!p) return;
  p.price = '$750.000';
  p.specs = p.specs.map(function (x) { return x[0] === 'Dimensiones' ? ['Dimensiones', '15 mm x 6,0 mm'] : x; });
})();

/* Victoria: el precio se muestra sin el sufijo PCO. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'victoria'; });
  if (p) p.price = p.price.replace(/\s*PCO\s*$/, '');
})();

/* Nombres definitivos: reemplazan los «(provisional)» y los repetidos entre dos joyas. */
(function () {
  var NOMBRES = {
    'corazon-dije-oro': 'Corazón Andino',
    'perla-de-luz-aretes': 'Perlas del Alba',
    'topos-oro-14': 'Pasión Carmesí',
    'nacar-plata': 'Lazo Esmeralda',
    'nerea-plata': 'Halo Soberano',
    'topos-oro-02': 'Fuego Rubí',
    'brillo-eterno-candongas': 'Rivera Dorada',
    'corona-esmeralda-topos': 'Corona Andina',
    'oval-halo-topos': 'Majestad Verde',
    'medallon-esmeralda-topos': 'Herencia Colonial',
    'huggies-pave-aretes': 'Vía Láctea',
    'huggie-ancho-aretes': 'Encaje de Luz',
    'topos-lagrima-oro-blanco': 'Rocío',
    'aros-esmeralda-central-aretes': 'Guardiana',
    'anillo-hombre-esmeralda-plata': 'Cóndor',
    'anillo-hombre-rectangular-plata': 'Nevado',
    'anillo-hombre-ovalo-plata': 'Cronos',
    'anillo-hombre-baguette-plata': 'Horizonte',
    'pulsera-halos-esmeraldas': 'Constelación',
    'pulsera-flor-esmeralda': 'Jazmín',
    'pulsera-gota-esmeralda': 'Manantial',
    'pulsera-ovalo-halo-esmeralda': 'Guatavita',
    'pulsera-estrella-esmeralda': 'Sirio',
    'pulsera-flor-verde-esmeralda': 'Margarita',
    'cadena-oro-rombos-borla': 'Cascada Dorada',
    'cadena-oro-flores': 'Jardín de Oro',
    'dije-barra-curva-plata': 'Sendero',
    'dije-angel-esmeralda-plata': 'Querubín',
    'topos-delfin-plata': 'Marea',
    'aretes-barras-esmeraldas-plata': 'Selva',
    'topos-triple-esmeralda-plata': 'Trinidad',
    'topos-cruzados-esmeralda-oro': 'Enlace',
    'topos-corona-esmeralda-oro': 'Diadema',
    'topos-trio-diamantes-oro': 'Tiara',
    'topos-brillante-bisel': 'Nieve Andina',
    'topos-esmeralda-cuadrada-mini-oro': 'Chivor',
    'topos-esmeralda-oval-bisel-oro': 'Bosque',
    'aretes-cuatro-aros-oro': 'Ondas',
  };
  PRODUCTS.forEach(function (p) {
    var nuevo = NOMBRES[p.id];
    if (!nuevo) return;
    var viejo = p.name.replace(/\s*\(provisional\)/, '');
    var cambiar = function (t) { return (t || '').split(p.name).join(nuevo).split(viejo).join(nuevo); };
    p.desc = cambiar(p.desc);
    if (p.gallery) p.gallery = p.gallery.map(function (g) { return { src: g.src, alt: cambiar(g.alt) }; });
    p.name = nuevo;
  });
})();

/* Guatavita, Margarita, Sirio y Ondas: foto con modelo. */
(function () {
  ['pulsera-ovalo-halo-esmeralda', 'pulsera-flor-verde-esmeralda', 'pulsera-estrella-esmeralda', 'aretes-cuatro-aros-oro'].forEach(function (id) {
    var p = PRODUCTS.find(function (x) { return x.id === id; });
    if (!p) return;
    var src = 'assets/images/products/' + id + '/' + id + '-modelo.png';
    p.gallery = (p.gallery || [{ src: p.img, alt: p.name }]).filter(function (g) { return g.src !== src; }).concat([{ src: src, alt: p.name }]);
  });
})();

/* Cadenas Cascada Dorada y Jardín de Oro: foto con modelo y detalle. */
(function () {
  var NUEVAS = { 'cadena-oro-rombos-borla': ['angulo-2', 'modelo'], 'cadena-oro-flores': ['modelo'] };
  Object.keys(NUEVAS).forEach(function (id) {
    var p = PRODUCTS.find(function (x) { return x.id === id; });
    if (!p) return;
    NUEVAS[id].forEach(function (n) {
      var src = 'assets/images/products/' + id + '/' + id + '-' + n + '.png';
      if (!p.gallery.some(function (g) { return g.src === src; })) p.gallery = p.gallery.concat([{ src: src, alt: p.name }]);
    });
  });
})();

/* Armonía Natural (antes SOLENNE): portada pedida por el cliente y foto de modelo nueva. */
(function () {
  var p = PRODUCTS.find(function (x) { return x.id === 'solenne-plata'; });
  if (!p) return;
  var base = 'assets/images/products/solenne/';
  p.img = base + 'solenne-angulo-1.png';
  p.gallery = [
    { src: p.img, alt: 'Anillo Armonía Natural, vista frontal' },
    { src: base + 'solenne-angulo-2.png', alt: 'Anillo Armonía Natural, otro ángulo' },
    { src: base + 'solenne-modelo-v2.png', alt: 'Anillo Armonía Natural en la mano de una modelo' }
  ];
})();

/* Cabecera de categoría (banner + texto de entrada). 'banner' vacío = solo el texto, sin imagen.
   Banner recomendado: 2072 × 759 px, igual que el del Home y el de plata.
   El banner de dijes dice "Plata 925", por eso solo se usa en la página de Plata. */
/* Cadenas de oro: sección propia dentro de "Dijes y cadenas" (banner solo de oro). */
var CHAINS_HERO = {
  eyebrow: 'Colección', title: 'Cadenas de Oro 18k',
  banner: 'assets/images/home-propuesta/banner-cadenas-oro.jpg',
  alt: 'Cadenas de oro 18k de Joyería Los Andes: elegancia que te acompaña siempre',
  oro: { banner: 'assets/images/home-propuesta/banner-cadenas-oro.jpg', alt: 'Cadenas de oro 18k de Joyería Los Andes: elegancia que te acompaña siempre' },
  text: ''
};

var CATEGORY_HERO = {
  'topos': {
    banner: 'assets/images/home-propuesta/banner-topos-plata.jpg',
    alt: 'Topos en Plata de Joyería Los Andes: elegancia y brillo para tu día a día',
    oro: {
      banner: 'assets/images/home-propuesta/banner-topos-oro.jpg',
      alt: 'Topos exclusivos en oro de Joyería Los Andes: distinción y brillo en cada detalle'
    },
    eyebrow: 'Colección',
    title: 'Topos en Plata',
    text: ''
  },
  'dijes-y-cadenas': {
    banner: 'assets/images/home-propuesta/banner-dijes-925.jpg',
    alt: 'Colección de dijes y cadenas de Joyería Los Andes: dije y aretes de mariposa con esmeralda',
    oro: {
      banner: 'assets/images/home-propuesta/banner-dijes-oro.jpg',
      alt: 'Dijes exclusivos en oro de Joyería Los Andes: símbolos de estilo, fe y elegancia'
    },
    eyebrow: 'Colección',
    title: 'Dijes y Cadenas',
    text: 'Piezas delicadas con esmeraldas naturales colombianas y otras gemas elegidas por sus características especiales, para llevar cerca del corazón.'
  },
  /* Pulseras: por ahora solo hay pulseras en plata, así que el banner "Pulseras en Plata" se muestra también
     en la vista de la categoría (bannerAny). Cuando lleguen pulseras de oro, quitar bannerAny y añadir 'oro'. */
  /* Anillos de hombre: por ahora solo plata (bannerAny: el banner también sale en la vista de la categoría). */
  'anillos-de-hombre': {
    banner: 'assets/images/home-propuesta/banner-anillos-hombre.jpg',
    bannerAny: true,
    alt: 'Anillos para hombre de Joyería Los Andes: estilo, carácter y distinción en cada diseño',
    eyebrow: 'Colección',
    title: 'Anillos para Hombre',
    text: ''
  },
  'pulseras': {
    banner: 'assets/images/home-propuesta/banner-pulseras-plata.jpg',
    bannerAny: true,
    alt: 'Pulseras en Plata de Joyería Los Andes: elegancia y estilo en cada detalle',
    eyebrow: 'Colección',
    title: 'Pulseras en Plata',
    text: ''
  }
};

/* Cabecera de cada página de material. Plata usa el banner existente; Oro todavía no tiene banner (solo texto). */
var MATERIAL_HERO = {
  plata: {
    banner: 'assets/images/colecciones-en-plata.png',
    alt: 'Colecciones en Plata de Joyería Los Andes: diseños elegantes y atemporales que realzan tu estilo',
    eyebrow: 'Colecciones', title: 'Colecciones en Plata', text: ''
  },
  oro: {
    banner: '',
    alt: 'Colecciones en Oro de Joyería Los Andes',
    eyebrow: 'Colecciones', title: 'Colecciones en Oro',
    text: 'Joyas en oro de 18k con esmeraldas naturales colombianas, diamantes y otras gemas, para acompañar tus momentos más especiales.'
  }
};

var CATALOG_SUBTYPES = {
  'dijes-y-cadenas': [
    { slug: '', label: 'Todo' },
    { slug: 'dije', label: 'Dijes' },
    { slug: 'cadena', label: 'Cadenas' }
  ]
};

var CATALOG_MATERIALS = [
  { slug: '', label: 'Todo' },
  { slug: 'plata', label: 'Plata' },
  { slug: 'oro', label: 'Oro' }
];

/* 'lock' = página de un material (#/coleccion/plata o #/coleccion/oro): sin selector de material. */
var catalogState = { tipo: '', material: '', sub: '', lock: false, gem: '' };  /* gem 'esmeralda' = vista Esmeraldas Colombianas */
var lastCatalogHash = '';

/* El platino (Evora) se muestra en la página de Oro: es un metal precioso y no es plata. */
function productHasMaterial(p, material) {
  if (!material) return true;
  if (p.excludeFromMaterialPages) return false;
  var list = Array.isArray(p.material) ? p.material : [p.material];
  if (material === 'oro') return list.indexOf('oro') !== -1 || list.indexOf('platino') !== -1;
  return list.indexOf(material) !== -1;
}

/* Lee la ruta: #/coleccion (todo) · #/coleccion/<categoría> · #/coleccion/<plata|oro> (página de material). */
function syncCatalogFromHash() {
  var r = parseRoute();
  if (r.view !== 'coleccion') return;
  if (!r.arg) { catalogState.tipo = ''; catalogState.sub = ''; catalogState.material = ''; catalogState.lock = false; catalogState.gem = ''; return; }
  var isType = HOME_CATEGORIES.some(function (c) { return c.slug === r.arg; });
  if (isType) {
    if (catalogState.tipo !== r.arg) catalogState.sub = '';
    catalogState.tipo = r.arg; catalogState.material = ''; catalogState.lock = false; catalogState.gem = '';
  } else if (r.arg === 'oro' || r.arg === 'plata') {
    catalogState.tipo = ''; catalogState.sub = ''; catalogState.material = r.arg; catalogState.lock = true; catalogState.gem = '';
  } else if (r.arg === 'esmeraldas-colombianas') {
    catalogState.tipo = ''; catalogState.sub = ''; catalogState.material = ''; catalogState.lock = false; catalogState.gem = 'esmeralda';
  }
}

function rememberCatalogHash() {
  if (parseRoute().view === 'coleccion') lastCatalogHash = location.hash;
}

/* Vista "Todas": una sección por categoría, en el orden de HOME_CATEGORIES. El banner de una categoría
   (dijes) se antepone a sus piezas, pero solo en la página de Plata, porque dice "Plata 925". */
function renderCatalogGroups(container, items) {
  container.innerHTML = '';
  function addSection(id, name, cfg, list, keepEmpty) {
    if (!list.length && !keepEmpty) return;
    /* Banner de la sección: el de plata en la página de Plata, el de oro (cfg.oro) en la página de Oro, y el de
       las categorías con bannerAny también en "Todas". */
    var bn = '', balt = '', btitle = name;
    if (cfg) {
      if (cfg.banner && ((cfg.material || 'plata') === catalogState.material || (cfg.bannerAny && !catalogState.material))) { bn = cfg.banner; balt = cfg.alt; btitle = cfg.title; }
      else if (catalogState.material === 'oro' && cfg.oro && cfg.oro.banner) { bn = cfg.oro.banner; balt = cfg.oro.alt; }
    }
    var withBanner = !!bn;
    var section = document.createElement('section');
    section.className = 'catalog-group';
    section.id = 'grupo-' + id;
    section.setAttribute('aria-label', name);
    section.innerHTML = withBanner
      ? '<img class="catalog-hero-banner catalog-group-banner" src="' + bn + '" alt="' + balt + '"' + (cfg.bannerAny ? ' width="2172" height="724"' : ' loading="lazy"') + ' decoding="async">' +
        '<div class="catalog-hero-copy has-banner"><h3 class="visually-hidden">' + btitle + '</h3>' +
        (cfg.text ? '<p class="catalog-hero-text">' + cfg.text + '</p>' : '') + '</div>'
      : '<div class="catalog-group-head"><h3 class="catalog-group-title">' + name + '</h3><span class="gold-rule" aria-hidden="true"></span></div>';
    var grid = document.createElement('div');
    grid.className = 'product-grid catalog-results';
    section.appendChild(grid);
    /* Video de argollas matrimoniales: solo en la sección Argollas de la página de Oro, sobre las tarjetas. */
    if (id === 'argollas' && catalogState.material === 'oro') {
      var vf = document.createElement('div');
      vf.className = 'home-video-frame section-video';
      vf.innerHTML = '<img class="home-video-poster" src="assets/images/home-propuesta/argollas-video-poster.jpg" alt="Argollas matrimoniales de oro de Joyería Los Andes" width="1280" height="720" loading="lazy" decoding="async">' +
        '<button class="home-video-play" type="button" data-src="assets/videos/argollas-los-andes-v2.mp4" data-poster="assets/images/home-propuesta/argollas-video-poster.jpg" aria-label="Reproducir el video de argollas matrimoniales"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg><span>Ver video</span></button>';
      section.insertBefore(vf, grid);
    }
    container.appendChild(section);
    if (list.length) renderProductCards(grid, list);
    else {
      /* Categoría con banner pero sin piezas cargadas todavía (Pulseras): se muestra el banner y un aviso. */
      var soon = document.createElement('p');
      soon.className = 'catalog-soon';
      soon.textContent = 'Estamos preparando esta colección. Pronto verás aquí nuevas piezas.';
      section.appendChild(soon);
    }
  }
  HOME_CATEGORIES.forEach(function (c) {
    var cfgC = CATEGORY_HERO[c.slug];
    var list = items.filter(function (p) { return (p.tipo === c.slug || p.tambien === c.slug) && !(p.coleccion && COLLECTION_HERO[p.coleccion].material === catalogState.material); });
    var chains = [];
    if (c.slug === 'dijes-y-cadenas') {
      /* Las cadenas van en su propia sección (con su banner) justo después de los dijes. */
      chains = list.filter(function (p) { return p.subtipo === 'cadena'; });
      list = list.filter(function (p) { return p.subtipo !== 'cadena'; });
    }
    /* Pulseras: hoy solo existe su banner "en Plata"; aparece en la página de Plata y en "Todas", no en Oro ni con filtro de esmeralda. */
    var keep = c.slug === 'pulseras' && cfgC && cfgC.bannerAny && catalogState.material !== 'oro' && !catalogState.gem;
    /* La argolla ETERNIDAD va de última, junto a los anillos de hombre. */
    if (c.slug === 'anillos-de-hombre') list = list.slice().sort(function (a, b) { return (a.id === 'eternidad-plata') - (b.id === 'eternidad-plata'); });
    addSection(c.slug, c.name, cfgC, list, keep);
    /* Colección Hombre va justo después de Anillos de hombre. */
    if (c.slug === 'anillos-de-hombre' && catalogState.material === 'plata') addSection('hombre', COLLECTION_HERO.hombre.title, COLLECTION_HERO.hombre, items.filter(function (p) { return p.coleccion === 'hombre'; }));
    if (chains.length) addSection('cadenas', 'Cadenas', CHAINS_HERO, chains);
  });
  /* Colecciones propias del material (p. ej. Oro Blanco en la página de Oro), al final. */
  Object.keys(COLLECTION_HERO).forEach(function (k) {
    var cfg = COLLECTION_HERO[k];
    if (cfg.material !== catalogState.material || k === 'hombre') return;
    addSection(k, cfg.title, cfg, items.filter(function (p) { return p.coleccion === k; }));
  });
}

/* ---------- Menú de salto (páginas de Plata y Oro) ----------
   Enlaces fijos bajo el encabezado que llevan a cada categoría de la página; resalta la que se está viendo. */
var jumpObserver = null;
function renderJumpNav() {
  var nav = document.getElementById('catalog-jump');
  var groupsEl = document.getElementById('catalog-groups');
  if (!nav || !groupsEl) return;
  if (jumpObserver) { jumpObserver.disconnect(); jumpObserver = null; }
  var sections = catalogState.lock && !catalogState.tipo ? [].slice.call(groupsEl.querySelectorAll('.catalog-group')) : [];
  nav.hidden = sections.length < 2;
  if (nav.hidden) { nav.innerHTML = ''; return; }
  nav.innerHTML = '<div class="catalog-jump-row">' + sections.map(function (s) {
    return '<a class="catalog-jump-link" href="#' + s.id + '" data-jump="' + s.id + '">' + s.getAttribute('aria-label') + '</a>';
  }).join('') + '</div>';
  if ('IntersectionObserver' in window) {
    jumpObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        nav.querySelectorAll('.catalog-jump-link').forEach(function (a) {
          var on = a.dataset.jump === en.target.id;
          a.classList.toggle('is-active', on);
          if (on) {
            a.setAttribute('aria-current', 'true');
            var row = a.parentNode;
            if (row.scrollWidth > row.clientWidth) row.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' });
          } else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    sections.forEach(function (s) { jumpObserver.observe(s); });
  }
}

function applyCatalog() {
  var results = document.getElementById('catalog-results');
  if (!results) return;
  rememberCatalogHash();
  var items = PRODUCTS.filter(function (p) {
    return p.tipo && (!catalogState.tipo || p.tipo === catalogState.tipo || p.tambien === catalogState.tipo) &&
      productHasMaterial(p, catalogState.material) &&
      (!catalogState.gem || p.esmeralda) &&
      (!catalogState.sub || p.subtipo === catalogState.sub);
  });
  /* Orden: primero las piezas de oro y después las de plata, sin mezclar; dentro de cada material, primero las
     de la vitrina del Home (en su orden) y luego el resto en el orden en que se cargaron. */
  var showcaseOrder = GOLD_SHOWCASE_IDS.concat(SILVER_SHOWCASE_IDS);
  function sortKey(p) {
    var mats = Array.isArray(p.material) ? p.material : [p.material];
    var onlySilver = mats.indexOf('plata') !== -1 && mats.indexOf('oro') === -1 && mats.indexOf('platino') === -1;
    var show = showcaseOrder.indexOf(p.id);
    return [onlySilver ? 1 : 0, show === -1 ? 99 : show, PRODUCTS.indexOf(p)];
  }
  items.sort(function (a, b) {
    var ka = sortKey(a), kb = sortKey(b);
    return ka[0] - kb[0] || ka[1] - kb[1] || ka[2] - kb[2];
  });
  /* Sin categoría elegida ("Todas"): las piezas se agrupan por categoría, cada una con su encabezado
     (y su banner, si lo tiene) para que no se vean mezcladas. Con una categoría elegida: una sola cuadrícula. */
  var grouped = !catalogState.tipo && !catalogState.sub;
  var groupsEl = document.getElementById('catalog-groups');
  if (grouped) {
    renderCatalogGroups(groupsEl, items);
    results.innerHTML = '';
    results.hidden = true;
    groupsEl.hidden = items.length === 0;
  } else {
    renderProductCards(results, items);
    groupsEl.innerHTML = '';
    groupsEl.hidden = true;
    results.hidden = items.length === 0;
  }
  renderCatalogExtras();
  renderJumpNav();

  var empty = document.getElementById('catalog-empty');
  empty.hidden = items.length > 0;
  document.getElementById('catalog-count').textContent =
    items.length ? items.length + (items.length === 1 ? ' pieza' : ' piezas') : '';

  document.querySelectorAll('[data-filter-material]').forEach(function (b) {
    var on = b.dataset.filterMaterial === catalogState.material;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
}

/* Qué cabecera mostrar: dijes (banner solo en Plata) > cabecera del material > ninguna. */
function currentHero() {
  if (catalogState.gem) return { cfg: EMERALD_HERO, banner: '', isCategory: false };
  /* Dijes y cadenas con el filtro "Cadenas": cabecera propia de las cadenas de oro. */
  if (catalogState.tipo === 'dijes-y-cadenas' && catalogState.sub === 'cadena') return { cfg: CHAINS_HERO, banner: CHAINS_HERO.banner, isCategory: true };
  var cat = CATEGORY_HERO[catalogState.tipo];
  if (cat && (catalogState.material === 'plata' || !catalogState.lock)) {
    var oroHero = catalogState.material === 'oro' && cat.oro;
    return {
      cfg: oroHero ? Object.assign({}, cat, cat.oro) : cat,
      banner: (catalogState.material === 'plata' || (cat.bannerAny && !catalogState.material)) ? cat.banner : (oroHero ? cat.oro.banner : ''),
      isCategory: true
    };
  }
  var mat = MATERIAL_HERO[catalogState.material];
  if (mat) return { cfg: mat, banner: mat.banner, isCategory: false, slider: catalogState.material === 'oro' && catalogState.lock };
  return null;
}

/* ---------- Slider de la página Colecciones en Oro ----------
   Cada diapositiva es un banner terminado (texto incluido en la imagen). Medidas: 1920 × 640 px (computador) y
   1920 × 1920 px (celular). 'movil' = ruta de la versión de celular; mientras no exista, el celular usa la de computador. */
var GOLD_BANNERS = [
  { pc: 'assets/images/home-propuesta/slider-oro-2-pc', movil: '', alt: 'Colección de Oro de Joyería Los Andes: elegancia que ilumina cada momento, con joyas en oro de 18k y esmeraldas' }
];

var GOLD_TRUST = [
  { label: 'Oro de 18k', svg: '<circle cx="12" cy="15" r="6"/><path d="M9 6.5 12 3l3 3.5"/><path d="M9.5 15.5l1.7 1.7 3.3-3.6"/>' },
  { label: 'Esmeraldas naturales colombianas', svg: '<path d="M7 3h10l4 5-9 13L3 8z"/><path d="M3 8h18M9 3l3 5 3-5M12 8v13"/>' },
  { label: 'Diseño a la medida', svg: '<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 013 3L8 19z"/><path d="M14.5 6.5l3 3"/>' },
  { label: 'Envíos a nivel nacional e internacional', svg: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>' }
];

var goldSliderTimer = null;

/* Slider de la página Servicios: mismas medidas (1920 × 640 px) y mismo componente que el de Oro. */
var SERVICES_BANNERS = [
  { pc: 'assets/images/home-propuesta/slider-servicios-1-pc', movil: '', alt: 'Restauración de joyas en Joyería Los Andes: recupera su brillo original, ajustes y mantenimiento, conserva su valor y belleza' },
  { pc: 'assets/images/home-propuesta/slider-servicios-2-pc', movil: '', alt: 'Ajuste de talla en Joyería Los Andes: adaptamos tus anillos para un ajuste perfecto' },
  { pc: 'assets/images/home-propuesta/slider-servicios-3-pc', movil: '', alt: 'Asesoría personalizada en Joyería Los Andes: te acompañamos en la elección de la joya ideal para cada ocasión' },
  { pc: 'assets/images/home-propuesta/slider-servicios-4-pc', movil: '', alt: 'Grabados personalizados en Joyería Los Andes: mensajes y fechas especiales para convertir cada joya en un recuerdo único' },
  { pc: 'assets/images/home-propuesta/slider-servicios-5-pc', movil: '', alt: 'Diseño personalizado en Joyería Los Andes: creamos joyas únicas diseñadas exclusivamente para cada cliente' }
];

function goldSliderHTML(banners, label) {
  banners = banners || GOLD_BANNERS;
  var n = banners.length;
  var slides = banners.map(function (s, i) {
    var pic = '<picture>' +
        (s.movil ? '<source media="(max-width: 767px)" srcset="' + s.movil + '.webp" type="image/webp"><source media="(max-width: 767px)" srcset="' + s.movil + '.jpg">' : '') +
        '<source srcset="' + s.pc + '.webp" type="image/webp">' +
        '<img src="' + s.pc + '.jpg" alt="' + s.alt + '" width="1920" height="640" decoding="async"' + (i ? ' loading="lazy"' : ' fetchpriority="high"') + '>' +
      '</picture>';
    /* Con "href" la diapositiva es un enlace a su colección ("jump" = sección de la página a la que se baja). */
    if (s.href) pic = '<a class="gs-link" href="' + s.href + '"' + (s.jump ? ' data-jump-group="' + s.jump + '"' : '') + (i ? ' tabindex="-1"' : '') + '>' + pic + '</a>';
    return '<article class="gs-slide" role="group" aria-roledescription="diapositiva" aria-label="' + (i + 1) + ' de ' + n + '"' + (i ? ' aria-hidden="true"' : '') + '>' + pic + '</article>';
  }).join('');
  var controls = n > 1
    ? '<button type="button" class="gs-arrow gs-prev" aria-label="Anterior"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>' +
      '<button type="button" class="gs-arrow gs-next" aria-label="Siguiente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>' +
      '<div class="gs-dots">' + banners.map(function (s, i) {
        return '<button type="button" class="gs-dot' + (i ? '' : ' is-active') + '" data-gs-dot="' + i + '" aria-label="Ir al banner ' + (i + 1) + '"></button>';
      }).join('') + '</div>'
    : '';
  return '<section class="gold-slider" aria-roledescription="carrusel" aria-label="' + (label || 'Colecciones en Oro') + '">' +
      '<div class="gs-viewport"><div class="gs-track">' + slides + '</div></div>' + controls + '</section>';
}

function goldTrustHTML() {
  return '<ul class="gold-trust">' + GOLD_TRUST.map(function (g) {
    return '<li><svg viewBox="0 0 24 24" aria-hidden="true">' + g.svg + '</svg><span>' + g.label + '</span></li>';
  }).join('') + '</ul>';
}

/* own = true: slider independiente (Servicios), con su propio temporizador; no se detiene al cambiar de página. */
function initGoldSlider(root, own) {
  var tid = null;
  if (!own) clearInterval(goldSliderTimer);
  var box = root.querySelector('.gold-slider');
  if (!box) return;
  var track = box.querySelector('.gs-track');
  var slides = box.querySelectorAll('.gs-slide');
  var dots = box.querySelectorAll('.gs-dot');
  var n = slides.length, cur = 0, paused = false;
  if (n < 2) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function go(i) {
    cur = (i + n) % n;
    track.style.transform = 'translateX(' + (-cur * 100) + '%)';
    slides.forEach(function (s, k) {
      var on = k === cur;
      if (on) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true');
      var lnk = s.querySelector('a.gs-link'); if (lnk) lnk.tabIndex = on ? 0 : -1;
      
    });
    dots.forEach(function (d, k) { d.classList.toggle('is-active', k === cur); });
  }
  box.querySelector('.gs-prev').addEventListener('click', function () { go(cur - 1); });
  box.querySelector('.gs-next').addEventListener('click', function () { go(cur + 1); });
  dots.forEach(function (d) { d.addEventListener('click', function () { go(Number(d.dataset.gsDot)); }); });

  var x0 = null;
  box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; paused = true; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (x0 !== null) { var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1)); }
    x0 = null; setTimeout(function () { paused = false; }, 6000);
  });
  box.addEventListener('mouseenter', function () { paused = true; });
  box.addEventListener('mouseleave', function () { paused = false; });
  box.addEventListener('focusin', function () { paused = true; });
  box.addEventListener('focusout', function () { paused = false; });

  if (!reduce) {
    tid = setInterval(function () {
      if (!document.body.contains(box)) { clearInterval(tid); return; }
      if (!box.offsetParent) { if (!own) clearInterval(tid); return; }
      if (!paused && !document.hidden) go(cur + 1);
    }, Number(box.dataset.interval) || 5600);
    if (!own) goldSliderTimer = tid;
  }
}

/* Carrusel de banners del Home (reemplaza el banner único). Mismas medidas que los demás: 1920 × 640 px. */
var HOME_BANNERS = [
  { pc: 'assets/images/home-propuesta/home-slider-navidad', movil: '', href: '#/coleccion', alt: 'Navidad en Joyería Los Andes: joyas que celebran tus momentos' },
  { pc: 'assets/images/home-propuesta/home-slider-v2-1', movil: '', href: '#/coleccion', alt: 'Los Andes Joyería. Descubre colecciones únicas hechas a mano. Cada joya, una historia que contar.' },
  { pc: 'assets/images/home-propuesta/home-slider-v2-2', movil: '', href: '#/coleccion/oro', alt: 'Colección de Oro de Joyería Los Andes: elegancia que ilumina cada momento' },
  { pc: 'assets/images/home-propuesta/home-slider-v2-3', movil: '', href: '#/coleccion/plata', alt: 'Colecciones en Plata de Joyería Los Andes: diseños elegantes y atemporales que realzan tu estilo' },
  { pc: 'assets/images/home-propuesta/home-slider-v2-4', movil: '', href: '#/coleccion/anillos-de-hombre', alt: 'Anillos para hombre de Joyería Los Andes: estilo, carácter y distinción en cada diseño' },
  { pc: 'assets/images/home-propuesta/home-slider-v3-5', movil: '', href: '#/servicios', alt: 'Diseño personalizado en Joyería Los Andes: creamos joyas únicas diseñadas exclusivamente para cada cliente' }
];

document.addEventListener('DOMContentLoaded', function () {
  var home = document.getElementById('home-slider');
  if (!home) return;
  home.innerHTML = goldSliderHTML(HOME_BANNERS, 'Joyería Los Andes');
  var box = home.querySelector('.gold-slider');
  box.classList.add('is-home');
  box.dataset.interval = '7000';
  /* Proporción de los banners del Home (el de Plata se ve completo) y carga de todas las diapositivas desde el
     inicio: así, al pasar de una a otra, la siguiente ya está lista y no aparece en blanco de golpe. */
  [].forEach.call(box.querySelectorAll('img'), function (im) { im.setAttribute('height', '703'); im.loading = 'eager'; });
  initGoldSlider(home, true);
});

/* Enlaces a una sección concreta de la página de Plata u Oro (franjas del Home y carrusel):
   se abre la página del material y se baja hasta esa categoría. */
document.addEventListener('click', function (e) {
  var a = e.target.closest('[data-jump-group]');
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
  e.preventDefault();
  var route = a.getAttribute('href');
  var slug = a.dataset.jumpGroup;
  var navigating = location.hash.indexOf(route) !== 0;
  if (navigating) location.hash = route;
  function go() {
    var el = document.getElementById('grupo-' + slug);
    if (!el || el.offsetParent === null) return false;
    var hh = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'), 10) || 64;
    window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - hh - 64), behavior: 'smooth' });
    return true;
  }
  var tries = 0;
  (function attempt() {
    if (!go() && tries++ < 40) return setTimeout(attempt, 100);
    if (navigating) setTimeout(go, 900);
  })();
});

document.addEventListener('DOMContentLoaded', function () {
  var root = document.getElementById('services-slider');
  if (!root) return;
  root.innerHTML = goldSliderHTML(SERVICES_BANNERS, 'Servicios');
  initGoldSlider(root, true);
});

/* Banner de Esmeraldas Colombianas, sobre su encabezado. Mismo comportamiento que el de Regalos:
   escritorio con la imagen completa (botón pulsable); por debajo de 900px, las gemas y los textos en HTML. */
function emeraldBannerHTML() {
  var dir = 'assets/images/home-propuesta/regalos/';
  return '<div class="gift-banner gem-banner">' +
    '<picture><source media="(max-width: 899px)" srcset="' + dir + 'banner-esmeraldas-movil.webp" width="1205" height="778">' +
    '<img src="' + dir + 'banner-esmeraldas.webp" width="1920" height="739" decoding="async" ' +
      'alt="Joyería Los Andes · Colecciones. Esmeraldas Colombianas: la riqueza de nuestra tierra en una gema única."></picture>' +
    '<button type="button" class="gift-banner-hit" data-gem-scroll aria-label="Descubre nuestras colecciones"></button>' +
    '<div class="gift-banner-copy"><p class="gift-banner-eyebrow">Joyería Los Andes · Colecciones</p>' +
      '<p class="gift-banner-text">La riqueza de nuestra tierra en una gema única.</p>' +
      '<button type="button" class="gift-banner-btn" data-gem-scroll>Descubre nuestras colecciones <span aria-hidden="true">→</span></button></div>' +
  '</div>';
}
document.addEventListener('click', function (e) {
  if (!e.target.closest('[data-gem-scroll]')) return;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelector('.catalog-filters').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
});

/* Cabecera, chips de categoría, subfiltro y pie de la selección actual. */
function renderCatalogExtras() {
  var h = currentHero();
  var index = document.getElementById('collections-index');
  var hero = document.getElementById('catalog-hero');
  var types = document.getElementById('catalog-types');
  var matRow = document.getElementById('catalog-material');
  var sub = document.getElementById('catalog-sub');
  var foot = document.getElementById('catalog-footer');
  index.classList.toggle('has-category-hero', !!h);

  hero.hidden = !h;
  if (h && h.slider && hero.dataset.kind === 'oro-slider') {
    /* El slider ya está montado: no se reinicia al cambiar de filtro. */
  } else if (h && h.slider) {
    clearInterval(goldSliderTimer);
    hero.dataset.kind = 'oro-slider';
    hero.innerHTML = goldSliderHTML() +
      '<div class="catalog-hero-copy gs-intro"><h2 class="visually-hidden">' + h.cfg.title + '</h2><p class="catalog-hero-text">' + h.cfg.text + '</p></div>' + goldTrustHTML();
    initGoldSlider(hero);
  } else if (h) {
    clearInterval(goldSliderTimer);
    hero.dataset.kind = '';
    var cfg = h.cfg;
    hero.innerHTML =
      (catalogState.gem ? emeraldBannerHTML() : '') +
      (h.banner ? '<img class="catalog-hero-banner" src="' + h.banner + '" alt="' + cfg.alt + '" decoding="async">' : '') +
      '<div class="catalog-hero-copy' + (h.banner ? ' has-banner' : '') + '">' +
      (h.banner
        ? '<h2 class="visually-hidden">' + cfg.title + '</h2>'
        : '<p class="eyebrow">' + cfg.eyebrow + '</p><h2 class="catalog-hero-title">' + cfg.title + '</h2><span class="gold-rule" aria-hidden="true"></span>') +
      (cfg.text ? '<p class="catalog-hero-text">' + cfg.text + '</p>' : '') + '</div>';
  } else {
    clearInterval(goldSliderTimer);
    hero.dataset.kind = '';
    hero.innerHTML = '';
  }

  /* En la página de un material solo se listan las categorías que tienen piezas en ese material. */
  var cats = HOME_CATEGORIES.filter(function (c) {
    return !catalogState.lock || PRODUCTS.some(function (p) {
      return p.tipo === c.slug && productHasMaterial(p, catalogState.material);
    });
  });
  types.innerHTML = [{ slug: '', name: 'Todas' }].concat(cats.map(function (c) { return { slug: c.slug, name: c.name }; }))
    .map(function (c) {
      var on = c.slug === catalogState.tipo;
      return '<button type="button" class="chip' + (on ? ' is-active' : '') + '" data-filter-tipo="' + c.slug + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + c.name + '</button>';
    }).join('');

  matRow.hidden = catalogState.lock;
  types.hidden = catalogState.lock && !catalogState.tipo;

  var subs = CATALOG_SUBTYPES[catalogState.tipo];
  sub.hidden = !subs;
  sub.innerHTML = subs ? subs.map(function (s) {
    var on = s.slug === catalogState.sub;
    return '<button type="button" class="chip chip-sub' + (on ? ' is-active' : '') + '" data-filter-sub="' + s.slug + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + s.label + '</button>';
  }).join('') : '';

  foot.hidden = !CATEGORY_HERO[catalogState.tipo];
}

/* Reemplaza la página Colección de app.js (solo en esta propuesta): una cuadrícula con filtros. */
renderCollectionsIndex = function () {
  var root = document.getElementById('collection-grid');
  root.className = 'catalog-browser';
  var materialChips = CATALOG_MATERIALS.map(function (m) {
    return '<button type="button" class="chip chip-material" data-filter-material="' + m.slug + '" aria-pressed="false">' + m.label + '</button>';
  }).join('');
  var waText = encodeURIComponent('Hola, me interesa esta colección. ¿Me pueden dar información?');
  var customWa = encodeURIComponent('Hola, me gustaría diseñar una joya a medida. ¿Me pueden asesorar?');
  root.innerHTML =
    '<div class="catalog-hero" id="catalog-hero" hidden></div>' +
    '<div class="catalog-filters">' +
      '<div class="chip-row" id="catalog-types" role="group" aria-label="Categoría"></div>' +
      '<div class="chip-row chip-row-material" id="catalog-material" role="group" aria-label="Material">' + materialChips + '</div>' +
      '<div class="chip-row chip-row-sub" id="catalog-sub" role="group" aria-label="Tipo de pieza" hidden></div>' +
    '</div>' +
    '<nav class="catalog-jump" id="catalog-jump" aria-label="Ir a una categoría" hidden></nav>' +
    '<p class="catalog-count" id="catalog-count" aria-live="polite"></p>' +
    '<div class="product-grid catalog-results" id="catalog-results"></div>' +
    '<div class="catalog-groups" id="catalog-groups" hidden></div>' +
    '<div class="catalog-empty" id="catalog-empty" hidden>' +
      '<p class="catalog-empty-title">Estamos preparando esta colección</p>' +
      '<p class="catalog-empty-text">Pronto verás aquí nuevas piezas. Si buscas algo en especial, con gusto te asesoramos.</p>' +
      '<a class="btn btn-primary" href="https://wa.me/' + WHATSAPP_NUMBER + '?text=' + waText + '" target="_blank" rel="noopener">Consultar por WhatsApp</a>' +
    '</div>' +
    '<div class="catalog-footer" id="catalog-footer" hidden>' +
      '<p class="catalog-footer-text">¿Buscas algo distinto? Creamos joyas únicas diseñadas exclusivamente para cada cliente.</p>' +
      '<div class="catalog-footer-actions">' +
        '<a class="btn btn-primary" href="https://wa.me/' + WHATSAPP_NUMBER + '?text=' + customWa + '" target="_blank" rel="noopener">Diseña tu joya</a>' +
        '<a class="secondary-link" href="#/servicios">Conoce nuestra esencia <span class="secondary-link-arrow">→</span></a>' +
      '</div>' +
    '</div>';

  root.addEventListener('click', function (e) {
    var j = e.target.closest('[data-jump]');
    if (j) {
      e.preventDefault();
      var target = document.getElementById(j.dataset.jump);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    var t = e.target.closest('[data-filter-tipo]');
    var m = e.target.closest('[data-filter-material]');
    var s = e.target.closest('[data-filter-sub]');
    if (t) {
      catalogState.tipo = t.dataset.filterTipo;
      catalogState.sub = '';
      /* En la página de un material la dirección se mantiene (#/coleccion/plata); en el resto sigue la categoría. */
      if (!catalogState.lock && !catalogState.gem) history.replaceState(null, '', catalogState.tipo ? '#/coleccion/' + catalogState.tipo : '#/coleccion');
    } else if (s) {
      catalogState.sub = s.dataset.filterSub;
    } else if (m) {
      catalogState.material = m.dataset.filterMaterial;
    } else { return; }
    applyCatalog();
  });

  syncCatalogFromHash();
  applyCatalog();
};

/* Resalta en el menú la página de material activa (los enlaces de Plata y Oro no usan data-nav). */
function updateMaterialNav() {
  var r = parseRoute();
  var active = (r.view === 'coleccion' && (r.arg === 'plata' || r.arg === 'oro')) ? r.arg : '';
  document.querySelectorAll('[data-material-nav]').forEach(function (el) {
    var on = el.dataset.materialNav === active;
    el.classList.toggle('active', on);
    if (on) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
  });
}
window.addEventListener('hashchange', function () { syncCatalogFromHash(); applyCatalog(); updateMaterialNav(); });

/* "Esmeraldas Colombianas" (EVA, Home, #/coleccion/esmeraldas-colombianas) ya no abre la colección antigua de
   app.js (3 piezas): muestra el catálogo con todo lo que lleva esmeralda. El resto de colecciones no cambia. */
var baseOpenCollection = openCollection;
/* Banners de Compromiso y Argollas, sobre el encabezado de su colección (mismo formato que Regalos y Esmeraldas). */
var RING_BANNERS = {
  'Anillos de Compromiso': { key: 'compromiso', mw: 840, mh: 779, h: 740, button: 'Descubre nuestras colecciones',
    text: 'El inicio de una historia para toda la vida.' },
  'Argollas de Matrimonio': { key: 'argollas', mw: 900, mh: 778, h: 739, button: 'Descubre la colección',
    text: 'El símbolo eterno de su unión.' }
};
function toggleRingBanner(name) {
  Object.keys(RING_BANNERS).forEach(function (n) {
    var c = RING_BANNERS[n], on = n === name, box = document.getElementById(c.key + '-banner');
    if (!box) {
      if (!on) return;
      var src = 'assets/images/home-propuesta/regalos/banner-' + c.key;
      box = document.createElement('div');
      box.id = c.key + '-banner';
      box.className = 'gift-banner ring-banner ' + c.key + '-banner';
      box.innerHTML = '<picture><source media="(max-width: 899px)" srcset="' + src + '-movil.webp" width="' + c.mw + '" height="' + c.mh + '">' +
        '<img src="' + src + '.webp" width="1920" height="' + c.h + '" decoding="async" alt="Joyería Los Andes · Colecciones. ' + n + ': ' + c.text + '"></picture>' +
        '<button type="button" class="gift-banner-hit" data-ring-scroll aria-label="' + c.button + '"></button>' +
        '<div class="gift-banner-copy"><p class="gift-banner-eyebrow">Joyería Los Andes · Colecciones</p>' +
          '<p class="gift-banner-text">' + c.text + '</p>' +
          '<button type="button" class="gift-banner-btn" data-ring-scroll>' + c.button + ' <span aria-hidden="true">→</span></button></div>';
      var intro = document.querySelector('#collection-detail > .collection-intro');
      intro.parentNode.insertBefore(box, intro);
    }
    box.hidden = !on;
  });
}
document.addEventListener('click', function (e) {
  if (!e.target.closest('[data-ring-scroll]')) return;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById('collection-products').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
});

var GRADO_IDS = ['anillo-hombre-rectangular-plata', 'anillo-oro-16', 'anillo-hombre-ovalo-plata'];
/* Única argolla matrimonial con fotos propias (las carpetas "ARGOLLAS" del cliente son candongas). */
var ARGOLLAS_IDS = ['eternidad-plata', 'argollas-matrimonio-plata', 'argollas-matrimonio-oro'];
var ARGOLLAS_DIR = 'assets/images/home-propuesta/argollas-matrimonio/';
/* Tarjetas enviadas por el cliente (plata 925 y oro amarillo). Sin precio todavía. */
PRODUCTS.push(
  { id: 'argollas-matrimonio-plata', name: 'Argollas en Plata 925', category: 'Argollas de Matrimonio', price: 'Consultar precio',
    desc: 'Dos aros que dicen lo mismo sin palabras. Argollas de matrimonio en plata 925, de perfil suave y superficie satinada, para una unión sobria y elegante.',
    img: ARGOLLAS_DIR + 'plata-925.webp', specs: [['Material', 'Plata 925'], ['Diseño', 'Argollas lisas con acabado satinado']] },
  { id: 'argollas-matrimonio-oro', name: 'Argollas en Oro Amarillo', category: 'Argollas de Matrimonio', price: 'Consultar precio',
    desc: 'El clásico que nunca pasa. Argollas de matrimonio en oro amarillo, lisas y de brillo espejo, para acompañar toda una vida.',
    img: ARGOLLAS_DIR + 'oro-amarillo.webp', specs: [['Material', 'Oro amarillo'], ['Diseño', 'Argollas lisas de alto brillo']] }
);
/* Muestras genéricas de grado y de argollas: fuera de la propuesta. */
['excellence', 'prestige', 'victory', 'armony', 'eternal', 'infinity'].forEach(function (id) {
  var i = PRODUCTS.findIndex(function (x) { return x.id === id; });
  if (i > -1) PRODUCTS.splice(i, 1);
});
openCollection = function (name) {
  if (name === 'Esmeraldas Colombianas') {
    showCollectionsIndex();
    window.scrollTo(0, 0);
    return;
  }
  baseOpenCollection(name);
  toggleGiftShowcase(name === 'Regalos Especiales');
  toggleRingBanner(name);
  /* Grado y Argollas: piezas propias de la joyería en lugar de las muestras genéricas. */
  var propias = name === 'Anillos de Grado' ? GRADO_IDS : name === 'Argollas de Matrimonio' ? ARGOLLAS_IDS : null;
  if (propias) {
    renderProductCards(document.getElementById('collection-products'), propias.map(function (id) {
      return PRODUCTS.find(function (p) { return p.id === id; });
    }).filter(Boolean));
  }
  /* En esta vista, ETERNIDAD usa la tarjeta de la serie de argollas (la ficha conserva sus fotos). */
  if (name === 'Argollas de Matrimonio') {
    var img = document.querySelector('#collection-products img[alt="ETERNIDAD"]');
    if (img) img.src = ARGOLLAS_DIR + 'oro-y-plata.webp';
  }
};
/* Regalos Especiales (2026-12-21): escaparate de 12 colecciones con rutas ya existentes.
   En esta vista no se listan productos sueltos (pedido del cliente); siguen en el catálogo. */
var GIFT_DIR = 'assets/images/home-propuesta/';
var GIFT_TILES = [
  ['Anillos de mujer', 'anillos-de-mujer', 'categorias/anillos-mujer'],
  ['Anillos de hombre', 'anillos-de-hombre', 'categorias/anillos-hombre'],
  ['Argollas', 'argollas', 'categorias/argollas'],
  ['Topos', 'topos', 'categorias/topos'],
  ['Aretes y Candongas', 'aretes-y-aros', 'categorias/aretes-candongas-v2'],
  ['Dijes y cadenas', 'dijes-y-cadenas', 'categorias/dijes-cadenas'],
  ['Pulseras', 'pulseras', 'categorias/pulseras'],
  ['Colecciones en Oro', 'oro', 'regalos/oro'],
  ['Colecciones en Plata', 'plata', 'regalos/plata'],
  ['Anillos de Compromiso', 'anillos-de-compromiso', 'ocasion-compromiso'],
  ['Anillos de Grado', 'anillos-de-grado', 'ocasion-grado'],
  ['Esmeraldas Colombianas', 'esmeraldas-colombianas', 'ocasion-esmeralda']
];
function toggleGiftShowcase(on) {
  var detail = document.getElementById('collection-detail');
  detail.classList.toggle('is-gifts', on);
  var box = document.getElementById('gift-showcase');
  if (!on) { if (box) box.hidden = true; return; }
  if (!box) {
    box = document.createElement('div');
    box.id = 'gift-showcase';
    box.innerHTML =
      /* Banner: en escritorio la imagen trae sus textos y el botón (zona pulsable encima);
         en tablet y móvil se muestra el recorte de las joyas y los mismos textos en HTML. */
      '<div class="gift-banner">' +
        '<picture><source media="(max-width: 899px)" srcset="' + GIFT_DIR + 'regalos/banner-regalos-movil.webp" width="1200" height="724">' +
        '<img src="' + GIFT_DIR + 'regalos/banner-regalos.webp" width="1920" height="640" decoding="async" ' +
          'alt="Joyería Los Andes · Colecciones. Regalos que cuentan historias. Encuentra esa joya especial que convierte cada momento en un recuerdo inolvidable."></picture>' +
        '<button type="button" class="gift-banner-hit" data-gift-scroll aria-label="Descubre nuestras colecciones"></button>' +
        '<div class="gift-banner-copy"><p class="gift-banner-eyebrow">Joyería Los Andes · Colecciones</p>' +
          '<p class="gift-banner-title">Regalos que cuentan historias.</p>' +
          '<p class="gift-banner-text">Encuentra esa joya especial que convierte cada momento en un recuerdo inolvidable.</p>' +
          '<button type="button" class="gift-banner-btn" data-gift-scroll>Descubre nuestras colecciones <span aria-hidden="true">→</span></button></div>' +
      '</div>' +
      '<div class="gift-head">' +
      '<h2 class="gift-title">Regalos especiales</h2><span class="gold-rule" aria-hidden="true"></span>' +
      '<p class="gift-text">Hay detalles que se convierten en recuerdos para toda la vida.</p></div>' +
      '<div class="gift-grid">' + GIFT_TILES.map(function (g) {
        return '<a class="gift-card" href="#/coleccion/' + g[1] + '">' +
          '<img src="' + GIFT_DIR + g[2] + '.webp" alt="" width="800" height="1000" loading="lazy" decoding="async">' +
          '<span class="gift-copy"><span class="gift-name">' + g[0] + '</span>' +
          '<span class="gift-cta">Explorar <span aria-hidden="true">→</span></span></span></a>';
      }).join('') + '</div>';
    detail.insertBefore(box, document.getElementById('collection-products'));
    box.addEventListener('click', function (e) {
      if (!e.target.closest('[data-gift-scroll]')) return;
      var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      box.querySelector('.gift-grid').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
    });
  }
  box.hidden = false;
}

document.addEventListener('DOMContentLoaded', updateMaterialNav);

/* "Volver" en la ficha: regresa a la página de Plata/Oro (o categoría) de donde se vino. */
document.addEventListener('click', function (e) {
  if (!e.target.closest('#product-back')) return;
  e.preventDefault(); e.stopPropagation();
  var target = lastCatalogHash;
  if (!target) {
    var p = PRODUCTS.find(function (x) { return x.id === parseRoute().arg; });
    target = p && productHasMaterial(p, 'plata') ? '#/coleccion/plata' : '#/coleccion/oro';
  }
  location.hash = target;
}, true);

document.addEventListener('DOMContentLoaded', function () {
  var grid = document.getElementById('home-cat-grid');
  /* Solo en el Home: Aretes y Candongas se muestra en dos tarjetas (8 en total, 4 + 4).
     Ambas llevan a la misma colección; HOME_CATEGORIES no cambia (menús y filtros). */
  var tiles = [];
  HOME_CATEGORIES.forEach(function (c) {
    if (c.slug !== 'aretes-y-aros') { tiles.push(c); return; }
    tiles.push({ name: 'Aretes', slug: c.slug, img: 'assets/images/home-propuesta/categorias/aretes-candongas.webp' });
    tiles.push({ name: 'Candongas', slug: c.slug, img: c.img });
  });
  tiles.forEach(function (c) {
    var a = document.createElement('a');
    a.className = 'home-cat';
    a.href = '#/coleccion/' + c.slug;
    a.setAttribute('aria-label', 'Explorar ' + c.name);
    a.innerHTML =
      '<img src="' + c.img + '" alt="" width="900" height="1125" loading="lazy" decoding="async">' +
      '<span class="home-cat-copy"><span class="home-cat-name">' + c.name + '</span>' +
      '<span class="home-cat-cta">Explorar <span aria-hidden="true">→</span></span></span>';
    grid.appendChild(a);
  });

  /* Paso 1: bloque de confianza con los textos del cliente (ESSENCE, js/app.js). */
  var essenceGrid = document.getElementById('home-essence-grid');
  ESSENCE.forEach(function (e) {
    var card = document.createElement('div');
    card.className = 'essence-card';
    card.innerHTML =
      '<span class="essence-icon" aria-hidden="true">' + e.icon + '</span>' +
      '<div><p class="essence-name">' + e.name + '</p><p class="essence-desc">' + e.desc + '</p></div>';
    essenceGrid.appendChild(card);
  });

  renderSilverCategoryCards(document.getElementById('silver-grid'));

  renderGoldCategoryCards(document.getElementById('gold-grid'));

  /* Paso 2: WhatsApp del bloque de diseño a la medida. */
  var customText = encodeURIComponent('Hola, me gustaría crear una joya a medida. ¿Me pueden asesorar?');
  document.getElementById('custom-whatsapp').href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + customText;

  document.getElementById('eva-invite-btn').addEventListener('click', openEva);
});


/* ---------- Menús desplegables de "Colecciones en Oro" y "Colecciones en Plata" (encabezado, computador) ----------
   Se abren al pasar el cursor (o con el teclado) y llevan a cada categoría dentro de la página del material.
   Las categorías sin piezas todavía aparecen atenuadas con la etiqueta "Pronto". */
function buildMaterialDropdown(ddId, material) {
  var dd = document.getElementById(ddId);
  if (!dd) return;
  var route = '#/coleccion/' + material;
  var inCollection = function (p) { return p.coleccion && COLLECTION_HERO[p.coleccion].material === material; };
  var items = HOME_CATEGORIES.map(function (c) {
    /* Pulseras ya tiene su banner (y aviso de "en preparación") en la página de Plata: el enlace funciona aunque aún no haya piezas. */
    var showEmpty = c.slug === 'pulseras' && material === 'plata' && CATEGORY_HERO[c.slug] && CATEGORY_HERO[c.slug].bannerAny;
    return { slug: c.slug, name: c.name, has: showEmpty || PRODUCTS.some(function (p) { return p.tipo === c.slug && productHasMaterial(p, material) && !inCollection(p); }) };
  });
  /* Cadenas: tiene sección propia en la página (grupo-cadenas); se lista después de "Dijes y cadenas" si hay piezas. */
  if (PRODUCTS.some(function (p) { return p.subtipo === 'cadena' && productHasMaterial(p, material); })) {
    var after = items.map(function (it) { return it.slug; }).indexOf('dijes-y-cadenas');
    items.splice(after + 1, 0, { slug: 'cadenas', name: 'Cadenas', has: true });
  }
  Object.keys(COLLECTION_HERO).forEach(function (k) {
    var cfg = COLLECTION_HERO[k];
    if (cfg.material !== material) return;
    items.push({ slug: k, name: cfg.title, has: PRODUCTS.some(function (p) { return p.coleccion === k; }) });
  });
  var panel = document.createElement('div');
  panel.className = 'nav-dropdown-panel';
  panel.setAttribute('role', 'menu');
  panel.setAttribute('aria-label', 'Categorías en ' + material);
  panel.innerHTML = items.map(function (it) {
    return it.has
      ? '<a class="nav-dropdown-item" role="menuitem" href="' + route + '" data-jump-slug="' + it.slug + '">' + it.name + '</a>'
      : '<span class="nav-dropdown-item is-soon" role="menuitem" aria-disabled="true">' + it.name + '<small>Pronto</small></span>';
  }).join('');
  dd.appendChild(panel);

  panel.addEventListener('click', function (e) {
    var a = e.target.closest('[data-jump-slug]');
    if (!a) return;
    e.preventDefault();
    var slug = a.dataset.jumpSlug;
    var navigating = location.hash.indexOf(route) !== 0;
    if (navigating) location.hash = route;
    /* Se vuelve a buscar la sección en cada intento (la vista se redibuja al cambiar de página) y se espera a que sea visible. */
    function go() {
      var el = document.getElementById('grupo-' + slug);
      if (!el || el.offsetParent === null) return false;
      var hh = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'), 10) || 64;
      window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - hh - 64), behavior: 'smooth' });
      return true;
    }
    var tries = 0;
    (function attempt() {
      if (!go() && tries++ < 40) return setTimeout(attempt, 100);
      if (navigating) setTimeout(go, 900);
    })();
    dd.classList.add('is-closed');
    if (document.activeElement) document.activeElement.blur();
  });
  dd.addEventListener('mouseleave', function () { dd.classList.remove('is-closed'); });
}
buildMaterialDropdown('nav-oro-dropdown', 'oro');
buildMaterialDropdown('nav-plata-dropdown', 'plata');


/* ---------- Carrito de compras (propuesta) ----------
   Guarda las piezas en el navegador (localStorage), muestra un panel lateral con cantidades y total,
   y cierra el pedido por WhatsApp. El cierre vive en LA_CART.checkout(): cuando el cliente apruebe el sitio,
   ahí se conecta la pasarela de pago (tarjeta / PSE) sin tocar el resto del carrito. */
var LA_CART = (function () {
  var KEY = 'losandes-cart-v1';
  var items = [];                       // [{ id, qty }]
  try { items = JSON.parse(localStorage.getItem(KEY) || '[]').filter(function (i) { return i && i.id && i.qty > 0; }); } catch (e) { items = []; }

  function save() { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {} }
  function product(id) { return PRODUCTS.find(function (p) { return p.id === id; }); }
  function amount(p) { return /^\s*\$/.test(p.price) ? parseInt(String(p.price).replace(/\D/g, ''), 10) || 0 : 0; }
  function money(n) { return '$' + n.toLocaleString('es-CO'); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  /* Resumen breve de lo que se adquiere, armado solo con los datos de la ficha (material, piedras, medidas, disponibilidad). */
  function summary(p) {
    var rows = p.specs || [], mat = '', stones = '', dims = [];
    rows.forEach(function (r) {
      var k = String(r[0]).toLowerCase(), v = String(r[1]);
      if (/^material/.test(k)) mat = v;
      else if (/^piedra|^esmeralda|^diamante|^zafiro|^perla/.test(k) && !stones) stones = v;
      else if (/dimension|medida|^largo|^ancho|di[aá]metro|tama[nñ]o/.test(k)) dims.push(/^dimension|^medida|^tama/.test(k) ? v : r[0] + ' ' + v);
    });
    var parts = [p.category.replace(/^Joyería en /, 'En ').replace(/^En /, 'Joya en ')];
    if (mat) parts = [mat];
    if (stones) parts.push(stones.length > 70 ? stones.slice(0, 67).replace(/[ ,;]+\S*$/, '') + '…' : stones);
    if (dims.length) parts.push(dims.join(', '));
    if (p.availability) parts.push(p.availability);
    return parts.join(' · ');
  }
  function valid() { return items.filter(function (i) { return product(i.id); }); }
  function count() { return valid().reduce(function (n, i) { return n + i.qty; }, 0); }
  function totals() {
    var sum = 0, pending = 0;
    valid().forEach(function (i) { var a = amount(product(i.id)); if (a) sum += a * i.qty; else pending += i.qty; });
    return { sum: sum, pending: pending };
  }

  /* ---- interfaz ---- */
  var btn, badge, overlay, panel, list, foot, toast, toastTimer, lastFocus;

  function build() {
    btn = document.createElement('button');
    btn.className = 'cart-trigger'; btn.type = 'button';
    btn.setAttribute('aria-label', 'Abrir el carrito de compras'); btn.setAttribute('aria-haspopup', 'dialog');
    btn.innerHTML = '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.2 11.2a1.5 1.5 0 0 1-1.5 1.3H7.7a1.5 1.5 0 0 1-1.5-1.3L5 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg><span class="cart-badge" hidden>0</span>';
    badge = btn.querySelector('.cart-badge');
    var eva = document.getElementById('eva-trigger');
    eva.parentNode.insertBefore(btn, eva);
    btn.addEventListener('click', open);

    overlay = document.createElement('div');
    overlay.className = 'cart-overlay'; overlay.hidden = true;
    overlay.innerHTML =
      '<aside class="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title">' +
        '<header class="cart-head"><h2 id="cart-title">Tu carrito</h2><button class="cart-close" type="button" aria-label="Cerrar el carrito">&times;</button></header>' +
        '<div class="cart-list" id="cart-list"></div>' +
        '<footer class="cart-foot" id="cart-foot"></footer>' +
      '</aside>';
    document.body.appendChild(overlay);
    panel = overlay.querySelector('.cart-panel'); list = overlay.querySelector('#cart-list'); foot = overlay.querySelector('#cart-foot');
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    overlay.querySelector('.cart-close').addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !overlay.hidden) close(); });

    list.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cart]');
      if (!b) return;
      var id = b.dataset.id, act = b.dataset.cart;
      if (act === 'inc') change(id, 1); else if (act === 'dec') change(id, -1); else if (act === 'del') remove(id);
    });
    foot.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cart]');
      if (!b) return;
      if (b.dataset.cart === 'checkout') api.checkout();
      else if (b.dataset.cart === 'clear') { items = []; save(); refresh(); }
    });

    toast = document.createElement('div');
    toast.className = 'cart-toast'; toast.setAttribute('role', 'status'); toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
    refresh();
  }

  function render() {
    var v = valid();
    if (!v.length) {
      list.innerHTML = '<p class="cart-empty">Tu carrito está vacío.<br><span>Agrega piezas desde las colecciones y envía tu pedido por WhatsApp.</span></p>';
      foot.innerHTML = '';
      return;
    }
    list.innerHTML = v.map(function (i) {
      var p = product(i.id), a = amount(p);
      return '<article class="cart-item">' +
        '<img src="' + esc(p.img) + '" alt="" width="72" height="72" loading="lazy">' +
        '<div class="cart-item-info"><p class="cart-item-name">' + esc(p.name) + '</p>' +
          '<p class="cart-item-desc">' + esc(summary(p)) + '</p>' +
          '<p class="cart-item-price">' + (a ? money(a) : 'Pendiente de cotización') + '</p>' +
          '<div class="cart-qty"><button type="button" data-cart="dec" data-id="' + esc(p.id) + '" aria-label="Quitar una unidad de ' + esc(p.name) + '">−</button>' +
            '<span aria-live="polite">' + i.qty + '</span>' +
            '<button type="button" data-cart="inc" data-id="' + esc(p.id) + '" aria-label="Agregar una unidad de ' + esc(p.name) + '">+</button></div></div>' +
        '<button class="cart-del" type="button" data-cart="del" data-id="' + esc(p.id) + '" aria-label="Quitar ' + esc(p.name) + ' del carrito">&times;</button>' +
      '</article>';
    }).join('');
    var t = totals();
    foot.innerHTML =
      (!t.pending || t.sum ? '<div class="cart-total"><span>' + (t.pending ? 'Subtotal' : 'Total') + '</span><strong>' + money(t.sum) + '</strong></div>' : '') +
      (t.pending ? '<p class="cart-note">' + t.pending + (t.pending === 1 ? ' pieza pendiente' : ' piezas pendientes') + ' de cotización' + (t.sum ? ', no incluida' + (t.pending === 1 ? '' : 's') + ' en el subtotal' : '') + '. El valor se confirma por WhatsApp.</p>' : '') +
      '<p class="cart-note">Sujeto a disponibilidad en inventario. Te confirmamos el pedido y el envío por WhatsApp.</p>' +
      '<button class="btn btn-primary cart-checkout" type="button" data-cart="checkout">Enviar pedido por WhatsApp</button>' +
      '<button class="cart-clear" type="button" data-cart="clear">Vaciar carrito</button>';
  }

  function refresh() {
    var n = count();
    if (badge) { badge.textContent = n; badge.hidden = !n; btn.setAttribute('aria-label', 'Abrir el carrito de compras' + (n ? ' (' + n + ')' : '')); }
    if (list) render();
  }

  function say(msg) {
    if (!toast) return;
    toast.textContent = msg; toast.classList.add('is-on');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toast.classList.remove('is-on'); }, 2200);
  }

  function open() {
    lastFocus = document.activeElement;
    overlay.hidden = false; document.body.classList.add('cart-open');
    requestAnimationFrame(function () { overlay.classList.add('is-open'); });
    overlay.querySelector('.cart-close').focus();
  }
  function close() {
    overlay.classList.remove('is-open'); document.body.classList.remove('cart-open');
    setTimeout(function () { overlay.hidden = true; }, 220);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---- operaciones ---- */
  function add(id) {
    var p = product(id); if (!p) return;
    var it = items.find(function (i) { return i.id === id; });
    if (it) it.qty = Math.min(9, it.qty + 1); else items.push({ id: id, qty: 1 });
    save(); refresh(); say('«' + p.name + '» agregado al carrito');
  }
  function change(id, d) {
    var it = items.find(function (i) { return i.id === id; }); if (!it) return;
    it.qty += d;
    if (it.qty < 1) return remove(id);
    it.qty = Math.min(9, it.qty); save(); refresh();
  }
  function remove(id) { items = items.filter(function (i) { return i.id !== id; }); save(); refresh(); }

  /* Cierre del pedido. Punto de conexión de la pasarela de pago: reemplazar este método. */
  function checkoutWhatsApp() {
    var v = valid(); if (!v.length) return;
    var t = totals(), priced = [], pending = [];
    v.forEach(function (i) {
      var p = product(i.id), a = amount(p);
      var line = ['• ' + p.name, '   Cantidad: ' + i.qty];
      if (a) line.push('   Precio unitario: ' + money(a), '   Valor: ' + money(a * i.qty));
      line.push('   ' + summary(p));
      (a ? priced : pending).push(line.join('\n'));
    });
    var lines = ['Hola, quisiera enviar esta solicitud de compra a Joyería Los Andes:'];
    if (priced.length) lines.push('', priced.join('\n'));
    if (pending.length) lines.push('', 'PENDIENTES DE COTIZACIÓN:', pending.join('\n'));
    if (!t.pending) lines.push('', 'Total: ' + money(t.sum));
    else if (t.sum) lines.push('', 'Subtotal (solo piezas con precio): ' + money(t.sum), 'El total se confirma al cotizar las piezas pendientes.');
    lines.push('', 'Entiendo que esta solicitud está sujeta a confirmación de disponibilidad y condiciones comerciales. ¿Me ayudan a confirmarla?');
    window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  }

  var api = { add: add, remove: remove, open: open, close: close, count: count, checkout: checkoutWhatsApp };

  /* ---- ganchos en el catálogo y la ficha ---- */
  var baseCards = renderProductCards;
  renderProductCards = function (grid, list) {
    baseCards(grid, list);
    [].slice.call(grid.children).forEach(function (card, idx) {
      var p = list[idx]; if (!p || card.querySelector('.p-add')) return;
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'p-add'; b.textContent = 'Agregar al carrito';
      b.setAttribute('aria-label', 'Agregar ' + p.name + ' al carrito');
      b.addEventListener('click', function (e) { e.stopPropagation(); e.preventDefault(); add(p.id); });
      b.addEventListener('keydown', function (e) { e.stopPropagation(); });
      (card.querySelector('.product-copy') || card).appendChild(b);
    });
  };

  var basePopulate = populateProduct;
  populateProduct = function (id) {
    basePopulate(id);
    var actions = document.querySelector('.product-actions');
    if (!actions) return;
    var b = document.getElementById('pd-add-cart');
    if (!b) {
      b = document.createElement('button');
      b.type = 'button'; b.id = 'pd-add-cart'; b.className = 'btn btn-primary btn-add-cart';
      actions.insertBefore(b, actions.firstChild);
      b.addEventListener('click', function () { add(b.dataset.product); });
    }
    b.dataset.product = id; b.textContent = 'Agregar al carrito';
  };

  /* Si el carrito guardado contiene piezas que ya no existen, se limpian al iniciar. */
  items = valid(); save();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
  return api;
})();


/* ---------- Video de marca del Home ----------
   El archivo (assets/videos/home-los-andes-v2.mp4, ~15 MB) NO se descarga con la página: solo cuando la persona
   pulsa "Ver video" (preload none + clic). Así el Home sigue siendo liviano. */
document.addEventListener('click', function (e) {
  var btn = e.target.closest('.home-video-play');
  if (!btn) return;
  var frame = btn.closest('.home-video-frame');
  if (!frame || frame.querySelector('video')) return;
  var v = document.createElement('video');
  v.className = 'home-video-player';
  v.src = btn.dataset.src || 'assets/videos/home-los-andes-v2.mp4';
  v.poster = btn.dataset.poster || 'assets/images/home-propuesta/home-video-poster.jpg';
  v.controls = true; v.playsInline = true; v.preload = 'auto';
  v.setAttribute('aria-label', 'Video de Joyería Los Andes');
  frame.appendChild(v);
  frame.classList.add('is-playing');
  v.play().catch(function () { /* si el navegador lo bloquea, la persona usa los controles */ });
  v.addEventListener('ended', function () { frame.classList.remove('is-playing'); v.remove(); });
});


/* ---------- WhatsApp según el lugar de la tienda ----------
   Un solo mensaje según la ruta (inicio, colección o ficha) para el botón flotante y la opción de EVA. */
(function () {
  var BASE = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=';

  function currentProduct() {
    var r = parseRoute();
    return r.view === 'producto' ? PRODUCTS.find(function (p) { return p.id === r.arg; }) : null;
  }
  function productMessage(p) {
    var lines = ['Hola, estoy interesado en esta joya de Joyería Los Andes:', 'Producto: ' + p.name.replace(/\s*\(provisional\)/i, '')];
    if (/^\s*\$/.test(p.price)) lines.push('Precio publicado: ' + p.price.replace(/\s*PCO\s*$/, ''));
    lines.push('¿Podrían brindarme más información?');
    return lines.join('\n');
  }
  function collectionName(arg) {
    if (arg === 'oro' || arg === 'plata') return 'joyas en ' + (arg === 'oro' ? 'Oro' : 'Plata');
    if (arg === 'esmeraldas-colombianas') return 'Esmeraldas Colombianas';
    var known = HOME_CATEGORIES.concat(COLLECTIONS).find(function (c) { return c.slug === arg || (c.name && slugify(c.name) === arg); });
    if (known) return known.label || known.name || known.title;
    if (arg) return arg.replace(/-/g, ' ');
    var type = HOME_CATEGORIES.find(function (c) { return c.slug === catalogState.tipo; });
    if (type) return type.label || type.name || type.title;
    return catalogState.material ? collectionName(catalogState.material) : '';
  }
  function contextMessage() {
    var r = parseRoute(), p = currentProduct();
    if (p) return productMessage(p);
    if (r.view === 'coleccion') {
      var n = collectionName(r.arg);
      return 'Hola, estoy interesado en conocer más sobre ' + (n ? 'la colección de ' + n : 'las colecciones') + ' de Joyería Los Andes.';
    }
    if (r.view === 'home') return 'Hola, vengo de la página de inicio de Joyería Los Andes y quisiera más información.';
    return 'Hola, quisiera más información sobre las joyas de Joyería Los Andes.';
  }
  function url() { return BASE + encodeURIComponent(contextMessage()); }

  /* Ficha: mismo formato, con o sin precio publicado. */
  var basePopulate = populateProduct;
  populateProduct = function (id) {
    basePopulate(id);
    var p = PRODUCTS.find(function (x) { return x.id === id; });
    if (p) document.getElementById('pd-whatsapp').href = BASE + encodeURIComponent(productMessage(p));
  };

  function start() {
    var float = document.querySelector('.wa-float');
    function sync() { if (float) float.href = url(); }
    if (float) {
      ['pointerdown', 'focus', 'click'].forEach(function (ev) { float.addEventListener(ev, sync); });
      window.addEventListener('hashchange', sync);
      sync();
    }
    var wrap = document.getElementById('eva-options');
    if (wrap && !document.getElementById('eva-advisor')) {
      var b = document.createElement('button');
      b.type = 'button'; b.id = 'eva-advisor'; b.className = 'eva-option';
      b.innerHTML = '<span class="eva-option-icon" aria-hidden="true">💬</span>' +
        '<span class="eva-option-label">Hablar con un asesor</span>' +
        '<span class="eva-option-arrow" aria-hidden="true">→</span>';
      b.addEventListener('click', function () {
        window.open(url(), '_blank', 'noopener');
        closeEva();
      });
      wrap.appendChild(b);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();


/* ---------- Home: "Colecciones en Oro" como accesos por categoría ----------
   Cada tarjeta abre la página de Oro y baja hasta esa categoría (mismo salto que el menú del encabezado). */
function renderSilverCategoryCards(grid) {
  var dir = 'assets/images/home-propuesta/plata-categorias/';
  var cards = [
    { name: 'Anillos', group: 'anillos-de-mujer', img: 'anillos' },
    { name: 'Dijes y cadenas', group: 'dijes-y-cadenas', img: 'dijes-cadenas' },
    { name: 'Aretes y topos', group: 'aretes-y-aros', img: 'aretes' },
    { name: 'Pulseras', group: 'pulseras', img: 'pulseras' }
  ];
  grid.innerHTML = cards.map(function (c) {
    return '<a class="product-card category-card" href="#/coleccion/plata" data-jump-group="' + c.group + '" aria-label="Ver ' + c.name + ' en plata">' +
      '<img class="category-card-img" src="' + dir + c.img + '.webp" alt="' + c.name + ' en plata 925" width="720" height="900" loading="lazy" decoding="async">' +
      '<div class="product-copy"><p class="p-name">' + c.name + '</p>' +
        '<span class="p-btn">Ver colección <span class="p-btn-arrow">&#8594;</span></span></div></a>';
  }).join('');
}

function renderGoldCategoryCards(grid) {
  var dir = 'assets/images/home-propuesta/oro-categorias/';
  var cards = [
    { name: 'Anillos', group: 'anillos-de-mujer', img: 'anillos' },
    { name: 'Dijes y cadenas', group: 'dijes-y-cadenas', img: 'dijes-cadenas' },
    { name: 'Topos', group: 'topos', img: 'topos' },
    { name: 'Aretes y candongas', group: 'aretes-y-aros', img: 'candongas' }
  ];
  grid.innerHTML = cards.map(function (c) {
    return '<a class="product-card category-card" href="#/coleccion/oro" data-jump-group="' + c.group + '" aria-label="Ver ' + c.name + ' en oro">' +
      '<img class="category-card-img" src="' + dir + c.img + '.webp" alt="' + c.name + ' en oro de 18K" width="720" height="900" loading="lazy" decoding="async">' +
      '<div class="product-copy"><p class="p-name">' + c.name + '</p>' +
        '<span class="p-btn">Ver colección <span class="p-btn-arrow">&#8594;</span></span></div></a>';
  }).join('');
}

/* ---------- Precios y medidas enviados por el cliente (hoja del 2026-12-28). ---------- */
(function () {
  function ficha(id, price, extra) {
    var p = PRODUCTS.find(function (x) { return x.id === id; });
    if (!p) return;
    p.price = price;
    extra = extra || {};
    if (extra.availability) p.availability = extra.availability;
    if (extra.specs) {
      var keys = extra.specs.map(function (r) { return r[0]; }).concat(extra.quita || []);
      p.specs = (p.specs || []).filter(function (r) { return keys.indexOf(r[0]) < 0; }).concat(extra.specs);
    }
    (extra.textos || []).forEach(function (t) { p.desc = String(p.desc || '').replace(t[0], t[1]); });
  }
  var encargo = 'Disponible por encargo';
  ficha('latido-dije', '$2.400.000');
  ficha('brillo-eterno-candongas', '$1.430.000', { availability: encargo });
  ficha('topos-brillante-bisel', '$3.400.000', {
    specs: [['Material', 'Oro de 18k'], ['Diamantes', 'Naturales, 0,38 ct'], ['Diseño', 'Diamante natural de talla brillante en engaste de bisel']],
    textos: [['Una piedra clara de talle brillante, abrazada', 'Un diamante natural de talla brillante, abrazado']]
  });
  ficha('argollas-matrimonio-oro', '$5.900.000', { specs: [['Material', 'Oro amarillo de 18k'], ['Ancho', '3 mm']] });
  ficha('dije-cruz', '$490.000', { availability: encargo });
  ficha('serena-plata', '$300.000');
  ficha('corona-esmeralda-topos', '$290.000');
  ficha('oval-halo-topos', '$750.000', { availability: encargo });
  ficha('medallon-esmeralda-topos', '$330.000');
  ficha('topos-lagrima-oro-blanco', '$1.500.000', { specs: [['Esmeraldas', '7 × 5 mm']] });
  ficha('topos-delfin-plata', '$290.000');
  ficha('topos-triple-esmeralda-plata', '$750.000');
  ficha('argollas-matrimonio-plata', '$700.000', { specs: [['Ancho', '6 mm']] });
  ficha('evora-dije', '$3.600.000', {
    specs: [['Material', 'Platino 950'], ['Piedra central', 'Zafiro azul natural, talla ovalada, 6 × 4 mm (0,45 ct)'], ['Diamantes', 'Naturales, 0,15 ct']],
    textos: [['platino 900', 'platino 950'], ['diez piedras brillantes', 'diez diamantes naturales']]
  });
  ficha('topos-remolino-plata', '$340.000');
  ficha('topos-orquidea-plata', '$280.000');
  ficha('topos-lucero-plata', '$650.000');
  ficha('topos-estela-plata', '$290.000', { availability: 'No disponible' });
  ficha('topos-dueto-plata', '$330.000');
  ficha('topos-escarcha-plata', '$1.200.000');
  ficha('topos-pureza-plata', '$450.000', { specs: [['Medidas', '4 mm']] });
})();

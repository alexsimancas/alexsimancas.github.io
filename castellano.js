// Castellano, only as a safety net. The site always opens in English, whatever the browser's language.
// If a page translator (Google, Safari) starts turning it into Spanish, portada-sol.js notices, leaves a note for this visit
// and reloads: then the page comes in Spanish written by hand, because the machine translation came out broken.
// ?lang=en or ?lang=es forces one language, to check both.
(() => {
  const q = new URLSearchParams(location.search).get('lang');
  let asked = false; try { asked = sessionStorage.getItem('castellano') === '1'; } catch (e) {}
  if (q ? q !== 'es' : !asked) return;
  const root = document.documentElement;
  root.lang = 'es'; root.dataset.es = '1'; root.setAttribute('translate', 'no');   // already in Spanish: translators leave it alone

  const T = {
    // shared: header, footer, buttons
    'Alex Simancas · Days and Evenings': 'Alex Simancas · Días y tardes',
    '(About me)': '(Sobre mí)',
    '(Contact)': '(Contacto)',
    'About me': 'Sobre mí',
    'Contact': 'Contacto',
    'Main': 'Principal',
    'Product designer and illustrator': 'Diseño de producto e ilustración',
    'Email me': 'Escríbeme',
    'Email copied': 'Correo copiado',
    'Pages': 'Páginas',
    'Elsewhere': 'En otros sitios',
    'Based in': 'Vivo en',
    '(Close)': '(Cerrar)',
    'Close gallery': 'Cerrar galería',
    'Zoom in': 'Ampliar',
    'Skip to content': 'Saltar al contenido',
    'Worlds': 'Mundos',
    'The gate to Evenings': 'La puerta de las tardes',
    'Choose a world': 'Elige un mundo',
    'Time of day: move the sun to change between Days and Evenings': 'Hora del día: mueve el sol para cambiar entre Días y Tardes',
    // cover
    'days': 'días',
    'evenings': 'tardes',
    'drag the': 'arrastra el',
    'sun here': 'sol aquí',
    // Days
    'Days': 'Días',
    '(Product design and design systems · 4 projects)': '(Diseño de producto y sistemas de diseño · 4 proyectos)',
    'Every Cabify icon and illustration, one search away': 'Todos los iconos e ilustraciones de Cabify, a una sola búsqueda',
    'I designed and built a new home for the catalog, with one search across every library, and wrote the names and descriptions it reads.': 'Diseñé y construí el nuevo catálogo, con un único buscador para todas las bibliotecas, y escribí los nombres y las descripciones que muestra.',
    'My role': 'Mi rol',
    'Product designer': 'Diseño de producto',
    'Team': 'Equipo',
    'Year': 'Año',
    'Solo project': 'Proyecto individual',
    'Illustrations that sit on the same 8 px grid as the app': 'Ilustraciones sobre la misma cuadrícula de 8 px que la app',
    'A new grid for about 640 wide illustrations, so none needs a custom size.': 'Una nueva cuadrícula para unas 640 ilustraciones panorámicas, para que ninguna necesite un tamaño a medida.',
    'A transit pass app, from paper to screen': 'Una app de abono de transporte, del papel a la pantalla',
    'From hand sketches to the final app: check your pass, top it up and pay in three steps.': 'De los bocetos a mano a la app final: consulta tu abono, recárgalo y paga en tres pasos.',
    'Accessibility docs for every component': 'Documentación de accesibilidad para cada componente',
    'One accessibility document per component, to WCAG 2.2 AA.': 'Un documento de accesibilidad por componente, según WCAG 2.2 AA.',
    'I wrote about it on the Cabify Tech Blog →': 'Escribí sobre ello en el blog técnico de Cabify →',
    'Next project': 'Proyecto siguiente',
    'Previous project': 'Proyecto anterior',
    // the gate
    'This gate is the door to my evenings.': 'Esta reja es la puerta a mis tardes.',
    'Come in': 'Entra',
    'Line drawing of a wrought iron gate, made into a tattoo design': 'Dibujo a línea de una reja de hierro forjado, convertida en diseño de tatuaje',
    // Evenings
    'Evenings': 'Tardes',
    '(Brands, tattoos, drawings and tattoo design)': '(Marcas, tatuajes, dibujos y diseño de tatuajes)',
    'Brands': 'Marcas',
    'My final degree project: how Doechii built her personal brand through design.': 'Mi trabajo de fin de grado: cómo Doechii construyó su marca personal a través del diseño.',
    'See project': 'Ver proyecto',
    'Cabify water packaging': 'Envase de agua de Cabify',
    '(Concept · not produced)': '(Concepto · no producido)',
    'The Cabify brand, grown up, opening the doors of the city. A carton proposal that never went to production.': 'La marca Cabify, ya madura, abriendo las puertas de la ciudad. Una propuesta de envase de cartón que nunca llegó a producirse.',
    '65 foods, one square': '65 comidas, un cuadrado',
    '(Not produced)': '(No producido)',
    'Fruit, tapas, sushi and a few drinks, drawn for Cabify. Open it and throw them around.': 'Fruta, tapas, sushi y algunas bebidas, dibujadas para Cabify. Ábrelo y lánzalas por la pantalla.',
    'Tattoos': 'Tatuajes',
    'Tattoos I make': 'Tatuajes que hago',
    'I also hold the machine. Small, fine line pieces.': 'También tatúo: piezas pequeñas de línea fina.',
    'Drawings': 'Dibujos',
    'Tattoo design': 'Diseño de tatuajes',
    'Choose your door': 'Elige tu puerta',
    'Doors and gates from places I visit, turned into tattoo designs. Pick one.': 'Puertas y rejas de lugares que visito, convertidas en diseños de tatuaje. Elige una.',
    'From paper to skin': 'Del papel a la piel',
    'A pencil drawing that ended up as a tattoo.': 'Un dibujo a lápiz que acabó siendo un tatuaje.',
    "That's my evenings.": 'Así son mis tardes.',
    'Back to my days': 'Volver a mis días',
    'Open Doechii': 'Abrir Doechii',
    'Open Cabify water packaging': 'Abrir Envase de agua de Cabify',
    'Open Tattoos I make': 'Abrir Tatuajes que hago',
    'Open Drawings': 'Abrir Dibujos',
    'Open Choose your door': 'Abrir Elige tu puerta',
    'Open From paper to skin': 'Abrir Del papel a la piel',
    'See project: 65 foods, one square': 'Ver proyecto: 65 comidas, un cuadrado',
    // Doechii
    'The cover.': 'La portada.',
    '(Why I made it)': '(Por qué lo hice)',
    'Why I made it': 'Por qué lo hice',
    'Talent is not enough': 'El talento no basta',
    "In music today, talent alone doesn't get you noticed. My final degree project (URJC, 2025) looks at how Doechii built her personal brand through design in Alligator Bites Never Heal: the cover, colour, type, styling and stage. I wrote it, designed the book and drew its illustrations.": 'En la música de hoy, el talento por sí solo no basta para que te vean. Mi trabajo de fin de grado (URJC, 2025) estudia cómo Doechii construyó su marca personal a través del diseño en Alligator Bites Never Heal: la portada, el color, la tipografía, el estilismo y el escenario. Lo escribí, diseñé el libro y dibujé sus ilustraciones.',
    'Colour theory: the lotus, drawn in the colours of the campaign.': 'Teoría del color: el loto, dibujado con los colores de la campaña.',
    'Doechii 2.0, the chapter on her strategic break as the Swamp Princess.': 'Doechii 2.0, el capítulo sobre su pausa estratégica como la Swamp Princess.',
    '(Personal brand)': '(Marca personal)',
    'Personal brand': 'Marca personal',
    'Design is what people remember': 'El diseño es lo que la gente recuerda',
    "A personal brand works like a seal: it carries values and stays in people's memory. The albino alligator on the cover, a steady palette, a chosen typeface. They aren't details. They are what stays when the song stops.": 'Una marca personal funciona como un sello: transmite valores y se queda en la memoria de la gente. El caimán albino de la portada, una paleta constante, una tipografía elegida. No son simples detalles. Son lo que queda cuando la canción termina.',
    'Her looks in the campaign, figure by figure.': 'Sus looks de la campaña, figura a figura.',
    'Her own words on performance, set as a typographic spread.': 'Sus propias palabras sobre la actuación, compuestas en una doble página tipográfica.',
    'A timeline of her career, from 2014 to the Grammy in 2025.': 'Una línea del tiempo de su carrera, de 2014 al Grammy de 2025.',
    '(What I took from it)': '(Lo que aprendí)',
    'What I took from it': 'Lo que aprendí',
    'A hairstyle can weigh as much as a rhyme': 'Un peinado puede pesar tanto como una rima',
    "Doechii turned something private into something shared. Her styling worked as a second story, each look a new chapter of the same book. A brand isn't repeating one symbol. It's staying coherent while the language grows in new directions.": 'Doechii convirtió algo íntimo en algo compartido. Su estilismo funcionaba como una segunda historia, cada look un nuevo capítulo del mismo libro. Una marca no consiste en repetir un símbolo. Consiste en mantener la coherencia mientras el lenguaje evoluciona en nuevas direcciones.',
    'The alligator, drawn in line.': 'El caimán, dibujado a línea.',
    // Cabify water
    '(The idea)': '(La idea)',
    'The idea': 'La idea',
    'The brand has grown up': 'La marca ha madurado',
    'The concept was the evolution of the Cabify brand. In my first idea the brand was trying to get out of the box. In the final one it has already arrived, and it is the one opening the doors of the city for you. The story only shows when you turn the carton round.': 'El concepto era la evolución de la marca Cabify. En mi primera idea, la marca intentaba salir de la caja. En la final ya ha llegado, y es ella la que te abre las puertas de la ciudad. La historia solo se ve cuando le das la vuelta al envase.',
    'First sketch of the idea: the brand trying to get out of the box.': 'Primer boceto de la idea: la marca intentando salir de la caja.',
    'The characters: people meeting round the Cabify gem.': 'Los personajes: gente que se encuentra alrededor de la gema de Cabify.',
    'See it bigger, with notes': 'Verlo más grande, con notas',
    'See it bigger': 'Verlo más grande',
    'Turn it round to see the whole story. Drag it any way, or use the arrow keys.': 'Gíralo para ver toda la historia. Arrástralo en cualquier dirección o usa las flechas del teclado.',
    'Tap it to see it bigger and turn it round.': 'Tócalo para verlo más grande y girarlo.',
    'The Cabify gem opens like a door onto the city': 'La gema de Cabify se abre como una puerta a la ciudad',
    'People meeting round the gem': 'Gente que se encuentra alrededor de la gema',
    'Livelier characters with exaggerated shapes: long arms, big hands, big shoes': 'Personajes con más vida y formas exageradas: brazos largos, manos grandes, zapatos grandes',
    // tattoos and drawings
    'Me, tattooing.': 'Yo, tatuando.',
    'An ornate cross, on the leg, and its design.': 'Una cruz ornamentada, en la pierna, y su diseño.',
    '“ex morte vita”, around the ankle. Beside it, the session and the outline over the stencil.': '«ex morte vita», alrededor del tobillo. Al lado, la sesión y el trazo sobre el stencil.',
    'A few loose strokes, on the ankle.': 'Unos trazos sueltos, en el tobillo.',
    'Lettering on the back: “tutto passa” and “karma”.': 'Lettering en la espalda: «tutto passa» y «karma».',
    'Judeline, drawn from one of her photos for her album Bodhiria.': 'Judeline, dibujada a partir de una de sus fotos para su álbum Bodhiria.',
    'Skull with bees, in pencil.': 'Calavera con abejas, a lápiz.',
    'Detail of the skull.': 'Detalle de la calavera.',
    'Medusa, in my sketchbook.': 'Medusa, en mi cuaderno de bocetos.',
    'Every door is a way in': 'Cada puerta es una entrada',
    'When I travel I photograph doors and iron gates. Then I redraw the ironwork in clean line, keeping only the shapes that make each one different, until it works as a tattoo. Five doors, five designs. Each sheet shows the door and the design it became. Choose yours.': 'Cuando viajo, fotografío puertas y rejas de hierro. Después redibujo la forja con trazos limpios, quedándome solo con las formas que hacen única a cada una, hasta que funciona como tatuaje. Cinco puertas, cinco diseños. Cada lámina muestra la puerta y el diseño en el que se convirtió. Elige la tuya.',
    'Paper': 'Papel',
    'Skin': 'Piel',
    'The same face': 'La misma cara',
    'The drawing, in pencil. And the same drawing, now a tattoo.': 'El dibujo, a lápiz. Y el mismo dibujo, ya tatuado.',
    '(Tattooed by)': '(Tatuado por)',
    'Tattooed by': 'Tatuado por',
  };
  // what the cover clock says next to the time
  const SAY = { 'still drawing': 'todavía dibujando', 'coffee': 'café', 'grids': 'cuadrículas', 'lunch': 'comida', 'more grids': 'más cuadrículas', 'pencils out': 'lápices fuera', 'drawing': 'dibujando' };

  const tr = s => {
    const k = s.replace(/\s+/g, ' ').trim();
    if (!k) return null;
    if (Object.prototype.hasOwnProperty.call(T, k)) return T[k];
    const m = k.match(/^(\d{1,2}:\d{2}), (.+)$/);
    // names of the gallery images: "Doechii, image 1 of 7: The cover. Open it bigger"
    const g = k.match(/^(.+?), image (\d+) of (\d+): (.+?)(\. Open it bigger)?$/);
    if (g) { const say = x => tr(x) || tr(x + '.') || x; return `${say(g[1])}, imagen ${g[2]} de ${g[3]}: ${say(g[4])}`.replace(/\.$/, '') + (g[5] ? '. Ábrela más grande' : ''); }
    if (k.endsWith('. Open it bigger')) return k.replace(/\. Open it bigger$/, '. Ábrela más grande');
    return m && SAY[m[2]] ? `${m[1]}, ${SAY[m[2]]}` : null;
  };
  // the cover sentence is written whole in Spanish by portada-sol.js
  const skip = n => { const p = n.parentElement; return !p || p.closest('script,style,#top h1'); };
  const text = n => {
    if (skip(n)) return;
    const es = tr(n.data); if (es == null) return;
    const v = n.data.match(/^\s*/)[0] + es + n.data.match(/\s*$/)[0];
    if (n.data !== v) n.data = v;
  };
  const ATTR = ['aria-label', 'alt', 'title', 'placeholder'];
  const attrs = el => { if (!el.getAttribute || el.closest('#top h1')) return; for (const a of ATTR) { const v = el.getAttribute(a); if (!v) continue; const es = tr(v); if (es != null && es !== v) el.setAttribute(a, es); } };
  const walk = node => {
    if (node.nodeType === 3) return text(node);
    if (node.nodeType !== 1) return;
    attrs(node);
    const w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    for (let n = w.nextNode(); n; n = w.nextNode()) n.nodeType === 3 ? text(n) : attrs(n);
  };
  // as the page is read, and whenever it writes something new (galleries, notes, the clock)
  new MutationObserver(ms => { for (const m of ms) { if (m.type === 'characterData') text(m.target); else if (m.type === 'attributes') attrs(m.target); else m.addedNodes.forEach(walk); } })
    .observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
  document.addEventListener('DOMContentLoaded', () => walk(root));
})();

export default function handler(req, res) {
  res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate");

  const products = [
    // CUENTOS ($4.99 c/u — elegibles para pack)
    { id: "cuento-1", title: "Cuento 1: Arlet y el Perdón", category: "Cuentos", price: 4.99, packEligible: true, image: "img/CUENTO 1.png", desc: "Efesios 4:32 • Cuando alguien me hace daño, ¿cómo puedo perdonar?" },
    { id: "cuento-2", title: "Cuento 2: Arlet y la Amistad", category: "Cuentos", price: 4.99, packEligible: true, image: "img/_CUENTO 2.png", desc: "Cuando siento que mi amigo ya no me necesita." },
    { id: "cuento-3", title: "Cuento 3: Arlet y la Verdad", category: "Cuentos", price: 4.99, packEligible: true, image: "img/_CUENTO 3.png", desc: "Efesios 4:25 • Cuando decir la verdad da miedo." },
    { id: "cuento-4", title: "Cuento 4: Arlet y los Celos", category: "Cuentos", price: 4.99, packEligible: true, image: "img/_CUENTO 4.png", desc: "Salmo 139:14 • Cuando la alegría de otro me hace pensar que yo valgo menos." },
    { id: "cuento-5", title: "Cuento 5: Arlet y el Miedo", category: "Cuentos", price: 4.99, packEligible: true, image: "img/_CUENTO 5.png", desc: "Salmo 56:3 • Cuando tengo miedo, ¿qué puedo hacer?" },
    { id: "cuento-6", title: "Cuento 6: El Corazón que no Quería Compartir", category: "Cuentos", price: 4.99, packEligible: true, image: "img/CUENTO 6.png", desc: "Proverbios 22:9 • Cuando decir 'es mío' parece la única opción." },
    { id: "cuento-7", title: "Cuento 7: Arlet y las Palabras que Duelen", category: "Cuentos", price: 4.99, packEligible: true, image: "img/CUENTO 7.png", desc: "Efesios 4:29 • Lo que digo puede construir o lastimar." },

    // PACKS Y GUÍAS
    { id: "pack-cuentos", title: "Pack de Cuentos con Arlet", category: "Packs y Guías", price: 14.99, packEligible: false, image: "img/DIGITAL DOWNLOAD-PACK 1.png", desc: "Colección especial de cuentos ilustrados. (Ya tiene precio de paquete)." },
    { id: "desafio-identidad", title: "Desafío de Identidad (4 Semanas)", category: "Packs y Guías", price: 13.99, packEligible: true, image: "img/DESAFÍO DE IDENTIDAD.jpg", desc: "Recursos y dinámicas para afirmar la identidad en Dios semana a semana." },
    { id: "guia-oracion", title: "Mi Diario de Oración con Arlet (30 Días)", category: "Packs y Guías", price: 19.99, packEligible: false, image: "img/DIario de oracion con Arlet.png", desc: "30 días para hablar con Dios, agradecer y crecer en fe. (Sin descuento)." },

    // LIBROS DE COLOREAR ($3.99 c/u)
    { id: "colorear-heroes", title: "Libro de Colorear: Héroes de la Fe", category: "Colorear", price: 3.99, packEligible: true, image: "img/Coloring book-Heroes de la fe.png", desc: "Edad 2 a 9 años • Aventuras bíblicas ilustradas listas para colorear." },
    { id: "colorear-noe", title: "Libro de Colorear: El Arca de Noé", category: "Colorear", price: 3.99, packEligible: true, image: "img/Libro de Colorear El Arca de Noé Edad 2 a 5 años.png", desc: "Edad 2 a 5 años • Dibujos grandes y tiernos del Arca de Noé." },
    { id: "colorear-biblia", title: "Bible Adventures: Coloring Book", category: "Colorear", price: 3.99, packEligible: true, image: "img/Libro de Colorear: Héroes de la Biblia con Arlet.jpg", desc: "Edición bilingüe • La Creación, Noé, Jonás y Moisés." },

    // ACTIVIDADES ($9.99 c/u)
    { id: "actividades-didacticas", title: "Actividades Didácticas Cristianas", category: "Actividades", price: 9.99, packEligible: true, image: "img/_Actividades Didácticas Cristianas.png", desc: "Edad 2 a 5 años • Juegos, manualidades y ejercicios bíblicos." },
    { id: "trazos-dios", title: "Mis Primeros Trazos con Dios", category: "Actividades", price: 9.99, packEligible: true, image: "img/Trazos y Garabatos.png", desc: "Edad 2 a 5 años • Motricidad fina, trazos y garabatos con fe." },

    // STICKERS ($3.99 pack completo de 8 páginas)
    { id: "stickers-pack", title: "Pack de Stickers Imprimibles (8 páginas)", category: "Stickers", price: 3.99, packEligible: true, image: "img/growing-god-kids-christian-faith-sticker-sheet.jpg", desc: "Pack completo de 8 páginas listas para imprimir, recortar y pegar." }
  ];

  const freeResources = [
    { id: "free-coloring", title: "Libro de Colorear Gratis (PDF)", desc: "Páginas bíblicas listas para imprimir y disfrutar en familia hoy mismo.", image: "img/arlet for page styke or desing1.jpeg", driveUrl: "https://drive.google.com/drive/folders/1abf_fwcUlxr0Fqf2fAdGZp4tY3ZhM5Oi?usp=sharing" },
    { id: "free-guide", title: "Guía de Impresión y Bienvenida (PDF)", desc: "Consejos de papel, tamaño real (100%) y laminado para que tus recursos queden perfectos.", image: "img/TIA ANA Y ARLET.jpeg", driveUrl: "https://drive.google.com/file/d/1t2IWlryk0QJlFTBlrU_ZQxEId5OZyfKp/view?usp=sharing" }
  ];

  const packTiers = [
    { min: 60, percent: 15 },
    { min: 40, percent: 10 },
    { min: 25, percent: 5 }
  ];

  res.status(200).json({ products, freeResources, packTiers });
}

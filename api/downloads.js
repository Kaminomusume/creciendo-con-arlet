const PRODUCT_MAP = {
  "cuento-1": { title: "Cuento 1: Arlet y el Perdón", env: "PDF_CUENTO_1" },
  "cuento-2": { title: "Cuento 2: Arlet y la Amistad", env: "PDF_CUENTO_2" },
  "cuento-3": { title: "Cuento 3: Arlet y la Verdad", env: "PDF_CUENTO_3" },
  "cuento-4": { title: "Cuento 4: Arlet y los Celos", env: "PDF_CUENTO_4" },
  "cuento-5": { title: "Cuento 5: Arlet y el Miedo", env: "PDF_CUENTO_5" },
  "cuento-6": { title: "Cuento 6: El Corazón que no Quería Compartir", env: "PDF_CUENTO_6" },
  "cuento-7": { title: "Cuento 7: Arlet y las Palabras que Duelen", env: "PDF_CUENTO_7" },
  "pack-cuentos": { title: "Pack de Cuentos con Arlet (Carpeta completa)", env: "PDF_PACK_CUENTOS" },
  "desafio-identidad": { title: "Desafío de Identidad — 4 Semanas (Carpeta completa)", env: "PDF_DESAFIO_IDENTIDAD" },
  "guia-oracion": { title: "Mi Diario de Oración con Arlet (30 Días)", env: "PDF_GUIA_ORACION" },
  "colorear-heroes": { title: "Libro de Colorear: Héroes de la Fe", env: "PDF_COLOREAR_HEROES" },
  "colorear-noe": { title: "Libro de Colorear: El Arca de Noé", env: "PDF_COLOREAR_NOE" },
  "colorear-biblia": { title: "Bible Adventures: Coloring Book", env: "PDF_COLOREAR_BIBLIA" },
  "actividades-didacticas": { title: "Actividades Didácticas Cristianas", env: "PDF_ACTIVIDADES" },
  "trazos-dios": { title: "Mis Primeros Trazos con Dios", env: "PDF_TRAZOS" },
  "stickers-pack": { title: "Pack de Stickers Imprimibles (8 páginas)", env: "PDF_STICKERS" }
};

export default function handler(req, res) {
  const { items = "" } = req.query || {};
  const ids = String(items)
    .split(",")
    .map(s => s.trim())
    .filter(id => PRODUCT_MAP[id]);

  if (!ids.length) {
    return res.status(400).json({ error: "No se encontraron productos en esta orden." });
  }

  const downloads = ids
    .map(id => {
      const info = PRODUCT_MAP[id];
      const url = process.env[info.env];
      return url ? { id, title: info.title, url } : null;
    })
    .filter(Boolean);

  return res.status(200).json({ downloads });
}

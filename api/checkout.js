const CATALOG = {
  "cuento-1": { title: "Cuento 1: Arlet y el Perdón", price: 4.99, packEligible: true },
  "cuento-2": { title: "Cuento 2: Arlet y la Amistad", price: 4.99, packEligible: true },
  "cuento-3": { title: "Cuento 3: Arlet y la Verdad", price: 4.99, packEligible: true },
  "cuento-4": { title: "Cuento 4: Arlet y los Celos", price: 4.99, packEligible: true },
  "cuento-5": { title: "Cuento 5: Arlet y el Miedo", price: 4.99, packEligible: true },
  "cuento-6": { title: "Cuento 6: El Corazón que no Quería Compartir", price: 4.99, packEligible: true },
  "cuento-7": { title: "Cuento 7: Arlet y las Palabras que Duelen", price: 4.99, packEligible: true },
  "pack-cuentos": { title: "Pack de Cuentos con Arlet", price: 14.99, packEligible: false },
  "desafio-identidad": { title: "Desafío de Identidad (4 Semanas)", price: 13.99, packEligible: true },
  "guia-oracion": { title: "Mi Diario de Oración con Arlet (30 Días)", price: 19.99, packEligible: false },
  "colorear-heroes": { title: "Libro de Colorear: Héroes de la Fe", price: 3.99, packEligible: true },
  "colorear-noe": { title: "Libro de Colorear: El Arca de Noé", price: 3.99, packEligible: true },
  "colorear-biblia": { title: "Bible Adventures: Coloring Book", price: 3.99, packEligible: true },
  "actividades-didacticas": { title: "Actividades Didácticas Cristianas", price: 9.99, packEligible: true },
  "trazos-dios": { title: "Mis Primeros Trazos con Dios", price: 9.99, packEligible: true },
  "stickers-pack": { title: "Pack de Stickers Imprimibles (8 páginas)", price: 3.99, packEligible: true }
};

function getDiscountPercent(subtotal) {
  if (subtotal >= 60) return 15;
  if (subtotal >= 40) return 10;
  if (subtotal >= 25) return 5;
  return 0;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Método no permitido" });
  }

  try {
    const { items = [], mode = "cart" } = req.body || {};
    const validIds = items.filter(id => CATALOG[id]);
    const validItems = validIds
      .map(id => CATALOG[id])
      .filter(item => (mode === "pack" ? item.packEligible : true));

    if (!validItems.length) {
      return res.status(400).json({ error: "No hay productos válidos seleccionados." });
    }

    const subtotal = validItems.reduce((sum, item) => sum + item.price, 0);
    const discountPct = mode === "pack" ? getDiscountPercent(subtotal) : 0;
    const total = Number((subtotal * (1 - discountPct / 100)).toFixed(2));

    // Limpia tildes y acentos para evitar caracteres raros en el resumen de PagueloFacil
    const description = validItems
      .map(i => i.title)
      .join(", ")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .slice(0, 140);

    const cclw = process.env.PAGUELOFACIL_CCLW;
    const token = process.env.PAGUELOFACIL_TOKEN;

    if (!cclw || !token) {
      return res.status(500).json({ error: "Faltan las credenciales de PagueloFacil en Vercel." });
    }

    // URL de retorno automática hacia tu página de gracias con los IDs comprados
    const returnUrl = `https://gigkids.store/gracias.html?items=${encodeURIComponent(validIds.join(","))}`;

    const response = await fetch("https://secure.paguelofacil.com/LinkDeamon.cfm", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "Authorization": token
      },
      body: new URLSearchParams({
        CCLW: cclw,
        CMTN: total.toFixed(2),
        CDSC: description,
        RETURN_URL: returnUrl,
        PARM_1: validIds.join(",")
      })
    });

    const data = await response.json();
    const checkoutUrl = data?.data?.url || data?.url;

    if (!checkoutUrl) {
      return res.status(502).json({ error: "No se pudo generar el enlace de pago en PagueloFacil." });
    }

    return res.status(200).json({ checkoutUrl, total, discountPct });
  } catch (err) {
    return res.status(500).json({ error: "Error interno al procesar el cobro." });
  }
}

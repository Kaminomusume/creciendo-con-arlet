const CATALOG = {
  "cuento-1": { title: "Cuento 1: Arlet y el Perdón", price: 4.99, packEligible: true, url: "https://checkout.paguelofacil.com?code=LK-c77e6405-2ea5-489e-b9b1-7c9cca853e2b" },
  "cuento-2": { title: "Cuento 2: Arlet y la Amistad", price: 4.99, packEligible: true, url: "https://checkout.paguelofacil.com?code=LK-0c1c4ffb-1be7-4ab9-b155-30194310bc74" },
  "cuento-3": { title: "Cuento 3: Arlet y la Verdad", price: 4.99, packEligible: true, url: "https://checkout.paguelofacil.com?code=LK-c0c5b364-38c6-46e7-882c-fd326f2ca326" },
  "cuento-4": { title: "Cuento 4: Arlet y los Celos", price: 4.99, packEligible: true, url: "https://checkout.paguelofacil.com?code=LK-25bcaa95-e650-4ac7-bd89-403a8867420a" },
  "cuento-5": { title: "Cuento 5: Arlet y el Miedo", price: 4.99, packEligible: true, url: "https://checkout.paguelofacil.com?code=LK-e670d4b8-1ae7-4faa-a527-79b3a6203844" },
  "cuento-6": { title: "Cuento 6: El Corazón que no Quería Compartir", price: 4.99, packEligible: true, url: "https://checkout.paguelofacil.com?code=LK-c87ab85e-caf3-48ed-9ed7-0d9ae986af34" },
  "cuento-7": { title: "Cuento 7: Arlet y las Palabras que Duelen", price: 4.99, packEligible: true, url: "https://checkout.paguelofacil.com?code=LK-ceadcbca-83ba-4b27-961a-f5200c0b039c" },
  "pack-cuentos": { title: "Pack de Cuentos con Arlet", price: 14.99, packEligible: false, url: "https://checkout.paguelofacil.com?code=LK-e5197970-ab80-4201-9185-3b281b06c989" },
  "desafio-identidad": { title: "Desafío de Identidad (4 Semanas)", price: 13.99, packEligible: true, url: "https://checkout.paguelofacil.com?code=LK-d63a539c-7c6c-448d-8c35-0cca074e3412" },
  "guia-oracion": { title: "Mi Diario de Oración con Arlet (30 Días)", price: 19.99, packEligible: false, url: "https://checkout.paguelofacil.com?code=LK-dd4b3e6c-75b2-44d0-9d26-9b815fac5fe4" },
  "colorear-heroes": { title: "Libro de Colorear: Héroes de la Fe", price: 3.99, packEligible: true, url: "https://checkout.paguelofacil.com?code=LK-9d6f85b9-90e6-4026-b0d4-3ad1c50b78bb" },
  "colorear-noe": { title: "Libro de Colorear: El Arca de Noé", price: 3.99, packEligible: true, url: "https://checkout.paguelofacil.com?code=LK-8d9df3c4-0e72-41b2-84fd-382b806c25e5" },
  "colorear-biblia": { title: "Bible Adventures: Coloring Book", price: 3.99, packEligible: true, url: "https://checkout.paguelofacil.com?code=LK-4d3716ce-7263-4be7-ac22-80b1682dd516" },
  "actividades-didacticas": { title: "Actividades Didácticas Cristianas", price: 9.99, packEligible: true, url: "https://checkout.paguelofacil.com?code=LK-e59818ec-8d27-4bbf-be89-0c53fa8e9c0f" },
  "trazos-dios": { title: "Mis Primeros Trazos con Dios", price: 9.99, packEligible: true, url: "https://checkout.paguelofacil.com?code=LK-87cb96e6-8648-4233-ba98-4f230a82de1d" },
  "stickers-pack": { title: "Pack de Stickers Imprimibles (8 páginas)", price: 3.99, packEligible: true, url: "https://checkout.paguelofacil.com?code=LK-cf4b83c8-1413-4b7a-9deb-62529855bd93" }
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
    const validItems = items
      .map(id => CATALOG[id])
      .filter(Boolean)
      .filter(item => (mode === "pack" ? item.packEligible : true));

    if (!validItems.length) {
      return res.status(400).json({ error: "No hay productos válidos seleccionados." });
    }

    // Si es 1 solo producto, redirige directo a su enlace fijo de PagueloFacil
    if (validItems.length === 1) {
      return res.status(200).json({ checkoutUrl: validItems[0].url, total: validItems[0].price });
    }

    const subtotal = validItems.reduce((sum, item) => sum + item.price, 0);
    const discountPct = mode === "pack" ? getDiscountPercent(subtotal) : 0;
    const total = Number((subtotal * (1 - discountPct / 100)).toFixed(2));
    const description = validItems.map(i => i.title).join(", ").slice(0, 140);

    const cclw = process.env.PAGUELOFACIL_CCLW;
    const token = process.env.PAGUELOFACIL_TOKEN;

    if (!cclw || !token) {
      return res.status(500).json({ error: "Faltan las credenciales de PagueloFacil en Vercel." });
    }

    // Solicitud segura a la API de PagueloFacil para generar link de pago dinámico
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
        RETURN_URL: "https://gigkids.store/?pago=ok",
        PARM_1: mode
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

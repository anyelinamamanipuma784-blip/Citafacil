import { llamarBackend } from "@/lib/backend";

const BASE = process.env.SITE_URL || "http://localhost:3000";

// Genera /sitemap.xml con las páginas fijas y un enlace por cada servicio activo
export default async function sitemap() {
  const fijas = ["", "/nosotros", "/servicios", "/contacto"].map((ruta) => ({
    url: `${BASE}${ruta}`,
    changeFrequency: "weekly",
    priority: ruta === "" ? 1 : 0.8,
  }));

  const { status, data } = await llamarBackend("/services");
  const servicios =
    status === 200 && data?.ok
      ? data.datos.map((servicio) => ({
          url: `${BASE}/servicios/${servicio.id}`,
          changeFrequency: "monthly",
          priority: 0.6,
        }))
      : [];

  return [...fijas, ...servicios];
}
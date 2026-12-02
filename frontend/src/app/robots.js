const BASE = process.env.SITE_URL || "http://localhost:3000";

// Genera /robots.txt: los buscadores no deben indexar las zonas privadas
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/perfil", "/mis-citas", "/reservar", "/api/"],
    },
    sitemap: `${BASE}/sitemap.xml`,
  };
}
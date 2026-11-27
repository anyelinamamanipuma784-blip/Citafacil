import { requerirSesion } from "@/lib/sesion";

export const metadata = {
  title: "Mi perfil | Maison Dorée",
  robots: { index: false },
};

export default async function PerfilPage() {
  const usuario = await requerirSesion("/perfil");

  const filas = [
    ["Nombre", `${usuario.nombre} ${usuario.apellido}`],
    ["Correo", usuario.correo],
    ["Teléfono", usuario.telefono || "No registrado"],
    [
      "Tipo de cuenta",
      usuario.rol === "administrador" ? "Administrador" : "Cliente",
    ],
    ["Miembro desde", String(usuario.fecha_registro).slice(0, 10)],
  ];

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-beige px-4 py-12">
      <div className="mx-auto max-w-2xl rounded-2xl border border-beige-medio bg-crema p-8 shadow-sm">
        <h1 className="font-titulo text-4xl font-semibold text-marron">
          Mi perfil
        </h1>

        <dl className="mt-8 divide-y divide-beige-medio">
          {filas.map(([etiqueta, valor]) => (
            <div key={etiqueta} className="flex justify-between gap-4 py-3">
              <dt className="text-sm text-marron-suave">{etiqueta}</dt>
              <dd className="text-right text-sm font-medium text-marron">
                {valor}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </main>
  );
}
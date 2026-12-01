import PageBanner from "@/components/layout/PageBanner";
import ContactInfoCards from "@/components/contact/ContactInfoCards";
import ContactForm from "@/components/contact/ContactForm";
import MapEmbed from "@/components/contact/MapEmbed";
import { obtenerConfiguracion } from "@/services/configuracion";

export const metadata = {
  title: "Contacto | Maison Dorée",
  description:
    "Contacta a Maison Dorée: teléfono, correo, dirección, horario de atención y mapa para llegar a tu salón de belleza.",
};

export default async function ContactoPage() {
  const config = await obtenerConfiguracion();

  return (
    <main className="bg-crema">
      <PageBanner
        titulo="Contacto"
        subtitulo="Estamos para resolver tus dudas y ayudarte a reservar."
      />

      <section className="mx-auto max-w-6xl px-4 py-14">
        <ContactInfoCards config={config} />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <MapEmbed direccion={config.direccion} />
          <ContactForm telefono={config.telefono} />
        </div>
      </section>
    </main>
  );
}
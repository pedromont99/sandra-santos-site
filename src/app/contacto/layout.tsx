import type { Metadata } from "next";
import { BASE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto | Sandra Santos",
  description: "Entre em contacto para colaborações estratégicas e gestão de projetos digitais: branding, redes sociais, desenvolvimento web e tráfego pago.",
  alternates: { canonical: `${BASE_URL}/contacto` },
};

export default function ContactoLayout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Ponte en contacto con Valentino Villegas.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-24 px-6 max-w-3xl mx-auto">
      <ContactSection standalone />
    </main>
  );
}

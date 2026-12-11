import { ContactSection } from '../../components/public/ContactSection';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contacto',
  description:
    'Cuéntanos sobre tu proyecto de desarrollo web, sistema a medida o tienda online. Te respondemos en menos de 24 horas.',
  alternates: { canonical: '/contacto' },
};

export default function ContactoPage() {
  return <ContactSection />;
}

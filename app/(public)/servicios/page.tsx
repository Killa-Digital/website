import { ServicesCatalog } from '../../components/public/ServicesCatalog';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Servicios',
  description:
    'Diseño y desarrollo web, sistemas web a medida, tiendas online y control de asistencia biométrico para impulsar tu negocio.',
  alternates: { canonical: '/servicios' },
};

export default function ServiciosPage() {
  return <ServicesCatalog />;
}

import { ProjectsShowcase } from '@/app/components/public/projects/ProjectsShowcase';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Proyectos',
  description:
    'Explora nuestro portafolio de desarrollo web, plataformas e-commerce y sistemas empresariales desarrollados por Killa Digital.',
  alternates: { canonical: '/proyectos' },
};

export default function ProyectosPage() {
  return <ProjectsShowcase />;
}

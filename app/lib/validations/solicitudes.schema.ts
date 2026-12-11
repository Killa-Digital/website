import { z } from 'zod';
import { SERVICES, type ServiceId } from '@/app/types/solicitudes.types';

const serviceIds = SERVICES.map((service) => service.id);

export const createSolicitudSchema = z.strictObject({
  cliente: z.string().trim().min(1, 'Introduce tu nombre o empresa.').max(120),

  correo: z
    .string()
    .trim()
    .max(254)
    .pipe(z.email('Introduce un correo electrónico válido.')),

  telefono: z
    .string()
    .trim()
    .min(7)
    .max(30)
    .regex(/^\+?[\d\s()-]+$/, 'Introduce un teléfono válido.')
    .refine((value) => {
      const digits = value.replace(/\D/g, '').length;
      return digits >= 7 && digits <= 15;
    }, 'Introduce un número de teléfono válido.'),

  tipo: z.custom<ServiceId>(
    (value) =>
      typeof value === 'string' && serviceIds.some((id) => id === value),
    { message: 'Selecciona un servicio válido.' }
  ),

  detalles: z.string().trim().min(1, 'Describe tu proyecto.').max(3000),
});

export type CreateSolicitudInput = z.infer<typeof createSolicitudSchema>;

export const updateSolicitudSchema = z
  .strictObject({
    estado: z.enum([
      'nuevo',
      'cotizado',
      'en_desarrollo',
      'entregado',
      'cancelado',
    ]),

    montoCotizado: z
      .number()
      .finite()
      .min(0)
      .max(9_999_999_999.99)
      .multipleOf(0.01)
      .nullable(),

    notasInternas: z.string().trim().max(5000),
  })
  .superRefine((data, ctx) => {
    const requierePresupuesto = [
      'cotizado',
      'en_desarrollo',
      'entregado',
    ].includes(data.estado);

    if (requierePresupuesto && data.montoCotizado === null) {
      ctx.addIssue({
        code: 'custom',
        path: ['montoCotizado'],
        message: 'Registra un presupuesto antes de establecer este estado.',
      });
    }
  });

export const solicitudIdSchema = z.uuid();

export type UpdateSolicitudInput = z.infer<typeof updateSolicitudSchema>;

export const publicSolicitudSchema = createSolicitudSchema.extend({
  turnstileToken: z
    .string()
    .min(1, 'Completa la verificación de seguridad.')
    .max(2048),
});

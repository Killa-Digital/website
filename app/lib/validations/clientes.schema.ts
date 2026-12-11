import { z } from 'zod';

export const clienteSchema = z
  .strictObject({
    razonSocial: z
      .string()
      .trim()
      .min(1, 'Introduce el nombre o razón social.')
      .max(160),
    tipoDocumento: z.enum(['RUC', 'DNI']),
    numeroDocumento: z
      .string()
      .trim()
      .regex(/^\d+$/, 'El documento solo debe contener números.'),
    contactoNombre: z
      .string()
      .trim()
      .min(1, 'Introduce el nombre del contacto.')
      .max(120),
    correo: z
      .string()
      .trim()
      .max(254)
      .pipe(z.email('Introduce un correo válido.')),
    telefono: z
      .string()
      .trim()
      .min(7)
      .max(30)
      .regex(/^\+?[\d\s()-]+$/, 'Introduce un teléfono válido.')
      .refine((value) => {
        const digits = value.replace(/\D/g, '').length;
        return digits >= 7 && digits <= 15;
      }, 'Introduce un teléfono válido.'),
    estado: z.enum(['activo', 'prospecto', 'inactivo']),
  })
  .superRefine((data, ctx) => {
    const length = data.tipoDocumento === 'RUC' ? 11 : 8;

    if (data.numeroDocumento.length !== length) {
      ctx.addIssue({
        code: 'custom',
        path: ['numeroDocumento'],
        message: `El ${data.tipoDocumento} debe contener ${length} dígitos.`,
      });
    }
  });

export const clienteIdSchema = z.uuid();

export type ClienteSchemaInput = z.infer<typeof clienteSchema>;

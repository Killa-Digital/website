export type ActividadEntidad = "solicitudes" | "clientes" | "administradores";
export type ActividadAccion = "creacion" | "actualizacion" | "eliminacion";
export type ActividadOrigen = "administrador" | "formulario_publico" | "sistema";

export type ActividadValor = string | number | boolean | null;

export interface ActividadCambio {
    anterior: ActividadValor;
    nuevo: ActividadValor;
}

export interface Actividad {
    id: string;
    administradorId: string | null;
    administradorNombre: string | null;
    origen: ActividadOrigen;
    entidad: ActividadEntidad;
    entidadId: string;
    accion: ActividadAccion;
    camposModificados: string[];
    cambios: Record<string, ActividadValor | ActividadCambio>;
    fechaCreacion: string;
}

export interface ActividadFilters {
    entidad: ActividadEntidad | "";
    accion: ActividadAccion | "";
    origen: ActividadOrigen | "";
    administradorId: string;
    desde: string;
    hasta: string;
    page: number;
}

export interface ActividadResult {
    items: Actividad[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
}

export const ENTIDAD_LABELS: Record<ActividadEntidad, string> = {
    solicitudes: "Solicitudes",
    clientes: "Clientes",
    administradores: "Administradores",
};

export const ACCION_LABELS: Record<ActividadAccion, string> = {
    creacion: "Creación",
    actualizacion: "Actualización",
    eliminacion: "Eliminación",
};

export const ORIGEN_LABELS: Record<ActividadOrigen, string> = {
    administrador: "Administrador",
    formulario_publico: "Formulario público",
    sistema: "Sistema",
};

export const CAMPO_LABELS: Record<string, string> = {
    id: "Identificador",
    user_id: "Usuario",
    numero: "Número de registro",
    estado: "Estado",
    monto_cotizado: "Presupuesto",
    cliente_id: "Cliente vinculado",
    cliente: "Nombre del solicitante",
    razon_social: "Razón social",
    tipo_documento: "Tipo de documento",
    numero_documento: "Número de documento",
    contacto_nombre: "Nombre del contacto",
    correo: "Correo electrónico",
    telefono: "Teléfono",
    tipo: "Servicio",
    detalles: "Descripción del proyecto",
    notas_internas: "Notas internas",
    nombre: "Nombre",
    rol: "Rol",
    activo: "Acceso habilitado",
    fecha_creacion: "Fecha de creación",
    fecha_registro: "Fecha de registro",
};
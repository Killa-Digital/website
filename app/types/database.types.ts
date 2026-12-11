export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: '17.1';
  };
  public: {
    Tables: {
      actividad_auditoria: {
        Row: {
          accion: string;
          administrador_id: string | null;
          administrador_nombre: string | null;
          cambios: NonNullable<Json>;
          campos_modificados: string[];
          entidad: string;
          entidad_id: string;
          fecha_creacion: string;
          id: number;
          origen: string;
        };
        ComputedFields: never;
        Insert: {
          accion: string;
          administrador_id?: string | null;
          administrador_nombre?: string | null;
          cambios?: NonNullable<Json>;
          campos_modificados?: string[];
          entidad: string;
          entidad_id: string;
          fecha_creacion?: string;
          id?: never;
          origen: string;
        };
        Update: {
          accion?: string;
          administrador_id?: string | null;
          administrador_nombre?: string | null;
          cambios?: NonNullable<Json>;
          campos_modificados?: string[];
          entidad?: string;
          entidad_id?: string;
          fecha_creacion?: string;
          id?: never;
          origen?: string;
        };
        Relationships: [];
      };
      administradores: {
        Row: {
          activo: boolean;
          fecha_creacion: string;
          nombre: string;
          rol: Database['public']['Enums']['rol_administrador'];
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          activo?: boolean;
          fecha_creacion?: string;
          nombre: string;
          rol?: Database['public']['Enums']['rol_administrador'];
          user_id: string;
        };
        Update: {
          activo?: boolean;
          fecha_creacion?: string;
          nombre?: string;
          rol?: Database['public']['Enums']['rol_administrador'];
          user_id?: string;
        };
        Relationships: [];
      };
      clientes: {
        Row: {
          contacto_nombre: string;
          correo: string;
          estado: Database['public']['Enums']['estado_cliente'];
          fecha_actualizacion: string;
          fecha_registro: string;
          id: string;
          numero: number;
          numero_documento: string;
          razon_social: string;
          telefono: string;
          tipo_documento: Database['public']['Enums']['tipo_documento'];
        };
        ComputedFields: never;
        Insert: {
          contacto_nombre: string;
          correo: string;
          estado?: Database['public']['Enums']['estado_cliente'];
          fecha_actualizacion?: string;
          fecha_registro?: string;
          id?: string;
          numero?: never;
          numero_documento: string;
          razon_social: string;
          telefono: string;
          tipo_documento: Database['public']['Enums']['tipo_documento'];
        };
        Update: {
          contacto_nombre?: string;
          correo?: string;
          estado?: Database['public']['Enums']['estado_cliente'];
          fecha_actualizacion?: string;
          fecha_registro?: string;
          id?: string;
          numero?: never;
          numero_documento?: string;
          razon_social?: string;
          telefono?: string;
          tipo_documento?: Database['public']['Enums']['tipo_documento'];
        };
        Relationships: [];
      };
      servicios: {
        Row: {
          activo: boolean;
          color: string;
          descripcion: string;
          id: string;
          nombre: string;
          orden: number;
        };
        ComputedFields: never;
        Insert: {
          activo?: boolean;
          color: string;
          descripcion: string;
          id: string;
          nombre: string;
          orden?: number;
        };
        Update: {
          activo?: boolean;
          color?: string;
          descripcion?: string;
          id?: string;
          nombre?: string;
          orden?: number;
        };
        Relationships: [];
      };
      solicitudes: {
        Row: {
          cliente: string;
          cliente_id: string | null;
          correo: string;
          detalles: string;
          estado: Database['public']['Enums']['estado_solicitud'];
          fecha_actualizacion: string;
          fecha_creacion: string;
          id: string;
          monto_cotizado: number | null;
          notas_internas: string;
          numero: number;
          telefono: string;
          tipo: string;
        };
        ComputedFields: never;
        Insert: {
          cliente: string;
          cliente_id?: string | null;
          correo: string;
          detalles: string;
          estado?: Database['public']['Enums']['estado_solicitud'];
          fecha_actualizacion?: string;
          fecha_creacion?: string;
          id?: string;
          monto_cotizado?: number | null;
          notas_internas?: string;
          numero?: never;
          telefono: string;
          tipo: string;
        };
        Update: {
          cliente?: string;
          cliente_id?: string | null;
          correo?: string;
          detalles?: string;
          estado?: Database['public']['Enums']['estado_solicitud'];
          fecha_actualizacion?: string;
          fecha_creacion?: string;
          id?: string;
          monto_cotizado?: number | null;
          notas_internas?: string;
          numero?: never;
          telefono?: string;
          tipo?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'solicitudes_cliente_id_fkey';
            columns: ['cliente_id'];
            isOneToOne: false;
            referencedRelation: 'clientes';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'solicitudes_tipo_fkey';
            columns: ['tipo'];
            isOneToOne: false;
            referencedRelation: 'servicios';
            referencedColumns: ['id'];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      crear_cliente_desde_solicitud: {
        Args: {
          p_contacto_nombre: string;
          p_correo: string;
          p_estado: Database['public']['Enums']['estado_cliente'];
          p_numero_documento: string;
          p_razon_social: string;
          p_solicitud_id: string;
          p_telefono: string;
          p_tipo_documento: Database['public']['Enums']['tipo_documento'];
        };
        Returns: string;
      };
      obtener_dashboard: { Args: Record<PropertyKey, never>; Returns: Json };
      registrar_solicitud: {
        Args: {
          p_cliente: string;
          p_correo: string;
          p_detalles: string;
          p_telefono: string;
          p_tipo: string;
        };
        Returns: string;
      };
    };
    Enums: {
      estado_cliente: 'prospecto' | 'activo' | 'inactivo';
      estado_solicitud:
        'nuevo' | 'cotizado' | 'en_desarrollo' | 'entregado' | 'cancelado';
      rol_administrador: 'owner' | 'admin';
      tipo_documento: 'RUC' | 'DNI';
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  'public'
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] &
        DefaultSchema['Views'])
    ? (DefaultSchema['Tables'] &
        DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema['Enums'] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums']
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums'][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema['Enums']
    ? DefaultSchema['Enums'][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema['CompositeTypes']
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema['CompositeTypes']
    ? DefaultSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      estado_cliente: ['prospecto', 'activo', 'inactivo'],
      estado_solicitud: [
        'nuevo',
        'cotizado',
        'en_desarrollo',
        'entregado',
        'cancelado',
      ],
      rol_administrador: ['owner', 'admin'],
      tipo_documento: ['RUC', 'DNI'],
    },
  },
} as const;

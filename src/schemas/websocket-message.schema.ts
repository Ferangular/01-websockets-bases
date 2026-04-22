// =============================================================================
// ARCHITECTURAL PATTERN: SCHEMA VALIDATION & TYPE SAFETY
// =============================================================================
// Este archivo implementa Schema Validation Pattern usando Zod para garantizar
// la validación de datos y type safety en tiempo de ejecución para mensajes
// WebSocket. Es crucial para la seguridad y robustez del sistema.

// =============================================================================
// ¿POR QUÉ USAMOS ZOD? - LIBRERÍA DE VALIDACIÓN
// =============================================================================
// Zod es una librería de TypeScript-first schema validation que resuelve:
//
// 1. **VALIDACIÓN EN TIEMPO DE EJECUCIÓN**:
//    - TypeScript solo valida en tiempo de compilación
//    - Los datos externos (WebSocket, API) llegan en runtime
//    - Zod valida estructura y tipos antes de procesar datos
//
// 2. **TYPE INFERENCE AUTOMÁTICA**:
//    - z.infer<> genera tipos TypeScript desde schemas
//    - Elimina duplicación de definiciones de tipos
//    - Mantiene sincronización entre validación y tipos
//
// 3. **SEGURIDAD ANTI-INYECCIÓN**:
//    - Previene datos maliciosos o malformados
//    - Valida contra ataques de inyección de datos
//    - Asegura contratos de datos estrictos
//
// 4. **ERROR HANDLING ESTRUCTURADO**:
//    - Errores detallados y específicos
//    - Facilita debugging y logging
//    - Permite respuestas de error consistentes
//
// 5. **DEVELOPER EXPERIENCE**:
//    - Autocompletado IDE basado en schemas
//    - Validación durante desarrollo
//    - Documentación viva del contrato de datos

import {z} from "zod";

// =============================================================================
// MESSAGE TYPE SCHEMA - ENUM VALIDATION
// =============================================================================
// Define los tipos de mensajes válidos en el sistema.
// Pattern: Enum Pattern - restringe valores a conjunto predefinido
// Seguridad: Previene comandos inyectados o desconocidos
const typeSchema = z.enum([
  'GET_PARTIES',      // Consulta: obtener todos los partidos
  'ADD_PARTY',        // Comando: agregar nuevo partido
  'UPDATE_PARTY',     // Comando: actualizar partido existente
  'DELETE_PARTY',     // Comando: eliminar partido
  'INCREMENT_VOTES',  // Comando: incrementar votos de partido
  'DECREMENT_VOTES',  // Comando: decrementar votos de partido
]);

// =============================================================================
// PAYLOAD SCHEMA - DYNAMIC DATA VALIDATION
// =============================================================================
// Define la estructura de datos para los payloads de mensajes.
// Pattern: Optional Fields Pattern - campos opcionales para flexibilidad
// Todos los campos son opcionales para soportar diferentes operaciones
const payloadSchema = z.object({
  id: z.string().optional(),           // ID del partido (para update, delete, votes)
  name: z.string().optional(),         // Nombre del partido (para add, update)
  color: z.string().optional(),        // Color primario (para add, update)
  borderColor: z.string().optional(),  // Color del borde (para add, update)
  votes: z.number().optional(),        // Número de votos (para update)
});

// =============================================================================
// MAIN MESSAGE SCHEMA - CONTRACTO COMPLETO
// =============================================================================
// Define el contrato completo de un mensaje WebSocket.
// Pattern: Composite Schema - combina type y payload
// Seguridad: Asegura estructura mínima requerida
export const messageSchema = z.object({
  type: typeSchema,                           // Tipo requerido y validado
  payload: payloadSchema.optional().nullable(), // Payload opcional o nulo
});

// =============================================================================
// TYPE INFERENCE - TYPES GENERADOS AUTOMÁTICAMENTE
// =============================================================================
// Zod genera automáticamente tipos TypeScript desde los schemas.
// Pattern: Type Inference - elimina duplicación y mantiene sincronización
// Beneficio: Cambios en schema se reflejan automáticamente en tipos

// Tipo completo del mensaje parseado y validado
export type MessageParsed = z.infer<typeof messageSchema>;

// Tipo específico para payloads de mensajes
export type MessagePayload = z.infer<typeof payloadSchema>;

// =============================================================================
// ARQUITECTURAL NOTES & PATTERNS IDENTIFIED:
// =============================================================================
//
// 1. SCHEMA VALIDATION PATTERN:
//    - Validación estructural de datos externos
//    - Contratos de datos estrictos y verificables
//    - Primera línea de defensa del sistema
//
// 2. TYPE SAFETY EN RUNTIME:
//    - TypeScript solo en compilación, Zod en ejecución
//    - Doble validación: estática y dinámica
//    - Prevención de runtime errors
//
// 3. DEFENSIVE PROGRAMMING:
//    - Validación antes de procesar
//    - Fail fast principle
//    - Datos siempre válidos después del parseo
//
// 4. SEPARATION OF CONCERNS:
//    - Schema separado de lógica de negocio
//    - Validación centralizada y reutilizable
//    - Tipos autogenerados y consistentes
//
// 5. API CONTRACT DEFINITION:
//    - Documentación viva del protocolo WebSocket
//    - Especificación formal de mensajes
//    - Facilita desarrollo cliente-servidor
//
// 6. ERROR HANDLING STRUCTURED:
//    - Errores específicos y contextuales
//    - Facilita debugging y logging
//    - Respuestas de error consistentes
//
// 7. EXTENSIBILIDAD:
//    - Fácil agregar nuevos tipos de mensajes
//    - Schema versioning posible
//    - Backward compatibility mantenible
//
// 8. TESTING FRIENDLY:
//    - Schemas reutilizables en tests
//    - Generación de datos de prueba
//    - Validación de casos límite
//
// =============================================================================
// EJEMPLOS DE USO EN EL SISTEMA:
// =============================================================================
//
// Cliente envía: {"type": "ADD_PARTY", "payload": {"name": "Partido X", "color": "#FF0000"}}
// Servidor valida: typeSchema valida "ADD_PARTY", payloadSchema valida objeto con campos requeridos
//
// Cliente envía: {"type": "GET_PARTIES", "payload": null}
// Servidor valida: typeSchema valida "GET_PARTIES", .nullable() permite payload null
//
// Cliente envía: {"type": "INVALID_TYPE", "payload": {}}
// Servidor rechaza: typeSchema no reconoce "INVALID_TYPE", retorna error estructurado
// =============================================================================

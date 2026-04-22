
// =============================================================================
// ARCHITECTURAL PATTERN: STORE/REPOSITORY PATTERN
// =============================================================================
// Este archivo implementa un Store Pattern para gestionar el estado centralizado
// de los datos de partidos políticos. Es una implementación simple de Repository
// que actúa como capa de abstracción entre la lógica de negocio y los datos.

import { createDefaultParties } from '../data/default-parties.data';
import type {PoliticalParty} from "../types/politicalParty.ts";

// =============================================================================
// STATE INTERFACE
// =============================================================================
// Define la estructura del estado gestionado por el store.
// Permite extensibilidad futura para agregar más propiedades al estado.
interface PartiesState {
  parties: PoliticalParty[];
}

// =============================================================================
// STORE CLASS - SINGLETON-LIKE BEHAVIOR
// =============================================================================
// Implementa el patrón Store para gestión centralizada de estado.
// Características arquitectónicas:
// - Encapsulación: El estado es privado (private state)
// - Inmutabilidad relativa: Los métodos retornan copias o valores primitivos
// - Responsabilidad única: Solo gestiona operaciones CRUD de partidos
export class PartiesStore {
  // =============================================================================
  // PRIVATE STATE - ENCAPSULATION
  // =============================================================================
  // El estado es privado para evitar mutaciones directas desde fuera.
  // Se inicializa con datos por defecto para asegurar estado inicial válido.
  private state: PartiesState = {
    // parties: []  // Alternativa: empezar con array vacío
    parties: createDefaultParties(), // Inicialización con datos por defecto
  };

  // =============================================================================
  // QUERY OPERATIONS - READ METHODS
  // =============================================================================

  // Método de consulta: Retorna todos los partidos
  // RETORNA COPIA REFERENCIAL (array) - los objetos internos son mutables
  // Consideración: Para verdadera inmutabilidad, debería retornar copia profunda
  getAll(): PoliticalParty[] {
    return this.state.parties;
  }

  // Método de búsqueda por ID
  // Retorna undefined si no encuentra el partido (pattern de TypeScript)
  // Eficiencia: O(n) - lineal, podría optimizarse con Map para O(1)
  findById(id: string): PoliticalParty | undefined {
    return this.state.parties.find((party) => party.id === id);
  }

  // =============================================================================
  // MUTATION OPERATIONS - WRITE METHODS
  // =============================================================================

  // Método de adición: Mutación directa del estado interno
  // Patern: Command Pattern - ejecuta acción sin retorno
  // Consideración: No valida duplicados de ID
  add(party: PoliticalParty): void {
    this.state.parties.push(party);
  }

  // Método de eliminación: Inmutabilidad del array, mutación del estado
  // Retorna booleano indicando éxito/fallo (pattern de feedback)
  // Implementación: Crea nuevo array filtrado (inmutable)
  remove(id: string): boolean {
    const initialLength = this.state.parties.length;
    this.state.parties = this.state.parties.filter((party) => party.id !== id);
    return this.state.parties.length < initialLength;
  }

  // =============================================================================
  // UTILITY/RESET OPERATIONS
  // =============================================================================

  // Método de reset: Restaura estado inicial
  // Útil para testing y reinicialización del sistema
  // Pattern: Factory Method - createDefaultParties() actúa como factory
  reset(): void {
    this.state.parties = createDefaultParties();
  }
}

// =============================================================================
// ARQUITECTURAL NOTES & PATTERNS IDENTIFIED:
// =============================================================================
// 
// 1. STORE PATTERN:
//    - Centralización del estado
//    - Abstracción de operaciones CRUD
//    - Separación de responsabilidades
//
// 2. ENCAPSULATION:
//    - Estado privado para control de acceso
//    - Métodos públicos controlados
//
// 3. REPOSITORY PATTERN (simplificado):
//    - Interfaz para acceso a datos
//    - Oculta implementación de almacenamiento
//
// 4. CONSIDERACIONES DE ESCALABILIDAD:
//    - Actualmente en memoria (volatile)
//    - Podría extenderse a persistencia (DB, archivos)
//    - Faltan mecanismos de concurrencia/locks
//
// 5. PATRONES MEJORABLES:
//    - Observer Pattern para notificaciones de cambios
//    - Immutable.js para verdadera inmutabilidad
//    - Event Sourcing para historial de cambios
//    - Cache Layer para optimización
//
// 6. TESTING:
//    - Fácil de testear (unit tests)
//    - Reset method facilita test isolation
//    - Estado predecible y controlado
// =============================================================================

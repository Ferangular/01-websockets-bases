

// =============================================================================
// ARCHITECTURAL PATTERN: SERVICE LAYER PATTERN
// =============================================================================
// Este archivo implementa el Service Layer Pattern - una capa de servicio que
// encapsula la lógica de negocio y actúa como intermediario entre los 
// controladores/handlers y el store/repository de datos.

import { PartiesStore } from '../store/parties.store';
import { generateUuid } from '../utils/generate-uuid';
import type {PoliticalParty} from "../types/politicalParty.ts";

// =============================================================================
// SERVICE CLASS - BUSINESS LOGIC LAYER
// =============================================================================
// Implementa el patrón Service Layer para centralizar la lógica de negocio.
// Características arquitectónicas:
// - Dependency Injection: Recibe store por constructor
// - Single Responsibility: Solo gestiona lógica de partidos
// - Business Rules: Validaciones y transformaciones de datos
class PartyService {
  // =============================================================================
  // DEPENDENCY INJECTION - STORE REFERENCE
  // =============================================================================
  // Inyección de dependencias del Store para desacoplamiento.
  // readonly previene reasignación accidental del store.
  // Permite testing con mocks/stubs del store.
  private readonly partiesStore: PartiesStore;

  // =============================================================================
  // CONSTRUCTOR - DEPENDENCY INJECTION
  // =============================================================================
  // Inyecta la dependencia del Store. Cada instancia crea su propio store.
  // Consideración: Podría recibir store por parámetro para mayor flexibilidad.
  constructor() {
    this.partiesStore = new PartiesStore();
  }

  // =============================================================================
  // QUERY OPERATIONS - READ METHODS
  // =============================================================================

  // Método de consulta simple: Delega al store
  // Pattern: Facade - simplifica acceso complejo al store
  // Consideración: Podría agregar caching o transformaciones aquí
  getAll(): PoliticalParty[] {
    return this.partiesStore.getAll();
  }

  // =============================================================================
  // COMMAND OPERATIONS - WRITE METHODS
  // =============================================================================

  // Método de creación: Aplica reglas de negocio antes de persistir
  // Pattern: Factory Method - crea entidades con estado inicial válido
  // Validaciones implícitas: todos los parámetros son requeridos
  add(name: string, color: string, borderColor: string): PoliticalParty {
    // =============================================================================
    // BUSINESS LOGIC - ENTITY CREATION
    // =============================================================================
    // Aplica reglas de negocio para crear entidad válida
    const newParty: PoliticalParty = {
      id: generateUuid(), // Generación automática de ID
      name: name,
      color: color,
      borderColor: borderColor,
      votes: 0, // Regla de negocio: nuevos partidos empiezan con 0 votos
    };

    // Delegación de persistencia al store
    this.partiesStore.add(newParty);
    return newParty; // Retorna entidad creada para feedback
  }

  // Método de actualización: Aplica actualizaciones parciales con validación
  // Pattern: Update Specification - recibe especificación de cambios
  // Retorna null si no encuentra entidad (pattern de manejo de errores)
  update(id: string, updates: Partial<PoliticalParty>): PoliticalParty | null {
    // =============================================================================
    // BUSINESS LOGIC - ENTITY RETRIEVAL & VALIDATION
    // =============================================================================
    // Primero busca la entidad a actualizar
    const party = this.partiesStore.findById(id);

    // Validación de existencia: early return pattern
    if (!party) {
      return null;
    }

    // =============================================================================
    // BUSINESS LOGIC - SELECTIVE UPDATES
    // =============================================================================
    // Aplica actualizaciones solo si los campos están definidos
    // Pattern: Partial Update - permite actualizaciones parciales
    // Consideración: Podría agregar validaciones de negocio por campo
    if (updates.name !== undefined) {
      party.name = updates.name;
    }

    if (updates.color !== undefined) {
      party.color = updates.color;
    }

    if (updates.borderColor !== undefined) {
      party.borderColor = updates.borderColor;
    }

    if (updates.votes !== undefined) {
      party.votes = updates.votes;
    }

    // =============================================================================
    // MUTACIÓN DIRECTA - CONSIDERACIÓN DE INMUTABILIDAD
    // =============================================================================
    // ATENCIÓN: Mutación directa del objeto del store
    // Esto rompe la inmutabilidad pero es eficiente
    // Alternativa: crear nuevo objeto y reemplazar en store
    return party;
  }

  // Método de eliminación: Delega al store con retorno de estado
  // Pattern: Command con feedback - indica éxito/fallo
  delete(id: string) {
    return this.partiesStore.remove(id);
  }

  // =============================================================================
  // DOMAIN-SPECIFIC OPERATIONS
  // =============================================================================
  // Métodos específicos del dominio que encapsulan lógica de negocio

  // Operación de incremento: Regla de negocio específica
  // Pattern: Domain Operation - operación específica del dominio
  incrementVotes(id: string): PoliticalParty | null {
    const party = this.partiesStore.findById(id);
    if (!party) return null;

    // Regla de negocio: incrementar votos en 1
    party.votes += 1;
    return party;
  }

  // Operación de decremento: Regla de negocio específica
  // Pattern: Domain Operation - operación específica del dominio
  // Consideración: Podría validar que votes no sea negativo
  decrementVotes(id: string): PoliticalParty | null {
    const party = this.partiesStore.findById(id);
    if (!party) return null;

    // Regla de negocio: decrementar votos en 1
    party.votes -= 1;
    return party;
  }
}

// =============================================================================
// SERVICE INSTANCE - SINGLETON PATTERN
// =============================================================================
// Exporta una única instancia del servicio (Singleton-like)
// Facilita inyección de dependencias en toda la aplicación
// Consideración: Podría usar DI container para mayor flexibilidad
export const partyService = new PartyService();

// =============================================================================
// ARQUITECTURAL NOTES & PATTERNS IDENTIFIED:
// =============================================================================
//
// 1. SERVICE LAYER PATTERN:
//    - Encapsula lógica de negocio
//    - Actúa como fachada del store
//    - Centraliza reglas de negocio
//
// 2. DEPENDENCY INJECTION:
//    - Desacoplamiento del store
//    - Facilita testing con mocks
//    - Inversión de control implícita
//
// 3. SINGLETON PATTERN (implícito):
//    - Única instancia exportada
//    - Compartida en toda la aplicación
//    - Consideración: podría ser true singleton
//
// 4. DOMAIN OPERATIONS:
//    - Métodos específicos del dominio (increment/decrement)
//    - Encapsulan reglas de negocio complejas
//    - Abstraen operaciones comunes
//
// 5. ERROR HANDLING:
//    - Retorno null para entidades no encontradas
//    - Early return pattern para validaciones
//    - Consideración: podría usar Result/Either pattern
//
// 6. MUTABILITY CONSIDERATIONS:
//    - Mutación directa de objetos del store
//    - Eficiente pero rompe inmutabilidad
//    - Alternativa: inmutabilidad con copias
//
// 7. TESTING CONSIDERATIONS:
//    - Fácil de testear con store mock
//    - Métodos puros y predecibles
//    - Consideración: inyección de store por parámetro
//
// 8. ESCALABILIDAD:
//    - Podría agregar transacciones
//    - Eventos de dominio para notificaciones
//    - Validaciones más complejas
// =============================================================================

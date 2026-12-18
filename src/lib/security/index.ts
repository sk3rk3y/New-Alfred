// ============================================================
// ALFRED — Trust Engine (Phase 5)
// ============================================================
// This module will handle:
// - Permission levels: read_only | reversible | sensitive | forbidden
// - Explicit approval flow for sensitive actions
// - Audit log of all actions
// - Protection against malicious commands
// - Result validation
// ============================================================

import type { TrustLevel } from "@/types";

/**
 * Returns true if an action at this trust level can proceed
 * without explicit owner approval.
 * Sensitive and forbidden actions always require approval or are blocked.
 */
export function canAutoExecute(level: TrustLevel): boolean {
  return level === "read_only" || level === "reversible";
}

/**
 * Returns true if the action is completely blocked regardless of approval.
 */
export function isForbidden(level: TrustLevel): boolean {
  return level === "forbidden";
}

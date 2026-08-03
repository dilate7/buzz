// biome-ignore-all format: generated — do not edit by hand.
// Regenerate with: node scripts/generate-model-capabilities.mjs
// Source: scripts/model-capabilities.json
//
// Pricing axis: provider-agnostic USD/MTok rates for model cost estimation.
// Consumers: agent-usage aggregation (Phase 4 of Usage v2 plan).
import { stripCatalogPrefix } from "./modelCapabilities";

// ---------------------------------------------------------------------------
// Pricing axis — provider-agnostic USD/token rates
// ---------------------------------------------------------------------------

/** Per-model token pricing, USD per million tokens. null = price not published. */
export type ModelPricing = {
  /** Input (fresh, non-cache) token price, USD/MTok. */
  readonly inputUsdPerMtok: number;
  /** Output token price, USD/MTok. */
  readonly outputUsdPerMtok: number;
  /** Cache-read token price, USD/MTok. null when provider has not published it. */
  readonly cacheReadUsdPerMtok: number | null;
  /** Cache-write (cache creation) token price, USD/MTok. null when not published. */
  readonly cacheWriteUsdPerMtok: number | null;
};

/**
 * Normalize a raw model ID for pricing lookup:
 * 1. Strip catalog prefix (goose-, databricks-, etc.).
 * 2. Convert digit-hyphen-digit → digit.digit (goose version-separator normalization).
 * 3. Lowercase.
 */
export function normalizeForPricing(rawModelId: string): string {
  const stripped = stripCatalogPrefix(rawModelId);
  // digit-hyphen-digit → digit.digit
  const normalized = stripped.replace(/(\d)-(\d)/g, "$1.$2");
  return normalized.toLowerCase();
}

const PRICING_EXACT: Map<string, ModelPricing> = new Map([
  ["claude-4.6-sonnet", {
      inputUsdPerMtok: 3,
      outputUsdPerMtok: 15,
      cacheReadUsdPerMtok: 0.3,
      cacheWriteUsdPerMtok: 3.75,
    }],
  ["gpt-5.6-luna", {
      inputUsdPerMtok: 0.2,
      outputUsdPerMtok: 1.2,
      cacheReadUsdPerMtok: 0.02,
      cacheWriteUsdPerMtok: 0.25,
    }],
  ["gpt-5.6-terra", {
      inputUsdPerMtok: 2,
      outputUsdPerMtok: 12,
      cacheReadUsdPerMtok: 0.2,
      cacheWriteUsdPerMtok: 2.5,
    }],
]);

/**
 * Look up pricing for a raw model ID.
 *
 * Returns `null` for unrecognised models — callers MUST treat null as
 * "price unknown", never as zero cost.
 *
 * Databricks-routed models always return null — their cost is borne
 * corporately and not visible per-token to the desktop.
 */
export function lookupModelPricing(rawModelId: string): ModelPricing | null {
  const norm = normalizeForPricing(rawModelId);

  // Step 1: exact alias
  const exact = PRICING_EXACT.get(norm);
  if (exact !== undefined) return exact;

  // Step 2: pricing rules (ordered by priority desc)
  // rule: claude-fable-5, priority: 20
  if (norm.startsWith("claude-fable-5")) {
    return {
          inputUsdPerMtok: 10,
          outputUsdPerMtok: 50,
          cacheReadUsdPerMtok: 1,
          cacheWriteUsdPerMtok: 12.5,
        };
  }
  // rule: claude-sonnet-5, priority: 20
  if (norm.startsWith("claude-sonnet-5")) {
    return {
          inputUsdPerMtok: 2,
          outputUsdPerMtok: 10,
          cacheReadUsdPerMtok: 0.2,
          cacheWriteUsdPerMtok: 2.5,
        };
  }
  // rule: claude-opus-5, priority: 20
  if (norm.startsWith("claude-opus-5")) {
    return {
          inputUsdPerMtok: 5,
          outputUsdPerMtok: 25,
          cacheReadUsdPerMtok: 0.5,
          cacheWriteUsdPerMtok: 6.25,
        };
  }
  // rule: claude-opus-4-8, priority: 20
  if (norm.startsWith("claude-opus-4.8")) {
    return {
          inputUsdPerMtok: 5,
          outputUsdPerMtok: 25,
          cacheReadUsdPerMtok: 0.5,
          cacheWriteUsdPerMtok: 6.25,
        };
  }
  // rule: claude-opus-4-7, priority: 20
  if (norm.startsWith("claude-opus-4.7")) {
    return {
          inputUsdPerMtok: 5,
          outputUsdPerMtok: 25,
          cacheReadUsdPerMtok: 0.5,
          cacheWriteUsdPerMtok: 6.25,
        };
  }
  // rule: claude-opus-4-6, priority: 20
  if (norm.startsWith("claude-opus-4.6")) {
    return {
          inputUsdPerMtok: 5,
          outputUsdPerMtok: 25,
          cacheReadUsdPerMtok: 0.5,
          cacheWriteUsdPerMtok: 6.25,
        };
  }
  // rule: claude-opus-4-5, priority: 20
  if (norm.startsWith("claude-opus-4.5")) {
    return {
          inputUsdPerMtok: 5,
          outputUsdPerMtok: 25,
          cacheReadUsdPerMtok: 0.5,
          cacheWriteUsdPerMtok: 6.25,
        };
  }
  // rule: claude-sonnet-4-6, priority: 20
  if (norm.startsWith("claude-sonnet-4.6")) {
    return {
          inputUsdPerMtok: 3,
          outputUsdPerMtok: 15,
          cacheReadUsdPerMtok: 0.3,
          cacheWriteUsdPerMtok: 3.75,
        };
  }
  // rule: claude-sonnet-4-5, priority: 20
  if (norm.startsWith("claude-sonnet-4.5")) {
    return {
          inputUsdPerMtok: 3,
          outputUsdPerMtok: 15,
          cacheReadUsdPerMtok: 0.3,
          cacheWriteUsdPerMtok: 3.75,
        };
  }
  // rule: claude-haiku-4-5, priority: 20
  if (norm.startsWith("claude-haiku-4.5")) {
    return {
          inputUsdPerMtok: 1,
          outputUsdPerMtok: 5,
          cacheReadUsdPerMtok: 0.1,
          cacheWriteUsdPerMtok: 1.25,
        };
  }
  // rule: claude-opus-4-1, priority: 20
  if (norm.startsWith("claude-opus-4.1")) {
    return {
          inputUsdPerMtok: 15,
          outputUsdPerMtok: 75,
          cacheReadUsdPerMtok: 1.5,
          cacheWriteUsdPerMtok: 18.75,
        };
  }
  // rule: gpt-5-pro, priority: 20
  if (gpt5TokenMatchesGenerated(norm, "gpt-5-pro")) {
    return {
          inputUsdPerMtok: 15,
          outputUsdPerMtok: 120,
          cacheReadUsdPerMtok: null,
          cacheWriteUsdPerMtok: null,
        };
  }
  // rule: gpt-5.6, priority: 18
  if (gpt5TokenMatchesGenerated(norm, "gpt-5.6")) {
    return {
          inputUsdPerMtok: 5,
          outputUsdPerMtok: 30,
          cacheReadUsdPerMtok: 0.5,
          cacheWriteUsdPerMtok: 6.25,
        };
  }
  // rule: gpt-5.5, priority: 18
  if (gpt5TokenMatchesGenerated(norm, "gpt-5.5")) {
    return {
          inputUsdPerMtok: 5,
          outputUsdPerMtok: 30,
          cacheReadUsdPerMtok: 0.5,
          cacheWriteUsdPerMtok: null,
        };
  }
  // rule: gpt-5.4, priority: 18
  if (gpt5TokenMatchesGenerated(norm, "gpt-5.4")) {
    return {
          inputUsdPerMtok: 2.5,
          outputUsdPerMtok: 15,
          cacheReadUsdPerMtok: 0.25,
          cacheWriteUsdPerMtok: null,
        };
  }
  // rule: gpt-5.1, priority: 18
  if (gpt5TokenMatchesGenerated(norm, "gpt-5.1")) {
    return {
          inputUsdPerMtok: 1.25,
          outputUsdPerMtok: 10,
          cacheReadUsdPerMtok: 0.125,
          cacheWriteUsdPerMtok: null,
        };
  }
  // rule: gpt-5, priority: 10
  if (gpt5BaseMatchesGenerated(norm, "gpt-5")) {
    return {
          inputUsdPerMtok: 1.25,
          outputUsdPerMtok: 10,
          cacheReadUsdPerMtok: 0.125,
          cacheWriteUsdPerMtok: null,
        };
  }

  return null;
}


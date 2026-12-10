/* =====================================================================
   lib/strategies.js — Validation des stratégies saisies par l'admin.
   ===================================================================== */

import { HttpError } from "./http.js";
import * as v from "./validate.js";

const VALIDATORS = {
  name: (x) => v.text(x, "Nom", 80),
  type: (x) => v.oneOf(x, "Type", v.STRATEGY_TYPES),
  symbol_id: (x) => v.int(x, "Symbole", 1, 1e9),
  timeframe: (x) => v.oneOf(x, "Unité de temps", v.TIMEFRAMES),
  description: (x) => v.text(x, "Description", 200, { optional: true }),
  params: (x) => {
    if (typeof x !== "object" || x === null || Array.isArray(x)) throw new HttpError(400, "Paramètres JSON invalides");
    return JSON.stringify(x);
  },
  is_active: (x) => v.bool(x, "Active"),
};

const DEFAULTS = { params: {}, is_active: true, description: null };

/** partial = true pour un PATCH (seulement les champs envoyés). */
export function strategyFields(body, partial = false) {
  if (partial) return v.pick(body, VALIDATORS);
  const out = {};
  for (const [key, check] of Object.entries(VALIDATORS)) {
    out[key] = check(key in body ? body[key] : DEFAULTS[key]);
  }
  return out;
}

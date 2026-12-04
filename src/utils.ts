import type { Schema } from './types';
export function validate(cfg: any, s: Schema): boolean {
  for (const k of Object.keys(s)) {
    if (s[k].required && !(k in cfg)) return false;
    if (k in cfg && typeof cfg[k] !== s[k].type) return false;
  }
  return true;
}
export function loadSchema(p: string): Schema { return JSON.parse(p); }

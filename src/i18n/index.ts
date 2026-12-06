import { az, type Strings } from './az';

export { azName, term, GLOSSARY, isTermId, type TermId } from './glossary';
export { formatPrescription } from './program';

type Join<K, P> = K extends string ? (P extends string ? `${K}.${P}` : never) : never;
type Paths<T> = { [K in keyof T]: T[K] extends string ? K : Join<K, Paths<T[K]>> }[keyof T];
export type StringKey = Paths<Strings>;

/** Looks up a UI string by dotted key and fills {placeholders}. */
export function t(key: StringKey, params: Record<string, string | number> = {}): string {
  let value: unknown = az;
  for (const part of key.split('.')) value = (value as Record<string, unknown>)[part];
  if (typeof value !== 'string') throw new Error(`Missing string: ${key}`);
  return value.replace(/\{(\w+)\}/g, (_, name: string) => String(params[name] ?? `{${name}}`));
}

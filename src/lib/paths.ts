/**
 * Astro exposes BASE_PATH as-is: "/" for a root deploy, but "/abdullah4xx"
 * without a trailing slash for a project path. Normalise it once so every
 * asset and locale link can simply concatenate.
 */
const raw = import.meta.env.BASE_URL;

export const base = raw.endsWith('/') ? raw : `${raw}/`;
